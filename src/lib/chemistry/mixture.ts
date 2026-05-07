/**
 * Mixture Calculation Utilities
 * The Molecular Sandbox — 3D Chemistry Simulator
 */

import type { ChemicalData, ContainerContent, ContainerType } from "./types";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function hexToRgb(hex: string): [number, number, number] {
  const cleaned = hex.replace(/^#/, "");
  const num = parseInt(cleaned, 16);
  return [(num >> 16) & 0xff, (num >> 8) & 0xff, num & 0xff];
}

export function rgbToHex(r: number, g: number, b: number): string {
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
// Physical Properties
// ---------------------------------------------------------------------------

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

  if (totalMass === 0) return 4.18; // Water default
  return weightedSum / totalMass;
}

export function calculateDensity(
  contents: ContainerContent[],
  chemicals: Map<string, ChemicalData>
): number {
  const totalMass = calculateTotalMass(contents, chemicals);
  const totalVolume = contents.reduce((sum, c) => sum + c.volume, 0);
  if (totalVolume <= 0) return 1.0;
  return totalMass / totalVolume;
}

// ---------------------------------------------------------------------------
// Hydrodynamics
// ---------------------------------------------------------------------------

/**
 * Calculates the height of liquid in a container (in meters).
 * Assumes simplified geometries for each container type.
 */
export function calculateLiquidHeight(
  volumeML: number,
  containerType: ContainerType,
  capacityML: number
): number {
  // Constants for approximate glassware dimensions (m)
  const BEAKER_RADIUS = 0.035; // 3.5cm radius for a standard 250ml beaker
  const volumeM3 = volumeML / 1_000_000;

  switch (containerType) {
    case "beaker":
    case "graduated_cylinder":
      // V = πr²h  => h = V / (πr²)
      return volumeM3 / (Math.PI * Math.pow(BEAKER_RADIUS, 2));
    case "flask":
    case "erlenmeyer":
      // Simplified as a cone for Erlenmeyer
      const r_base = 0.04;
      const h_total = 0.12;
      // V = 1/3 * π * h * (r1² + r1r2 + r2²) - too complex for per-frame.
      // Use linear approximation for height vs volume for now.
      return (volumeML / capacityML) * h_total;
    default:
      return (volumeML / capacityML) * 0.1;
  }
}

/**
 * Torricelli's Theorem: v = sqrt(2gh)
 */
export function calculateFlowVelocity(height: number): number {
  const g = 9.81;
  return Math.sqrt(2 * g * Math.max(0, height));
}

// ---------------------------------------------------------------------------
// Homogeneity & Miscibility
// ---------------------------------------------------------------------------

export function isHomogeneous(
  contents: ContainerContent[],
  chemicals: Map<string, ChemicalData>
): boolean {
  if (contents.length <= 1) return true;

  const liquids = contents.filter((c) => {
    const chem = chemicals.get(c.chemicalId);
    return chem && (chem.stateAtSTP === "liquid" || chem.category === "solvent");
  });

  // Check miscibility pairs
  for (let i = 0; i < liquids.length; i++) {
    for (let j = i + 1; j < liquids.length; j++) {
      const chemA = chemicals.get(liquids[i].chemicalId);
      const chemB = chemicals.get(liquids[j].chemicalId);
      if (!chemA || !chemB) continue;

      const aInB = chemB.solubility[chemA.id] ?? 0;
      const bInA = chemA.solubility[chemB.id] ?? 0;

      if (aInB === 0 && bInA === 0) {
        if (chemA.category === "solvent" && chemB.category === "solvent") continue;
        return false;
      }
    }
  }
  return true;
}

// ---------------------------------------------------------------------------
// Visuals
// ---------------------------------------------------------------------------

export function mixHexColors(
  colorData: { hex: string; moles: number }[]
): { hex: string; opacity: number } {
  if (colorData.length === 0) return { hex: "#ffffff", opacity: 0 };

  const totalMoles = colorData.reduce((s, d) => s + d.moles, 0);
  if (totalMoles === 0) return { hex: "#ffffff", opacity: 0 };

  let r = 0, g = 0, b = 0;
  for (const { hex, moles } of colorData) {
    const [rc, gc, bc] = hexToRgb(hex);
    const weight = moles / totalMoles;
    r += rc * weight;
    g += gc * weight;
    b += bc * weight;
  }

  const OPACITY_REF_MOLES = 0.5;
  const opacity = 1 - Math.exp(-totalMoles / OPACITY_REF_MOLES);

  return {
    hex: rgbToHex(r, g, b),
    opacity: Math.round(opacity * 1000) / 1000,
  };
}
