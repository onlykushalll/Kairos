import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1. Chemicals
  const chemicals = [
    {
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
      hazards: JSON.stringify([]),
      solubility: JSON.stringify({}),
      category: "solvent",
      description: "Universal solvent",
    },
    {
      name: "Sodium",
      formula: "Na",
      molarMass: 22.99,
      density: 0.97,
      specificHeatCapacity: 1.23,
      surfaceTension: 0.19,
      vaporPressure: 0.0000001,
      boilingPoint: 883,
      meltingPoint: 97.72,
      hexColor: "#c0c0c0",
      stateAtSTP: "solid",
      hazards: JSON.stringify(["H260", "H314"]),
      solubility: JSON.stringify({}),
      category: "reagent",
      description: "Highly reactive alkali metal",
    },
    {
      name: "Hydrochloric Acid",
      formula: "HCl",
      molarMass: 36.46,
      density: 1.18,
      specificHeatCapacity: 2.43, // for 37% sol
      surfaceTension: 0.07,
      vaporPressure: 19.0,
      boilingPoint: 110,
      meltingPoint: -27.32,
      hexColor: "#ffff00",
      stateAtSTP: "liquid",
      hazards: JSON.stringify(["H314", "H335", "H290"]),
      solubility: JSON.stringify({ "h2o": 72.5 }),
      category: "acid",
      description: "Strong mineral acid",
    },
    {
      name: "Sodium Hydroxide",
      formula: "NaOH",
      molarMass: 39.997,
      density: 2.13,
      specificHeatCapacity: 1.25,
      surfaceTension: 0.1,
      vaporPressure: 0,
      boilingPoint: 1388,
      meltingPoint: 318,
      hexColor: "#ffffff",
      stateAtSTP: "solid",
      hazards: JSON.stringify(["H314", "H290"]),
      solubility: JSON.stringify({ "h2o": 100 }),
      category: "base",
      description: "Strong base (caustic soda)",
    },
    {
      name: "Sodium Chloride",
      formula: "NaCl",
      molarMass: 58.44,
      density: 2.16,
      specificHeatCapacity: 0.86,
      surfaceTension: 0.11,
      vaporPressure: 0,
      boilingPoint: 1413,
      meltingPoint: 801,
      hexColor: "#ffffff",
      stateAtSTP: "solid",
      hazards: JSON.stringify([]),
      solubility: JSON.stringify({ "h2o": 36 }),
      category: "salt",
      description: "Common table salt",
    },
    {
      name: "Hydrogen",
      formula: "H2",
      molarMass: 2.016,
      density: 0.00008,
      specificHeatCapacity: 14.3,
      surfaceTension: 0,
      vaporPressure: 101.325,
      boilingPoint: -252.87,
      meltingPoint: -259.16,
      hexColor: "#ffffff",
      stateAtSTP: "gas",
      hazards: JSON.stringify(["H220", "H280"]),
      solubility: JSON.stringify({}),
      category: "reagent",
      description: "Highly flammable gas",
    },
  ];

  const dbChemicals: any = {};

  for (const chem of chemicals) {
    dbChemicals[chem.formula] = await prisma.chemical.upsert({
      where: { name: chem.name },
      update: chem,
      create: chem,
    });
  }

  // 2. Reaction: 2Na + 2HCl -> 2NaCl + H2
  await prisma.reaction.upsert({
    where: { id: "na_hcl_reaction" }, // Using a fixed ID for simplicity
    update: {},
    create: {
      id: "na_hcl_reaction",
      name: "Sodium and Hydrochloric Acid",
      equation: "2Na + 2HCl -> 2NaCl + H2",
      deltaH: -442, // kJ/mol, highly exothermic
      reactionType: "single_replacement",
      isReversible: false,
      conditions: JSON.stringify({}),
      description: "Vigorous reaction producing hydrogen gas and heat",
      reactants: {
        create: [
          { chemicalId: dbChemicals["Na"].id, coefficient: 2 },
          { chemicalId: dbChemicals["HCl"].id, coefficient: 2, isLimiting: true },
        ],
      },
      products: {
        create: [
          { chemicalId: dbChemicals["NaCl"].id, coefficient: 2 },
          { chemicalId: dbChemicals["H2"].id, coefficient: 1 },
        ],
      },
    },
  });

  // 3. Reaction: HCl + NaOH -> NaCl + H2O
  await prisma.reaction.upsert({
    where: { id: "neutralization" },
    update: {},
    create: {
      id: "neutralization",
      name: "Neutralization",
      equation: "HCl + NaOH -> NaCl + H2O",
      deltaH: -55.8,
      reactionType: "acid_base",
      isReversible: false,
      conditions: JSON.stringify({}),
      description: "Classic acid-base neutralization",
      reactants: {
        create: [
          { chemicalId: dbChemicals["HCl"].id, coefficient: 1 },
          { chemicalId: dbChemicals["NaOH"].id, coefficient: 1, isLimiting: true },
        ],
      },
      products: {
        create: [
          { chemicalId: dbChemicals["NaCl"].id, coefficient: 1 },
          { chemicalId: dbChemicals["H2O"].id, coefficient: 1 },
        ],
      },
    },
  });

  console.log("Seed data created successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
