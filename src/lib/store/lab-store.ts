import { create } from 'zustand';
import type {
  ContainerState,
  ChemicalData,
  ReactionData,
  ReactionResult,
} from '@/lib/chemistry/types';

// ─── Journal entry type ───────────────────────────────────────────────────────
interface JournalEntry {
  id: string;
  timestamp: number;
  text: string;
  reaction?: string;
  screenshot?: string;
}

// ─── Safety alert type ────────────────────────────────────────────────────────
interface SafetyAlert {
  type: 'thermal' | 'toxic' | 'corrosive' | 'explosion';
  message: string;
  severity: 'warning' | 'danger';
}

// ─── PPE state ────────────────────────────────────────────────────────────────
interface PPEState {
  goggles: boolean;
  gloves: boolean;
  labCoat: boolean;
  mask: boolean;
}

// ─── Store interface ──────────────────────────────────────────────────────────
interface LabStore {
  // Core state
  containers: ContainerState[];
  chemicals: ChemicalData[];
  reactions: ReactionData[];
  selectedContainerId: string | null;
  selectedChemicalId: string | null;
  isPouring: boolean;
  pourSourceId: string | null;
  pourTargetId: string | null;
  pourProgress: number; // 0 to 1
  isDragging: boolean;
  draggedChemicalId: string | null;

  // Safety state
  ppeWorn: PPEState;
  safetyAlerts: SafetyAlert[];

  // UI state
  showChemicalShelf: boolean;
  showInstrumentPanel: boolean;
  showLabJournal: boolean;
  showSafetyPanel: boolean;
  cameraTarget: [number, number, number] | null;

  // Journal
  journalEntries: JournalEntry[];

  // ── Actions ────────────────────────────────────────────────────────────────

  // Lab initialization
  initializeLab: (chemicals: ChemicalData[], reactions: ReactionData[]) => void;

  // Container actions
  addContainer: (container: ContainerState) => void;
  removeContainer: (id: string) => void;
  updateContainer: (id: string, updates: Partial<ContainerState>) => void;
  selectContainer: (id: string | null) => void;
  selectChemical: (id: string | null) => void;

  // Pouring actions
  startPour: (sourceId: string, targetId: string) => void;
  updatePourProgress: (progress: number) => void;
  completePour: () => void;
  cancelPour: () => void;

  // Chemical actions
  addChemicalToContainer: (containerId: string, chemicalId: string, volume: number) => void;
  removeChemicalFromContainer: (containerId: string, chemicalId: string, volume: number) => void;

  // Reaction actions
  processReaction: (containerId: string, result: ReactionResult) => void;

  // Safety actions
  togglePPE: (type: keyof PPEState) => void;
  addSafetyAlert: (alert: SafetyAlert) => void;
  clearSafetyAlerts: () => void;

  // UI actions
  toggleChemicalShelf: () => void;
  toggleInstrumentPanel: () => void;
  toggleLabJournal: () => void;
  toggleSafetyPanel: () => void;
  setCameraTarget: (target: [number, number, number] | null) => void;

  // Journal actions
  addJournalEntry: (text: string, reaction?: string) => void;

  // Drag actions
  setDragging: (isDragging: boolean, chemicalId?: string | null) => void;

  // Reset
  resetLab: () => void;
}

// ─── Default containers ───────────────────────────────────────────────────────
function createDefaultContainers(): ContainerState[] {
  const emptyMixture = {
    contents: [],
    temperature: 293.15, // ~20°C room temperature
    isReacting: false,
  };

  return [
    {
      id: 'beaker-250ml',
      type: 'beaker',
      capacity: 250,
      position: [-1.5, 0, 0],
      mixture: { ...emptyMixture },
      isHeating: false,
      isStirring: false,
      label: '250 mL Beaker',
    },
    {
      id: 'beaker-500ml',
      type: 'beaker',
      capacity: 500,
      position: [0, 0, 0],
      mixture: { ...emptyMixture },
      isHeating: false,
      isStirring: false,
      label: '500 mL Beaker',
    },
    {
      id: 'beaker-100ml',
      type: 'beaker',
      capacity: 100,
      position: [1.5, 0, 0],
      mixture: { ...emptyMixture },
      isHeating: false,
      isStirring: false,
      label: '100 mL Beaker',
    },
  ];
}

// ─── Initial state factory ────────────────────────────────────────────────────
function getInitialState() {
  return {
    containers: createDefaultContainers(),
    chemicals: [] as ChemicalData[],
    reactions: [] as ReactionData[],
    selectedContainerId: null as string | null,
    selectedChemicalId: null as string | null,
    isPouring: false,
    pourSourceId: null as string | null,
    pourTargetId: null as string | null,
    pourProgress: 0,
    isDragging: false,
    draggedChemicalId: null as string | null,

    ppeWorn: {
      goggles: false,
      gloves: false,
      labCoat: false,
      mask: false,
    } as PPEState,

    safetyAlerts: [] as SafetyAlert[],

    showChemicalShelf: true,
    showInstrumentPanel: false,
    showLabJournal: false,
    showSafetyPanel: false,
    cameraTarget: null as [number, number, number] | null,

    journalEntries: [] as JournalEntry[],
  };
}

// ─── Helper: generate unique id ───────────────────────────────────────────────
let _entryCounter = 0;
function generateEntryId(): string {
  _entryCounter += 1;
  return `journal-${Date.now()}-${_entryCounter}`;
}

// ─── Store ────────────────────────────────────────────────────────────────────
export const useLabStore = create<LabStore>()((set, get) => ({
  ...getInitialState(),

  // ── Lab initialization ───────────────────────────────────────────────────
  initializeLab: (chemicals, reactions) => {
    set({
      chemicals,
      reactions,
      containers: createDefaultContainers(),
      selectedContainerId: null,
      selectedChemicalId: null,
      isPouring: false,
      pourSourceId: null,
      pourTargetId: null,
      pourProgress: 0,
      isDragging: false,
      draggedChemicalId: null,
      safetyAlerts: [],
      journalEntries: [],
    });
  },

  // ── Container actions ────────────────────────────────────────────────────
  addContainer: (container) => {
    set((state) => ({
      containers: [...state.containers, container],
    }));
  },

  removeContainer: (id) => {
    set((state) => ({
      containers: state.containers.filter((c) => c.id !== id),
      selectedContainerId:
        state.selectedContainerId === id ? null : state.selectedContainerId,
    }));
  },

  updateContainer: (id, updates) => {
    set((state) => ({
      containers: state.containers.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      ),
    }));
  },

  selectContainer: (id) => {
    set({ selectedContainerId: id });
  },

  selectChemical: (id) => {
    set({ selectedChemicalId: id });
  },

  // ── Pouring actions ──────────────────────────────────────────────────────
  startPour: (sourceId, targetId) => {
    set({
      isPouring: true,
      pourSourceId: sourceId,
      pourTargetId: targetId,
      pourProgress: 0,
    });
  },

  updatePourProgress: (progress) => {
    set({ pourProgress: Math.max(0, Math.min(1, progress)) });
  },

  completePour: () => {
    const state = get();
    const { pourSourceId, pourTargetId, containers, chemicals } = state;

    if (!pourSourceId || !pourTargetId) {
      // Nothing to pour, just reset
      set({
        isPouring: false,
        pourSourceId: null,
        pourTargetId: null,
        pourProgress: 0,
      });
      return;
    }

    const sourceContainer = containers.find((c) => c.id === pourSourceId);
    const targetContainer = containers.find((c) => c.id === pourTargetId);

    if (!sourceContainer || !targetContainer) {
      set({
        isPouring: false,
        pourSourceId: null,
        pourTargetId: null,
        pourProgress: 0,
      });
      return;
    }

    // Calculate total volume in source
    const sourceTotalVolume = sourceContainer.mixture.contents.reduce(
      (sum, content) => sum + content.volume,
      0
    );

    if (sourceTotalVolume === 0) {
      // Source is empty, nothing to pour
      set({
        isPouring: false,
        pourSourceId: null,
        pourTargetId: null,
        pourProgress: 0,
      });
      return;
    }

    // Determine how much to pour (the entire source for a complete pour,
    // or we could make it proportional – here we transfer everything)
    const pourVolume = sourceTotalVolume;

    // Check target capacity
    const targetCurrentVolume = targetContainer.mixture.contents.reduce(
      (sum, content) => sum + content.volume,
      0
    );
    const availableSpace = targetContainer.capacity - targetCurrentVolume;
    const actualPourVolume = Math.min(pourVolume, availableSpace);
    const pourRatio = sourceTotalVolume > 0 ? actualPourVolume / sourceTotalVolume : 0;

    if (actualPourVolume <= 0) {
      // Target is full
      set({
        isPouring: false,
        pourSourceId: null,
        pourTargetId: null,
        pourProgress: 0,
      });
      return;
    }

    // Build new contents for both containers
    const newSourceContents = sourceContainer.mixture.contents.map((content) => {
      const transferredVolume = content.volume * pourRatio;
      const transferredMoles = content.moles * pourRatio;
      return {
        ...content,
        volume: Math.max(0, content.volume - transferredVolume),
        moles: Math.max(0, content.moles - transferredMoles),
      };
    }).filter((content) => content.volume > 1e-9); // Remove empty entries

    // Add transferred contents to target
    const newTargetContents = [...targetContainer.mixture.contents];
    for (const content of sourceContainer.mixture.contents) {
      const transferredVolume = content.volume * pourRatio;
      const transferredMoles = content.moles * pourRatio;

      if (transferredVolume <= 1e-9) continue;

      const existingIndex = newTargetContents.findIndex(
        (tc) => tc.chemicalId === content.chemicalId
      );

      if (existingIndex >= 0) {
        newTargetContents[existingIndex] = {
          ...newTargetContents[existingIndex],
          volume: newTargetContents[existingIndex].volume + transferredVolume,
          moles: newTargetContents[existingIndex].moles + transferredMoles,
        };
      } else {
        newTargetContents.push({
          chemicalId: content.chemicalId,
          volume: transferredVolume,
          moles: transferredMoles,
          concentration: content.concentration,
        });
      }
    }

    // Recalculate concentrations for target
    const targetTotalVolume = newTargetContents.reduce(
      (sum, c) => sum + c.volume,
      0
    );
    const targetContentsWithConcentration = newTargetContents.map((c) => ({
      ...c,
      concentration:
        targetTotalVolume > 0 ? (c.moles / (targetTotalVolume / 1000)) : 0, // mol/L
    }));

    // Recalculate concentrations for source
    const sourceTotalVolRemaining = newSourceContents.reduce(
      (sum, c) => sum + c.volume,
      0
    );
    const sourceContentsWithConcentration = newSourceContents.map((c) => ({
      ...c,
      concentration:
        sourceTotalVolRemaining > 0 ? (c.moles / (sourceTotalVolRemaining / 1000)) : 0,
    }));

    // Blend temperatures (mass-weighted average, approximate with volume)
    const sourceTemp = sourceContainer.mixture.temperature;
    const targetTemp = targetContainer.mixture.temperature;
    const blendedTargetTemp =
      targetCurrentVolume > 0
        ? (targetTemp * targetCurrentVolume + sourceTemp * actualPourVolume) /
          (targetCurrentVolume + actualPourVolume)
        : sourceTemp;

    set({
      containers: containers.map((c) => {
        if (c.id === pourSourceId) {
          return {
            ...c,
            mixture: {
              ...c.mixture,
              contents: sourceContentsWithConcentration,
              temperature: sourceTemp,
            },
          };
        }
        if (c.id === pourTargetId) {
          return {
            ...c,
            mixture: {
              ...c.mixture,
              contents: targetContentsWithConcentration,
              temperature: blendedTargetTemp,
            },
          };
        }
        return c;
      }),
      isPouring: false,
      pourSourceId: null,
      pourTargetId: null,
      pourProgress: 0,
    });
  },

  cancelPour: () => {
    set({
      isPouring: false,
      pourSourceId: null,
      pourTargetId: null,
      pourProgress: 0,
    });
  },

  // ── Chemical actions ─────────────────────────────────────────────────────
  addChemicalToContainer: (containerId, chemicalId, volume) => {
    const state = get();
    const chemical = state.chemicals.find((c) => c.id === chemicalId);
    const container = state.containers.find((c) => c.id === containerId);

    if (!chemical || !container) return;

    // Calculate moles from volume and density/molarMass
    // mass = volume (mL) * density (g/mL)
    // moles = mass / molarMass (g/mol)
    const mass = volume * chemical.density;
    const moles = mass / chemical.molarMass;

    // Check container capacity
    const currentVolume = container.mixture.contents.reduce(
      (sum, c) => sum + c.volume,
      0
    );
    const availableSpace = container.capacity - currentVolume;
    const actualVolume = Math.min(volume, availableSpace);
    const actualMass = actualVolume * chemical.density;
    const actualMoles = actualMass / chemical.molarMass;

    if (actualVolume <= 0) return;

    // Check if chemical already exists in container
    const existingIndex = container.mixture.contents.findIndex(
      (c) => c.chemicalId === chemicalId
    );

    let newContents: typeof container.mixture.contents;

    if (existingIndex >= 0) {
      // Increase volume and moles of existing entry
      newContents = container.mixture.contents.map((c, i) => {
        if (i === existingIndex) {
          const newVol = c.volume + actualVolume;
          const newMol = c.moles + actualMoles;
          return {
            ...c,
            volume: newVol,
            moles: newMol,
            concentration: newMol / (newVol / 1000), // mol/L
          };
        }
        return c;
      });
    } else {
      // Add new entry
      newContents = [
        ...container.mixture.contents,
        {
          chemicalId,
          volume: actualVolume,
          moles: actualMoles,
          concentration: actualMoles / (actualVolume / 1000), // mol/L
        },
      ];
    }

    // Recalculate all concentrations based on total volume
    const totalVolume = newContents.reduce((sum, c) => sum + c.volume, 0);
    newContents = newContents.map((c) => ({
      ...c,
      concentration: totalVolume > 0 ? c.moles / (totalVolume / 1000) : 0,
    }));

    set({
      containers: state.containers.map((c) =>
        c.id === containerId
          ? {
              ...c,
              mixture: {
                ...c.mixture,
                contents: newContents,
              },
            }
          : c
      ),
    });
  },

  removeChemicalFromContainer: (containerId, chemicalId, volume) => {
    const state = get();
    const container = state.containers.find((c) => c.id === containerId);
    if (!container) return;

    const content = container.mixture.contents.find(
      (c) => c.chemicalId === chemicalId
    );
    if (!content) return;

    // Calculate removal ratio
    const removeRatio = Math.min(volume / content.volume, 1);
    const removedMoles = content.moles * removeRatio;
    const removedVolume = content.volume * removeRatio;

    // Build new contents
    let newContents: typeof container.mixture.contents;

    if (removeRatio >= 1) {
      // Remove the entry entirely
      newContents = container.mixture.contents.filter(
        (c) => c.chemicalId !== chemicalId
      );
    } else {
      // Reduce volume and moles
      newContents = container.mixture.contents.map((c) => {
        if (c.chemicalId === chemicalId) {
          const newVol = c.volume - removedVolume;
          const newMol = c.moles - removedMoles;
          return {
            ...c,
            volume: Math.max(0, newVol),
            moles: Math.max(0, newMol),
          };
        }
        return c;
      });
    }

    // Recalculate concentrations
    const totalVolume = newContents.reduce((sum, c) => sum + c.volume, 0);
    newContents = newContents.map((c) => ({
      ...c,
      concentration: totalVolume > 0 ? c.moles / (totalVolume / 1000) : 0,
    }));

    set({
      containers: state.containers.map((c) =>
        c.id === containerId
          ? {
              ...c,
              mixture: {
                ...c.mixture,
                contents: newContents,
              },
            }
          : c
      ),
    });
  },

  // ── Reaction actions ─────────────────────────────────────────────────────
  processReaction: (containerId, result) => {
    const state = get();
    const container = state.containers.find((c) => c.id === containerId);
    if (!container) return;

    let newContents = [...container.mixture.contents];

    // Remove reactant moles
    for (const consumed of result.reactantsConsumed) {
      const idx = newContents.findIndex(
        (c) => c.chemicalId === consumed.chemicalId
      );
      if (idx >= 0) {
        const newMoles = newContents[idx].moles - consumed.moles;
        if (newMoles <= 1e-12) {
          // Remove entirely
          newContents = newContents.filter(
            (_, i) => i !== idx
          );
        } else {
          // Recalculate volume based on remaining moles
          const chemical = state.chemicals.find(
            (ch) => ch.id === consumed.chemicalId
          );
          const molarMass = chemical?.molarMass ?? 1;
          const density = chemical?.density ?? 1;
          const newMass = newMoles * molarMass;
          const newVolume = newMass / density;
          newContents[idx] = {
            ...newContents[idx],
            moles: newMoles,
            volume: newVolume,
          };
        }
      }
    }

    // Add product moles
    for (const formed of result.productsFormed) {
      const chemical = state.chemicals.find((ch) => ch.id === formed.chemicalId);
      const molarMass = chemical?.molarMass ?? 1;
      const density = chemical?.density ?? 1;

      const mass = formed.moles * molarMass;
      const volume = mass / density;

      const existingIdx = newContents.findIndex(
        (c) => c.chemicalId === formed.chemicalId
      );

      if (existingIdx >= 0) {
        newContents[existingIdx] = {
          ...newContents[existingIdx],
          moles: newContents[existingIdx].moles + formed.moles,
          volume: newContents[existingIdx].volume + volume,
        };
      } else {
        newContents.push({
          chemicalId: formed.chemicalId,
          moles: formed.moles,
          volume,
          concentration: 0, // will recalculate below
        });
      }
    }

    // Recalculate all concentrations
    const totalVolume = newContents.reduce((sum, c) => sum + c.volume, 0);
    newContents = newContents.map((c) => ({
      ...c,
      concentration: totalVolume > 0 ? c.moles / (totalVolume / 1000) : 0,
    }));

    // Update temperature
    const newTemperature = container.mixture.temperature + result.temperatureChange;

    // Update pH if applicable
    let newPH = container.mixture.pH;
    if (result.pHChange !== undefined && newPH !== undefined) {
      newPH = Math.max(0, Math.min(14, newPH + result.pHChange));
    }

    set({
      containers: state.containers.map((c) =>
        c.id === containerId
          ? {
              ...c,
              mixture: {
                ...c.mixture,
                contents: newContents,
                temperature: newTemperature,
                pH: newPH,
                color: result.colorChange ?? c.mixture.color,
                isReacting: !result.isComplete,
                reactionProgress: result.isComplete ? undefined : 0,
                gasProduced: result.gasProduced ?? c.mixture.gasProduced,
                precipitate: result.precipitateFormed ?? c.mixture.precipitate,
              },
            }
          : c
      ),
    });

    // Log reaction to journal
    if (result.reactionId) {
      const reaction = state.reactions.find((r) => r.id === result.reactionId);
      get().addJournalEntry(
        `Reaction ${result.isComplete ? 'completed' : 'in progress'}: ${reaction?.name ?? result.reactionId}`,
        result.reactionId
      );
    }
  },

  // ── Safety actions ───────────────────────────────────────────────────────
  togglePPE: (type) => {
    set((state) => ({
      ppeWorn: {
        ...state.ppeWorn,
        [type]: !state.ppeWorn[type],
      },
    }));
  },

  addSafetyAlert: (alert) => {
    set((state) => ({
      safetyAlerts: [...state.safetyAlerts, alert],
    }));
  },

  clearSafetyAlerts: () => {
    set({ safetyAlerts: [] });
  },

  // ── UI actions ───────────────────────────────────────────────────────────
  toggleChemicalShelf: () => {
    set((state) => ({ showChemicalShelf: !state.showChemicalShelf }));
  },

  toggleInstrumentPanel: () => {
    set((state) => ({ showInstrumentPanel: !state.showInstrumentPanel }));
  },

  toggleLabJournal: () => {
    set((state) => ({ showLabJournal: !state.showLabJournal }));
  },

  toggleSafetyPanel: () => {
    set((state) => ({ showSafetyPanel: !state.showSafetyPanel }));
  },

  setCameraTarget: (target) => {
    set({ cameraTarget: target });
  },

  // ── Journal actions ──────────────────────────────────────────────────────
  addJournalEntry: (text, reaction) => {
    const entry: JournalEntry = {
      id: generateEntryId(),
      timestamp: Date.now(),
      text,
      reaction,
    };
    set((state) => ({
      journalEntries: [...state.journalEntries, entry],
    }));
  },

  // ── Drag actions ─────────────────────────────────────────────────────────
  setDragging: (isDragging, chemicalId) => {
    set({
      isDragging,
      draggedChemicalId: chemicalId ?? null,
    });
  },

  // ── Reset ────────────────────────────────────────────────────────────────
  resetLab: () => {
    set(getInitialState());
  },
}));
