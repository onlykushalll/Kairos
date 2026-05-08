"use client";

import React, { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  Environment,
  ContactShadows,
  Loader
} from "@react-three/drei";
import { Physics } from "@react-three/rapier";
import { useLabStore } from "@/store/useLabStore";
import { Beaker } from "./Beaker";
import { LabBench } from "./LabBench";
import { LabDataSynchronizer } from "../LabDataSynchronizer";

export function LabScene() {
  const containers = useLabStore((s) => s.containers);
  const chemicals = useLabStore((s) => s.chemicals);
  const stepSimulation = useLabStore((s) => s.stepSimulation);
  const addContainer = useLabStore((s) => s.addContainer);
  const addChemicalToContainer = useLabStore((s) => s.addChemicalToContainer);
  const selectContainer = useLabStore((s) => s.selectContainer);

  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current && chemicals.length > 0) {
      initialized.current = true;
      addContainer("beaker", [-0.2, 0.1, 0]);
      addContainer("beaker", [0.2, 0.1, 0]);
    }
  }, [chemicals, addContainer]);

  useEffect(() => {
    if (containers.length === 2 && chemicals.length > 0 && containers[0].contents.length === 0) {
      const na = chemicals.find(c => c.formula === "Na");
      const hcl = chemicals.find(c => c.formula === "HCl");

      if (na) addChemicalToContainer(containers[0].id, na.id, 50);
      if (hcl) addChemicalToContainer(containers[1].id, hcl.id, 100);

      selectContainer(containers[1].id);
    }
  }, [containers, chemicals, addChemicalToContainer, selectContainer]);

  return (
    <div className="w-full h-full bg-[#050505] overflow-hidden relative">
      <LabDataSynchronizer />

      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center text-white font-mono uppercase tracking-widest text-sm z-50">
          Loading Laboratory Simulation...
        </div>
      }>
        <Canvas shadows dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[0, 0.5, 1.2]} fov={45} />
          <OrbitControls
            makeDefault
            minPolarAngle={0}
            maxPolarAngle={Math.PI / 2.1}
            target={[0, 0.1, 0]}
          />

          <Environment preset="city" />

          <Physics gravity={[0, -9.81, 0]}>
            <LabBench />

            {containers.map((container) => (
              <Beaker key={container.id} container={container} />
            ))}
          </Physics>

          <ContactShadows
            position={[0, 0, 0]}
            opacity={0.4}
            scale={10}
            blur={2.5}
            far={1}
          />
        </Canvas>
      </Suspense>

      <Loader />

      <SimulationTicker onStep={stepSimulation} />
    </div>
  );
}

function SimulationTicker({ onStep }: { onStep: (dt: number) => void }) {
  useEffect(() => {
    let lastTime = performance.now();
    let frameId: number;

    const tick = (time: number) => {
      const dt = (time - lastTime) / 1000;
      lastTime = time;
      onStep(Math.min(dt, 0.1));
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onStep]);

  return null;
}
