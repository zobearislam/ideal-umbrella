// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond / Source-of-Sources / Meta-Absolute-Beyond Expansion v57
// Adds resources, ships, factions, missions at higher tiers

Object.assign(window.RESOURCES || {}, {
  "v57_ess_0": { id: "v57_ess_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V57 T0", icon: "✨", basePrice: 57000000, category: "raw" },
  "v57_ess_1": { id: "v57_ess_1", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V57 T1", icon: "💎", basePrice: 57100000, category: "refined" }
});

Object.assign(window.SHIP_TYPES || {}, {
  "v57_ship_0": { id: "v57_ship_0", name: "Absolute Beyond Beyond... Ark V57-0", price: 1200000000, capacity: 55, speed: 1.2, fuelUse: 1.5, fuelEfficiency: 0.8, maintenance: 200, weapon: 0, isCargo: true, hasTurret: true, hasMissiles: true, turrets: 1, missileRacks: 1, description: "Transcendent vessel of the Absolute Beyond tier." }
});

Object.assign(window.FACTIONS || {}, {
  "v57_fac_0": { id: "v57_fac_0", name: "Order of the Absolute Beyond Beyond... V57-0", description: "A transcendent faction." }
});

if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v57_m_0", title: "Absolute Beyond Beyond... Contract V57-0", type: "delivery", from: "sol", to: "alpha-cen", cargo: "v57_ess_0", quantity: 5, reward: 570000000, reputation: { absolute: 2 }, difficulty: 3, description: "Haul transcendent essence across the Absolute Beyond realities." }
);
// End of expansion_v57.js
