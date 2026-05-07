/**
 * StoichiometryEngine — core chemistry simulation logic
 *
 * Provides:
 *  - findReaction: determines if a set of container contents can undergo a known reaction
 *  - calculateReaction: computes moles consumed/produced, limiting reagent, heat, etc.
 *  - calculateMixture: computes physical properties of a mixture (density, pH estimate, etc.)
 */

// ── Type definitions ────────────────────────────────────────────────

export interface ChemicalData {
  id: string;
  name: string;
  formula: string;
  molarMass: number;
  density: number;
  specificHeatCapacity: number;
  surfaceTension: number;
  vaporPressure: number;
  boilingPoint: number;
  meltingPoint: number;
  hexColor: string;
  stateAtSTP: string;
  hazards: string;
  solubility: string;
  refractiveIndex: number;
  viscosity: number;
  category: string;
  description: string;
}

export interface ReactantData {
  chemicalId: string;
  coefficient: number;
  isLimiting: boolean;
  chemical: ChemicalData;
}

export interface ProductData {
  chemicalId: string;
  coefficient: number;
  chemical: ChemicalData;
}

export interface ReactionData {
  id: string;
  name: string;
  equation: string;
  deltaH: number;
  reactionType: string;
  isReversible: boolean;
  conditions: string;
  description: string;
  reactants: ReactantData[];
  products: ProductData[];
}

export interface ContentEntry {
  chemicalId: string;
  volume: number;   // mL
  moles: number;
  concentration?: number; // mol/L (optional)
}

export interface ReactionResult {
  reactionId: string;
  reactionName: string;
  equation: string;
  reactionType: string;
  deltaH: number;           // kJ total
  isReversible: boolean;
  limitingReagent: string;  // chemicalId of limiting reagent
  reactantsConsumed: Array<{
    chemicalId: string;
    name: string;
    molesConsumed: number;
    molesRemaining: number;
  }>;
  productsFormed: Array<{
    chemicalId: string;
    name: string;
    molesProduced: number;
    volumeProduced: number; // mL
  }>;
  heatReleased: number;     // kJ (positive = exothermic)
  temperatureChange: number; // °C
  newTemperature: number;   // °C
}

export interface MixtureProperties {
  totalVolume: number;      // mL
  totalMass: number;        // g
  averageDensity: number;   // g/mL
  averageSpecificHeat: number; // J/(g·K)
  averageViscosity: number; // mPa·s
  averageRefractiveIndex: number;
  averageSurfaceTension: number; // N/m
  temperature: number;      // °C
  pressure: number;         // kPa
  composition: Array<{
    chemicalId: string;
    name: string;
    formula: string;
    moles: number;
    mass: number;
    volume: number;
    moleFraction: number;
    massFraction: number;
    volumeFraction: number;
  }>;
}

// ── Engine ──────────────────────────────────────────────────────────

export class StoichiometryEngine {
  private chemicals: Map<string, ChemicalData>;
  private reactions: ReactionData[];

  constructor(chemicals: ChemicalData[], reactions: ReactionData[]) {
    this.chemicals = new Map(chemicals.map((c) => [c.id, c]));
    this.reactions = reactions;
  }

  /**
   * Find a matching reaction for the given container contents.
   * A reaction matches when ALL of its reactants are present in the contents.
   * Returns the first matching reaction, or null.
   */
  findReaction(contents: ContentEntry[]): ReactionData | null {
    const presentIds = new Set(contents.map((c) => c.chemicalId));

    for (const reaction of this.reactions) {
      const requiredIds = reaction.reactants.map((r) => r.chemicalId);
      const allPresent = requiredIds.every((id) => presentIds.has(id));
      if (allPresent) {
        // Also check that there are enough moles (> 0) of each reactant
        const hasMoles = reaction.reactants.every((r) => {
          const entry = contents.find((c) => c.chemicalId === r.chemicalId);
          return entry && entry.moles > 0;
        });
        if (hasMoles) {
          return reaction;
        }
      }
    }
    return null;
  }

  /**
   * Calculate the result of a reaction given the container contents.
   * Determines limiting reagent, moles consumed/produced, heat, and temperature change.
   */
  calculateReaction(
    reaction: ReactionData,
    contents: ContentEntry[],
    containerVolume: number = 250, // mL
  ): ReactionResult {
    // Determine limiting reagent
    let limitingReagent = '';
    let maxReactionMoles = Infinity;

    for (const reactant of reaction.reactants) {
      const entry = contents.find((c) => c.chemicalId === reactant.chemicalId);
      if (!entry || entry.moles <= 0) {
        // This reactant is completely consumed — it's the limiting reagent
        limitingReagent = reactant.chemicalId;
        maxReactionMoles = 0;
        break;
      }
      const possibleMoles = entry.moles / reactant.coefficient;
      if (possibleMoles < maxReactionMoles) {
        maxReactionMoles = possibleMoles;
        limitingReagent = reactant.chemicalId;
      }
    }

    // Clamp to positive
    maxReactionMoles = Math.max(0, maxReactionMoles);

    // Calculate consumed reactants
    const reactantsConsumed = reaction.reactants.map((r) => {
      const entry = contents.find((c) => c.chemicalId === r.chemicalId)!;
      const chemical = this.chemicals.get(r.chemicalId);
      const molesConsumed = maxReactionMoles * r.coefficient;
      return {
        chemicalId: r.chemicalId,
        name: chemical?.name ?? 'Unknown',
        molesConsumed: Math.min(molesConsumed, entry.moles),
        molesRemaining: Math.max(0, entry.moles - molesConsumed),
      };
    });

    // Calculate produced products
    const productsFormed = reaction.products.map((p) => {
      const chemical = this.chemicals.get(p.chemicalId);
      const molesProduced = maxReactionMoles * p.coefficient;
      const massProduced = molesProduced * (chemical?.molarMass ?? 1);
      const density = chemical?.density ?? 1;
      const volumeProduced = massProduced / density;
      return {
        chemicalId: p.chemicalId,
        name: chemical?.name ?? 'Unknown',
        molesProduced,
        volumeProduced,
      };
    });

    // Calculate heat
    const heatReleased = -reaction.deltaH * maxReactionMoles; // positive = exothermic

    // Calculate temperature change
    // Use total mass of remaining mixture and average specific heat
    let totalMass = 0;
    let totalHeatCapacity = 0;
    for (const entry of contents) {
      const chemical = this.chemicals.get(entry.chemicalId);
      const mass = entry.moles * (chemical?.molarMass ?? 1);
      totalMass += mass;
      totalHeatCapacity += mass * (chemical?.specificHeatCapacity ?? 4.18);
    }
    const temperatureChange =
      totalHeatCapacity > 0 ? (heatReleased * 1000) / totalHeatCapacity : 0; // convert kJ to J
    const newTemperature = 25 + temperatureChange;

    return {
      reactionId: reaction.id,
      reactionName: reaction.name,
      equation: reaction.equation,
      reactionType: reaction.reactionType,
      deltaH: reaction.deltaH * maxReactionMoles,
      isReversible: reaction.isReversible,
      limitingReagent,
      reactantsConsumed,
      productsFormed,
      heatReleased,
      temperatureChange,
      newTemperature,
    };
  }

  /**
   * Calculate the physical properties of a mixture of chemicals.
   */
  calculateMixture(
    contents: ContentEntry[],
    temperature: number = 25,
    containerVolume: number = 250,
  ): MixtureProperties {
    let totalMass = 0;
    let totalMoles = 0;
    let totalVolume = 0;
    let weightedSpecificHeat = 0;
    let weightedViscosity = 0;
    let weightedRefractiveIndex = 0;
    let weightedSurfaceTension = 0;

    const composition: MixtureProperties['composition'] = [];

    for (const entry of contents) {
      const chemical = this.chemicals.get(entry.chemicalId);
      if (!chemical) continue;

      const mass = entry.moles * chemical.molarMass;
      const volume = entry.volume > 0 ? entry.volume : mass / chemical.density;

      totalMass += mass;
      totalMoles += entry.moles;
      totalVolume += volume;

      weightedSpecificHeat += mass * chemical.specificHeatCapacity;
      weightedViscosity += entry.moles * chemical.viscosity;
      weightedRefractiveIndex += entry.moles * chemical.refractiveIndex;
      weightedSurfaceTension += entry.moles * chemical.surfaceTension;

      composition.push({
        chemicalId: entry.chemicalId,
        name: chemical.name,
        formula: chemical.formula,
        moles: entry.moles,
        mass,
        volume,
        moleFraction: 0, // calculated below
        massFraction: 0,
        volumeFraction: 0,
      });
    }

    // Calculate fractions
    for (const comp of composition) {
      comp.moleFraction = totalMoles > 0 ? comp.moles / totalMoles : 0;
      comp.massFraction = totalMass > 0 ? comp.mass / totalMass : 0;
      comp.volumeFraction = totalVolume > 0 ? comp.volume / totalVolume : 0;
    }

    const avgDensity = totalVolume > 0 ? totalMass / totalVolume : 0;
    const avgSpecificHeat = totalMass > 0 ? weightedSpecificHeat / totalMass : 4.18;
    const avgViscosity = totalMoles > 0 ? weightedViscosity / totalMoles : 1;
    const avgRefractiveIndex = totalMoles > 0 ? weightedRefractiveIndex / totalMoles : 1.33;
    const avgSurfaceTension = totalMoles > 0 ? weightedSurfaceTension / totalMoles : 0.072;

    return {
      totalVolume: Math.min(totalVolume, containerVolume),
      totalMass,
      averageDensity: avgDensity,
      averageSpecificHeat: avgSpecificHeat,
      averageViscosity: avgViscosity,
      averageRefractiveIndex: avgRefractiveIndex,
      averageSurfaceTension: avgSurfaceTension,
      temperature,
      pressure: 101.325,
      composition,
    };
  }
}
