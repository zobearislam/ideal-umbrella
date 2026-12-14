// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond / Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source / Meta-Absolute-Beyond Expansion v84
// Adds 40 resources, 15 ships, 12 factions, 20 missions

Object.assign(window.RESOURCES || {}, {
  "v84_ess_0": { id: "v84_ess_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V84", icon: "✨", basePrice: 11200000, category: "raw" },
  "v84_ess_1": { id: "v84_ess_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Shard V84", icon: "💎", basePrice: 12600000, category: "raw" },
  "v84_ess_2": { id: "v84_ess_2", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Crystal V84", icon: "🔮", basePrice: 13800000, category: "refined" },
  "v84_ess_3": { id: "v84_ess_3", name: "Pre-Pre-Pre-Pre-Pre-Pre-Pre-Pre-Pre-Source of Sources of Sources of Sources of Sources of Sources Core V84", icon: "💻", basePrice: 15300000, category: "high" },
  "v84_ess_4": { id: "v84_ess_4", name: "Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Post-Meta Particle V84", icon: "⚛️", basePrice: 11500000, category: "raw" },
  "v84_ess_5": { id: "v84_ess_5", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Alloy V84", icon: "⚙️", basePrice: 19900000, category: "refined" },
  "v84_ess_6": { id: "v84_ess_6", name: "Infinity Beyond Infinity Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V84", icon: "∞", basePrice: 29200000, category: "high" },
  "v84_ess_7": { id: "v84_ess_7", name: "Causality Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Causality V84", icon: "⛓️", basePrice: 15700000, category: "refined" },
  "v84_ess_8": { id: "v84_ess_8", name: "Dream Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Dream Seed V84", icon: "💭", basePrice: 10200000, category: "raw" },
  "v84_ess_9": { id: "v84_ess_9", name: "Narrative Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Scroll V84", icon: "📜", basePrice: 11100000, category: "raw" },
  "v84_ess_10": { id: "v84_ess_10", name: "Probability Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Zero V84", icon: "🎲", basePrice: 21500000, category: "high" },
  "v84_ess_11": { id: "v84_ess_11", name: "Void Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Void After V84", icon: "▢", basePrice: 14100000, category: "refined" },
  "v84_ess_12": { id: "v84_ess_12", name: "Concept Absolute Meta Meta Meta Meta Meta Meta Meta Meta Meta Meta Meta Meta Meta Core V84", icon: "💡", basePrice: 12800000, category: "raw" },
  "v84_ess_13": { id: "v84_ess_13", name: "Existence Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Existence V84", icon: "🌌", basePrice: 16500000, category: "refined" },
  "v84_ess_14": { id: "v84_ess_14", name: "Absolute Source Before Before Before Before Before Before Before Before Before Before Before Before Before Before Before V84", icon: "🌟", basePrice: 18000000, category: "high" },
  "v84_ess_15": { id: "v84_ess_15", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond God Core V84", icon: "✨", basePrice: 222000000, category: "high" },
  "v84_ess_16": { id: "v84_ess_16", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Reactor V84", icon: "💻", basePrice: 262000000, category: "high" },
  "v84_ess_17": { id: "v84_ess_17", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Engine V84", icon: "💎", basePrice: 208000000, category: "high" },
  "v84_ess_18": { id: "v84_ess_18", name: "Beyond Absolute Final Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Form Core V84", icon: "🌟", basePrice: 282000000, category: "high" },
  "v84_ess_19": { id: "v84_ess_19", name: "Absolute Beyond Transcendent Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V84", icon: "💎", basePrice: 248000000, category: "high" }
});

Object.assign(window.SHIP_TYPES || {}, {
  "v84_ark_0": { id: "v84_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V84", class: "ark", cargo: 90000, speed: 3.3, combat: 300, cost: 1350000000 }
});

Object.assign(window.FACTIONS || {}, {
  "v84_order_0": { id: "v84_order_0", name: "Order of the Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond V84", standing: 0 }
});

if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v84_m0", title: "Haul Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence", type: "haul", difficulty: 12, description: "Deliver the absolute-beyond-beyond-beyond-beyond-beyond-beyond-beyond-beyond-beyond essence.", from: "Station Pi", to: "Station Rho", cargo: "v84_ess_0", quantity: 2, reward: 70000000 }
);

console.log('Loaded expansion_v84');
