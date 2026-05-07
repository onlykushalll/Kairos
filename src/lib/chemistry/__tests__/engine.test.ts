import { StoichiometryEngine } from "../engine";
import { ChemicalData, ReactionData } from "../types";

const mockChemicals: ChemicalData[] = [
  {
    id: "hcl",
    name: "Hydrochloric Acid",
    formula: "HCl",
    molarMass: 36.46,
    density: 1.18,
    specificHeatCapacity: 4.18,
    surfaceTension: 0.072,
    vaporPressure: 0.1,
    boilingPoint: 110,
    meltingPoint: -27,
    hexColor: "#ffff00",
    stateAtSTP: "liquid",
    hazards: ["H314"],
    solubility: {},
    refractiveIndex: 1.33,
    viscosity: 1.0,
    category: "acid",
    description: "Strong acid"
  },
  {
    id: "naoh",
    name: "Sodium Hydroxide",
    formula: "NaOH",
    molarMass: 40.0,
    density: 2.13,
    specificHeatCapacity: 4.18,
    surfaceTension: 0.072,
    vaporPressure: 0.01,
    boilingPoint: 1388,
    meltingPoint: 318,
    hexColor: "#ffffff",
    stateAtSTP: "liquid",
    hazards: ["H314"],
    solubility: {},
    refractiveIndex: 1.33,
    viscosity: 1.0,
    category: "base",
    description: "Strong base"
  },
  {
    id: "nacl",
    name: "Sodium Chloride",
    formula: "NaCl",
    molarMass: 58.44,
    density: 2.16,
    specificHeatCapacity: 0.86,
    surfaceTension: 0.072,
    vaporPressure: 0,
    boilingPoint: 1413,
    meltingPoint: 801,
    hexColor: "#ffffff",
    stateAtSTP: "solid",
    hazards: [],
    solubility: {},
    refractiveIndex: 1.54,
    viscosity: 1.0,
    category: "salt",
    description: "Table salt"
  },
  {
    id: "h2o",
    name: "Water",
    formula: "H2O",
    molarMass: 18.015,
    density: 1.0,
    specificHeatCapacity: 4.18,
    surfaceTension: 0.072,
    vaporPressure: 3.17,
    boilingPoint: 100,
    meltingPoint: 0,
    hexColor: "#ffffff",
    stateAtSTP: "liquid",
    hazards: [],
    solubility: {},
    refractiveIndex: 1.33,
    viscosity: 1.0,
    category: "solvent",
    description: "Universal solvent"
  }
];

const mockReactions: ReactionData[] = [
  {
    id: "neutralization",
    name: "Neutralization",
    equation: "HCl + NaOH -> NaCl + H2O",
    deltaH: -55.8, // kJ/mol
    reactionType: "acid_base",
    isReversible: false,
    conditions: {},
    description: "Acid-base neutralization",
    reactants: [
      { chemicalId: "hcl", coefficient: 1 },
      { chemicalId: "naoh", coefficient: 1 }
    ],
    products: [
      { chemicalId: "nacl", coefficient: 1 },
      { chemicalId: "h2o", coefficient: 1 }
    ]
  }
];

describe("StoichiometryEngine", () => {
  const engine = new StoichiometryEngine(mockChemicals, mockReactions);

  it("should find a reaction", () => {
    const contents = [
      { chemicalId: "hcl", moles: 1, volume: 100 },
      { chemicalId: "naoh", moles: 1, volume: 100 }
    ];
    const reaction = engine.findReaction(contents, 25);
    expect(reaction).toBeDefined();
    expect(reaction?.id).toBe("neutralization");
  });

  it("should calculate reaction correctly", () => {
    const contents = [
      { chemicalId: "hcl", moles: 0.1, volume: 10 },
      { chemicalId: "naoh", moles: 0.1, volume: 10 }
    ];
    const reaction = mockReactions[0];
    const result = engine.calculateReaction(reaction, contents, 25);

    expect(result.molesReacted).toBe(0.1);
    expect(result.heatReleased).toBeCloseTo(5.58); // -(-55.8) * 0.1
    expect(result.productsProduced).toContainEqual({ chemicalId: "nacl", moles: 0.1 });
  });

  it("should calculate mixture state correctly", () => {
    const contents = [
      { chemicalId: "hcl", moles: 0.1, volume: 10 },
      { chemicalId: "naoh", moles: 0.1, volume: 10 }
    ];
    const state = engine.getMixtureState(contents, 25);

    expect(state.contents.some(c => c.chemicalId === "nacl")).toBe(true);
    expect(state.contents.find(c => c.chemicalId === "hcl")).toBeUndefined();
    expect(state.pH).toBeCloseTo(7, 1);
  });
});
