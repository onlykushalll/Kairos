/**
 * Mixture Calculation Utilities
 * The Molecular Sandbox — 3D Chemistry Simulator
 */

import type { ChemicalData, ContainerContent, ContainerType } from "./types";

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

  if (totalMass === 0) return 4.18;
  return weightedSum / totalMass;
}

export function calculateLiquidHeight(
  volumeML: number,
  containerType: ContainerType,
  capacityML: number
): number {
  const BEAKER_RADIUS = 0.035;
  const volumeM3 = volumeML / 1_000_000;

  switch (containerType) {
    case "beaker":
    case "graduated_cylinder":
      return volumeM3 / (Math.PI * Math.pow(BEAKER_RADIUS, 2));
    default:
      return (volumeML / capacityML) * 0.1;
  }
}

export function calculateFlowVelocity(height: number): number {
  const g = 9.81;
  return Math.sqrt(2 * g * Math.max(0, height));
}

export function isHomogeneous(
  contents: ContainerContent[],
  chemicals: Map<string, ChemicalData>
): boolean {
  if (contents.length <= 1) return true;

  // Real miscibility check
  const waterId = "h2o"; // Assumption for common solvent
  const nonAqueous = contents.some(c => {
      const chem = chemicals.get(c.chemicalId);
      return chem && chem.category === 'organic' && chem.formula !== 'CH3OH'; // Simple non-polar check
  });
  const hasWater = contents.some(c => c.chemicalId === waterId);

  if (hasWater && nonAqueous) return false;

  return true;
}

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
