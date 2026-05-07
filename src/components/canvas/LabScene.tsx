"use client";

import React, { Suspense, useEffect } from "react";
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
  const stepSimulation = useLabStore((s) => s.stepSimulation);
  const addContainer = useLabStore((s) => s.addContainer);

  useEffect(() => {
    if (containers.length === 0) {
      addContainer("beaker", [-0.2, 0.2, 0]);
      addContainer("beaker", [0.2, 0.2, 0]);
    }
  }, []);

  return (
    <div className="w-full h-full bg-[#050505] overflow-hidden relative">
      <LabDataSynchronizer />

      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0.5, 1.2]} fov={45} />
        <OrbitControls
          makeDefault
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2.1}
          target={[0, 0.1, 0]}
        />

        <Suspense fallback={null}>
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
        </Suspense>
      </Canvas>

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
