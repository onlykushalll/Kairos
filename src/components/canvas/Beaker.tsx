"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshRefractionMaterial, Html } from "@react-three/drei";
import { RigidBody, CylinderCollider } from "@react-three/rapier";
import * as THREE from "three";
import { useLabStore } from "@/store/useLabStore";
import { ContainerState } from "@/lib/chemistry/types";

interface BeakerProps {
  container: ContainerState;
}

export function Beaker({ container }: BeakerProps) {
  const rbRef = useRef<any>(null);
  const liquidRef = useRef<THREE.Mesh>(null);
  const selectedContainerId = useLabStore((s) => s.selectedContainerId);
  const selectContainer = useLabStore((s) => s.selectContainer);
  const pourContainer = useLabStore((s) => s.pourContainer);
  const containers = useLabStore((s) => s.containers);
  const chemicals = useLabStore((s) => s.chemicals);
  const engine = useLabStore((s) => s.engine);

  const isSelected = selectedContainerId === container.id;

  const totalVolume = container.contents.reduce((s, c) => s + (c.volume || 0), 0);
  const fillRatio = Math.min(1, totalVolume / (container.capacity || 250));

  const mixtureState = useMemo(() => {
    if (!engine || !container.contents || container.contents.length === 0 || chemicals.length === 0) return null;
    try {
      return engine.getMixtureState(container.contents, container.temperature, container.capacity);
    } catch (e) {
      console.warn("Simulation engine error:", e);
      return null;
    }
  }, [container.contents, container.temperature, engine, container.capacity, chemicals]);

  const liquidColor = mixtureState?.colorHex || "#ffffff";
  const liquidOpacity = mixtureState?.opacity !== undefined ? Math.max(0.2, mixtureState.opacity) : 0.5;

  useFrame((state, delta) => {
    if (!rbRef.current || !liquidRef.current) return;

    // Sloshing effect
    const vel = rbRef.current.linvel();
    liquidRef.current.rotation.x = THREE.MathUtils.lerp(liquidRef.current.rotation.x, vel.z * 0.05, 0.1);
    liquidRef.current.rotation.z = THREE.MathUtils.lerp(liquidRef.current.rotation.z, -vel.x * 0.05, 0.1);

    if (isSelected) {
      const rot = rbRef.current.rotation();
      const euler = new THREE.Euler().setFromQuaternion(new THREE.Quaternion(rot.x, rot.y, rot.z, rot.w));
      const tiltZ = Math.abs(euler.z);

      if (tiltZ > 0.6) {
         const target = containers.find(c => c.id !== container.id);
         if (target) {
            pourContainer(container.id, target.id, tiltZ, delta);
         }
      }
    }
  });

  // If container is broken or invalid, don't render (simple failure state)
  if (container.isBroken) return null;

  return (
    <RigidBody
      ref={rbRef}
      position={container.position}
      rotation={container.rotation}
      colliders={false}
      onPointerDown={() => selectContainer(container.id)}
      canSleep={false}
    >
      {/* Glass Shell */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.12, 32, 1, true]} />
        <MeshRefractionMaterial
          envMapIntensity={2}
          ior={1.5}
          fresnel={0.5}
          aberration={0.01}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Glass Bottom */}
      <mesh position={[0, -0.06, 0]} receiveShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.005, 32]} />
        <MeshRefractionMaterial ior={1.5} transparent opacity={0.3} />
      </mesh>

      {/* Liquid Contents */}
      {fillRatio > 0 && (
        <mesh
          ref={liquidRef}
          position={[0, -0.06 + (0.12 * fillRatio) / 2, 0]}
        >
          <cylinderGeometry args={[0.038, 0.038, 0.12 * fillRatio, 32]} />
          <meshStandardMaterial
            color={liquidColor}
            transparent
            opacity={liquidOpacity}
            roughness={0}
            metalness={0.1}
          />
        </mesh>
      )}

      <CylinderCollider args={[0.06, 0.04]} />

      {isSelected && (
        <Html distanceFactor={0.5} position={[0, 0.1, 0]}>
          <div className="bg-black/80 text-white p-2 rounded-md text-[10px] whitespace-nowrap border border-blue-500 shadow-lg shadow-blue-500/20 pointer-events-none">
            <div className="font-bold border-b border-white/20 mb-1">{(container.type || "beaker").toUpperCase()}</div>
            <div>Temp: <span className={container.temperature > 40 ? "text-red-400" : "text-green-400"}>{(container.temperature || 25).toFixed(1)}°C</span></div>
            <div>pH: <span className="text-blue-300">{mixtureState?.pH?.toFixed(1) || "7.0"}</span></div>
            <div>Vol: {totalVolume.toFixed(1)} mL</div>
          </div>
        </Html>
      )}
    </RigidBody>
  );
}
