/**
 * StoichiometryEngine — Production-Grade Chemistry Simulation Engine
 * The Molecular Sandbox — ARCHITECTURE MASTERCLASS EDITION
 *
 * This engine handles:
 * 1. Stoichiometric Reaction Solving (Limiting Reagents, Yield)
 * 2. Thermodynamics (Enthalpy, Heat Capacity, Temperature Deltas)
 * 3. Phase State Changes (Boiling, Gas Evolution)
 * 4. Ideal Gas Law Pressure Calculations (PV = nRT)
 */

import {
  ChemicalData,
  ReactionData,
  ContainerContent,
  ReactionResult,
  MixtureState,
  ReactionProduct,
  ACID_PKA,
  BASE_PKB,
} from "./types";
import * as MixtureUtils from "./mixture";

// Constants
const R_IDEAL_GAS = 8.314462618; // J/(mol·K)
const ROOM_TEMP_K = 298.15; // 25°C in Kelvin
const STANDARD_PRESSURE_KPA = 101.325;

export class StoichiometryEngine {
  private chemicals: Map<string, ChemicalData>;
  private reactions: ReactionData[];

  constructor(chemicals: ChemicalData[], reactions: ReactionData[]) {
    this.chemicals = new Map(chemicals.map((c) => [c.id, c]));
    this.reactions = reactions;
  }

  /**
   * Find a matching reaction for the given container contents.
   * Adheres to activation energy (minimum temperature) conditions.
   */
  public findReaction(contents: ContainerContent[], temperature: number): ReactionData | null {
    if (contents.length === 0) return null;

    const presentIds = new Set(
      contents.filter((c) => c.moles > 0.000001).map((c) => c.chemicalId)
    );

    for (const reaction of this.reactions) {
      const requiredIds = reaction.reactants.map((r) => r.chemicalId);
      const allPresent = requiredIds.every((id) => presentIds.has(id));

      if (allPresent) {
        const { minTemperature } = reaction.conditions;
        if (minTemperature !== undefined && temperature < minTemperature) continue;

        // Also check if there's enough moles to sustain the stoichiometry
        const hasEnough = reaction.reactants.every(r => {
           const entry = contents.find(c => c.chemicalId === r.chemicalId);
           return entry && entry.moles >= 0.000001;
        });

        if (hasEnough) return reaction;
      }
    }
    return null;
  }

  /**
   * Calculate the result of a specific reaction.
   * Calculates limiting reagent and enthalpy-driven temperature change.
   */
  public calculateReaction(
    reaction: ReactionData,
    contents: ContainerContent[],
    currentTemperature: number
  ): ReactionResult {
    // 1. Identify Limiting Reagent
    let limitingReagent = "";
    let molesReacted = Infinity;

    for (const reactant of reaction.reactants) {
      const entry = contents.find((c) => c.chemicalId === reactant.chemicalId);
      if (!entry) {
        molesReacted = 0;
        limitingReagent = reactant.chemicalId;
        break;
      }
      const possibleReactionMoles = entry.moles / reactant.coefficient;
      if (possibleReactionMoles < molesReacted) {
        molesReacted = possibleReactionMoles;
        limitingReagent = reactant.chemicalId;
      }
    }

    if (molesReacted === Infinity || molesReacted < 0) molesReacted = 0;

    // 2. Products Formed
    const productsProduced: ReactionProduct[] = reaction.products.map((p) => ({
      chemicalId: p.chemicalId,
      moles: molesReacted * p.coefficient,
    }));

    // 3. Thermodynamics (Q = n * ΔH)
    const heatReleased = -reaction.deltaH * molesReacted; // kJ

    // 4. Temperature Change (ΔT = Q / (m * c))
    const totalMass = MixtureUtils.calculateTotalMass(contents, this.chemicals);
    const avgSpecificHeat = MixtureUtils.calculateAverageSpecificHeat(contents, this.chemicals);

    const temperatureChange = totalMass > 0
      ? (heatReleased * 1000) / (totalMass * avgSpecificHeat)
      : 0;

    return {
      reaction,
      molesReacted,
      limitingReagent,
      temperatureChange,
      productsProduced,
      heatReleased,
      isComplete: molesReacted > 0,
    };
  }

  /**
   * Generates a complete MixtureState from a container's contents.
   * Handles multi-step reactions, phase changes, and pressure.
   */
  public getMixtureState(
    initialContents: ContainerContent[],
    initialTemperature: number,
    containerVolumeML: number,
    isSealed: boolean = false
  ): MixtureState {
    let contents = [...initialContents.map((c) => ({ ...c }))];
    let temperature = initialTemperature;

    // 1. Step-wise Reaction Solver
    let iterations = 0;
    const MAX_ITERATIONS = 5;
    while (iterations < MAX_ITERATIONS) {
      const reaction = this.findReaction(contents, temperature);
      if (!reaction) break;

      const result = this.calculateReaction(reaction, contents, temperature);
      if (!result.isComplete) break;

      // Update reactant amounts
      for (const reactant of reaction.reactants) {
        const entry = contents.find((c) => c.chemicalId === reactant.chemicalId)!;
        entry.moles = Math.max(0, entry.moles - result.molesReacted * reactant.coefficient);
        const chem = this.chemicals.get(reactant.chemicalId);
        if (chem) entry.volume = (entry.moles * chem.molarMass) / chem.density;
      }

      // Update product amounts
      for (const product of result.productsProduced) {
        let entry = contents.find((c) => c.chemicalId === product.chemicalId);
        if (!entry) {
          entry = { chemicalId: product.chemicalId, moles: 0, volume: 0 };
          contents.push(entry);
        }
        entry.moles += product.moles;
        const chem = this.chemicals.get(product.chemicalId);
        if (chem) entry.volume = (entry.moles * chem.molarMass) / chem.density;
      }

      contents = contents.filter((c) => c.moles > 0.000001);
      temperature += result.temperatureChange;
      iterations++;
    }

    // 2. Physical Property Calculations
    const liquidVolume = contents.reduce((sum, c) => {
      const chem = this.chemicals.get(c.chemicalId);
      return (chem && chem.stateAtSTP !== 'gas' && temperature <= chem.boilingPoint)
        ? sum + c.volume
        : sum;
    }, 0);

    const { hex: colorHex, opacity } = MixtureUtils.mixHexColors(
      contents.map((c) => ({
        hex: this.chemicals.get(c.chemicalId)?.hexColor || "#ffffff",
        moles: c.moles,
      }))
    );

    // 3. Phase Change & Pressure (Ideal Gas Law: PV = nRT)
    let totalGasMoles = 0;
    let gasChemicalId: string | undefined;

    contents.forEach(c => {
      const chem = this.chemicals.get(c.chemicalId);
      if (chem && (chem.stateAtSTP === 'gas' || temperature > chem.boilingPoint)) {
        totalGasMoles += c.moles;
        if (!gasChemicalId) gasChemicalId = c.chemicalId;
      }
    });

    // P = nRT / V
    // V_gas = containerVolume - liquidVolume
    const gasVolumeL = Math.max(0.001, (containerVolumeML - liquidVolume) / 1000);
    const temperatureK = temperature + 273.15;

    let pressure = STANDARD_PRESSURE_KPA;
    if (isSealed && totalGasMoles > 0) {
        // P (Pa) = n * R * T / V(m^3)
        // P (kPa) = n * R * T / V(L)
        pressure = (totalGasMoles * R_IDEAL_GAS * temperatureK) / gasVolumeL;
    }

    const isHomogeneous = MixtureUtils.isHomogeneous(contents, this.chemicals);

    return {
      contents,
      temperature,
      pressure,
      volume: liquidVolume,
      pH: this.estimatePH(contents),
      isHomogeneous,
      hasPrecipitate: !isHomogeneous,
      gasEvolved: totalGasMoles > 0,
      gasChemicalId,
      colorHex,
      opacity,
    };
  }

  /**
   * Estimates pH based on Acid/Base dissociation constants.
   */
  private estimatePH(contents: ContainerContent[]): number {
    let totalHPlus = 0;
    let totalOHMinus = 0;

    const totalVolumeL = contents.reduce((s, c) => s + c.volume, 0) / 1000;
    if (totalVolumeL <= 0) return 7;

    for (const c of contents) {
      const chem = this.chemicals.get(c.chemicalId);
      if (!chem) continue;

      const molarity = c.moles / totalVolumeL;

      if (ACID_PKA[chem.formula] !== undefined) {
        const pKa = ACID_PKA[chem.formula];
        if (pKa < 0) {
          totalHPlus += c.moles;
        } else {
          const Ka = Math.pow(10, -pKa);
          // Quadratic: x^2 + Ka*x - Ka*C = 0 => x = (-Ka + sqrt(Ka^2 + 4*Ka*C)) / 2
          const hPlus = (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * molarity)) / 2;
          totalHPlus += hPlus * totalVolumeL;
        }
      } else if (BASE_PKB[chem.formula] !== undefined) {
        const pKb = BASE_PKB[chem.formula];
        if (pKb < 0) {
          totalOHMinus += c.moles;
        } else {
          const Kb = Math.pow(10, -pKb);
          const ohMinus = (-Kb + Math.sqrt(Kb * Kb + 4 * Kb * molarity)) / 2;
          totalOHMinus += ohMinus * totalVolumeL;
        }
      }
    }

    const netH = totalHPlus - totalOHMinus;
    if (netH > 0) {
      return Math.max(0, -Math.log10(netH / totalVolumeL));
    } else if (netH < 0) {
      return Math.min(14, 14 + Math.log10((-netH) / totalVolumeL));
    }

    return 7;
  }
}
