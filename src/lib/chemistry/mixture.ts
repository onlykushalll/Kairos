/**
 * Mixture Calculation Utilities
 * The Molecular Sandbox — 3D Chemistry Simulator
 *
 * Pure, well-typed functions for computing physical properties of chemical
 * mixtures. No external dependencies — only the type definitions from
 * `./types`.
 */

import type { ChemicalData, ContainerContent } from "./types";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Convert a hex colour string (#RRGGBB) to an [r, g, b] tuple (0–255).
 */
function hexToRgb(hex: string): [number, number, number] {
  const cleaned = hex.replace(/^#/, "");
  const num = parseInt(cleaned, 16);
  return [(num >> 16) & 0xff, (num >> 8) & 0xff, num & 0xff];
}

/**
 * Convert an [r, g, b] tuple (0–255) back to a hex string (#RRGGBB).
 */
function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    "#" +
    [r, g, b]
      .map(clamp)
      .map((c) => c.toString(16).padStart(2, "0"))
      .join("")
  );
}

// ---------------------------------------------------------------------------
// Mass
// ---------------------------------------------------------------------------

/**
 * Calculate the total mass (g) of all contents in a container.
 * m = n × M for each component, summed.
 */
export function calculateTotalMass(
  contents: ContainerContent[],
  chemicals: Map<string, ChemicalData>
): number {
  return contents.reduce((total, c) => {
    const chem = chemicals.get(c.chemicalId);
    if (!chem) return total;
    return total + c.moles * chem.molarMass;
  }, 0);
}

// ---------------------------------------------------------------------------
// Specific Heat
// ---------------------------------------------------------------------------

/**
 * Calculate the mass-weighted average specific heat capacity (J/(g·K)).
 * If the container is empty, returns water's value (4.18) as a sensible default.
 */
export function calculateAverageSpecificHeat(
  contents: ContainerContent[],
  chemicals: Map<string, ChemicalData>
): number {
  let totalMass = 0;
  let weightedSum = 0;

  for (const c of contents) {
    const chem = chemicals.get(c.chemicalId);
    if (!chem) continue;
    const mass = c.moles * chem.molarMass;
    totalMass += mass;
    weightedSum += mass * chem.specificHeatCapacity;
  }

  if (totalMass === 0) return 4.18; // default to water
  return weightedSum / totalMass;
}

// ---------------------------------------------------------------------------
// Density
// ---------------------------------------------------------------------------

/**
 * Calculate the effective density of the mixture (g/mL).
 * Returns total mass / total volume.  If volume is 0, returns 1.0.
 */
export function calculateDensity(
  contents: ContainerContent[],
  chemicals: Map<string, ChemicalData>
): number {
  const totalMass = calculateTotalMass(contents, chemicals);
  const totalVolume = contents.reduce((sum, c) => sum + c.volume, 0);
  if (totalVolume === 0) return 1.0;
  return totalMass / totalVolume;
}

// ---------------------------------------------------------------------------
// Homogeneity
// ---------------------------------------------------------------------------

/**
 * Determine if a mixture is homogeneous (all components are miscible).
 *
 * A mixture is considered homogeneous if every pair of liquid/solvent
 * components is mutually soluble. Solids that dissolve (solubility > 0)
 * are treated as miscible. Gases are always miscible with each other.
 * An immiscible liquid pair or an insoluble solid makes it heterogeneous.
 */
export function isHomogeneous(
  contents: ContainerContent[],
  chemicals: Map<string, ChemicalData>
): boolean {
  if (contents.length <= 1) return true;

  const liquidsAndSolvents = contents.filter((c) => {
    const chem = chemicals.get(c.chemicalId);
    return (
      chem &&
      (chem.stateAtSTP === "liquid" || chem.category === "solvent")
    );
  });

  // Check every pair of liquids/solvents for miscibility
  for (let i = 0; i < liquidsAndSolvents.length; i++) {
    for (let j = i + 1; j < liquidsAndSolvents.length; j++) {
      const chemA = chemicals.get(liquidsAndSolvents[i].chemicalId);
      const chemB = chemicals.get(liquidsAndSolvents[j].chemicalId);
      if (!chemA || !chemB) continue;

      // Check mutual solubility — each must list the other with solubility > 0
      const aInB = chemB.solubility[chemA.id] ?? 0;
      const bInA = chemA.solubility[chemB.id] ?? 0;

      // If both are liquids and neither lists the other as soluble, they're immiscible
      if (aInB === 0 && bInA === 0) {
        // Exception: water-like solvents — if both are polar (category solvent),
        // assume miscible unless explicitly noted as immiscible (negative value)
        if (chemA.category === "solvent" && chemB.category === "solvent") {
          continue;
        }
        return false;
      }
    }
  }

  // Check solids — an insoluble solid in a liquid makes it heterogeneous only
  // if it doesn't dissolve at all (but a suspension is still considered
  // heterogeneous for our purposes)
  for (const c of contents) {
    const chem = chemicals.get(c.chemicalId);
    if (!chem || chem.stateAtSTP !== "solid") continue;

    // Check if any liquid in the container can dissolve this solid
    const hasSolvent = liquidsAndSolvents.some((l) => {
      const liquid = chemicals.get(l.chemicalId);
      if (!liquid) return false;
      const solubility = liquid.solubility[chem.id] ?? chem.solubility[liquid.id] ?? 0;
      return solubility > 0;
    });

    if (!hasSolvent && liquidsAndSolvents.length > 0) {
      return false; // undissolved solid → heterogeneous
    }
  }

  return true;
}

// ---------------------------------------------------------------------------
// Vapor Pressure (Raoult's Law)
// ---------------------------------------------------------------------------

/**
 * Calculate the total vapor pressure of the mixture using Raoult's law.
 * P_total = Σ (x_i × P°_i)
 *
 * Only liquid components contribute to vapor pressure.
 * Temperature correction uses the simplified Clausius–Clapeyron relation:
 *   ln(P₂/P₁) = (ΔH_vap / R) × (1/T₁ − 1/T₂)
 * where ΔH_vap is estimated from the boiling point (Trouton's rule:
 * ΔH_vap ≈ 88 J/(mol·K) × T_boil).
 */
export function calculateVaporPressure(
  contents: ContainerContent[],
  chemicals: Map<string, ChemicalData>,
  temperature: number // °C
): number {
  const R = 8.314; // J/(mol·K)
  const T_K = temperature + 273.15;
  const refT_K = 298.15; // 25 °C reference

  let totalMoles = 0;
  const liquidEntries: { moles: number; chem: ChemicalData }[] = [];

  for (const c of contents) {
    const chem = chemicals.get(c.chemicalId);
    if (!chem) continue;
    if (chem.stateAtSTP !== "liquid" && chem.category !== "solvent") continue;
    totalMoles += c.moles;
    liquidEntries.push({ moles: c.moles, chem });
  }

  if (totalMoles === 0) return 0;

  let totalPressure = 0;

  for (const entry of liquidEntries) {
    const moleFraction = entry.moles / totalMoles;
    let vaporPressure = entry.chem.vaporPressure; // kPa at 25 °C

    // If temperature differs from 25 °C, correct using Clausius–Clapeyron
    if (Math.abs(T_K - refT_K) > 0.1 && vaporPressure > 0) {
      // Trouton's rule: ΔH_vap ≈ 88 × T_boil(K)
      const boilingK = entry.chem.boilingPoint + 273.15;
      const deltaHvap = 88 * boilingK; // J/mol
      const lnRatio =
        (deltaHvap / R) * (1 / refT_K - 1 / T_K);
      vaporPressure *= Math.exp(lnRatio);
    }

    totalPressure += moleFraction * vaporPressure;
  }

  return totalPressure;
}

// ---------------------------------------------------------------------------
// Boiling Point
// ---------------------------------------------------------------------------

/**
 * Estimate the boiling point of the mixture (°C).
 * Defined as the temperature at which the mixture's total vapor pressure
 * reaches atmospheric pressure (101.325 kPa).
 *
 * Uses a binary search over temperature to find the boiling point.
 */
export function calculateBoilingPoint(
  contents: ContainerContent[],
  chemicals: Map<string, ChemicalData>
): number {
  const ATMOSPHERIC = 101.325; // kPa

  // If there are no volatile liquids, return a very high value
  const hasVolatile = contents.some((c) => {
    const chem = chemicals.get(c.chemicalId);
    return chem && chem.vaporPressure > 0;
  });
  if (!hasVolatile) return 10000;

  // Binary search between 0 °C and 500 °C
  let lo = 0;
  let hi = 500;

  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    const vp = calculateVaporPressure(contents, chemicals, mid);
    if (vp < ATMOSPHERIC) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  return Math.round((lo + hi) / 2 * 100) / 100;
}

// ---------------------------------------------------------------------------
// Color Mixing
// ---------------------------------------------------------------------------

/**
 * Mix hex colours weighted by their molar amounts.
 *
 * Uses a Beer–Lambert-inspired approach: each component's absorbance
 * (log-scale contribution) is weighted by its relative molar concentration,
 * then the resulting RGB is converted back to a display colour.
 *
 * For simplicity, the implementation uses linear RGB blending with
 * concentration weighting as an approximation of Beer–Lambert behaviour
 * at low-to-moderate concentrations.
 */
export function mixHexColors(
  colorData: { hex: string; moles: number }[]
): { hex: string; opacity: number } {
  if (colorData.length === 0) {
    return { hex: "#ffffff", opacity: 0 };
  }

  const totalMoles = colorData.reduce((s, d) => s + d.moles, 0);
  if (totalMoles === 0) {
    return { hex: "#ffffff", opacity: 0 };
  }

  // Weighted average in RGB space (Beer–Lambert approximation)
  let rWeighted = 0;
  let gWeighted = 0;
  let bWeighted = 0;

  for (const { hex, moles } of colorData) {
    const [r, g, b] = hexToRgb(hex);
    const weight = moles / totalMoles;
    rWeighted += r * weight;
    gWeighted += g * weight;
    bWeighted += b * weight;
  }

  // Opacity: based on total moles relative to a reference "saturated" amount
  // Using a logistic curve to map [0, ∞) → (0, 1]
  const OPACITY_REF_MOLES = 0.5; // 0.5 mol → ~62% opacity
  const opacity = 1 - Math.exp(-totalMoles / OPACITY_REF_MOLES);

  return {
    hex: rgbToHex(rWeighted, gWeighted, bWeighted),
    opacity: Math.round(opacity * 1000) / 1000,
  };
}

// ---------------------------------------------------------------------------
// Re-exports for convenience
// ---------------------------------------------------------------------------

export { hexToRgb, rgbToHex };
