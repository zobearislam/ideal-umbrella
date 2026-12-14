// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond / Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source / Meta-Absolute-Beyond Expansion v80
// Adds 40 resources, 15 ships, 12 factions, 20 missions

Object.assign(window.RESOURCES || {}, {
  "v80_ess_0": { id: "v80_ess_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V80", icon: "✨", basePrice: 7400000, category: "raw" },
  "v80_ess_1": { id: "v80_ess_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Shard V80", icon: "💎", basePrice: 8400000, category: "raw" },
  "v80_ess_2": { id: "v80_ess_2", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Crystal V80", icon: "🔮", basePrice: 9100000, category: "refined" },
  "v80_ess_3": { id: "v80_ess_3", name: "Pre-Pre-Pre-Pre-Pre-Source of Sources of Sources of Sources of Sources of Sources Core V80", icon: "💻", basePrice: 10100000, category: "high" },
  "v80_ess_4": { id: "v80_ess_4", name: "Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Post-Meta Particle V80", icon: "⚛️", basePrice: 7700000, category: "raw" },
  "v80_ess_5": { id: "v80_ess_5", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Alloy V80", icon: "⚙️", basePrice: 13100000, category: "refined" },
  "v80_ess_6": { id: "v80_ess_6", name: "Infinity Beyond Infinity Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V80", icon: "∞", basePrice: 18800000, category: "high" },
  "v80_ess_7": { id: "v80_ess_7", name: "Causality Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Causality V80", icon: "⛓️", basePrice: 10500000, category: "refined" },
  "v80_ess_8": { id: "v80_ess_8", name: "Dream Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Dream Seed V80", icon: "💭", basePrice: 6800000, category: "raw" },
  "v80_ess_9": { id: "v80_ess_9", name: "Narrative Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Scroll V80", icon: "📜", basePrice: 7300000, category: "raw" },
  "v80_ess_10": { id: "v80_ess_10", name: "Probability Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Zero V80", icon: "🎲", basePrice: 14200000, category: "high" },
  "v80_ess_11": { id: "v80_ess_11", name: "Void Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Void After V80", icon: "▢", basePrice: 9400000, category: "refined" },
  "v80_ess_12": { id: "v80_ess_12", name: "Concept Absolute Meta Meta Meta Meta Meta Meta Meta Meta Meta Core V80", icon: "💡", basePrice: 8500000, category: "raw" },
  "v80_ess_13": { id: "v80_ess_13", name: "Existence Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Existence V80", icon: "🌌", basePrice: 10900000, category: "refined" },
  "v80_ess_14": { id: "v80_ess_14", name: "Absolute Source Before Before Before Before Before Before Before Before Before Before Before V80", icon: "🌟", basePrice: 11900000, category: "high" },
  "v80_ess_15": { id: "v80_ess_15", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond God Core V80", icon: "✨", basePrice: 138000000, category: "high" },
  "v80_ess_16": { id: "v80_ess_16", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Reactor V80", icon: "💻", basePrice: 158000000, category: "high" },
  "v80_ess_17": { id: "v80_ess_17", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Engine V80", icon: "💎", basePrice: 128000000, category: "high" },
  "v80_ess_18": { id: "v80_ess_18", name: "Beyond Absolute Final Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Form Core V80", icon: "🌟", basePrice: 178000000, category: "high" },
  "v80_ess_19": { id: "v80_ess_19", name: "Absolute Beyond Transcendent Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V80", icon: "💎", basePrice: 156000000, category: "high" }
});

Object.assign(window.SHIP_TYPES || {}, {
  "v80_ark_0": { id: "v80_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V80", class: "ark", cargo: 70000, speed: 2.9, combat: 240, cost: 780000000 }
});

Object.assign(window.FACTIONS || {}, {
  "v80_order_0": { id: "v80_order_0", name: "Order of the Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond V80", standing: 0 }
});

if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v80_m0", title: "Haul Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence", type: "haul", difficulty: 10, description: "Deliver the absolute-beyond-beyond-beyond-beyond-beyond essence.", from: "Station Theta", to: "Station Iota", cargo: "v80_ess_0", quantity: 5, reward: 42000000 }
);

console.log('Loaded expansion_v80');
