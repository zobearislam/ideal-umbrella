// Absolute Beyond Beyond... Expansion v58
Object.assign(window.RESOURCES || {}, {
  "v58_ess_0": { id: "v58_ess_0", name: "Absolute Beyond Beyond... Essence V58 T0", icon: "✨", basePrice: 58000000, category: "raw" }
});
Object.assign(window.SHIP_TYPES || {}, {
  "v58_ship_0": { id: "v58_ship_0", name: "Absolute Beyond... Ark V58-0", price: 1300000000, capacity: 60, speed: 1.2, fuelUse: 1.5, fuelEfficiency: 0.8, maintenance: 200, weapon: 0, isCargo: true, hasTurret: true, hasMissiles: true, turrets: 1, missileRacks: 1, description: "Transcendent vessel." }
});
Object.assign(window.FACTIONS || {}, {
  "v58_fac_0": { id: "v58_fac_0", name: "Order of the Absolute Beyond... V58-0", description: "Transcendent faction." }
});
if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v58_m_0", title: "Absolute Beyond... Contract V58-0", type: "delivery", from: "sol", to: "alpha-cen", cargo: "v58_ess_0", quantity: 5, reward: 580000000, reputation: { absolute: 2 }, difficulty: 3, description: "Haul essence." }
);
