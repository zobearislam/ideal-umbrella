// Absolute Beyond Beyond... Expansion v60
Object.assign(window.RESOURCES || {}, {
  "v60_ess_0": { id: "v60_ess_0", name: "Absolute Beyond Beyond... Essence V60 T0", icon: "✨", basePrice: 60000000, category: "raw" }
});
Object.assign(window.SHIP_TYPES || {}, {
  "v60_ship_0": { id: "v60_ship_0", name: "Absolute Beyond... Ark V60-0", price: 1500000000, capacity: 70, speed: 1.2, fuelUse: 1.5, fuelEfficiency: 0.8, maintenance: 200, weapon: 0, isCargo: true, hasTurret: true, hasMissiles: true, turrets: 1, missileRacks: 1, description: "Transcendent vessel." }
});
Object.assign(window.FACTIONS || {}, {
  "v60_fac_0": { id: "v60_fac_0", name: "Order of the Absolute Beyond... V60-0", description: "Transcendent faction." }
});
if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v60_m_0", title: "Absolute Beyond... Contract V60-0", type: "delivery", from: "sol", to: "alpha-cen", cargo: "v60_ess_0", quantity: 5, reward: 600000000, reputation: { absolute: 2 }, difficulty: 3, description: "Haul essence." }
);
