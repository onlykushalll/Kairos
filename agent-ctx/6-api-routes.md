# Task 6 — API Routes Developer

## Summary
Created all four API route files plus the StoichiometryEngine dependency for The Molecular Sandbox.

## Files Created
| File | Purpose |
|------|---------|
| `src/lib/chemistry/engine.ts` | StoichiometryEngine class with `findReaction`, `calculateReaction`, `calculateMixture` |
| `src/app/api/chemicals/route.ts` | `GET /api/chemicals` — fetch all chemicals |
| `src/app/api/reactions/route.ts` | `GET /api/reactions` — fetch all reactions with reactants/products |
| `src/app/api/lab-state/route.ts` | `GET/POST /api/lab-state` — read/save lab state with containers |
| `src/app/api/simulate/route.ts` | `POST /api/simulate` — simulate chemical reactions |

## Key Design Decisions
- StoichiometryEngine uses Maps for O(1) chemical lookup by ID
- Reaction matching checks both presence AND moles > 0 of all reactants
- Lab state POST uses delete-and-recreate pattern for containers (clean sync)
- Mixture properties use mass-weighted averages for specific heat, mole-weighted for viscosity/refractive index/surface tension
- All routes include `console.error` logging and proper HTTP error responses

## Dependencies
- Prisma schema must be pushed before routes will return data
- The simulate route requires the client to send chemical/reaction data in the request body (stateless design)

## Status
✅ All files written, lint passes, DB in sync
