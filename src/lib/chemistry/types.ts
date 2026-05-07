/**
 * Chemistry Engine Type Definitions
 * The Molecular Sandbox — 3D Chemistry Simulator
 */

// ---------------------------------------------------------------------------
// Chemical Data
// ---------------------------------------------------------------------------

export interface ChemicalData {
  id: string;
  name: string;
  formula: string;
  molarMass: number; // g/mol
  density: number; // g/mL
  specificHeatCapacity: number; // J/(g·K)
  surfaceTension: number; // N/m
  vaporPressure: number; // kPa at 25 °C
  boilingPoint: number; // °C
  meltingPoint: number; // °C
  hexColor: string;
  stateAtSTP: "solid" | "liquid" | "gas";
  hazards: string[];
  solubility: Record<string, number>;
  refractiveIndex: number;
  viscosity: number;
  category: "reagent" | "acid" | "base" | "salt" | "organic" | "indicator" | "solvent";
  description: string;
}

// ---------------------------------------------------------------------------
// Container
// ---------------------------------------------------------------------------

export interface ContainerContent {
  chemicalId: string;
  volume: number; // mL
  moles: number; // mol
}

export type ContainerType = "beaker" | "flask" | "test_tube" | "erlenmeyer" | "graduated_cylinder";

export interface ContainerState {
  id: string;
  type: ContainerType;
  position: [number, number, number];
  rotation: [number, number, number];
  capacity: number; // mL
  contents: ContainerContent[];
  temperature: number; // °C
  pressure: number; // kPa
  isHeating: boolean;
  isBroken: boolean;
}

// ---------------------------------------------------------------------------
// Reaction
// ---------------------------------------------------------------------------

export interface ReactionParticipant {
  chemicalId: string;
  coefficient: number;
}

export type ReactionType = "synthesis" | "decomposition" | "single_replacement" | "double_replacement" | "combustion" | "acid_base" | "redox" | "precipitation";

export interface ReactionConditions {
  minTemperature?: number;
}

export interface ReactionData {
  id: string;
  name: string;
  equation: string;
  deltaH: number; // kJ/mol
  reactionType: ReactionType;
  isReversible: boolean;
  conditions: ReactionConditions;
  description: string;
  reactants: ReactionParticipant[];
  products: ReactionParticipant[];
}

// ---------------------------------------------------------------------------
// Results
// ---------------------------------------------------------------------------

export interface ReactionProduct {
  chemicalId: string;
  moles: number;
}

export interface ReactionResult {
  reaction: ReactionData;
  molesReacted: number;
  limitingReagent: string;
  temperatureChange: number;
  productsProduced: ReactionProduct[];
  heatReleased: number;
  isComplete: boolean;
}

export interface MixtureState {
  contents: ContainerContent[];
  temperature: number;
  pressure: number;
  volume: number;
  pH?: number;
  isHomogeneous: boolean;
  hasPrecipitate: boolean;
  gasEvolved: boolean;
  gasChemicalId?: string;
  colorHex: string;
  opacity: number;
}

// ---------------------------------------------------------------------------
// Constants for Engine
// ---------------------------------------------------------------------------

export const ACID_PKA: Record<string, number> = {
  HCl: -7,
  HBr: -9,
  HI: -10,
  HNO3: -1.4,
  H2SO4: -3,
  CH3COOH: 4.76,
  H2CO3: 6.35,
  H3PO4: 2.16,
};

export const BASE_PKB: Record<string, number> = {
  NaOH: -1.7,
  KOH: -1.7,
  NH3: 4.75,
};
