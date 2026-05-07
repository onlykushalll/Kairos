import { LabScene } from "@/components/canvas/LabScene";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <div className="w-full h-screen relative">
        {/* The 3D Molecular Sandbox Lab */}
        <LabScene />

        {/* Diegetic UI Overlay - More UI will be added in future tasks */}
        <div className="absolute top-8 left-8 z-10 pointer-events-none">
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic">
            Molecular <span className="text-blue-500">Sandbox</span>
          </h1>
          <p className="text-white/40 text-xs font-mono uppercase tracking-widest mt-1">
            Production Build v0.3.0 // ARCHITECTURE MASTERCLASS
          </p>
        </div>

        <div className="absolute bottom-8 right-8 z-10 bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-xl text-white/80 text-[10px] font-mono">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>ENGINE STATUS: STOICHIOMETRIC_SOLVER_ACTIVE</span>
          </div>
          <div>PHYSICS: RAPIER_WASM_60FPS</div>
          <div>RENDER: WEBGPU_FALLBACK_WEBGL2</div>
        </div>
      </div>
    </main>
  );
}
