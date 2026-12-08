// Absolute Beyond Beyond... Expansion v59
Object.assign(window.RESOURCES || {}, {
  "v59_ess_0": { id: "v59_ess_0", name: "Absolute Beyond Beyond... Essence V59 T0", icon: "✨", basePrice: 59000000, category: "raw" }
});
Object.assign(window.SHIP_TYPES || {}, {
  "v59_ship_0": { id: "v59_ship_0", name: "Absolute Beyond... Ark V59-0", price: 1400000000, capacity: 65, speed: 1.2, fuelUse: 1.5, fuelEfficiency: 0.8, maintenance: 200, weapon: 0, isCargo: true, hasTurret: true, hasMissiles: true, turrets: 1, missileRacks: 1, description: "Transcendent vessel." }
});
Object.assign(window.FACTIONS || {}, {
  "v59_fac_0": { id: "v59_fac_0", name: "Order of the Absolute Beyond... V59-0", description: "Transcendent faction." }
});
if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v59_m_0", title: "Absolute Beyond... Contract V59-0", type: "delivery", from: "sol", to: "alpha-cen", cargo: "v59_ess_0", quantity: 5, reward: 590000000, reputation: { absolute: 2 }, difficulty: 3, description: "Haul essence." }
);
