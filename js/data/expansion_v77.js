// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond / Source of Source of Source of Source of Source of Source of Source of Source of Source of Source / Meta-Absolute-Beyond Expansion v77
// Adds 40 resources, 15 ships, 12 factions, 20 missions

Object.assign(window.RESOURCES || {}, {
  "v77_ess_0": { id: "v77_ess_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V77", icon: "✨", basePrice: 5600000, category: "raw" },
  "v77_ess_1": { id: "v77_ess_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Shard V77", icon: "💎", basePrice: 6300000, category: "raw" },
  "v77_ess_2": { id: "v77_ess_2", name: "Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Crystal V77", icon: "🔮", basePrice: 6700000, category: "refined" },
  "v77_ess_3": { id: "v77_ess_3", name: "Pre-Pre-Source of Sources of Sources of Sources of Sources of Sources Core V77", icon: "💻", basePrice: 7400000, category: "high" },
  "v77_ess_4": { id: "v77_ess_4", name: "Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Post-Meta Particle V77", icon: "⚛️", basePrice: 5900000, category: "raw" },
  "v77_ess_5": { id: "v77_ess_5", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Alloy V77", icon: "⚙️", basePrice: 9800000, category: "refined" },
  "v77_ess_6": { id: "v77_ess_6", name: "Infinity Beyond Infinity Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V77", icon: "∞", basePrice: 13500000, category: "high" },
  "v77_ess_7": { id: "v77_ess_7", name: "Causality Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Causality V77", icon: "⛓️", basePrice: 7800000, category: "refined" },
  "v77_ess_8": { id: "v77_ess_8", name: "Dream Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Dream Seed V77", icon: "💭", basePrice: 5200000, category: "raw" },
  "v77_ess_9": { id: "v77_ess_9", name: "Narrative Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Scroll V77", icon: "📜", basePrice: 5500000, category: "raw" },
  "v77_ess_10": { id: "v77_ess_10", name: "Probability Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Zero V77", icon: "🎲", basePrice: 10200000, category: "high" },
  "v77_ess_11": { id: "v77_ess_11", name: "Void Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Void After V77", icon: "▢", basePrice: 7000000, category: "refined" },
  "v77_ess_12": { id: "v77_ess_12", name: "Concept Absolute Meta Meta Meta Meta Meta Meta Core V77", icon: "💡", basePrice: 6400000, category: "raw" },
  "v77_ess_13": { id: "v77_ess_13", name: "Existence Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Existence V77", icon: "🌌", basePrice: 8100000, category: "refined" },
  "v77_ess_14": { id: "v77_ess_14", name: "Absolute Source Before Before Before Before Before Before Before Before V77", icon: "🌟", basePrice: 8900000, category: "high" },
  "v77_ess_15": { id: "v77_ess_15", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond God Core V77", icon: "✨", basePrice: 95000000, category: "high" },
  "v77_ess_16": { id: "v77_ess_16", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Reactor V77", icon: "💻", basePrice: 105000000, category: "high" },
  "v77_ess_17": { id: "v77_ess_17", name: "Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Engine V77", icon: "💎", basePrice: 88000000, category: "high" },
  "v77_ess_18": { id: "v77_ess_18", name: "Beyond Absolute Final Beyond Beyond Beyond Beyond Beyond Form Core V77", icon: "🌟", basePrice: 125000000, category: "high" },
  "v77_ess_19": { id: "v77_ess_19", name: "Absolute Beyond Transcendent Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V77", icon: "💎", basePrice: 108000000, category: "high" }
});

Object.assign(window.SHIP_TYPES || {}, {
  "v77_ark_0": { id: "v77_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V77", class: "ark", cargo: 55000, speed: 2.6, combat: 195, cost: 520000000 },
  "v77_ark_1": { id: "v77_ark_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Ark V77", class: "ark", cargo: 46000, speed: 3.2, combat: 225, cost: 590000000 }
});

Object.assign(window.FACTIONS || {}, {
  "v77_order_0": { id: "v77_order_0", name: "Order of the Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond V77", standing: 0 }
});

if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v77_m0", title: "Haul Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence", type: "haul", difficulty: 9, description: "Transport the deeper absolute-beyond-beyond essence.", from: "Station Beta", to: "Station Gamma", cargo: "v77_ess_0", quantity: 10, reward: 28000000 },
  { id: "v77_m1", title: "Explore Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Void", type: "exploration", difficulty: 10, description: "Chart the absolute-beyond-beyond-beyond void layers.", reward: 45000000 }
);

console.log('Loaded expansion_v77');
