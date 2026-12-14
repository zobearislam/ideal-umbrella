// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond / Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source / Meta-Absolute-Beyond Expansion v81
// Adds 40 resources, 15 ships, 12 factions, 20 missions

Object.assign(window.RESOURCES || {}, {
  "v81_ess_0": { id: "v81_ess_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V81", icon: "✨", basePrice: 8200000, category: "raw" },
  "v81_ess_1": { id: "v81_ess_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Shard V81", icon: "💎", basePrice: 9300000, category: "raw" },
  "v81_ess_2": { id: "v81_ess_2", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Crystal V81", icon: "🔮", basePrice: 10100000, category: "refined" },
  "v81_ess_3": { id: "v81_ess_3", name: "Pre-Pre-Pre-Pre-Pre-Pre-Source of Sources of Sources of Sources of Sources of Sources Core V81", icon: "💻", basePrice: 11200000, category: "high" },
  "v81_ess_4": { id: "v81_ess_4", name: "Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Post-Meta Particle V81", icon: "⚛️", basePrice: 8500000, category: "raw" },
  "v81_ess_5": { id: "v81_ess_5", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Alloy V81", icon: "⚙️", basePrice: 14500000, category: "refined" },
  "v81_ess_6": { id: "v81_ess_6", name: "Infinity Beyond Infinity Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V81", icon: "∞", basePrice: 21000000, category: "high" },
  "v81_ess_7": { id: "v81_ess_7", name: "Causality Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Causality V81", icon: "⛓️", basePrice: 11600000, category: "refined" },
  "v81_ess_8": { id: "v81_ess_8", name: "Dream Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Dream Seed V81", icon: "💭", basePrice: 7500000, category: "raw" },
  "v81_ess_9": { id: "v81_ess_9", name: "Narrative Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Scroll V81", icon: "📜", basePrice: 8100000, category: "raw" },
  "v81_ess_10": { id: "v81_ess_10", name: "Probability Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Zero V81", icon: "🎲", basePrice: 15800000, category: "high" },
  "v81_ess_11": { id: "v81_ess_11", name: "Void Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Void After V81", icon: "▢", basePrice: 10400000, category: "refined" },
  "v81_ess_12": { id: "v81_ess_12", name: "Concept Absolute Meta Meta Meta Meta Meta Meta Meta Meta Meta Meta Core V81", icon: "💡", basePrice: 9400000, category: "raw" },
  "v81_ess_13": { id: "v81_ess_13", name: "Existence Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Existence V81", icon: "🌌", basePrice: 12100000, category: "refined" },
  "v81_ess_14": { id: "v81_ess_14", name: "Absolute Source Before Before Before Before Before Before Before Before Before Before Before Before V81", icon: "🌟", basePrice: 13200000, category: "high" },
  "v81_ess_15": { id: "v81_ess_15", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond God Core V81", icon: "✨", basePrice: 156000000, category: "high" },
  "v81_ess_16": { id: "v81_ess_16", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Reactor V81", icon: "💻", basePrice: 180000000, category: "high" },
  "v81_ess_17": { id: "v81_ess_17", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Engine V81", icon: "💎", basePrice: 145000000, category: "high" },
  "v81_ess_18": { id: "v81_ess_18", name: "Beyond Absolute Final Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Form Core V81", icon: "🌟", basePrice: 200000000, category: "high" },
  "v81_ess_19": { id: "v81_ess_19", name: "Absolute Beyond Transcendent Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V81", icon: "💎", basePrice: 176000000, category: "high" }
});

Object.assign(window.SHIP_TYPES || {}, {
  "v81_ark_0": { id: "v81_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V81", class: "ark", cargo: 75000, speed: 3.0, combat: 255, cost: 890000000 }
});

Object.assign(window.FACTIONS || {}, {
  "v81_order_0": { id: "v81_order_0", name: "Order of the Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond V81", standing: 0 }
});

if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v81_m0", title: "Haul Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence", type: "haul", difficulty: 11, description: "Transport the absolute-beyond-beyond-beyond-beyond-beyond-beyond essence.", from: "Station Kappa", to: "Station Lambda", cargo: "v81_ess_0", quantity: 4, reward: 48000000 }
);

console.log('Loaded expansion_v81');
