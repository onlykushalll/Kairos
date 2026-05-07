# Worklog — The Molecular Sandbox

## Task 6: Create API Routes

**Agent:** API Route Developer
**Date:** 2025-05-07
**Status:** ✅ Completed

### What was done

1. **Created StoichiometryEngine** (`src/lib/chemistry/engine.ts`)
   - Core chemistry simulation logic required by the `/api/simulate` route
   - `findReaction()`: matches container contents against known reactions
   - `calculateReaction()`: computes stoichiometry — limiting reagent, moles consumed/produced, heat released, temperature change
   - `calculateMixture()`: computes physical mixture properties — density, viscosity, refractive index, composition fractions
   - Full TypeScript interfaces exported: `ChemicalData`, `ReactionData`, `ContentEntry`, `ReactionResult`, `MixtureProperties`

2. **Created `/api/chemicals/route.ts`**
   - `GET /api/chemicals` — returns all chemicals ordered by category
   - Error handling with 500 status on failure

3. **Created `/api/reactions/route.ts`**
   - `GET /api/reactions` — returns all reactions with nested reactants/products (including chemical details)
   - Ordered by name ascending

4. **Created `/api/lab-state/route.ts`**
   - `GET /api/lab-state` — returns active lab state with containers; auto-creates default state if none exists
   - `POST /api/lab-state` — saves current lab state by deleting old containers and creating new ones from request body
   - Properly typed `ContainerInput` interface for request body

5. **Created `/api/simulate/route.ts`**
   - `POST /api/simulate` — takes chemicals, reactions, contents, and container volume; uses StoichiometryEngine to find and calculate reactions
   - Returns `{ hasReaction: true, result, mixture }` or `{ hasReaction: false, mixture }`
   - Validates required fields with 400 status

6. **Database sync verified** — Prisma schema already in sync; `db:push` confirmed

7. **Lint check passed** — zero errors

### Files created
- `src/lib/chemistry/engine.ts`
- `src/app/api/chemicals/route.ts`
- `src/app/api/reactions/route.ts`
- `src/app/api/lab-state/route.ts`
- `src/app/api/simulate/route.ts`
