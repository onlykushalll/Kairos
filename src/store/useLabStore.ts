import { create } from "zustand";
import { subscribeWithSelector, persist } from "zustand/middleware";
import {
  ChemicalData,
  ReactionData,
  ContainerState,
  ContainerContent,
  ContainerType
} from "@/lib/chemistry/types";
import { StoichiometryEngine } from "@/lib/chemistry/engine";
import * as MixtureUtils from "@/lib/chemistry/mixture";
import { v4 as uuidv4 } from "uuid";

interface LabState {
  // Data
  chemicals: ChemicalData[];
  reactions: ReactionData[];
  containers: ContainerState[];

  // Environment
  roomTemperature: number; // °C
  roomPressure: number; // kPa

  // Selection
  selectedContainerId: string | null;

  // Engine
  engine: StoichiometryEngine | null;

  // Actions
  setChemicals: (chemicals: ChemicalData[]) => void;
  setReactions: (reactions: ReactionData[]) => void;
  initEngine: () => void;

  addContainer: (type: ContainerType, position?: [number, number, number]) => void;
  removeContainer: (id: string) => void;
  updateContainer: (id: string, updates: Partial<ContainerState>) => void;
  selectContainer: (id: string | null) => void;

  toggleHeating: (containerId: string) => void;

  addChemicalToContainer: (containerId: string, chemicalId: string, volume: number) => void;
  pourContainer: (sourceId: string, targetId: string, tiltAngle: number, deltaTime: number) => void;

  stepSimulation: (deltaTime: number) => void;
}

export const useLabStore = create<LabState>()(
  persist(
    subscribeWithSelector((set, get) => ({
      chemicals: [],
      reactions: [],
      containers: [],
      roomTemperature: 25,
      roomPressure: 101.325,
      selectedContainerId: null,
      engine: null,

      setChemicals: (chemicals) => set({ chemicals }),
      setReactions: (reactions) => set({ reactions }),

      initEngine: () => {
        const { chemicals, reactions } = get();
        if (chemicals.length > 0) {
          set({ engine: new StoichiometryEngine(chemicals, reactions) });
        }
      },

      addContainer: (type, position = [0, 0, 0]) => {
        const newContainer: ContainerState = {
          id: uuidv4(),
          type,
          position,
          rotation: [0, 0, 0],
          capacity: 250,
          contents: [],
          temperature: get().roomTemperature,
          pressure: get().roomPressure,
          isHeating: false,
          isBroken: false,
        };
        set((state) => ({ containers: [...state.containers, newContainer] }));
      },

      removeContainer: (id) => {
        set((state) => ({
          containers: state.containers.filter((c) => c.id !== id),
          selectedContainerId: state.selectedContainerId === id ? null : state.selectedContainerId,
        }));
      },

      updateContainer: (id, updates) => {
        set((state) => ({
          containers: state.containers.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        }));
      },

      selectContainer: (id) => set({ selectedContainerId: id }),

      toggleHeating: (id) => {
        set((state) => ({
          containers: state.containers.map((c) => c.id === id ? { ...c, isHeating: !c.isHeating } : c)
        }));
      },

      addChemicalToContainer: (containerId, chemicalId, volume) => {
        const { chemicals, engine, containers } = get();
        const chemical = chemicals.find((c) => c.id === chemicalId);
        if (!chemical) return;

        const moles = (volume * chemical.density) / chemical.molarMass;

        set((state) => ({
          containers: state.containers.map((c) => {
            if (c.id !== containerId) return c;

            const existingContent = c.contents.find((cnt) => cnt.chemicalId === chemicalId);
            let updatedContents: ContainerContent[];

            if (existingContent) {
              updatedContents = c.contents.map((cnt) =>
                cnt.chemicalId === chemicalId
                  ? { ...cnt, volume: cnt.volume + volume, moles: cnt.moles + moles }
                  : cnt
              );
            } else {
              updatedContents = [...c.contents, { chemicalId, volume, moles }];
            }

            if (engine) {
              const mix = engine.getMixtureState(updatedContents, c.temperature, c.capacity);
              return {
                ...c,
                contents: mix.contents,
                temperature: mix.temperature,
                pressure: mix.pressure,
              };
            }
            return { ...c, contents: updatedContents };
          }),
        }));
      },

      pourContainer: (sourceId, targetId, tiltAngle, deltaTime) => {
        const { containers, chemicals, engine } = get();
        const source = containers.find((c) => c.id === sourceId);
        const target = containers.find((c) => c.id === targetId);

        if (!source || !target || source.contents.length === 0) return;

        const totalVolume = source.contents.reduce((s, c) => s + c.volume, 0);
        const height = MixtureUtils.calculateLiquidHeight(totalVolume, source.type, source.capacity);
        const velocity = MixtureUtils.calculateFlowVelocity(height);

        const POUR_THRESHOLD = 0.6;
        const flowRateMLPerSec = velocity * 0.0001 * Math.sin(Math.max(0, tiltAngle - POUR_THRESHOLD)) * 1_000_000;

        const volumeToTransfer = Math.min(flowRateMLPerSec * deltaTime, totalVolume);
        if (volumeToTransfer <= 0) return;

        const ratio = volumeToTransfer / totalVolume;
        const transferredContents = source.contents.map((c) => ({
          chemicalId: c.chemicalId,
          volume: c.volume * ratio,
          moles: c.moles * ratio,
        }));

        set((state) => ({
          containers: state.containers.map((c) => {
            if (c.id === sourceId) {
              return {
                ...c,
                contents: c.contents.map(cnt => ({
                    ...cnt,
                    volume: cnt.volume * (1 - ratio),
                    moles: cnt.moles * (1 - ratio)
                })).filter(cnt => cnt.moles > 0.000001)
              };
            }
            if (c.id === targetId) {
              const newContents = [...c.contents];
              transferredContents.forEach(tc => {
                  const existing = newContents.find(e => e.chemicalId === tc.chemicalId);
                  if (existing) {
                      existing.volume += tc.volume;
                      existing.moles += tc.moles;
                  } else {
                      newContents.push(tc);
                  }
              });

              const chemMap = new Map(chemicals.map(ch => [ch.id, ch]));
              const sourceMass = MixtureUtils.calculateTotalMass(transferredContents, chemMap);
              const targetMass = MixtureUtils.calculateTotalMass(c.contents, chemMap);
              const mixedTemp = (sourceMass * source.temperature + targetMass * c.temperature) / (sourceMass + targetMass || 1);

              if (engine) {
                  const mix = engine.getMixtureState(newContents, mixedTemp, c.capacity);
                  return {
                      ...c,
                      contents: mix.contents,
                      temperature: mix.temperature,
                      pressure: mix.pressure
                  };
              }
              return { ...c, contents: newContents, temperature: mixedTemp };
            }
            return c;
          })
        }));
      },

      stepSimulation: (deltaTime) => {
        const { containers, engine, roomTemperature } = get();
        if (!engine) return;

        set((state) => ({
          containers: state.containers.map((c) => {
            const HEATING_TEMP = 150;
            const targetTemp = c.isHeating ? HEATING_TEMP : roomTemperature;
            const k = 0.1;
            const newTemp = c.temperature + (targetTemp - c.temperature) * k * deltaTime;

            const mix = engine.getMixtureState(c.contents, newTemp, c.capacity);

            return {
              ...c,
              contents: mix.contents,
              temperature: mix.temperature,
              pressure: mix.pressure,
              isBroken: mix.pressure > 500 || mix.temperature > 1000
            };
          }).filter(c => !c.isBroken)
        }));
      },
    })),
    {
      name: "molecular-sandbox-storage",
      partialize: (state) => ({ containers: state.containers, roomTemperature: state.roomTemperature }),
    }
  )
);
