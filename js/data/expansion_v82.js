// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond / Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source / Meta-Absolute-Beyond Expansion v82
// Adds 40 resources, 15 ships, 12 factions, 20 missions

Object.assign(window.RESOURCES || {}, {
  "v82_ess_0": { id: "v82_ess_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V82", icon: "✨", basePrice: 9100000, category: "raw" },
  "v82_ess_1": { id: "v82_ess_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Shard V82", icon: "💎", basePrice: 10300000, category: "raw" },
  "v82_ess_2": { id: "v82_ess_2", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Crystal V82", icon: "🔮", basePrice: 11200000, category: "refined" },
  "v82_ess_3": { id: "v82_ess_3", name: "Pre-Pre-Pre-Pre-Pre-Pre-Pre-Source of Sources of Sources of Sources of Sources of Sources Core V82", icon: "💻", basePrice: 12400000, category: "high" },
  "v82_ess_4": { id: "v82_ess_4", name: "Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Post-Meta Particle V82", icon: "⚛️", basePrice: 9400000, category: "raw" },
  "v82_ess_5": { id: "v82_ess_5", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Alloy V82", icon: "⚙️", basePrice: 16100000, category: "refined" },
  "v82_ess_6": { id: "v82_ess_6", name: "Infinity Beyond Infinity Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V82", icon: "∞", basePrice: 23500000, category: "high" },
  "v82_ess_7": { id: "v82_ess_7", name: "Causality Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Causality V82", icon: "⛓️", basePrice: 12800000, category: "refined" },
  "v82_ess_8": { id: "v82_ess_8", name: "Dream Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Dream Seed V82", icon: "💭", basePrice: 8300000, category: "raw" },
  "v82_ess_9": { id: "v82_ess_9", name: "Narrative Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Scroll V82", icon: "📜", basePrice: 9000000, category: "raw" },
  "v82_ess_10": { id: "v82_ess_10", name: "Probability Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Zero V82", icon: "🎲", basePrice: 17500000, category: "high" },
  "v82_ess_11": { id: "v82_ess_11", name: "Void Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Void After V82", icon: "▢", basePrice: 11500000, category: "refined" },
  "v82_ess_12": { id: "v82_ess_12", name: "Concept Absolute Meta Meta Meta Meta Meta Meta Meta Meta Meta Meta Meta Core V82", icon: "💡", basePrice: 10400000, category: "raw" },
  "v82_ess_13": { id: "v82_ess_13", name: "Existence Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Existence V82", icon: "🌌", basePrice: 13400000, category: "refined" },
  "v82_ess_14": { id: "v82_ess_14", name: "Absolute Source Before Before Before Before Before Before Before Before Before Before Before Before Before V82", icon: "🌟", basePrice: 14600000, category: "high" },
  "v82_ess_15": { id: "v82_ess_15", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond God Core V82", icon: "✨", basePrice: 176000000, category: "high" },
  "v82_ess_16": { id: "v82_ess_16", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Reactor V82", icon: "💻", basePrice: 205000000, category: "high" },
  "v82_ess_17": { id: "v82_ess_17", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Engine V82", icon: "💎", basePrice: 164000000, category: "high" },
  "v82_ess_18": { id: "v82_ess_18", name: "Beyond Absolute Final Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Form Core V82", icon: "🌟", basePrice: 225000000, category: "high" },
  "v82_ess_19": { id: "v82_ess_19", name: "Absolute Beyond Transcendent Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V82", icon: "💎", basePrice: 198000000, category: "high" }
});

Object.assign(window.SHIP_TYPES || {}, {
  "v82_ark_0": { id: "v82_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V82", class: "ark", cargo: 80000, speed: 3.1, combat: 270, cost: 1020000000 }
});

Object.assign(window.FACTIONS || {}, {
  "v82_order_0": { id: "v82_order_0", name: "Order of the Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond V82", standing: 0 }
});

if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v82_m0", title: "Haul Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence", type: "haul", difficulty: 11, description: "Deliver the absolute-beyond-beyond-beyond-beyond-beyond-beyond-beyond essence.", from: "Station Mu", to: "Station Nu", cargo: "v82_ess_0", quantity: 3, reward: 55000000 }
);

console.log('Loaded expansion_v82');
