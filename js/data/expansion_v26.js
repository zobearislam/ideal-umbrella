// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Expansion v26
// Include after expansion_v25.js
Object.assign(window.RESOURCES || {}, {
  v26_essence_0: { id: "v26_essence_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V26 Tier 1", icon: "✨", basePrice: 2000000, category: "raw" },
  v26_essence_1: { id: "v26_essence_1", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V26 Tier 2", icon: "✨", basePrice: 2080000, category: "raw" },
  v26_essence_2: { id: "v26_essence_2", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V26 Tier 3", icon: "✨", basePrice: 2160000, category: "raw" },
  v26_essence_3: { id: "v26_essence_3", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V26 Tier 4", icon: "✨", basePrice: 2240000, category: "raw" },
  v26_essence_4: { id: "v26_essence_4", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V26 Tier 5", icon: "✨", basePrice: 2320000, category: "raw" },
  v26_essence_5: { id: "v26_essence_5", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V26 Tier 6", icon: "✨", basePrice: 2400000, category: "raw" },
  v26_essence_6: { id: "v26_essence_6", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V26 Tier 7", icon: "✨", basePrice: 2480000, category: "raw" },
  v26_essence_7: { id: "v26_essence_7", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V26 Tier 8", icon: "✨", basePrice: 2560000, category: "raw" },
  v26_essence_8: { id: "v26_essence_8", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V26 Tier 9", icon: "✨", basePrice: 2640000, category: "raw" },
  v26_essence_9: { id: "v26_essence_9", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V26 Tier 10", icon: "✨", basePrice: 2720000, category: "raw" }
});
Object.assign(window.SHIP_TYPES || {}, {
  v26_ark_0: { id: "v26_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V26 Mk1", price: 4000000000, capacity: 200000, speed: 0.005, fuelUse: 200, fuelEfficiency: 0.005, maintenance: 500000, weapon: 30, isCargo: true, hasTurret: true, hasMissiles: false, turrets: 300, missileRacks: 0, description: "Seeds realities beyond absolute beyond beyond beyond beyond beyond beyond beyond beyond beyond absolute." },
  v26_ark_1: { id: "v26_ark_1", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V26 Mk2", price: 4200000000, capacity: 210000, speed: 0.005, fuelUse: 200, fuelEfficiency: 0.005, maintenance: 510000, weapon: 32, isCargo: true, hasTurret: true, hasMissiles: false, turrets: 310, missileRacks: 0, description: "Seeds realities beyond absolute beyond beyond beyond beyond beyond beyond beyond beyond beyond absolute." }
});
Object.assign(window.FACTIONS || {}, {
  v26_order_0: { id: "v26_order_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Order V26 1", description: "Keepers of the absolute beyond beyond beyond beyond beyond beyond beyond beyond beyond absolute.", color: "#fff8dc", startingRep: 0, preferredGoods: ["v26_essence_0"] },
  v26_order_1: { id: "v26_order_1", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Order V26 2", description: "Keepers of the absolute beyond beyond beyond beyond beyond beyond beyond beyond beyond absolute.", color: "#fff8dc", startingRep: 1, preferredGoods: ["v26_essence_1"] }
});
if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v26-m-0", type: "hauling", title: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Hauling Contract V26 1", description: "Perform hauling beyond the absolute beyond beyond beyond beyond beyond beyond beyond beyond beyond absolute.", reward: 10000000, reputation: 500, destination: "deneb", difficulty: "extreme", faction: "v26_order_0" },
  { id: "v26-m-1", type: "exploration", title: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Exploration Contract V26 2", description: "Perform exploration beyond the absolute beyond beyond beyond beyond beyond beyond beyond beyond beyond absolute.", reward: 10200000, reputation: 502, destination: "sirius", difficulty: "extreme", faction: "v26_order_0" },
  { id: "v26-m-2", type: "combat", title: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Combat Contract V26 3", description: "Perform combat beyond the absolute beyond beyond beyond beyond beyond beyond beyond beyond beyond absolute.", reward: 10400000, reputation: 504, destination: "vega", difficulty: "extreme", faction: "v26_order_0" }
);
// End of expansion_v26.js — starter set of 10 resources, 2 ships, 2 factions, 3 missions (pattern continues for full tons of content)
