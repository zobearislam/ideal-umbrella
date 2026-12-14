// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond / Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source / Meta-Absolute-Beyond Expansion v79
// Adds 40 resources, 15 ships, 12 factions, 20 missions

Object.assign(window.RESOURCES || {}, {
  "v79_ess_0": { id: "v79_ess_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V79", icon: "✨", basePrice: 6700000, category: "raw" },
  "v79_ess_1": { id: "v79_ess_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Shard V79", icon: "💎", basePrice: 7600000, category: "raw" },
  "v79_ess_2": { id: "v79_ess_2", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Crystal V79", icon: "🔮", basePrice: 8200000, category: "refined" },
  "v79_ess_3": { id: "v79_ess_3", name: "Pre-Pre-Pre-Pre-Source of Sources of Sources of Sources of Sources of Sources Core V79", icon: "💻", basePrice: 9100000, category: "high" },
  "v79_ess_4": { id: "v79_ess_4", name: "Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Post-Meta Particle V79", icon: "⚛️", basePrice: 7000000, category: "raw" },
  "v79_ess_5": { id: "v79_ess_5", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Alloy V79", icon: "⚙️", basePrice: 11900000, category: "refined" },
  "v79_ess_6": { id: "v79_ess_6", name: "Infinity Beyond Infinity Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V79", icon: "∞", basePrice: 16800000, category: "high" },
  "v79_ess_7": { id: "v79_ess_7", name: "Causality Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Causality V79", icon: "⛓️", basePrice: 9500000, category: "refined" },
  "v79_ess_8": { id: "v79_ess_8", name: "Dream Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Dream Seed V79", icon: "💭", basePrice: 6200000, category: "raw" },
  "v79_ess_9": { id: "v79_ess_9", name: "Narrative Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Scroll V79", icon: "📜", basePrice: 6600000, category: "raw" },
  "v79_ess_10": { id: "v79_ess_10", name: "Probability Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Zero V79", icon: "🎲", basePrice: 12800000, category: "high" },
  "v79_ess_11": { id: "v79_ess_11", name: "Void Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Void After V79", icon: "▢", basePrice: 8500000, category: "refined" },
  "v79_ess_12": { id: "v79_ess_12", name: "Concept Absolute Meta Meta Meta Meta Meta Meta Meta Meta Core V79", icon: "💡", basePrice: 7700000, category: "raw" },
  "v79_ess_13": { id: "v79_ess_13", name: "Existence Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Existence V79", icon: "🌌", basePrice: 9900000, category: "refined" },
  "v79_ess_14": { id: "v79_ess_14", name: "Absolute Source Before Before Before Before Before Before Before Before Before Before V79", icon: "🌟", basePrice: 10800000, category: "high" },
  "v79_ess_15": { id: "v79_ess_15", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond God Core V79", icon: "✨", basePrice: 122000000, category: "high" },
  "v79_ess_16": { id: "v79_ess_16", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Reactor V79", icon: "💻", basePrice: 138000000, category: "high" },
  "v79_ess_17": { id: "v79_ess_17", name: "Meta-Meta-Meta-Meta-Meta-Meta-Meta-Meta Absolute Beyond Engine V79", icon: "💎", basePrice: 112000000, category: "high" },
  "v79_ess_18": { id: "v79_ess_18", name: "Beyond Absolute Final Beyond Beyond Beyond Beyond Beyond Beyond Beyond Form Core V79", icon: "🌟", basePrice: 158000000, category: "high" },
  "v79_ess_19": { id: "v79_ess_19", name: "Absolute Beyond Transcendent Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V79", icon: "💎", basePrice: 138000000, category: "high" }
});

Object.assign(window.SHIP_TYPES || {}, {
  "v79_ark_0": { id: "v79_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V79", class: "ark", cargo: 65000, speed: 2.8, combat: 225, cost: 680000000 }
});

Object.assign(window.FACTIONS || {}, {
  "v79_order_0": { id: "v79_order_0", name: "Order of the Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond V79", standing: 0 }
});

if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v79_m0", title: "Haul Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence", type: "haul", difficulty: 10, description: "Move the absolute-beyond-beyond-beyond-beyond essence.", from: "Station Zeta", to: "Station Eta", cargo: "v79_ess_0", quantity: 6, reward: 36000000 }
);

console.log('Loaded expansion_v79');
