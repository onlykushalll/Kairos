/**
 * Chemistry Engine Type Definitions
 * The Molecular Sandbox — 3D Chemistry Simulator
 *
 * These types align with the Prisma schema models (Chemical, Reaction, etc.)
 * but use native TypeScript types for JSON fields that Prisma stores as strings.
 */

// ---------------------------------------------------------------------------
// Chemical Data
// ---------------------------------------------------------------------------

/**
 * Represents a chemical substance. Mirrors the Prisma `Chemical` model
 * but with hazards as `string[]` and solubility as `Record<string, number>`
 * instead of JSON-encoded strings.
 */
export interface ChemicalData {
  id: string;
  name: string;
  formula: string;
  molarMass: number; // g/mol
  density: number; // g/mL
  specificHeatCapacity: number; // J/(g·K), default 4.18 (water)
  surfaceTension: number; // N/m, default 0.072 (water)
  vaporPressure: number; // kPa at 25 °C
  boilingPoint: number; // °C
  meltingPoint: number; // °C
  hexColor: string; // e.g. "#4488ff"
  stateAtSTP: "solid" | "liquid" | "gas";
  hazards: string[]; // GHS hazard codes, e.g. ["H314", "H290"]
  /** Map of chemicalId → solubility in g/100 mL */
  solubility: Record<string, number>;
  refractiveIndex: number; // dimensionless, default 1.33 (water)
  viscosity: number; // mPa·s, default 1.0 (water)
  category:
    | "reagent"
    | "acid"
    | "base"
    | "salt"
    | "organic"
    | "indicator"
    | "solvent";
  description: string;
}

// ---------------------------------------------------------------------------
// Container
// ---------------------------------------------------------------------------

/** A single chemical present inside a container. */
export interface ContainerContent {
  chemicalId: string;
  volume: number; // mL
  moles: number; // mol
}

/** Types of glassware available in the simulation. */
export type ContainerType =
  | "beaker"
  | "flask"
  | "test_tube"
  | "erlenmeyer"
  | "graduated_cylinder";

/** Full state of a container on the lab bench. */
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

/** A participant (reactant or product) in a chemical reaction. */
export interface ReactionParticipant {
  chemicalId: string;
  coefficient: number;
  isLimiting?: boolean;
}

/** Reaction types supported by the engine. */
export type ReactionType =
  | "synthesis"
  | "decomposition"
  | "single_replacement"
  | "double_replacement"
  | "combustion"
  | "acid_base"
  | "redox"
  | "precipitation";

/**
 * Conditions under which a reaction may occur.
 * Stored as a structured object (vs. the Prisma JSON string).
 */
export interface ReactionConditions {
  catalyst?: string;
  minTemperature?: number; // °C
  maxTemperature?: number; // °C
  minPressure?: number; // kPa
  aqueous?: boolean; // reaction requires aqueous environment
}

/** Represents a balanced chemical reaction. */
export interface ReactionData {
  id: string;
  name: string;
  equation: string; // human-readable balanced equation, e.g. "2HCl + NaOH → NaCl + H₂O"
  deltaH: number; // kJ/mol (negative = exothermic)
  reactionType: ReactionType;
  isReversible: boolean;
  conditions: ReactionConditions;
  description: string;
  reactants: ReactionParticipant[];
  products: ReactionParticipant[];
}

// ---------------------------------------------------------------------------
// Reaction Result
// ---------------------------------------------------------------------------

/** Product produced by a completed reaction. */
export interface ReactionProduct {
  chemicalId: string;
  moles: number;
}

/** The outcome of executing a reaction inside a container. */
export interface ReactionResult {
  reaction: ReactionData;
  molesReacted: number; // total moles of limiting reagent consumed
  limitingReagent: string; // chemicalId of limiting reagent
  temperatureChange: number; // ΔT in °C
  productsProduced: ReactionProduct[];
  heatReleased: number; // kJ (positive = heat released to surroundings)
  isComplete: boolean; // true if at least one reactant was fully consumed
}

// ---------------------------------------------------------------------------
// Mixture State
// ---------------------------------------------------------------------------

/** Computed physical / chemical state of a mixture inside a container. */
export interface MixtureState {
  contents: ContainerContent[];
  temperature: number; // °C
  pressure: number; // kPa
  volume: number; // mL
  pH?: number;
  isHomogeneous: boolean;
  hasPrecipitate: boolean;
  precipitateChemicalId?: string;
  gasEvolved: boolean;
  gasChemicalId?: string;
  colorHex: string; // blended colour, e.g. "#aabb22"
  opacity: number; // 0–1
}

// ---------------------------------------------------------------------------
// Precipitation Check Result
// ---------------------------------------------------------------------------

/** Result of checking whether precipitation will occur. */
export interface PrecipitationResult {
  willPrecipitate: boolean;
  chemicalId?: string; // the chemical that would precipitate
}

// ---------------------------------------------------------------------------
// Known pH constants for common acids / bases
// ---------------------------------------------------------------------------

/**
 * Simple lookup used by `estimatePH`.
 * Maps common chemical formulae to their approximate pKa / pKb.
 * For strong acids/bases the dissociation constant is effectively 0,
 * represented here as a very low pKa (full dissociation assumed).
 */
export const ACID_PKA: Record<string, number> = {
  // Strong acids (assume full dissociation — pKa ≪ 0)
  HCl: -7,
  HBr: -9,
  HI: -10,
  HNO3: -1.4,
  H2SO4: -3,
  HClO4: -10,

  // Weak acids
  CH3COOH: 4.76,
  H2CO3: 6.35,
  H3PO4: 2.16,
  HF: 3.17,
  H2S: 7.0,
  HCN: 9.21,
};

export const BASE_PKB: Record<string, number> = {
  // Strong bases (assume full dissociation)
  NaOH: -1.7,
  KOH: -1.7,
  CaOH2: -1.7, // Ca(OH)₂
  BaOH2: -1.7,

  // Weak bases
  NH3: 4.75,
  Na2CO3: 3.67,
  NaHCO3: 7.2,
};

/**
 * Simplified solubility product constants (Ksp) for common salts.
 * Used by `checkPrecipitation`.
 */
export const KSP_VALUES: Record<string, number> = {
  AgCl: 1.77e-10,
  AgBr: 5.35e-13,
  AgI: 8.52e-17,
  BaSO4: 1.08e-10,
  CaCO3: 3.36e-9,
  CuS: 6.0e-37,
  FeS: 6.0e-19,
  MgOH2: 5.61e-12, // Mg(OH)₂
  PbCl2: 1.7e-5, // PbCl₂
  PbI2: 9.8e-9, // PbI₂
  PbSO4: 2.53e-8,
  ZnS: 2.0e-25,
};
