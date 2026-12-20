# Ideal Umbrella

Browser-based interstellar trading, exploration, and empire-building simulator.

Fly ships in a 3D solar system, manage cargo and reputation, accept missions, run a transport company, and expand across star systems — from industrial resources all the way to omniversal, creator-tier, meta-existence, and absolute-beyond tiers.

## Quick start

```bash
npx serve .
# or
npm start
```

Then open http://localhost:3000

## Main pages

- `index.html` — 3D Simulator (fly, dock, trade, craft, complete missions)
- `missions.html` — Mission Board
- `transport.html` — Transport Company (fleet, contracts, journeys)
- `galaxy.html` — Galaxy Map
- `ui/company.html`, `ui/diplomacy.html`, `ui/finance.html` — additional management UIs

## Features

- Full solar system with planets and moons
- Shared game state across pages (inventory, credits, missions, ships)
- Resource economy (6000+ resources currently loaded), crafting, factions (1080+), and reputation
- 1350+ ship types from cargo haulers to advanced vessels
- 1900+ mission templates spanning hauling, combat, exploration, and diplomacy
- Transport contracts and NPC companies
- Local saves (optional Supabase cloud saves)
- Content expansions up to Absolute Beyond Beyond... (90+ layers) / Source of Source... / Meta-Absolute-Beyond Tier (v2.95+)

**Note:** Higher-tier expansions use procedurally generated long-form names for massive volume while remaining fully functional. Core gameplay is fully functional with the base + expansion content.

See CHANGELOG.md and CONTENT_EXPANSION.md for full content expansion history.
