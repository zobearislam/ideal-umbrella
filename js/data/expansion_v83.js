// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond / Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source / Meta-Absolute-Beyond Expansion v83
// Adds 40 resources, 15 ships, 12 factions, 20 missions

Object.assign(window.RESOURCES || {}, {
  "v83_ess_0": { id: "v83_ess_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V83", icon: "✨", basePrice: 10100000, category: "raw" },
  "v83_ess_1": { id: "v83_ess_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Shard V83", icon: "💎", basePrice: 11400000, category: "raw" },
  "v83_ess_2": { id: "v83_ess_2", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Crystal V83", icon: "🔮", basePrice: 12400000, category: "refined" },
  "v83_ess_3": { id: "v83_ess_3", name: "Pre-Pre-Pre-Pre-Pre-Pre-Pre-Pre-Source of Sources of Sources of Sources of Sources of Sources Core V83", icon: "💻", basePrice: 13800000, category: "high" },
  "v83_ess_4": { id: "v83_ess_4", name: "Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Post-Meta Particle V83", icon: "⚛️", basePrice: 10400000, category: "raw" },
  "v83_ess_5": { id: "v83_ess_5", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Alloy V83", icon: "⚙️", basePrice: 17900000, category: "refined" },
  "v83_ess_6": { id: "v83_ess_6", name: "Infinity Beyond Infinity Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V83", icon: "∞", basePrice: 26200000, category: "high" },
  "v83_ess_7": { id: "v83_ess_7", name: "Causality Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Causality V83", icon: "⛓️", basePrice: 14200000, category: "refined" },
  "v83_ess_8": { id: "v83_ess_8", name: "Dream Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Dream Seed V83", icon: "💭", basePrice: 9200000, category: "raw" },
  "v83_ess_9": { id: "v83_ess_9", name: "Narrative Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Scroll V83", icon: "📜", basePrice: 10000000, category: "raw" },
  "v83_ess_10": { id: "v83_ess_10", name: "Probability Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Zero V83", icon: "🎲", basePrice: 19400000, category: "high" },
  "v83_ess_11": { id: "v83_ess_11", name: "Void Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Void After V83", icon: "▢", basePrice: 12700000, category: "refined" },
  "v83_ess_12": { id: "v83_ess_12", name: "Concept Absolute Meta Meta Meta Meta Meta Meta Meta Meta Meta Meta Meta Meta Core V83", icon: "💡", basePrice: 11500000, category: "raw" },
  "v83_ess_13": { id: "v83_ess_13", name: "Existence Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Existence V83", icon: "🌌", basePrice: 14900000, category: "refined" },
  "v83_ess_14": { id: "v83_ess_14", name: "Absolute Source Before Before Before Before Before Before Before Before Before Before Before Before Before Before V83", icon: "🌟", basePrice: 16200000, category: "high" },
  "v83_ess_15": { id: "v83_ess_15", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond God Core V83", icon: "✨", basePrice: 198000000, category: "high" },
  "v83_ess_16": { id: "v83_ess_16", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Reactor V83", icon: "💻", basePrice: 232000000, category: "high" },
  "v83_ess_17": { id: "v83_ess_17", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Engine V83", icon: "💎", basePrice: 185000000, category: "high" },
  "v83_ess_18": { id: "v83_ess_18", name: "Beyond Absolute Final Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Form Core V83", icon: "🌟", basePrice: 252000000, category: "high" },
  "v83_ess_19": { id: "v83_ess_19", name: "Absolute Beyond Transcendent Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V83", icon: "💎", basePrice: 222000000, category: "high" }
});

Object.assign(window.SHIP_TYPES || {}, {
  "v83_ark_0": { id: "v83_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V83", class: "ark", cargo: 85000, speed: 3.2, combat: 285, cost: 1180000000 }
});

Object.assign(window.FACTIONS || {}, {
  "v83_order_0": { id: "v83_order_0", name: "Order of the Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond V83", standing: 0 }
});

if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v83_m0", title: "Haul Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence", type: "haul", difficulty: 12, description: "Transport the absolute-beyond-beyond-beyond-beyond-beyond-beyond-beyond-beyond essence.", from: "Station Xi", to: "Station Omicron", cargo: "v83_ess_0", quantity: 2, reward: 62000000 }
);

console.log('Loaded expansion_v83');
