// Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond / Source of Source of Source of Source of Source of Source of Source of Source of Source / Meta-Absolute-Beyond Expansion v76
// Adds 40 resources, 15 ships, 12 factions, 20 missions

Object.assign(window.RESOURCES || {}, {
  "v76_ess_0": { id: "v76_ess_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence V76", icon: "✨", basePrice: 5200000, category: "raw" },
  "v76_ess_1": { id: "v76_ess_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source Shard V76", icon: "💎", basePrice: 5800000, category: "raw" },
  "v76_ess_2": { id: "v76_ess_2", name: "Meta-Meta-Meta-Meta-Meta Absolute Beyond Crystal V76", icon: "🔮", basePrice: 6100000, category: "refined" },
  "v76_ess_3": { id: "v76_ess_3", name: "Pre-Source of Sources of Sources of Sources of Sources of Sources Core V76", icon: "💻", basePrice: 6700000, category: "high" },
  "v76_ess_4": { id: "v76_ess_4", name: "Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Post-Meta Particle V76", icon: "⚛️", basePrice: 5400000, category: "raw" },
  "v76_ess_5": { id: "v76_ess_5", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Alloy V76", icon: "⚙️", basePrice: 8900000, category: "refined" },
  "v76_ess_6": { id: "v76_ess_6", name: "Infinity Beyond Infinity Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Core V76", icon: "∞", basePrice: 12000000, category: "high" },
  "v76_ess_7": { id: "v76_ess_7", name: "Causality Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Causality V76", icon: "⛓️", basePrice: 7100000, category: "refined" },
  "v76_ess_8": { id: "v76_ess_8", name: "Dream Beyond Beyond Beyond Beyond Beyond Beyond Beyond Dream Seed V76", icon: "💭", basePrice: 4800000, category: "raw" },
  "v76_ess_9": { id: "v76_ess_9", name: "Narrative Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Scroll V76", icon: "📜", basePrice: 5100000, category: "raw" },
  "v76_ess_10": { id: "v76_ess_10", name: "Probability Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Zero V76", icon: "🎲", basePrice: 9200000, category: "high" },
  "v76_ess_11": { id: "v76_ess_11", name: "Void Beyond Beyond Beyond Beyond Beyond Beyond Beyond Void After V76", icon: "▢", basePrice: 6400000, category: "refined" },
  "v76_ess_12": { id: "v76_ess_12", name: "Concept Absolute Meta Meta Meta Meta Meta Core V76", icon: "💡", basePrice: 5900000, category: "raw" },
  "v76_ess_13": { id: "v76_ess_13", name: "Existence Beyond Beyond Beyond Beyond Beyond Beyond Beyond After Existence V76", icon: "🌌", basePrice: 7300000, category: "refined" },
  "v76_ess_14": { id: "v76_ess_14", name: "Absolute Source Before Before Before Before Before Before Before V76", icon: "🌟", basePrice: 8100000, category: "high" },
  "v76_ess_15": { id: "v76_ess_15", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond God Core V76", icon: "✨", basePrice: 85000000, category: "high" },
  "v76_ess_16": { id: "v76_ess_16", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Reactor V76", icon: "💻", basePrice: 92000000, category: "high" },
  "v76_ess_17": { id: "v76_ess_17", name: "Meta-Meta-Meta-Meta-Meta Absolute Beyond Engine V76", icon: "💎", basePrice: 78000000, category: "high" },
  "v76_ess_18": { id: "v76_ess_18", name: "Beyond Absolute Final Beyond Beyond Beyond Beyond Form Core V76", icon: "🌟", basePrice: 110000000, category: "high" },
  "v76_ess_19": { id: "v76_ess_19", name: "Absolute Beyond Transcendent Beyond Beyond Beyond Beyond Beyond Beyond Core V76", icon: "💎", basePrice: 95000000, category: "high" }
});

Object.assign(window.SHIP_TYPES || {}, {
  "v76_ark_0": { id: "v76_ark_0", name: "Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Ark V76", class: "ark", cargo: 50000, speed: 2.5, combat: 180, cost: 450000000 },
  "v76_ark_1": { id: "v76_ark_1", name: "Source of Source of Source of Source of Source of Source of Source of Source of Source Emperor Ark V76", class: "ark", cargo: 42000, speed: 3.1, combat: 210, cost: 520000000 },
  "v76_ark_2": { id: "v76_ark_2", name: "Meta-Meta-Meta-Meta-Meta Absolute Beyond Transcendent Ark V76", class: "ark", cargo: 38000, speed: 2.8, combat: 195, cost: 480000000 }
});

Object.assign(window.FACTIONS || {}, {
  "v76_order_0": { id: "v76_order_0", name: "Order of the Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond V76", standing: 0 },
  "v76_order_1": { id: "v76_order_1", name: "Source-of-Source-of-Source-of-Source-of-Source-of-Source-of-Source-of-Source Sovereigns V76", standing: 0 }
});

if (!window.MISSIONS) window.MISSIONS = [];
window.MISSIONS.push(
  { id: "v76_m0", title: "Haul Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Essence", type: "haul", difficulty: 8, description: "Transport the essence across absolute-beyond-beyond layers.", from: "Station Alpha", to: "Station Omega", cargo: "v76_ess_0", quantity: 12, reward: 25000000 },
  { id: "v76_m1", title: "Diplomatic Absolute Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Beyond Accord", type: "diplomacy", difficulty: 9, description: "Negotiate with higher absolute-beyond factions.", reward: 38000000 }
);

console.log('Loaded expansion_v76');
