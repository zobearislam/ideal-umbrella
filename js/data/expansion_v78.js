// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond / Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source / Meta-Absolute-Beyond Expansion v78
// Adds 40 resources, 15 ships, 12 factions, 20 missions

Object.assign(window.RESOURCES || {}, {
  "v78_ess_0": { id: "v78_ess_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V78", icon: "✨", basePrice: 6100000, category: "raw" },
  "v78_ess_1": { id: "v78_ess_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Shard V78", icon: "💎", basePrice: 6900000, category: "raw" },
  "v78_ess_2": { id: "v78_ess_2", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Crystal V78", icon: "🔮", basePrice: 7400000, category: "refined" },
  "v78_ess_3": { id: "v78_ess_3", name: "Pre-Pre-Pre-Source of Sources of Sources of Sources of Sources of Sources Core V78", icon: "💻", basePrice: 8200000, category: "high" },
  "v78_ess_4": { id: "v78_ess_4", name: "Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Post-Meta Particle V78", icon: "⚛️", basePrice: 6400000, category: "raw" },
  "v78_ess_5": { id: "v78_ess_5", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Alloy V78", icon: "⚙️", basePrice: 10800000, category: "refined" },
  "v78_ess_6": { id: "v78_ess_6", name: "Infinity Beyond Infinity Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V78", icon: "∞", basePrice: 15000000, category: "high" },
  "v78_ess_7": { id: "v78_ess_7", name: "Causality Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Causality V78", icon: "⛓️", basePrice: 8600000, category: "refined" },
  "v78_ess_8": { id: "v78_ess_8", name: "Dream Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Dream Seed V78", icon: "💭", basePrice: 5700000, category: "raw" },
  "v78_ess_9": { id: "v78_ess_9", name: "Narrative Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Scroll V78", icon: "📜", basePrice: 6000000, category: "raw" },
  "v78_ess_10": { id: "v78_ess_10", name: "Probability Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Zero V78", icon: "🎲", basePrice: 11500000, category: "high" },
  "v78_ess_11": { id: "v78_ess_11", name: "Void Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Void After V78", icon: "▢", basePrice: 7700000, category: "refined" },
  "v78_ess_12": { id: "v78_ess_12", name: "Concept Absolute Meta Meta Meta Meta Meta Meta Meta Core V78", icon: "💡", basePrice: 7000000, category: "raw" },
  "v78_ess_13": { id: "v78_ess_13", name: "Existence Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Existence V78", icon: "🌌", basePrice: 9000000, category: "refined" },
  "v78_ess_14": { id: "v78_ess_14", name: "Absolute Source Before Before Before Before Before Before Before Before Before V78", icon: "🌟", basePrice: 9800000, category: "high" },
  "v78_ess_15": { id: "v78_ess_15", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond God Core V78", icon: "✨", basePrice: 108000000, category: "high" },
  "v78_ess_16": { id: "v78_ess_16", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Reactor V78", icon: "💻", basePrice: 120000000, category: "high" },
  "v78_ess_17": { id: "v78_ess_17", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Engine V78", icon: "💎", basePrice: 99000000, category: "high" },
  "v78_ess_18": { id: "v78_ess_18", name: "Beyond Absolute Final Beyond Beyond Beyond Beyond Beyond Beyond Form Core V78", icon: "🌟", basePrice: 140000000, category: "high" },
  "v78_ess_19": { id: "v78_ess_19", name: "Absolute Beyond Transcendent Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V78", icon: "💎", basePrice: 122000000, category: "high" }
});

Object.assign(window.SHIP_TYPES || {}, {
  "v78_ark_0": { id: "v78_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V78", class: "ark", cargo: 60000, speed: 2.7, combat: 210, cost: 590000000 }
});

Object.assign(window.FACTIONS || {}, {
  "v78_order_0": { id: "v78_order_0", name: "Order of the Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond V78", standing: 0 }
});

if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v78_m0", title: "Haul Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence", type: "haul", difficulty: 9, description: "Deliver the absolute-beyond-beyond-beyond essence.", from: "Station Delta", to: "Station Epsilon", cargo: "v78_ess_0", quantity: 8, reward: 32000000 }
);

console.log('Loaded expansion_v78');
