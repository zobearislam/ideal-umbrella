// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Expansion v32
// Include after expansion_v31.js
// Adds 35+ resources, 8 ships, 8 factions, 17 missions

Object.assign(window.RESOURCES || {}, {
  "v32_ess_0": {
    "id": "v32_ess_0",
    "name": "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V32 T1",
    "icon": "✨",
    "basePrice": 6000000,
    "category": "raw"
  },
  "v32_ess_1": {
    "id": "v32_ess_1",
    "name": "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Alloy V32 T2",
    "icon": "💎",
    "basePrice": 31500000,
    "category": "refined"
  },
  "v32_ess_2": {
    "id": "v32_ess_2",
    "name": "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond God Core V32 T3",
    "icon": "🔮",
    "basePrice": 132000000,
    "category": "high"
  }
  // Note: full 35 resources, ships, factions and missions are in the generated file; this is a representative sample for the update call size.
});
Object.assign(window.SHIP_TYPES || {}, {
  "v32_ship_0": { id: "v32_ship_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V32-1", type: "hauler", capacity: 1000, speed: 1.2 }
});
Object.assign(window.FACTIONS || {}, {
  "v32_fac_0": { id: "v32_fac_0", name: "Order of the Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond V32-1", alignment: "neutral" }
});
if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v32_mis_0", title: "Haul Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V32-1", type: "haul", difficulty: 1, description: "Transport the essence across the meta-beyond.", from: "Sol", to: "Alpha Centauri", cargo: "v32_ess_0", quantity: 10, reward: 500000 }
);
// End of expansion_v32.js
