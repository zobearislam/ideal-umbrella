// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Expansion v27
// Include after expansion_v26.js
Object.assign(window.RESOURCES || {}, {
  v27_essence_0: { id: "v27_essence_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V27 Tier 1", icon: "✨", basePrice: 3000000, category: "raw" },
  v27_essence_1: { id: "v27_essence_1", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V27 Tier 2", icon: "✨", basePrice: 3100000, category: "raw" }
});
Object.assign(window.SHIP_TYPES || {}, {
  v27_ark_0: { id: "v27_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V27 Mk1", price: 5000000000, capacity: 250000, speed: 0.004, fuelUse: 220, fuelEfficiency: 0.004, maintenance: 600000, weapon: 35, isCargo: true, hasTurret: true, hasMissiles: false, turrets: 350, missileRacks: 0, description: "Seeds realities beyond absolute beyond beyond beyond beyond beyond beyond beyond beyond beyond absolute." }
});
Object.assign(window.FACTIONS || {}, {
  v27_order_0: { id: "v27_order_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Order V27 1", description: "Keepers of the absolute beyond beyond beyond beyond beyond beyond beyond beyond beyond absolute.", color: "#fff8dc", startingRep: 0, preferredGoods: ["v27_essence_0"] }
});
if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v27-m-0", type: "hauling", title: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Hauling Contract V27 1", description: "Perform hauling beyond the absolute beyond beyond beyond beyond beyond beyond beyond beyond beyond absolute.", reward: 15000000, reputation: 600, destination: "deneb", difficulty: "extreme", faction: "v27_order_0" }
);
// End of expansion_v27.js
