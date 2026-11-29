var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/core/itemcraft/constants/items.ts
var ITEM_CATALOG = Object.freeze({
  link_steel: Object.freeze({
    id: "link_steel",
    name: "Cold-Drawn Steel Link",
    category: "chain-link",
    baseTier: "COMMON",
    powerRating: 110,
    durability: 95,
    icon: "chain",
    color: "#94a3b8",
    modifiers: Object.freeze({ breakageWard: 10 })
  }),
  link_gold: Object.freeze({
    id: "link_gold",
    name: "Gold Link",
    category: "chain-link",
    baseTier: "RARE",
    powerRating: 180,
    durability: 85,
    icon: "chain",
    color: "#f59e0b",
    modifiers: Object.freeze({ luckBonus: 25, synergyAffinity: "Gold" })
  }),
  link_transcendent: Object.freeze({
    id: "link_transcendent",
    name: "Adamant Link",
    category: "chain-link",
    baseTier: "TRANSCENDENT",
    powerRating: 500,
    durability: 100,
    icon: "chain",
    color: "#ffffff",
    modifiers: Object.freeze({ luckBonus: 50, breakageWard: 50 })
  }),
  catalyst_hadal: Object.freeze({
    id: "catalyst_hadal",
    name: "Hadal-Ferrum Core",
    category: "catalyst",
    baseTier: "LEGENDARY",
    powerRating: 350,
    durability: 100,
    icon: "catalyst",
    color: "#a855f7",
    modifiers: Object.freeze({ luckBonus: 60, breakageWard: 25, synergyAffinity: "Hadal" })
  }),
  link_steel_reinforced: Object.freeze({
    id: "link_steel_reinforced",
    name: "Reinforced Steel Link",
    category: "chain-link",
    baseTier: "UNCOMMON",
    powerRating: 145,
    durability: 98,
    icon: "chain",
    color: "#38bdf8",
    modifiers: Object.freeze({ breakageWard: 20 })
  }),
  link_bronze: Object.freeze({
    id: "link_bronze",
    name: "Verdigris Bronze Link",
    category: "chain-link",
    baseTier: "COMMON",
    powerRating: 85,
    durability: 90,
    icon: "chain",
    color: "#b45309",
    modifiers: Object.freeze({ breakageWard: 6, synergyAffinity: "Bronze" })
  }),
  link_copper_semi_oxidized: Object.freeze({
    id: "link_copper_semi_oxidized",
    name: "Copper Link",
    category: "chain-link",
    baseTier: "COMMON",
    powerRating: 80,
    durability: 85,
    icon: "chain",
    color: "#ea580c",
    modifiers: Object.freeze({ luckBonus: 8, synergyAffinity: "Copper" })
  }),
  link_rusty_iron: Object.freeze({
    id: "link_rusty_iron",
    name: "Rusty Iron Link",
    category: "chain-link",
    baseTier: "COMMON",
    powerRating: 75,
    durability: 70,
    icon: "chain",
    color: "#853e19",
    modifiers: Object.freeze({ breakageWard: 10 })
  }),
  link_iron: Object.freeze({
    id: "link_iron",
    name: "Wrought Iron Link",
    category: "chain-link",
    baseTier: "COMMON",
    powerRating: 90,
    durability: 92,
    icon: "chain",
    color: "#3f3f46",
    modifiers: Object.freeze({ breakageWard: 8, synergyAffinity: "Iron" })
  }),
  link_rocky_iron: Object.freeze({
    id: "link_rocky_iron",
    name: "Bog-Iron Link",
    category: "chain-link",
    baseTier: "COMMON",
    powerRating: 85,
    durability: 88,
    icon: "chain",
    color: "#44403c",
    modifiers: Object.freeze({ breakageWard: 12 })
  }),
  link_mirror_steel: Object.freeze({
    id: "link_mirror_steel",
    name: "Mirror-Steel Link",
    category: "chain-link",
    baseTier: "UNCOMMON",
    powerRating: 130,
    durability: 96,
    icon: "chain",
    color: "#f8fafc",
    modifiers: Object.freeze({ luckBonus: 15, breakageWard: 10, synergyAffinity: "MirrorSteel" })
  }),
  // --- Part 2: Mid-Tier Metallurgy Chain Links ---
  link_cobalt: Object.freeze({
    id: "link_cobalt",
    name: "Cobalt Link",
    category: "chain-link",
    baseTier: "UNCOMMON",
    powerRating: 150,
    durability: 94,
    icon: "chain",
    color: "#2563eb",
    modifiers: Object.freeze({ luckBonus: 12, breakageWard: 15, synergyAffinity: "Cobalt" })
  }),
  link_erbium: Object.freeze({
    id: "link_erbium",
    name: "Erbium Link",
    category: "chain-link",
    baseTier: "RARE",
    powerRating: 175,
    durability: 90,
    icon: "chain",
    color: "#f43f5e",
    modifiers: Object.freeze({ luckBonus: 20, breakageWard: 15, synergyAffinity: "Erbium" })
  }),
  link_iridium: Object.freeze({
    id: "link_iridium",
    name: "Iridium Link",
    category: "chain-link",
    baseTier: "RARE",
    powerRating: 195,
    durability: 98,
    icon: "chain",
    color: "#facc15",
    modifiers: Object.freeze({ luckBonus: 22, breakageWard: 20, synergyAffinity: "Iridium" })
  }),
  link_osmium: Object.freeze({
    id: "link_osmium",
    name: "Osmium Link",
    category: "chain-link",
    baseTier: "RARE",
    powerRating: 210,
    durability: 100,
    icon: "chain",
    color: "#00f0ff",
    modifiers: Object.freeze({ luckBonus: 15, breakageWard: 35, synergyAffinity: "Osmium" })
  }),
  link_frozen_bismuth: Object.freeze({
    id: "link_frozen_bismuth",
    name: "Frozen Bismuth Link",
    category: "chain-link",
    baseTier: "RARE",
    powerRating: 185,
    durability: 88,
    icon: "chain",
    color: "#c084fc",
    modifiers: Object.freeze({ luckBonus: 28, breakageWard: 10, synergyAffinity: "Bismuth" })
  }),
  link_silver: Object.freeze({
    id: "link_silver",
    name: "Silver Link",
    category: "chain-link",
    baseTier: "UNCOMMON",
    powerRating: 140,
    durability: 86,
    icon: "chain",
    color: "#e2e8f0",
    modifiers: Object.freeze({ luckBonus: 18, breakageWard: 8, synergyAffinity: "Silver" })
  }),
  // --- Part 3: Late-Tier Metallurgy Chain Links ---
  link_platinum: Object.freeze({
    id: "link_platinum",
    name: "Platinum Link",
    category: "chain-link",
    baseTier: "EPIC",
    powerRating: 260,
    durability: 96,
    icon: "chain",
    color: "#e2e8f0",
    modifiers: Object.freeze({ luckBonus: 35, breakageWard: 25, synergyAffinity: "Platinum" })
  }),
  link_titanium: Object.freeze({
    id: "link_titanium",
    name: "Titanium Link",
    category: "chain-link",
    baseTier: "EPIC",
    powerRating: 275,
    durability: 100,
    icon: "chain",
    color: "#94a3b8",
    modifiers: Object.freeze({ luckBonus: 20, breakageWard: 40, synergyAffinity: "Titanium" })
  }),
  link_void_steel: Object.freeze({
    id: "link_void_steel",
    name: "Void-Steel Link",
    category: "chain-link",
    baseTier: "EPIC",
    powerRating: 310,
    durability: 95,
    icon: "chain",
    color: "#6366f1",
    modifiers: Object.freeze({ luckBonus: 40, breakageWard: 30, synergyAffinity: "VoidSteel" })
  }),
  link_burnt_steel: Object.freeze({
    id: "link_burnt_steel",
    name: "Burnt Steel Link",
    category: "chain-link",
    baseTier: "EPIC",
    powerRating: 290,
    durability: 92,
    icon: "chain",
    color: "#ea580c",
    modifiers: Object.freeze({ luckBonus: 30, breakageWard: 35, synergyAffinity: "BurntSteel" })
  }),
  link_rose_gold: Object.freeze({
    id: "link_rose_gold",
    name: "Rose-Gold Link",
    category: "chain-link",
    baseTier: "EPIC",
    powerRating: 280,
    durability: 90,
    icon: "chain",
    color: "#fb7185",
    modifiers: Object.freeze({ luckBonus: 45, breakageWard: 15, synergyAffinity: "RoseGold" })
  }),
  link_crystalized_steel: Object.freeze({
    id: "link_crystalized_steel",
    name: "Crystallized Steel Link",
    category: "chain-link",
    baseTier: "LEGENDARY",
    powerRating: 380,
    durability: 98,
    icon: "chain",
    color: "#38bdf8",
    modifiers: Object.freeze({ luckBonus: 55, breakageWard: 40, synergyAffinity: "CrystallizedSteel" })
  }),
  container_b0: Object.freeze({
    id: "container_b0",
    name: "Container-B0 Prototype",
    category: "container",
    baseTier: "UNCOMMON",
    powerRating: 160,
    durability: 100,
    icon: "container",
    color: "#06b6d4",
    containerCapacity: 6,
    modifiers: Object.freeze({ breakageWard: 5 })
  }),
  container_a1: Object.freeze({
    id: "container_a1",
    name: "Container \u03A3-16",
    category: "container",
    baseTier: "RARE",
    powerRating: 250,
    durability: 100,
    icon: "container",
    color: "#f97316",
    containerCapacity: 16,
    modifiers: Object.freeze({ breakageWard: 15 })
  }),
  reagent_slag: Object.freeze({
    id: "reagent_slag",
    name: "Alchemical Slag",
    category: "reagent",
    baseTier: "COMMON",
    powerRating: 10,
    durability: 100,
    maxStack: 999,
    icon: "\u{1FAA8}",
    color: "#64748b"
  }),
  reagent_antimime: Object.freeze({
    id: "reagent_antimime",
    name: "Purified Antimime",
    category: "reagent",
    baseTier: "UNCOMMON",
    powerRating: 40,
    durability: 100,
    maxStack: 999,
    icon: "antimime",
    color: "#e2e8f0"
  }),
  reagent_cold_quench: Object.freeze({
    id: "reagent_cold_quench",
    name: "Cold-Quench",
    category: "consumable",
    baseTier: "UNCOMMON",
    powerRating: 30,
    durability: 100,
    maxStack: 99,
    icon: "cryo-quench",
    color: "#38bdf8"
  }),
  reagent_isocrux: Object.freeze({
    id: "reagent_isocrux",
    name: "Isocrux",
    category: "reagent",
    baseTier: "RARE",
    powerRating: 80,
    durability: 100,
    maxStack: 99,
    icon: "isocrux",
    color: "#e11d48"
  }),
  reagent_sacrificial_anode: Object.freeze({
    id: "reagent_sacrificial_anode",
    name: "Sacrificial Anode",
    category: "consumable",
    baseTier: "RARE",
    powerRating: 150,
    durability: 100,
    maxStack: 99,
    icon: "sacrificial-anode",
    color: "#38bdf8"
  }),
  reagent_tension_ward: Object.freeze({
    id: "reagent_tension_ward",
    name: "Tension-Ward",
    category: "consumable",
    baseTier: "RARE",
    powerRating: 100,
    durability: 100,
    maxStack: 99,
    icon: "tension-ward",
    color: "#f59e0b"
  }),
  reagent_source_domain_override: Object.freeze({
    id: "reagent_source_domain_override",
    name: "Source-Domain-Override",
    category: "consumable",
    baseTier: "EPIC",
    powerRating: 200,
    durability: 100,
    maxStack: 99,
    icon: "domain-override",
    color: "#8b5cf6"
  }),
  reagent_infused_purity: Object.freeze({
    id: "reagent_infused_purity",
    name: "Infused-Purity",
    category: "consumable",
    baseTier: "EPIC",
    powerRating: 250,
    durability: 100,
    maxStack: 99,
    icon: "infused-purity",
    color: "#ffffff",
    modifiers: Object.freeze({ luckBonus: 15 })
  }),
  reagent_crystalline_super_alloy: Object.freeze({
    id: "reagent_crystalline_super_alloy",
    name: "Crystalline-Super-Alloy",
    category: "reagent",
    baseTier: "EPIC",
    powerRating: 250,
    durability: 100,
    maxStack: 999,
    icon: "alloy",
    color: "#38bdf8",
    modifiers: Object.freeze({ luckBonus: 30 })
  }),
  reagent_remnant_miasma: Object.freeze({
    id: "reagent_remnant_miasma",
    name: "Remnant Miasma",
    category: "reagent",
    baseTier: "UNCOMMON",
    powerRating: 40,
    durability: 100,
    maxStack: 999,
    icon: "miasma",
    color: "#6366f1"
  }),
  reagent_annealed_imprint: Object.freeze({
    id: "reagent_annealed_imprint",
    name: "Annealed Imprint",
    category: "reagent",
    baseTier: "EPIC",
    powerRating: 150,
    durability: 100,
    maxStack: 99,
    icon: "imprint",
    color: "#818cf8"
  }),
  shard_early: Object.freeze({
    id: "shard_early",
    name: "Aetheric Shard (Early Stage)",
    category: "reagent",
    baseTier: "UNCOMMON",
    powerRating: 60,
    durability: 100,
    maxStack: 99,
    icon: "shard",
    color: "#94a3b8"
  }),
  shard_mid: Object.freeze({
    id: "shard_mid",
    name: "Aetheric Shard (Mid Stage)",
    category: "reagent",
    baseTier: "RARE",
    powerRating: 110,
    durability: 100,
    maxStack: 99,
    icon: "shard",
    color: "#38bdf8"
  }),
  shard_late: Object.freeze({
    id: "shard_late",
    name: "Aetheric Shard (Late Stage)",
    category: "reagent",
    baseTier: "EPIC",
    powerRating: 175,
    durability: 100,
    maxStack: 99,
    icon: "shard",
    color: "#c084fc"
  }),
  capsule_plasma_tier_c: Object.freeze({
    id: "capsule_plasma_tier_c",
    name: "Plasma Capsule [Tier C]",
    category: "consumable",
    baseTier: "COMMON",
    powerRating: 100,
    durability: 100,
    icon: "container",
    color: "#94a3b8"
  }),
  capsule_plasma_tier_b: Object.freeze({
    id: "capsule_plasma_tier_b",
    name: "Plasma Capsule [Tier B]",
    category: "consumable",
    baseTier: "UNCOMMON",
    powerRating: 150,
    durability: 100,
    icon: "container",
    color: "#22c55e"
  }),
  capsule_plasma_tier_a: Object.freeze({
    id: "capsule_plasma_tier_a",
    name: "Plasma Capsule [Tier A]",
    category: "consumable",
    baseTier: "RARE",
    powerRating: 250,
    durability: 100,
    icon: "container",
    color: "#38bdf8"
  }),
  capsule_plasma_tier_s: Object.freeze({
    id: "capsule_plasma_tier_s",
    name: "Plasma Capsule [Tier S]",
    category: "consumable",
    baseTier: "LEGENDARY",
    powerRating: 400,
    durability: 100,
    icon: "container",
    color: "#f59e0b"
  }),
  container_plasma_capsule: Object.freeze({
    id: "container_plasma_capsule",
    name: "Plasma Capsule [Tier C]",
    category: "consumable",
    baseTier: "COMMON",
    powerRating: 100,
    durability: 100,
    icon: "container",
    color: "#94a3b8"
  }),
  catalyst_magnetite: Object.freeze({
    id: "catalyst_magnetite",
    name: "Magnetite Catalyst",
    category: "catalyst",
    baseTier: "UNCOMMON",
    powerRating: 120,
    durability: 100,
    icon: "catalyst",
    color: "#64748b"
  }),
  catalyst_pyrite: Object.freeze({
    id: "catalyst_pyrite",
    name: "Pyrite Catalyst",
    category: "catalyst",
    baseTier: "RARE",
    powerRating: 180,
    durability: 100,
    icon: "catalyst",
    color: "#f59e0b"
  }),
  catalyst_hematite: Object.freeze({
    id: "catalyst_hematite",
    name: "Hematite Catalyst",
    category: "catalyst",
    baseTier: "RARE",
    powerRating: 220,
    durability: 100,
    icon: "catalyst",
    color: "#ea580c"
  }),
  catalyst_chimeric: Object.freeze({
    id: "catalyst_chimeric",
    name: "Chimeric Catalyst",
    category: "catalyst",
    baseTier: "EPIC",
    powerRating: 300,
    durability: 100,
    icon: "catalyst",
    color: "#c084fc"
  }),
  catalyst_gnostrate: Object.freeze({
    id: "catalyst_gnostrate",
    name: "Gnostrate Catalyst",
    category: "catalyst",
    baseTier: "LEGENDARY",
    powerRating: 450,
    durability: 100,
    icon: "catalyst",
    color: "#00f0ff"
  }),
  catalyst_chaotic: Object.freeze({
    id: "catalyst_chaotic",
    name: "Chaotic Catalyst",
    category: "catalyst",
    baseTier: "LEGENDARY",
    powerRating: 350,
    durability: 100,
    icon: "catalyst",
    color: "#a855f7",
    modifiers: Object.freeze({ luckBonus: 50 })
  }),
  catalyst_volatile: Object.freeze({
    id: "catalyst_volatile",
    name: "Volatile Catalyst",
    category: "catalyst",
    baseTier: "EPIC",
    powerRating: 280,
    durability: 100,
    icon: "catalyst",
    color: "#8b5cf6"
  }),
  catalyst_prismatic_singularity: Object.freeze({
    id: "catalyst_prismatic_singularity",
    name: "Prismatic Singularity Catalyst",
    category: "catalyst",
    baseTier: "TRANSCENDENT",
    powerRating: 600,
    durability: 100,
    icon: "catalyst",
    color: "#ffffff",
    modifiers: Object.freeze({ tierWeightBonus: 2 })
  }),
  catalyst_tier1_trapezohedral: Object.freeze({
    id: "catalyst_tier1_trapezohedral",
    name: "Trapezohedral Horizon (Kite Symmetry)",
    category: "catalyst",
    baseTier: "EPIC",
    powerRating: 240,
    durability: 100,
    maxStack: 16,
    icon: "catalyst",
    color: "#38bdf8"
  }),
  catalyst_tier2_dipyramidal: Object.freeze({
    id: "catalyst_tier2_dipyramidal",
    name: "Dipyramidal Horizon (Axial Deltahedra)",
    category: "catalyst",
    baseTier: "EPIC",
    powerRating: 240,
    durability: 100,
    maxStack: 16,
    icon: "catalyst",
    color: "#f59e0b"
  }),
  catalyst_tier3_archimedean: Object.freeze({
    id: "catalyst_tier3_archimedean",
    name: "Archimedean & High-Catalan Horizon",
    category: "catalyst",
    baseTier: "EPIC",
    powerRating: 240,
    durability: 100,
    maxStack: 16,
    icon: "catalyst",
    color: "#a855f7"
  }),
  hone_stone_1: Object.freeze({
    id: "hone_stone_1",
    name: "Hone-Stone X1",
    category: "consumable",
    baseTier: "UNCOMMON",
    powerRating: 30,
    durability: 100,
    maxStack: 99,
    icon: "honestone",
    color: "#38bdf8",
    modifiers: Object.freeze({ honeBonus: 1, entropyDampener: 5 })
  }),
  hone_stone_2: Object.freeze({
    id: "hone_stone_2",
    name: "Hone-Stone X2",
    category: "consumable",
    baseTier: "UNCOMMON",
    powerRating: 60,
    durability: 100,
    maxStack: 99,
    icon: "honestone",
    color: "#38bdf8",
    modifiers: Object.freeze({ honeBonus: 2, entropyDampener: 10 })
  }),
  hone_stone_3: Object.freeze({
    id: "hone_stone_3",
    name: "Hone-Stone X3",
    category: "consumable",
    baseTier: "RARE",
    powerRating: 90,
    durability: 100,
    maxStack: 99,
    icon: "honestone",
    color: "#f59e0b",
    modifiers: Object.freeze({ honeBonus: 3, entropyDampener: 15 })
  }),
  hone_stone_4: Object.freeze({
    id: "hone_stone_4",
    name: "Hone-Stone X4",
    category: "consumable",
    baseTier: "EPIC",
    powerRating: 120,
    durability: 100,
    maxStack: 99,
    icon: "honestone",
    color: "#c084fc",
    modifiers: Object.freeze({ honeBonus: 4, entropyDampener: 20 })
  }),
  hone_stone_5: Object.freeze({
    id: "hone_stone_5",
    name: "Hone-Stone X5",
    category: "consumable",
    baseTier: "EPIC",
    powerRating: 150,
    durability: 100,
    maxStack: 99,
    icon: "honestone",
    color: "#c084fc",
    modifiers: Object.freeze({ honeBonus: 5, entropyDampener: 25 })
  }),
  engram_heat_sink: Object.freeze({
    id: "engram_heat_sink",
    name: "Heat-Sink Engram",
    category: "artifact",
    baseTier: "RARE",
    powerRating: 150,
    durability: 100,
    icon: "heatsink",
    color: "#06b6d4"
  }),
  engram_over_clock: Object.freeze({
    id: "engram_over_clock",
    name: "Over-Clock Engram",
    category: "artifact",
    baseTier: "EPIC",
    powerRating: 250,
    durability: 100,
    icon: "overclock",
    color: "#f59e0b"
  }),
  engram_prismatic_cascading_core: Object.freeze({
    id: "engram_prismatic_cascading_core",
    name: "Prismatic Cascading Core",
    category: "artifact",
    baseTier: "LEGENDARY",
    powerRating: 400,
    durability: 100,
    icon: "\u{1F308}",
    color: "#e879f9"
  }),
  seed_soul: Object.freeze({
    id: "seed_soul",
    name: "Soul Seed",
    category: "seed",
    baseTier: "LEGENDARY",
    powerRating: 200,
    durability: 100,
    icon: "seed",
    color: "#f59e0b",
    species: "soul",
    paletteId: "amber"
  }),
  seed_blood_red: Object.freeze({
    id: "seed_blood_red",
    name: "Blood-red Seed",
    category: "seed",
    baseTier: "LEGENDARY",
    powerRating: 200,
    durability: 100,
    icon: "seed",
    color: "#ef4444",
    species: "creep",
    paletteId: "ruby"
  }),
  seed_azure: Object.freeze({
    id: "seed_azure",
    name: "Azure Seed",
    category: "seed",
    baseTier: "LEGENDARY",
    powerRating: 200,
    durability: 100,
    icon: "seed",
    color: "#38bdf8",
    species: "azure",
    paletteId: "sapphire"
  }),
  seed_onyx: Object.freeze({
    id: "seed_onyx",
    name: "Onyx Seed",
    category: "seed",
    baseTier: "LEGENDARY",
    powerRating: 200,
    durability: 100,
    icon: "seed",
    color: "#a855f7",
    species: "onyx",
    paletteId: "amethyst"
  }),
  engram_supercluster_shimmer: Object.freeze({
    id: "engram_supercluster_shimmer",
    name: "Supercluster Shimmer Core",
    category: "artifact",
    baseTier: "EPIC",
    powerRating: 250,
    durability: 100,
    icon: "\u2728",
    color: "#38bdf8"
  }),
  engram_singularity_corona: Object.freeze({
    id: "engram_singularity_corona",
    name: "Singularity Corona Core",
    category: "artifact",
    baseTier: "LEGENDARY",
    powerRating: 350,
    durability: 100,
    icon: "\u2600\uFE0F",
    color: "#f59e0b"
  }),
  reagent_nullpoint_purge: Object.freeze({
    id: "reagent_nullpoint_purge",
    name: "NullPoint Purge",
    category: "consumable",
    baseTier: "RARE",
    powerRating: 100,
    durability: 100,
    maxStack: 99,
    icon: "\u{1F9F2}",
    color: "#a855f7"
  }),
  reagent_azurite_catalyst: Object.freeze({
    id: "reagent_azurite_catalyst",
    name: "Azurite Catalyst",
    category: "reagent",
    baseTier: "UNCOMMON",
    powerRating: 25,
    durability: 100,
    maxStack: 99,
    icon: "catalyst",
    color: "#38bdf8"
  }),
  container_lambda_9: Object.freeze({
    id: "container_lambda_9",
    name: "Container \u03BB-9",
    category: "container",
    baseTier: "UNCOMMON",
    powerRating: 200,
    durability: 100,
    icon: "container",
    color: "#10b981",
    containerCapacity: 9,
    modifiers: Object.freeze({ breakageWard: 10 })
  }),
  artifact_dice_capsule: Object.freeze({
    id: "artifact_dice_capsule",
    name: "Polyhedral Capsule",
    category: "artifact",
    baseTier: "TRANSCENDENT",
    powerRating: 320,
    durability: 100,
    maxStack: 1,
    icon: "dice-capsule",
    color: "#a855f7"
  })
});

// src/core/itemcraft/constants/metalGroups.ts
var STAGE_FLUX_MULTIPLIERS = Object.freeze({
  Awake: 1.25,
  Scraper: 1.2,
  Breaker: 1.25,
  Brigadier: 1.2,
  Overclocker: 1.5,
  Polterguest: 1.2,
  Connoisseur: 1.25,
  Jaeger: 1.2,
  Rabbit_Hole: 1.5
});
var METAL_GROUPS_CATALOG = Object.freeze([
  // =========================================================================
  // EARLY STAGE (11 groups)
  // =========================================================================
  // Awake (1.25x)
  Object.freeze({
    id: "awake_1",
    stage: "EARLY",
    stageGroup: "Awake",
    fluxMultiplier: 1.25,
    anchorMetal: "Copper",
    weight: 16,
    desc: "Dull orange that seems to show a million years of wear.",
    lostMetal: "Verdigris_Copper",
    lostMetalDesc: "Weathered pale greenish-blue patina over dull reddish copper; rough oxidized surface.",
    styles: Object.freeze(["industrial-hex", "boiler-plate", "steam-actuator"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "awake_2",
    stage: "EARLY",
    stageGroup: "Awake",
    fluxMultiplier: 1.25,
    anchorMetal: "Tektite",
    weight: 24,
    desc: "Dark amorphous-like material that flakes into shards of glass but light is unable to pass through it.",
    lostMetal: "Vitrious_Glass",
    lostMetalDesc: "Translucent golden-brass vitreous sheen with shifting pearlescent reflections and crystal clarity.",
    styles: Object.freeze(["flanged-pipe", "sirens-hoop", "leviathan-coil"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "awake_3",
    stage: "EARLY",
    stageGroup: "Awake",
    fluxMultiplier: 1.25,
    anchorMetal: "Bronze",
    weight: 32,
    desc: "Warm reddish-brown alloy with a smooth polished sheen, subtle gold undertones, and high ductility.",
    lostMetal: "Malachite",
    lostMetalDesc: "Amorphous green material that almost seems to glow.",
    styles: Object.freeze(["spined-joint", "clock-work", "aegis-disc"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "awake_4",
    stage: "EARLY",
    stageGroup: "Awake",
    fluxMultiplier: 1.25,
    anchorMetal: "Bog_Iron",
    weight: 40,
    desc: "Earthy dark brown and yellowish-brown nodular iron with a porous, silt-encrusted mineral crust.",
    lostMetal: "Cold_Iron",
    lostMetalDesc: "Very hard iron that wasn't made with a forge, but beaten until it succumbed to its shape.",
    styles: Object.freeze(["razor-barb", "mire-hasp", "ancient-bone", "great-wyrm-ossuary"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  // Scraper (1.2x)
  Object.freeze({
    id: "scraper_1",
    stage: "EARLY",
    stageGroup: "Scraper",
    fluxMultiplier: 1.2,
    anchorMetal: "Bloom_Iron",
    weight: 70,
    desc: "Porous charcoal-flecked dark slate-gray spongy mass with slag inclusions.",
    lostMetal: "Tamahagane",
    lostMetalDesc: "Highly compacted sandy iron that feels much heavier than it looks.",
    styles: Object.freeze(["jeweled-bloom", "briar-vine", "thorn-girdle", "yggdrasils-heart"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  Object.freeze({
    id: "scraper_2",
    stage: "EARLY",
    stageGroup: "Scraper",
    fluxMultiplier: 1.2,
    anchorMetal: "Rusty_Iron",
    weight: 90,
    desc: "Flaking reddish-orange and dark ochre oxide crust over brittle, pitted dark iron core.",
    lostMetal: "Sintering_Pyrite",
    lostMetalDesc: "Brassy gold metallic cubic crystal clusters with striated faces and a glittering metallic luster.",
    styles: Object.freeze(["flayed-collar", "locomotive-radiator", "juggernaut-louver"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "scraper_3",
    stage: "EARLY",
    stageGroup: "Scraper",
    fluxMultiplier: 1.2,
    anchorMetal: "Warped_Iron",
    weight: 110,
    desc: "Twisted dark charcoal-gray grain showing heat stress fractures and uneven rippled texture.",
    lostMetal: "Oroborite",
    lostMetalDesc: "Strengthened metal from twisting that reached a point where a looping pattern formed rotating in on itself.",
    styles: Object.freeze(["oro-scales", "mobius-moire", "tesseract"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "scraper_4",
    stage: "EARLY",
    stageGroup: "Scraper",
    fluxMultiplier: 1.2,
    anchorMetal: "Wrealm_Iron",
    weight: 130,
    desc: "After twisting the iron it seems to have a crease that cannot be sealed and all attempts to close it seem impossible.",
    lostMetal: "Blood_Mercury",
    lostMetalDesc: "Crimson-tinted liquid metal with a viscous, mirror-like dark red flowing sheen.",
    styles: Object.freeze(["warp-helix", "elder-creep", "world-root"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  // Breaker (1.25x)
  Object.freeze({
    id: "breaker_1",
    stage: "EARLY",
    stageGroup: "Breaker",
    fluxMultiplier: 1.25,
    anchorMetal: "Link_Steel",
    weight: 320,
    desc: "Interlocked chain-like grain with a muted silvery-gray sheen and flexible temper.",
    lostMetal: "Damascus",
    lostMetalDesc: "Rippling watered-silk patterns of light and dark etched steel with resonant grain.",
    styles: Object.freeze(["deep-shimmer", "charged-ferrous-dot", "runic-conduit"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "breaker_2",
    stage: "EARLY",
    stageGroup: "Breaker",
    fluxMultiplier: 1.25,
    anchorMetal: "Mirror_Steel",
    weight: 360,
    desc: "Ultra-polished reflective silver surface with flawless specular finish and crisp edge retention.",
    lostMetal: "Shirogami",
    lostMetalDesc: "Pure white-paper high-carbon steel with a pristine silvery polish and razor-sharp crystalline edge.",
    styles: Object.freeze(["specter-shackle", "San-Mai-Clasp", "muramasa-clasp", "kitsune-fang"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  Object.freeze({
    id: "breaker_3",
    stage: "EARLY",
    stageGroup: "Breaker",
    fluxMultiplier: 1.25,
    anchorMetal: "Meteoric_Steel",
    weight: 400,
    desc: "Nickel-rich cosmic steel bearing intricate Widmanst\xE4tten etched cross-hatch crystal patterns.",
    lostMetal: "Lunatite",
    lostMetalDesc: "Pale opalescent lunar alloy shimmering with milky silver tides and low-gravity resonance.",
    styles: Object.freeze(["celestial-astrolabe", "astral-orrery", "zenith"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  // =========================================================================
  // MID STAGE (11 groups)
  // =========================================================================
  // Brigadier (1.2x)
  Object.freeze({
    id: "brigadier_1",
    stage: "MID",
    stageGroup: "Brigadier",
    fluxMultiplier: 1.2,
    anchorMetal: "Cobalt",
    weight: 1300,
    desc: "Lustrous deep metallic blue with a hard, brittle, silver-tinged magnetic luster.",
    lostMetal: "Aogami",
    lostMetalDesc: "Deep indigo-tinted blue steel with tungsten-infused abrasion resistance and neon crackle.",
    styles: Object.freeze(["neon", "cyber-conduit", "arc-siphon"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "brigadier_2",
    stage: "MID",
    stageGroup: "Brigadier",
    fluxMultiplier: 1.2,
    anchorMetal: "Chromium",
    weight: 1350,
    desc: "Brilliant mirror-like silvery-blue luster; extremely hard, corrosion-resistant, and dazzlingly bright.",
    lostMetal: "Veskar",
    lostMetalDesc: "Dazzling mirror-finished alloy with iridescent teal sheen and indestructible thermal integrity.",
    styles: Object.freeze(["dura-frame", "valkyrie-pinion", "ballistic-shackle", "dark-saber"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  Object.freeze({
    id: "brigadier_3",
    stage: "MID",
    stageGroup: "Brigadier",
    fluxMultiplier: 1.2,
    anchorMetal: "Tungsten",
    weight: 1400,
    desc: "Heavy steel-gray metallic sheen with extremely dense structure and radiant incandescent glow.",
    lostMetal: "Carbonite",
    lostMetalDesc: "Dense, matte gunmetal composite that freezes rapidly into an impenetrable solid matrix.",
    styles: Object.freeze(["kinetic-collar", "dreadnought-plate", "bastions-bulkhead"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  // Overclocker (1.5x)
  Object.freeze({
    id: "overclocker_1",
    stage: "MID",
    stageGroup: "Overclocker",
    fluxMultiplier: 1.5,
    anchorMetal: "Electrum",
    weight: 4800,
    desc: "Pale golden-amber hue blending gold and silver; high reflective warm shimmer.",
    lostMetal: "Runite",
    lostMetalDesc: "Deep cerulean metal pulsing with latent runic glyphs and magical energy resonance.",
    styles: Object.freeze(["corrupted", "anima-cradle", "weaver-chrysalis"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "overclocker_2",
    stage: "MID",
    stageGroup: "Overclocker",
    fluxMultiplier: 1.5,
    anchorMetal: "Osmium",
    weight: 4860,
    desc: "Dense, lustrous bluish-white metal with exceptional hardness and an icy, heavy crystalline grain.",
    lostMetal: "Adamantium",
    lostMetalDesc: "Nearly indestructible, pitch-dense blue-gray metal forged only in primeval dwarven crucibles.",
    styles: Object.freeze(["dense-jaw", "dwarven", "forge-fathers-anvil"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "overclocker_3",
    stage: "MID",
    stageGroup: "Overclocker",
    fluxMultiplier: 1.5,
    anchorMetal: "Iribium",
    weight: 4920,
    desc: "Ultra-dense silvery-yellow gleaming metal with intense corrosion resistance and brittle facets.",
    lostMetal: "Irido_Prismatic_Vitrium",
    lostMetalDesc: "Vitreous metallic crystal splitting ambient luminescence into blinding rainbow spectra.",
    styles: Object.freeze(["quasar-harness", "flux-cradle", "vitrium-conduit", "photonic-prism"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  // Polterguest (1.2x)
  Object.freeze({
    id: "polterguest_1",
    stage: "MID",
    stageGroup: "Polterguest",
    fluxMultiplier: 1.2,
    anchorMetal: "Silver",
    weight: 21690,
    desc: "Brilliant radiant white-metallic shine with a soft, highly reflective cold surface.",
    lostMetal: "Quartz",
    lostMetalDesc: "Crystalline piezo-mineral matrix laced with conductive silver veins and spectral glow.",
    styles: Object.freeze(["prismatic-cleat", "crypt-shackle", "nether-hasp", "onyx-lith"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  Object.freeze({
    id: "polterguest_2",
    stage: "MID",
    stageGroup: "Polterguest",
    fluxMultiplier: 1.2,
    anchorMetal: "Gossamer",
    weight: 21780,
    desc: "Translucent, weightless silver-white silk-metal that drifts like mist yet deflects kinetic force.",
    lostMetal: "Umbralium",
    lostMetalDesc: "Shadow-woven midnight metal that swallows illumination and bleeds freezing vapor.",
    styles: Object.freeze(["phantom-wisp", "phylactery-vortex", "soul-maelstrom"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "polterguest_3",
    stage: "MID",
    stageGroup: "Polterguest",
    fluxMultiplier: 1.2,
    anchorMetal: "Frozen_Bizmuth",
    weight: 21870,
    desc: "Stepped hopper crystal geometry flashing rainbow iridescence with frosted icy edges.",
    lostMetal: "Blurite",
    lostMetalDesc: "Sub-zero glacier-blue ore emitting permanent frosty vapor and thermal-dampening fields.",
    styles: Object.freeze(["cryo-lattice", "permafrost-eye", "core-zero"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "polterguest_4",
    stage: "MID",
    stageGroup: "Polterguest",
    fluxMultiplier: 1.2,
    anchorMetal: "Zirconium",
    weight: 21960,
    desc: "Ductile grayish-white metal with a satin sheen, refractory thermal shield, and subtle golden undertone.",
    lostMetal: "Dilithium_Tetragonal_Toroidalx18",
    lostMetalDesc: "Geometric toroidal crystal structure pulsing with high-energy subatomic plasma.",
    styles: Object.freeze(["plasma-reactor", "dilithium-resonator", "tachyon-flux"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "polterguest_5",
    stage: "MID",
    stageGroup: "Polterguest",
    fluxMultiplier: 1.2,
    anchorMetal: "Neutronium_Mesh",
    weight: 22050,
    desc: "Interwoven hyper-dense silvery-black microscopic grid with gravitational micro-lensing effects.",
    lostMetal: "Dilithium_Cairo_Tiling_Toroidx16",
    lostMetalDesc: "Complex pentagonal-tiled quantum lattice bending local gravitational and warp fields.",
    styles: Object.freeze(["graviton-collar", "warp-chamber", "event-horizon", "null-anchor"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  // =========================================================================
  // LATE STAGE (9 groups)
  // =========================================================================
  // Connoisseur (1.25x)
  Object.freeze({
    id: "connoisseur_1",
    stage: "LATE",
    stageGroup: "Connoisseur",
    fluxMultiplier: 1.25,
    anchorMetal: "Gold",
    weight: 78516,
    desc: "Rich warm sun-yellow sheen with a soft, dense, untarnished deep glow.",
    lostMetal: "Rose-Gold",
    lostMetalDesc: "Warm blush-pink metallic hue combining pure gold and copper with an elegant satin finish.",
    styles: Object.freeze(["gothic-filigree", "lancet-reliquary", "rose-reliquary"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "connoisseur_2",
    stage: "LATE",
    stageGroup: "Connoisseur",
    fluxMultiplier: 1.25,
    anchorMetal: "Platinum",
    weight: 78732,
    desc: "Prestigious silvery-white heavy metal with an enduring brilliant luster and tarnish-proof purity.",
    lostMetal: "Anodite",
    lostMetalDesc: "Iridescent shifting violet sheen.",
    styles: Object.freeze(["torus", "aurora-gyro", "hyper-storm", "apothesis"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  Object.freeze({
    id: "connoisseur_3",
    stage: "LATE",
    stageGroup: "Connoisseur",
    fluxMultiplier: 1.25,
    anchorMetal: "Mithril",
    weight: 78948,
    desc: "Luminous true-silver sheen with celestial blue refraction, feather-light yet impervious as diamond.",
    lostMetal: "Orichalcum",
    lostMetalDesc: "Fiery golden-bronze mythic metal radiating holy solar luminescence and draconic flame.",
    styles: Object.freeze(["fiendish", "draconian", "seraph-halo", "sol-forge"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  // Jaeger (1.2x)
  Object.freeze({
    id: "jaeger_1",
    stage: "LATE",
    stageGroup: "Jaeger",
    fluxMultiplier: 1.2,
    anchorMetal: "Titanium",
    weight: 294435,
    desc: "Sleek gunmetal-gray with a low-weight luster and iridescent purple-blue heat tint.",
    lostMetal: "Luna_Titanium",
    lostMetalDesc: "Ultra-resilient lunar-forged alloy combining extreme tensile flexibility with vacuum resistance.",
    styles: Object.freeze(["myomer-exoskeleton", "apex-hydrolics", "v-fin-armature"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "jaeger_2",
    stage: "LATE",
    stageGroup: "Jaeger",
    fluxMultiplier: 1.2,
    anchorMetal: "Nano_Crystaline_Steel",
    weight: 295245,
    desc: "Seamless dark titanium-gray surface with microscopic crystalline grain and high tensile strength.",
    lostMetal: "SynCrystal-Fiber-Matrix",
    lostMetalDesc: "Micro-braided synthetic crystalline weave dissipating severe kinetic and ballistic impacts.",
    styles: Object.freeze(["alpha-core", "gamma-frame", "zeon-zaku"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "jaeger_3",
    stage: "LATE",
    stageGroup: "Jaeger",
    fluxMultiplier: 1.2,
    anchorMetal: "Dirac-Lattice",
    weight: 296055,
    desc: "Dirac points in graphene physics where electrons behave like massless particles; ideal for quantum shields.",
    lostMetal: "Ares-Tether-Weave",
    lostMetalDesc: "Hyper-tensile quantum tether alloy threaded with self-repairing nanite conduits.",
    styles: Object.freeze(["monomolecular-clasp", "nanite-lattice", "psycho_lattice", "moonlight-nano-core"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  // Rabbit_Hole (1.5x)
  Object.freeze({
    id: "rabbit_hole_1",
    stage: "LATE",
    stageGroup: "Rabbit_Hole",
    fluxMultiplier: 1.5,
    anchorMetal: "Burnt_Steel",
    weight: 1060074,
    desc: "Charred charcoal-black tempered metal with dull iridescent oil-slick highlights.",
    lostMetal: "Hellish_Iron",
    lostMetalDesc: "Smoldering brimstone-infused volcanic black iron pulsing with infernal heat and crackling embers.",
    styles: Object.freeze(["ember-loop", "cinder-vertibrae", "sin-hasp", "infernus-hasp"]),
    maxInnerLinkLevel: 4,
    maxHoningCap: 21
  }),
  Object.freeze({
    id: "rabbit_hole_2",
    stage: "LATE",
    stageGroup: "Rabbit_Hole",
    fluxMultiplier: 1.5,
    anchorMetal: "Void_Steel",
    weight: 1062990,
    desc: "Matte abyss-black alloy absorbing ambient light with deep purple-indigo edge refraction.",
    lostMetal: "Slit_Vein",
    lostMetalDesc: "Viscous, abyssal crimson-black alloy weeping microscopic dimensional rift tears.",
    styles: Object.freeze(["primordial-obelisk", "rift-shackle", "abominating-maw"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  }),
  Object.freeze({
    id: "rabbit_hole_3",
    stage: "LATE",
    stageGroup: "Rabbit_Hole",
    fluxMultiplier: 1.5,
    anchorMetal: "Princes_Heart",
    weight: 1065906,
    desc: "Pulsing crimson-gold crystalline core radiating internal ethereal luminescence and noble warmth.",
    lostMetal: "Filament",
    lostMetalDesc: "Micro-fine solar-spun auric threading that channels primordial stellar energy and soul resonance.",
    styles: Object.freeze(["crowning-star", "soul-cage", "soverign-chrysallis"]),
    maxInnerLinkLevel: 3,
    maxHoningCap: 16
  })
]);
var ORDERED_STAGE_GROUPS = Object.freeze([
  "Awake",
  "Scraper",
  "Breaker",
  "Brigadier",
  "Overclocker",
  "Polterguest",
  "Connoisseur",
  "Jaeger",
  "Rabbit_Hole"
]);

// src/core/itemcraft/constants/cosmicCores.ts
var ENGRAM_SUPERCLUSTER_SHIMMER_ID = "engram_supercluster_shimmer";

// src/core/itemcraft/constants/reagents.ts
var COLD_QUENCH_ITEM_ID = "reagent_cold_quench";
var SACRIFICIAL_ANODE_ITEM_ID = "reagent_sacrificial_anode";
var TENSION_WARD_ITEM_ID = "reagent_tension_ward";
var INFUSED_PURITY_ITEM_ID = "reagent_infused_purity";
var REMNANT_MIASMA_ITEM_ID = "reagent_remnant_miasma";
var ANNEALED_IMPRINT_ITEM_ID = "reagent_annealed_imprint";
var SHARD_EARLY_ITEM_ID = "shard_early";
var SHARD_MID_ITEM_ID = "shard_mid";
var SHARD_LATE_ITEM_ID = "shard_late";
var CATALYST_TIER1_TRAPEZOHEDRAL_ID = "catalyst_tier1_trapezohedral";
var CATALYST_TIER2_DIPYRAMIDAL_ID = "catalyst_tier2_dipyramidal";
var CATALYST_TIER3_ARCHIMEDEAN_ID = "catalyst_tier3_archimedean";
var HONE_STONE_PREFIX = "hone_stone_";
var ENGRAM_HEAT_SINK_ITEM_ID = "engram_heat_sink";
var ENGRAM_OVER_CLOCK_ITEM_ID = "engram_over_clock";
var SEED_SOUL_ITEM_ID = "seed_soul";
var SEED_BLOOD_RED_ITEM_ID = "seed_blood_red";
var DICE_CAPSULE_ITEM_ID = "artifact_dice_capsule";
var STAGE_FLUX_CATALOG = Object.freeze({
  Awake: Object.freeze({
    id: "flux_dilute",
    name: "Dilute Flux",
    stageGroup: "Awake",
    multiplier: STAGE_FLUX_MULTIPLIERS.Awake,
    // 1.25
    color: "#38bdf8",
    icon: "flux",
    rarity: "COMMON",
    desc: "Unlocks Awake stage-group combinations (1.25x). Repairs fracture when used with a single link."
  }),
  Scraper: Object.freeze({
    id: "flux_concentrate",
    name: "Concentrate Flux",
    stageGroup: "Scraper",
    multiplier: STAGE_FLUX_MULTIPLIERS.Scraper,
    // 1.2
    color: "#94a3b8",
    icon: "flux",
    rarity: "COMMON",
    desc: "Unlocks Scraper stage-group combinations (1.2x). Repairs fracture when used with a single link."
  }),
  Breaker: Object.freeze({
    id: "flux_ferro_bound",
    name: "Ferro-Bound Flux",
    stageGroup: "Breaker",
    multiplier: STAGE_FLUX_MULTIPLIERS.Breaker,
    // 1.25
    color: "#cbd5e1",
    icon: "flux",
    rarity: "UNCOMMON",
    desc: "Unlocks Breaker stage-group combinations (1.25x). Repairs fracture when used with a single link."
  }),
  Brigadier: Object.freeze({
    id: "flux_superior",
    name: "Superior Flux",
    stageGroup: "Brigadier",
    multiplier: STAGE_FLUX_MULTIPLIERS.Brigadier,
    // 1.2
    color: "#60a5fa",
    icon: "flux",
    rarity: "UNCOMMON",
    desc: "Unlocks Brigadier stage-group combinations (1.2x). Repairs fracture when used with a single link."
  }),
  Overclocker: Object.freeze({
    id: "flux_silica_cell",
    name: "Silica-Cell Flux",
    stageGroup: "Overclocker",
    multiplier: STAGE_FLUX_MULTIPLIERS.Overclocker,
    // 1.5
    color: "#f59e0b",
    icon: "flux",
    rarity: "RARE",
    desc: "Unlocks Overclocker stage-group combinations (1.5x). Repairs fracture when used with a single link."
  }),
  Polterguest: Object.freeze({
    id: "flux_entangled_eboni",
    name: "Entangled-Eboni Flux",
    stageGroup: "Polterguest",
    multiplier: STAGE_FLUX_MULTIPLIERS.Polterguest,
    // 1.2
    color: "#c084fc",
    icon: "flux",
    rarity: "RARE",
    desc: "Unlocks Polterguest stage-group combinations (1.2x). Repairs fracture when used with a single link."
  }),
  Connoisseur: Object.freeze({
    id: "flux_woven_platina",
    name: "Woven-Platina Flux",
    stageGroup: "Connoisseur",
    multiplier: STAGE_FLUX_MULTIPLIERS.Connoisseur,
    // 1.25
    color: "#fbbf24",
    icon: "flux",
    rarity: "EPIC",
    desc: "Unlocks Connoisseur stage-group combinations (1.25x). Repairs fracture when used with a single link."
  }),
  Jaeger: Object.freeze({
    id: "flux_new_type",
    name: "New-Type Flux",
    stageGroup: "Jaeger",
    multiplier: STAGE_FLUX_MULTIPLIERS.Jaeger,
    // 1.2
    color: "#2dd4bf",
    icon: "flux",
    rarity: "EPIC",
    desc: "Unlocks Jaeger stage-group combinations (1.2x). Repairs fracture when used with a single link."
  }),
  Rabbit_Hole: Object.freeze({
    id: "flux_primordial",
    name: "Primordial Flux",
    stageGroup: "Rabbit_Hole",
    multiplier: STAGE_FLUX_MULTIPLIERS.Rabbit_Hole,
    // 1.5
    color: "#f43f5e",
    icon: "flux",
    rarity: "LEGENDARY",
    desc: "Unlocks Rabbit_Hole cosmic combinations (1.5x). Repairs fracture when used with a single link."
  })
});
var PROGRESSION_STAGE_META = Object.freeze({
  EARLY: Object.freeze({
    id: SHARD_EARLY_ITEM_ID,
    rank: 0,
    name: "Aetheric Shard (Early Stage)",
    rarity: "UNCOMMON",
    color: "#94a3b8",
    powerRating: 60
  }),
  MID: Object.freeze({
    id: SHARD_MID_ITEM_ID,
    rank: 1,
    name: "Aetheric Shard (Mid Stage)",
    rarity: "RARE",
    color: "#38bdf8",
    powerRating: 110
  }),
  LATE: Object.freeze({
    id: SHARD_LATE_ITEM_ID,
    rank: 2,
    name: "Aetheric Shard (Late Stage)",
    rarity: "EPIC",
    color: "#c084fc",
    powerRating: 175
  })
});
var PLASMA_CAPSULE_TIERS = Object.freeze({
  tier_c: Object.freeze({
    tier: "tier_c",
    id: "capsule_plasma_tier_c",
    name: "Plasma Capsule [Tier C]",
    rarity: "COMMON",
    guaranteedTensors: 150,
    prizeDrawCount: 1,
    rareLuckBonus: 1,
    miasmaCost: 2,
    color: "#94a3b8"
  }),
  tier_b: Object.freeze({
    tier: "tier_b",
    id: "capsule_plasma_tier_b",
    name: "Plasma Capsule [Tier B]",
    rarity: "UNCOMMON",
    guaranteedTensors: 300,
    prizeDrawCount: 1,
    rareLuckBonus: 1.25,
    miasmaCost: 4,
    color: "#22c55e"
  }),
  tier_a: Object.freeze({
    tier: "tier_a",
    id: "capsule_plasma_tier_a",
    name: "Plasma Capsule [Tier A]",
    rarity: "RARE",
    guaranteedTensors: 600,
    prizeDrawCount: 2,
    rareLuckBonus: 1.6,
    miasmaCost: 8,
    color: "#38bdf8"
  }),
  tier_s: Object.freeze({
    tier: "tier_s",
    id: "capsule_plasma_tier_s",
    name: "Plasma Capsule [Tier S]",
    rarity: "LEGENDARY",
    guaranteedTensors: 1200,
    prizeDrawCount: 3,
    rareLuckBonus: 2.2,
    miasmaCost: 15,
    color: "#f59e0b"
  })
});

// src/core/monetization/storeBundles.ts
var CONTAINER_A1_ITEM_ID = "container_a1";
var CAPSULE_PLASMA_TIER_C_ID = "capsule_plasma_tier_c";
var CAPSULE_PLASMA_TIER_B_ID = "capsule_plasma_tier_b";
var CAPSULE_PLASMA_TIER_A_ID = "capsule_plasma_tier_a";
var CAPSULE_PLASMA_TIER_S_ID = "capsule_plasma_tier_s";
var HONE_STONE_X1_ITEM_ID = `${HONE_STONE_PREFIX}1`;
var HONE_STONE_X2_ITEM_ID = `${HONE_STONE_PREFIX}2`;
var HONE_STONE_X3_ITEM_ID = `${HONE_STONE_PREFIX}3`;
var DEFAULT_OFFLINE_GRACE_DAYS = 7;
function formatCentsShort(amountCents) {
  return `$${(amountCents / 100).toFixed(2)}`;
}
function formatCentsUsd(amountCents, currency = "usd") {
  return `${formatCentsShort(amountCents)} ${currency.toUpperCase()}`;
}
var SKU_PRICE_CENTS = Object.freeze({
  "upgrade-gold-echelon": 1299,
  "upgrade-linguistics": 599,
  "upgrade-themes": 499,
  "upgrade-gold-echelon-engramtic": 1299,
  "upgrade-engramatic-apex": 2699,
  "upgrade-engramatic-apex-special": 2499,
  "bundle-workshop-master-kit": 699,
  "bundle-workshop-master-special": 499,
  "bundle-craftsman-kit": 399,
  "bundle-celestial-cargo": 499,
  "bundle-companion-pack": 499
});
var GOLD_PRICE_SHORT = formatCentsShort(SKU_PRICE_CENTS["upgrade-gold-echelon"]);
var GOLD_PRICE_USD = formatCentsUsd(SKU_PRICE_CENTS["upgrade-gold-echelon"]);
var LINGUISTICS_PRICE_SHORT = formatCentsShort(SKU_PRICE_CENTS["upgrade-linguistics"]);
var LINGUISTICS_PRICE_USD = formatCentsUsd(SKU_PRICE_CENTS["upgrade-linguistics"]);
var THEMES_PRICE_SHORT = formatCentsShort(SKU_PRICE_CENTS["upgrade-themes"]);
var THEMES_PRICE_USD = formatCentsUsd(SKU_PRICE_CENTS["upgrade-themes"]);
var STORE_UPGRADE_MANIFEST = Object.freeze({
  "upgrade-gold-echelon": Object.freeze({
    id: "upgrade-gold-echelon",
    tier: "gold_echelon",
    storeKicker: "All-Access Edition",
    storeTitle: "Gold-Echelon Lifetime Edition",
    hubBadge: "BEST VALUE \u2022 ALL-ACCESS EDITION",
    hubTitle: "Gold-Echelon Lifetime",
    priceUsd: GOLD_PRICE_USD,
    priceShort: GOLD_PRICE_SHORT,
    storeDescription: "Unlocks every feature suite, all 54 faceted trinket charms, 50k staking vault, and a one-time workshop welcome kit.",
    bullets: Object.freeze([
      "Optimized Linguistics Suite + Pro Themes & Studio Suite",
      "All fonts, color themes, and 54 faceted trinket charms",
      "50k Tensor Staking Vault + 2,000 T/day reading dividends",
      "Includes 1 Gold-Echelon workshop welcome kit on first activation"
    ]),
    hubPerks: Object.freeze([
      "All 12 Pro Themes & Custom Theme Studio",
      "All Pro Fonts & Custom Typography Tools",
      "All 54 Faceted Trinket Charms Unlocked",
      "Freeform Viewport Drag & Collapsing Focus",
      "50k Tensor Staking Vault (pays 100k+ return, 7d cycle)",
      "2,000 T/day Bonus on >=1.5k Word Reads",
      "Gold-Echelon Workshop Welcome Kit (Heat-Sink, Over-Clock, Hone-Stones & Reagents)"
    ]),
    precontractNote: "Digital license key \xB7 Compatible with Tensor Reader MV3",
    storeCtaLabel: "Buy Gold-Echelon Edition",
    storeCtaAriaLabel: `Checkout Gold-Echelon Lifetime Edition for ${GOLD_PRICE_USD} via Stripe (opens in new tab)`,
    hubCtaAriaKey: "hubBuyGoldAria",
    hubCtaAriaFallback: `Buy Gold-Echelon Lifetime Edition (${GOLD_PRICE_SHORT}) via external Stripe checkout (opens in new tab)`,
    hubCtaLabelKey: "hubBuyGoldBtn",
    hubCtaFallback: "\u2726 Buy Gold-Echelon Edition (Checkout \u2197)",
    isFeatured: true
  }),
  "upgrade-linguistics": Object.freeze({
    id: "upgrade-linguistics",
    tier: "linguistics",
    storeKicker: "Typography Suite",
    storeTitle: "Optimized Linguistics Suite",
    hubBadge: "TYPOGRAPHY SUITE",
    hubTitle: "Optimized Linguistics Suite",
    priceUsd: LINGUISTICS_PRICE_USD,
    priceShort: LINGUISTICS_PRICE_SHORT,
    storeDescription: "Permanent access to specialized bionic fixation fonts, dyslexia presets, and custom TTF/OTF & web font importing.",
    bullets: Object.freeze([
      "Fast-Sans, Fast-Serif, Fast-Mono, OpenDyslexic & Lexend",
      "Custom TTF/OTF & web font importer + viewport drag & collapsing focus"
    ]),
    hubPerks: Object.freeze([
      "All Pro Font Presets (Serifs, Lexend, Mono)",
      "Custom Font Tools (TTF/OTF & Web Font Import)",
      "Modal Freeform Viewport Dragging",
      "Collapsing Dual-Ocular Focus Mode"
    ]),
    precontractNote: "Digital license key \xB7 Non-subscription",
    storeCtaLabel: "Buy Linguistics Suite",
    storeCtaAriaLabel: `Checkout Optimized Linguistics Suite for ${LINGUISTICS_PRICE_USD} via Stripe (opens in new tab)`,
    hubCtaAriaKey: "hubBuyLinguisticsAria",
    hubCtaAriaFallback: `Buy Optimized Linguistics Suite (${LINGUISTICS_PRICE_SHORT}) via external Stripe checkout (opens in new tab)`,
    hubCtaLabelKey: "hubBuyLinguisticsBtn",
    hubCtaFallback: "Buy Linguistics Suite (Checkout \u2197)"
  }),
  "upgrade-themes": Object.freeze({
    id: "upgrade-themes",
    tier: "themes",
    storeKicker: "Theme Studio Suite",
    storeTitle: "Pro Themes & Studio Suite",
    hubBadge: "THEME STUDIO SUITE",
    hubTitle: "Pro Themes & Studio Suite",
    priceUsd: THEMES_PRICE_USD,
    priceShort: THEMES_PRICE_SHORT,
    storeDescription: "Permanent unlock of curated editorial palettes and the 12-token Custom Theme Studio for extended reading comfort.",
    bullets: Object.freeze([
      "Catppuccin, Tokyo Night, Dracula, Night Owl, Ayu & Dainty",
      "12-Token Custom Theme Studio + viewport drag & collapsing focus"
    ]),
    hubPerks: Object.freeze([
      "All 12 Pro Theme Presets (Catppuccin, Tokyo, etc.)",
      "Custom Theme Studio (12-Token Harmony Designer)",
      "Modal Freeform Viewport Dragging",
      "Collapsing Dual-Ocular Focus Mode"
    ]),
    precontractNote: "Digital license key \xB7 Non-subscription",
    storeCtaLabel: "Buy Pro Themes Suite",
    storeCtaAriaLabel: `Checkout Pro Themes & Studio Suite for ${THEMES_PRICE_USD} via Stripe (opens in new tab)`,
    hubCtaAriaKey: "hubBuyThemesAria",
    hubCtaAriaFallback: `Buy Pro Themes & Studio Suite (${THEMES_PRICE_SHORT}) via external Stripe checkout (opens in new tab)`,
    hubCtaLabelKey: "hubBuyThemesBtn",
    hubCtaFallback: "Buy Pro Themes Suite (Checkout \u2197)"
  })
});
var STORE_UPGRADE_LIST = Object.freeze([
  STORE_UPGRADE_MANIFEST["upgrade-gold-echelon"],
  STORE_UPGRADE_MANIFEST["upgrade-linguistics"],
  STORE_UPGRADE_MANIFEST["upgrade-themes"]
]);
function resolveCatalogItemName(itemId) {
  return ITEM_CATALOG[itemId]?.name ?? itemId;
}
function resolveCatalogItemTier(itemId, tierOverride) {
  return tierOverride ?? ITEM_CATALOG[itemId]?.baseTier ?? "COMMON";
}
var WORKSHOP_MASTER_KIT_GRANTS = Object.freeze([
  Object.freeze({ itemId: ENGRAM_HEAT_SINK_ITEM_ID, qty: 1, uniqueInstance: true, roleSummary: "25 charges" }),
  Object.freeze({ itemId: ENGRAM_OVER_CLOCK_ITEM_ID, qty: 1, uniqueInstance: true, roleSummary: "25 charges" }),
  Object.freeze({ itemId: ENGRAM_SUPERCLUSTER_SHIMMER_ID, qty: 1, uniqueInstance: true }),
  Object.freeze({ itemId: HONE_STONE_X1_ITEM_ID, qty: 1 }),
  Object.freeze({ itemId: HONE_STONE_X2_ITEM_ID, qty: 1 }),
  Object.freeze({ itemId: HONE_STONE_X3_ITEM_ID, qty: 1 }),
  Object.freeze({ itemId: COLD_QUENCH_ITEM_ID, qty: 15 }),
  Object.freeze({ itemId: SACRIFICIAL_ANODE_ITEM_ID, qty: 5 }),
  Object.freeze({ itemId: TENSION_WARD_ITEM_ID, qty: 2 }),
  Object.freeze({ itemId: CAPSULE_PLASMA_TIER_C_ID, qty: 2 }),
  Object.freeze({ itemId: CAPSULE_PLASMA_TIER_B_ID, qty: 1 }),
  Object.freeze({ itemId: CAPSULE_PLASMA_TIER_A_ID, qty: 1 }),
  Object.freeze({ itemId: INFUSED_PURITY_ITEM_ID, qty: 1 })
]);
var STORE_BUNDLE_MANIFEST = Object.freeze({
  "bundle-workshop-master-kit": Object.freeze({
    id: "bundle-workshop-master-kit",
    anchorId: "bundle-workshop-master-kit",
    titleKey: "bazaarBannerMasterKitTitle",
    subtitleKey: "bazaarBannerMasterKitSub",
    ctaKey: "bazaarBannerCta",
    tagKey: "bazaarBannerTagMasterKit",
    requiresProDefaultCollapse: true,
    storeKicker: "Repeatable Workshop Supply Kit",
    storeTitle: "Workshop Master Kit",
    priceUsd: formatCentsUsd(SKU_PRICE_CENTS["bundle-workshop-master-kit"]),
    storeDescription: "Repeatable Creation-Lab supply kit featuring Heat-Sink & Over-Clock Engrams, Hone-Stones X1\u2013X3, protective wards, and Plasma Capsules (no edition license included).",
    precontractNote: "Single-use redemption key per order \xB7 Repeatable",
    checkoutCtaLabel: "Checkout Workshop Master Kit",
    isFeatured: true,
    grants: WORKSHOP_MASTER_KIT_GRANTS
  }),
  "bundle-craftsman-kit": Object.freeze({
    id: "bundle-craftsman-kit",
    anchorId: "bundle-craftsman-kit",
    titleKey: "bazaarBannerCraftsmanTitle",
    subtitleKey: "bazaarBannerCraftsmanSub",
    ctaKey: "bazaarBannerCta",
    tagKey: "bazaarBannerTagWorkshop",
    storeKicker: "Workshop Safety Supplies",
    storeTitle: "Craftsman's Forge Kit",
    priceUsd: formatCentsUsd(SKU_PRICE_CENTS["bundle-craftsman-kit"]),
    storeDescription: "Honing protection, cooling, state preservation, and early/mid-stage aetheric shards for safer link upgrades.",
    precontractNote: "Single-use redemption key per order",
    checkoutCtaLabel: "Checkout Forge Kit",
    grants: Object.freeze([
      Object.freeze({ itemId: SACRIFICIAL_ANODE_ITEM_ID, qty: 6, roleSummary: "breakage diversion" }),
      Object.freeze({ itemId: TENSION_WARD_ITEM_ID, qty: 4, roleSummary: "fracture cap shield" }),
      Object.freeze({ itemId: COLD_QUENCH_ITEM_ID, qty: 8, roleSummary: "thermal reset" }),
      Object.freeze({ itemId: ANNEALED_IMPRINT_ITEM_ID, qty: 4, roleSummary: "rollback protection" }),
      Object.freeze({ itemId: SHARD_EARLY_ITEM_ID, qty: 5, roleSummary: "early-stage style & cap weave" }),
      Object.freeze({ itemId: SHARD_MID_ITEM_ID, qty: 2, roleSummary: "mid-stage style & cap weave" })
    ])
  }),
  "bundle-celestial-cargo": Object.freeze({
    id: "bundle-celestial-cargo",
    anchorId: "bundle-celestial-cargo",
    titleKey: "bazaarBannerCargoTitle",
    subtitleKey: "bazaarBannerCargoSub",
    ctaKey: "bazaarBannerCta",
    tagKey: "bazaarBannerTagCargo",
    storeKicker: "Storage & Telemetry Pack",
    storeTitle: "Celestial Cargo Bundle",
    priceUsd: formatCentsUsd(SKU_PRICE_CENTS["bundle-celestial-cargo"]),
    storeDescription: "Expanded 16-slot container storage paired with Tier B, A, and S Plasma Capsules plus 14 Remnant Miasma for immediate unsealing.",
    precontractNote: "Single-use redemption key per order",
    checkoutCtaLabel: "Checkout Cargo Bundle",
    grants: Object.freeze([
      Object.freeze({ itemId: CONTAINER_A1_ITEM_ID, qty: 1, uniqueInstance: true, roleSummary: "16 storage slots, 4\xD74" }),
      Object.freeze({ itemId: CAPSULE_PLASMA_TIER_B_ID, qty: 1 }),
      Object.freeze({ itemId: CAPSULE_PLASMA_TIER_A_ID, qty: 1 }),
      Object.freeze({ itemId: CAPSULE_PLASMA_TIER_S_ID, qty: 1 }),
      Object.freeze({ itemId: REMNANT_MIASMA_ITEM_ID, qty: 14, roleSummary: "capsule unseal fuel" })
    ])
  }),
  "bundle-companion-pack": Object.freeze({
    id: "bundle-companion-pack",
    anchorId: "bundle-companion-pack",
    titleKey: "bazaarBannerCompanionTitle",
    subtitleKey: "bazaarBannerCompanionSub",
    ctaKey: "bazaarBannerCta",
    tagKey: "bazaarBannerTagCompanion",
    storeKicker: "Companion Evolution Kit",
    storeTitle: "Soul Seed Companion Pack",
    priceUsd: formatCentsUsd(SKU_PRICE_CENTS["bundle-companion-pack"]),
    storeDescription: "Two distinct companion seeds, a 4-socket Polyhedral Capsule, 1 random Horizon Catalyst, and 25 Remnant Miasma for reading-driven growth.",
    precontractNote: "Single-use redemption key per order",
    checkoutCtaLabel: "Checkout Companion Pack",
    grants: Object.freeze([
      Object.freeze({ itemId: SEED_SOUL_ITEM_ID, qty: 1, uniqueInstance: true, roleSummary: "Companion Seed" }),
      Object.freeze({ itemId: SEED_BLOOD_RED_ITEM_ID, qty: 1, uniqueInstance: true, roleSummary: "Companion Seed" }),
      Object.freeze({ itemId: DICE_CAPSULE_ITEM_ID, qty: 1, uniqueInstance: true, roleSummary: "4-Socket Dice Capsule" }),
      Object.freeze({
        itemId: CATALYST_TIER1_TRAPEZOHEDRAL_ID,
        qty: 1,
        randomPool: Object.freeze([
          CATALYST_TIER1_TRAPEZOHEDRAL_ID,
          CATALYST_TIER2_DIPYRAMIDAL_ID,
          CATALYST_TIER3_ARCHIMEDEAN_ID
        ]),
        previewLabel: "Random Horizon Catalyst",
        displayNameOverride: "Random Horizon Catalyst (Trapezohedral / Dipyramidal / Archimedean)",
        roleSummary: "1 random Horizon Geometry Catalyst"
      }),
      Object.freeze({ itemId: REMNANT_MIASMA_ITEM_ID, qty: 25 })
    ])
  })
});
var STORE_BUNDLE_LIST = Object.freeze([
  STORE_BUNDLE_MANIFEST["bundle-workshop-master-kit"],
  STORE_BUNDLE_MANIFEST["bundle-craftsman-kit"],
  STORE_BUNDLE_MANIFEST["bundle-celestial-cargo"],
  STORE_BUNDLE_MANIFEST["bundle-companion-pack"]
]);
function buildBannerSpec(bundle) {
  const previewItems = bundle.grants.filter((grant) => grant.showInPreview !== false).map((grant) => {
    const baseLabel = grant.previewLabel ?? resolveCatalogItemName(grant.itemId);
    const label = grant.qty > 1 ? `${baseLabel} \xD7${grant.qty}` : baseLabel;
    return Object.freeze({
      itemId: grant.itemId,
      qty: grant.qty,
      label
    });
  });
  return Object.freeze({
    id: bundle.id,
    anchorId: bundle.anchorId,
    titleKey: bundle.titleKey,
    subtitleKey: bundle.subtitleKey,
    ctaKey: bundle.ctaKey,
    tagKey: bundle.tagKey,
    previewItems: Object.freeze(previewItems),
    ...bundle.requiresProDefaultCollapse !== void 0 ? { requiresProDefaultCollapse: bundle.requiresProDefaultCollapse } : {}
  });
}
function buildGrantItemsFromSpecs(grants) {
  return Object.freeze(
    grants.map(
      (grant) => Object.freeze({
        itemId: grant.itemId,
        qty: grant.qty,
        tier: resolveCatalogItemTier(grant.itemId, grant.tierOverride),
        ...grant.uniqueInstance !== void 0 ? { uniqueInstance: grant.uniqueInstance } : {},
        ...grant.randomPool ? { randomPool: grant.randomPool } : {}
      })
    )
  );
}
var STORE_BUNDLE_BANNERS = Object.freeze(
  STORE_BUNDLE_LIST.map(buildBannerSpec)
);
var STORE_BUNDLE_GRANTS = Object.freeze({
  "bundle-workshop-master-kit": buildGrantItemsFromSpecs(STORE_BUNDLE_MANIFEST["bundle-workshop-master-kit"].grants),
  "bundle-craftsman-kit": buildGrantItemsFromSpecs(STORE_BUNDLE_MANIFEST["bundle-craftsman-kit"].grants),
  "bundle-celestial-cargo": buildGrantItemsFromSpecs(STORE_BUNDLE_MANIFEST["bundle-celestial-cargo"].grants),
  "bundle-companion-pack": buildGrantItemsFromSpecs(STORE_BUNDLE_MANIFEST["bundle-companion-pack"].grants)
});
var GOLD_ECHELON_WELCOME_GRANTS = buildGrantItemsFromSpecs(WORKSHOP_MASTER_KIT_GRANTS);
var APEX_REGULAR_CENTS = SKU_PRICE_CENTS["upgrade-engramatic-apex"];
var APEX_SPECIAL_CENTS = SKU_PRICE_CENTS["upgrade-engramatic-apex-special"];
var APEX_SPECIAL_SAVINGS_CENTS = Math.max(0, APEX_REGULAR_CENTS - APEX_SPECIAL_CENTS);
var STORE_ENGRAMATIC_APEX_SPEC = Object.freeze({
  id: "upgrade-engramatic-apex",
  specialSku: "upgrade-engramatic-apex-special",
  kicker: "Complete Edition",
  storeTitle: "Engramatic Apex",
  checkoutTitle: "Tensor Reader - Engramatic Apex",
  specialCheckoutTitle: "Tensor Reader - Engramatic Apex (Special)",
  priceUsd: formatCentsUsd(APEX_REGULAR_CENTS),
  priceShort: formatCentsShort(APEX_REGULAR_CENTS),
  specialPriceUsd: formatCentsUsd(APEX_SPECIAL_CENTS),
  specialPriceShort: formatCentsShort(APEX_SPECIAL_CENTS),
  savingsLabel: `Initial-Year Release Pricing Applied (Save ${formatCentsShort(APEX_SPECIAL_SAVINGS_CENTS)})`,
  ctaLabel: "Buy Now",
  ctaAriaLabel: `Checkout Tensor Reader - Engramatic Apex for ${formatCentsUsd(APEX_REGULAR_CENTS)} via Stripe (opens in new tab)`,
  specialCtaAriaLabel: `Checkout Tensor Reader - Engramatic Apex (Special) for ${formatCentsUsd(APEX_SPECIAL_CENTS)} via Stripe (opens in new tab)`,
  detailsHeading: "Details:",
  detailsLead: "Included in your Engramatic Apex purchase:",
  includedPurchases: Object.freeze([
    "Gold-Echelon Lifetime License (Linguistics + Pro Themes & Studio)",
    "All Trinket Charms & 50k Tensor Staking Vault",
    "All 4 Creation-Lab Bundles: Workshop Master (via Gold-Echelon), Craftsman's Forge Kit, Celestial Cargo & Companion Pack"
  ]),
  extrasLead: "Complete bundle manifest & workshop grants:",
  extrasBullets: Object.freeze([
    "Workshop Master Kit (13-Item Gold-Echelon Welcome Grant): Heat-Sink & Over-Clock Engrams, Hone-Stones X1\u2013X3 & Reagents",
    "Craftsman's Forge Kit: Sacrificial Anodes, Tension Wards, Cold-Quench, Annealed Imprints & Early/Mid Shards",
    "Celestial Cargo Bundle: 16-Slot Container \u03A3-16, Tier B/A/S Plasma Capsules & 14 Remnant Miasma",
    "Soul Seed Companion Pack: Soul & Blood-red Seeds, 4-Socket Polyhedral Capsule, Random Horizon Catalyst & 25 Miasma",
    "One-time complete ownership \xB7 Zero recurring subscriptions"
  ])
});
var ITEM_TENSOR_VALUATION_TABLE = Object.freeze({
  [ENGRAM_HEAT_SINK_ITEM_ID]: 4500,
  [ENGRAM_OVER_CLOCK_ITEM_ID]: 6e3,
  [ENGRAM_SUPERCLUSTER_SHIMMER_ID]: 2500,
  [HONE_STONE_X1_ITEM_ID]: 1200,
  [HONE_STONE_X2_ITEM_ID]: 2400,
  [HONE_STONE_X3_ITEM_ID]: 4800,
  [COLD_QUENCH_ITEM_ID]: 650,
  [SACRIFICIAL_ANODE_ITEM_ID]: 1400,
  [TENSION_WARD_ITEM_ID]: 1600,
  [ANNEALED_IMPRINT_ITEM_ID]: 2800,
  [INFUSED_PURITY_ITEM_ID]: 3200,
  [SHARD_EARLY_ITEM_ID]: 1100,
  [SHARD_MID_ITEM_ID]: 2600,
  [CAPSULE_PLASMA_TIER_C_ID]: 1500,
  [CAPSULE_PLASMA_TIER_B_ID]: 3200,
  [CAPSULE_PLASMA_TIER_A_ID]: 6500,
  [CAPSULE_PLASMA_TIER_S_ID]: 14e3,
  [CONTAINER_A1_ITEM_ID]: 5e4,
  [SEED_SOUL_ITEM_ID]: 3500,
  [SEED_BLOOD_RED_ITEM_ID]: 3500,
  [DICE_CAPSULE_ITEM_ID]: 18e3,
  [CATALYST_TIER1_TRAPEZOHEDRAL_ID]: 4200,
  [CATALYST_TIER2_DIPYRAMIDAL_ID]: 4200,
  [CATALYST_TIER3_ARCHIMEDEAN_ID]: 4200,
  [REMNANT_MIASMA_ITEM_ID]: 180
});
var MASTER_REGULAR_CENTS = SKU_PRICE_CENTS["bundle-workshop-master-kit"];
var MASTER_SPECIAL_CENTS = SKU_PRICE_CENTS["bundle-workshop-master-special"];
var MASTER_SPECIAL_SAVINGS_CENTS = Math.max(0, MASTER_REGULAR_CENTS - MASTER_SPECIAL_CENTS);
var STORE_MASTER_INITIAL_YEAR_SPEC = Object.freeze({
  sku: "bundle-workshop-master-special",
  checkoutTitle: "Workshop Master Kit (Special)",
  regularPriceUsd: formatCentsUsd(MASTER_REGULAR_CENTS),
  regularPriceShort: formatCentsShort(MASTER_REGULAR_CENTS),
  initialYearPriceUsd: formatCentsUsd(MASTER_SPECIAL_CENTS),
  initialYearPriceShort: formatCentsShort(MASTER_SPECIAL_CENTS),
  savingsLabel: `Initial-Year Release Pricing Applied (Save ${formatCentsShort(MASTER_SPECIAL_SAVINGS_CENTS)})`
});
var STORE_BUNDLE_VISUAL_META = Object.freeze({
  "bundle-craftsman-kit": Object.freeze({
    rolePill: "Best For: Honing Safety",
    emblemKey: "craftsman",
    highlightItemIds: Object.freeze([
      SACRIFICIAL_ANODE_ITEM_ID,
      TENSION_WARD_ITEM_ID,
      COLD_QUENCH_ITEM_ID,
      ANNEALED_IMPRINT_ITEM_ID
    ])
  }),
  "bundle-celestial-cargo": Object.freeze({
    rolePill: "Best For: Storage & Drops",
    emblemKey: "celestial",
    highlightItemIds: Object.freeze([
      CONTAINER_A1_ITEM_ID,
      CAPSULE_PLASMA_TIER_S_ID,
      CAPSULE_PLASMA_TIER_A_ID,
      REMNANT_MIASMA_ITEM_ID
    ])
  }),
  "bundle-companion-pack": Object.freeze({
    rolePill: "Best For: Companions",
    emblemKey: "companion",
    highlightItemIds: Object.freeze([
      SEED_SOUL_ITEM_ID,
      DICE_CAPSULE_ITEM_ID,
      CATALYST_TIER1_TRAPEZOHEDRAL_ID,
      REMNANT_MIASMA_ITEM_ID
    ])
  })
});
var MASTER_BUNDLE_FAN_ITEM_IDS = Object.freeze([
  ENGRAM_HEAT_SINK_ITEM_ID,
  ENGRAM_OVER_CLOCK_ITEM_ID,
  ENGRAM_SUPERCLUSTER_SHIMMER_ID,
  HONE_STONE_X3_ITEM_ID,
  CAPSULE_PLASMA_TIER_A_ID
]);
var STANDARD_ADDON_BUNDLE_SKUS = Object.freeze([
  "bundle-workshop-master-kit",
  "bundle-craftsman-kit",
  "bundle-celestial-cargo",
  "bundle-companion-pack"
]);
var STANDARD_CHECKBOX_ADDON_POLICY = Object.freeze({
  allowedAddonSkus: STANDARD_ADDON_BUNDLE_SKUS,
  maxQuantityPerAddon: 1,
  maxTotalAddonUnits: 4
});
var SKU_AUTHORITY_CATALOG = Object.freeze({
  "upgrade-gold-echelon": Object.freeze({
    sku: "upgrade-gold-echelon",
    kind: "upgrade",
    tier: "gold_echelon",
    bundles: Object.freeze([]),
    expectedAmountCents: SKU_PRICE_CENTS["upgrade-gold-echelon"],
    currency: "usd",
    displayTitle: STORE_UPGRADE_MANIFEST["upgrade-gold-echelon"].storeTitle,
    flags: Object.freeze({
      singleUse: false,
      maxActivations: 3,
      welcomeGrant: true,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    }),
    addonPolicy: STANDARD_CHECKBOX_ADDON_POLICY
  }),
  "upgrade-linguistics": Object.freeze({
    sku: "upgrade-linguistics",
    kind: "upgrade",
    tier: "linguistics",
    bundles: Object.freeze([]),
    expectedAmountCents: SKU_PRICE_CENTS["upgrade-linguistics"],
    currency: "usd",
    displayTitle: STORE_UPGRADE_MANIFEST["upgrade-linguistics"].storeTitle,
    flags: Object.freeze({
      singleUse: false,
      maxActivations: 3,
      welcomeGrant: false,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    }),
    addonPolicy: STANDARD_CHECKBOX_ADDON_POLICY
  }),
  "upgrade-themes": Object.freeze({
    sku: "upgrade-themes",
    kind: "upgrade",
    tier: "themes",
    bundles: Object.freeze([]),
    expectedAmountCents: SKU_PRICE_CENTS["upgrade-themes"],
    currency: "usd",
    displayTitle: STORE_UPGRADE_MANIFEST["upgrade-themes"].storeTitle,
    flags: Object.freeze({
      singleUse: false,
      maxActivations: 3,
      welcomeGrant: false,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    }),
    addonPolicy: STANDARD_CHECKBOX_ADDON_POLICY
  }),
  "upgrade-gold-echelon-engramtic": Object.freeze({
    sku: "upgrade-gold-echelon-engramtic",
    kind: "composite",
    tier: "gold_echelon",
    bundles: Object.freeze([]),
    expectedAmountCents: SKU_PRICE_CENTS["upgrade-gold-echelon-engramtic"],
    currency: "usd",
    displayTitle: "Gold-Echelon + Creation-Lab Bundle",
    flags: Object.freeze({
      singleUse: false,
      maxActivations: 3,
      welcomeGrant: true,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    }),
    addonPolicy: Object.freeze({
      ...STANDARD_CHECKBOX_ADDON_POLICY,
      compatiblePrimaryPriceSkus: Object.freeze(["upgrade-gold-echelon"])
    })
  }),
  "upgrade-engramatic-apex": Object.freeze({
    sku: "upgrade-engramatic-apex",
    kind: "composite",
    tier: "gold_echelon",
    bundles: Object.freeze([
      "bundle-craftsman-kit",
      "bundle-celestial-cargo",
      "bundle-companion-pack"
    ]),
    expectedAmountCents: SKU_PRICE_CENTS["upgrade-engramatic-apex"],
    currency: "usd",
    displayTitle: STORE_ENGRAMATIC_APEX_SPEC.checkoutTitle,
    flags: Object.freeze({
      singleUse: false,
      maxActivations: 3,
      welcomeGrant: true,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    })
  }),
  "upgrade-engramatic-apex-special": Object.freeze({
    sku: "upgrade-engramatic-apex-special",
    kind: "composite",
    tier: "gold_echelon",
    bundles: Object.freeze([
      "bundle-craftsman-kit",
      "bundle-celestial-cargo",
      "bundle-companion-pack"
    ]),
    expectedAmountCents: SKU_PRICE_CENTS["upgrade-engramatic-apex-special"],
    currency: "usd",
    displayTitle: STORE_ENGRAMATIC_APEX_SPEC.specialCheckoutTitle,
    flags: Object.freeze({
      singleUse: false,
      maxActivations: 3,
      welcomeGrant: true,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    })
  }),
  "bundle-workshop-master-kit": Object.freeze({
    sku: "bundle-workshop-master-kit",
    kind: "bundle",
    tier: "free",
    bundles: Object.freeze(["bundle-workshop-master-kit"]),
    expectedAmountCents: SKU_PRICE_CENTS["bundle-workshop-master-kit"],
    currency: "usd",
    displayTitle: STORE_BUNDLE_MANIFEST["bundle-workshop-master-kit"].storeTitle,
    flags: Object.freeze({
      singleUse: true,
      maxActivations: 1,
      welcomeGrant: false,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    }),
    addonPolicy: STANDARD_CHECKBOX_ADDON_POLICY
  }),
  "bundle-workshop-master-special": Object.freeze({
    sku: "bundle-workshop-master-special",
    kind: "bundle",
    tier: "free",
    bundles: Object.freeze(["bundle-workshop-master-kit"]),
    expectedAmountCents: SKU_PRICE_CENTS["bundle-workshop-master-special"],
    currency: "usd",
    displayTitle: STORE_MASTER_INITIAL_YEAR_SPEC.checkoutTitle,
    flags: Object.freeze({
      singleUse: true,
      maxActivations: 1,
      welcomeGrant: false,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    })
  }),
  "bundle-craftsman-kit": Object.freeze({
    sku: "bundle-craftsman-kit",
    kind: "bundle",
    tier: "free",
    bundles: Object.freeze(["bundle-craftsman-kit"]),
    expectedAmountCents: SKU_PRICE_CENTS["bundle-craftsman-kit"],
    currency: "usd",
    displayTitle: STORE_BUNDLE_MANIFEST["bundle-craftsman-kit"].storeTitle,
    flags: Object.freeze({
      singleUse: true,
      maxActivations: 1,
      welcomeGrant: false,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    }),
    addonPolicy: STANDARD_CHECKBOX_ADDON_POLICY
  }),
  "bundle-celestial-cargo": Object.freeze({
    sku: "bundle-celestial-cargo",
    kind: "bundle",
    tier: "free",
    bundles: Object.freeze(["bundle-celestial-cargo"]),
    expectedAmountCents: SKU_PRICE_CENTS["bundle-celestial-cargo"],
    currency: "usd",
    displayTitle: STORE_BUNDLE_MANIFEST["bundle-celestial-cargo"].storeTitle,
    flags: Object.freeze({
      singleUse: true,
      maxActivations: 1,
      welcomeGrant: false,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    }),
    addonPolicy: STANDARD_CHECKBOX_ADDON_POLICY
  }),
  "bundle-companion-pack": Object.freeze({
    sku: "bundle-companion-pack",
    kind: "bundle",
    tier: "free",
    bundles: Object.freeze(["bundle-companion-pack"]),
    expectedAmountCents: SKU_PRICE_CENTS["bundle-companion-pack"],
    currency: "usd",
    displayTitle: STORE_BUNDLE_MANIFEST["bundle-companion-pack"].storeTitle,
    flags: Object.freeze({
      singleUse: true,
      maxActivations: 1,
      welcomeGrant: false,
      graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
      revocable: true
    }),
    addonPolicy: STANDARD_CHECKBOX_ADDON_POLICY
  })
});
var QUIZ_BONUS_TENSORS_BY_SKU = Object.freeze({
  "upgrade-themes": 1e4,
  "upgrade-linguistics": 1e4,
  "upgrade-gold-echelon": 25e3,
  "upgrade-gold-echelon-engramtic": 25e3,
  "upgrade-engramatic-apex": 5e4,
  "upgrade-engramatic-apex-special": 5e4
});

// src/infrastructure/licensing/storeConfig.ts
var PRODUCTION_STORE_ORIGIN = "https://tensorreader.app";
var PRODUCTION_WWW_STORE_ORIGIN = "https://www.tensorreader.app";
var PRODUCTION_ALLOWED_STORE_ORIGINS = Object.freeze([
  PRODUCTION_STORE_ORIGIN,
  PRODUCTION_WWW_STORE_ORIGIN
]);
var ORDER_EMAIL_ADDRESS = "orders@tensorreader.app";
var STORE_SUCCESS_BRIDGE_MATCHES = Object.freeze([
  "https://tensorreader.app/store/success*",
  "https://www.tensorreader.app/store/success*"
]);
var STORE_SUCCESS_BRIDGE_PROTOCOL = Object.freeze({
  readyAttr: "data-extension-bridge",
  readyValue: "ready",
  readyEvent: "tensorreader:bridge-ready",
  activateButtonId: "btn-activate-in-extension",
  requestType: "TENSORREADER_ACTIVATE_KEY_REQUEST",
  resultType: "TENSORREADER_ACTIVATE_KEY_RESULT",
  gestureTtlMs: 1500
});
var CLOUDFLARE_WORKER_ORIGIN = "https://api.tensorreader.app";
var CLOUDFLARE_WORKER_HOST_PERMISSION = `${CLOUDFLARE_WORKER_ORIGIN}/*`;
var CLOUDFLARE_WORKER_PROXY_URL = `${CLOUDFLARE_WORKER_ORIGIN}/v1/licenses`;
var STORE_CONTACT_INFO = Object.freeze({
  productName: "Tensor Reader",
  supportEmail: "support@tensorreader.app",
  developerName: "Nicholas Koldys",
  developerDomain: "nicholaskoldys.dev",
  developerUrl: "https://nicholaskoldys.dev"
});
var LICENSING_POLICY = Object.freeze({
  leaseTtlSeconds: DEFAULT_OFFLINE_GRACE_DAYS * 24 * 60 * 60,
  graceDays: DEFAULT_OFFLINE_GRACE_DAYS,
  revalidationWindowMs: 24 * 60 * 60 * 1e3,
  revalidationIntervalMinutes: 24 * 60,
  claimTokenTtlSeconds: 90,
  maxDeactivations30d: 5,
  deactivationWindowMs: 30 * 24 * 60 * 60 * 1e3,
  nonceTtlSeconds: 180,
  sessionKvTtlSeconds: 600,
  eventAndRevocationKvTtlSeconds: DEFAULT_OFFLINE_GRACE_DAYS * 24 * 60 * 60
});
var STORE_ROUTES = Object.freeze({
  home: "/",
  store: "/store",
  storeSuccess: "/store/success",
  terms: "/terms",
  privacy: "/privacy"
});
var STRIPE_CHECKOUT_URLS = Object.freeze({
  // Lifetime Upgrades (Edition & Suites)
  "upgrade-gold-echelon": "https://buy.stripe.com/test_eVqdRacNL9gU2qK8Wp1RC0d",
  "upgrade-linguistics": "https://buy.stripe.com/test_dRmaEY9Bz50E4yS7Sl1RC0e",
  "upgrade-themes": "https://buy.stripe.com/test_14A14o6pn78MghAa0t1RC0f",
  // Composite Gold-Echelon ($12.99) + optional Creation-Lab game-bundle add-ons on Stripe Checkout
  "upgrade-gold-echelon-engramtic": "https://buy.stripe.com/test_8x29AU15364I3uO7Sl1RC0l",
  // Workshop Bundles
  "bundle-workshop-master-kit": "https://buy.stripe.com/test_14A8wQ4hfct67L4fkN1RC0g",
  "bundle-craftsman-kit": "https://buy.stripe.com/test_dRm7sM8xv8cQ1mG5Kd1RC0i",
  "bundle-celestial-cargo": "https://buy.stripe.com/test_28E8wQ6pnbp24yS2y11RC0j",
  "bundle-companion-pack": "https://buy.stripe.com/test_aFafZi7tr1Osc1k5Kd1RC0k",
  // Engramatic Apex Complete Edition (prod_Vgc6nkpgpJCNs6) & 3-Crown Special (prod_VgcBdIhTDpTkAo)
  "upgrade-engramatic-apex": "https://buy.stripe.com/test_28E28seVT64Id5ogoR1RC0b",
  "upgrade-engramatic-apex-special": "https://buy.stripe.com/test_8x2dRa9Bz9gU5CWegJ1RC0a",
  // Workshop Master Kit (Special) — Initial-Year Pricing unlocked via 3-Crown Scavenger Hunt
  "bundle-workshop-master-special": "https://buy.stripe.com/test_cNi9AUaFDeBe8P8goR1RC0h"
});
var STRIPE_PRICE_IDS = Object.freeze({
  "upgrade-gold-echelon": "",
  "upgrade-linguistics": "",
  "upgrade-themes": "",
  "upgrade-gold-echelon-engramtic": "",
  "upgrade-engramatic-apex": "",
  "upgrade-engramatic-apex-special": "",
  "bundle-workshop-master-kit": "",
  "bundle-workshop-master-special": "",
  "bundle-craftsman-kit": "",
  "bundle-celestial-cargo": "",
  "bundle-companion-pack": ""
});
var LEGAL_POLICY_CONFIG = Object.freeze({
  effectiveDate: "November 2026",
  legalPagesRobots: "noindex, follow",
  notFoundRobots: "noindex, nofollow",
  merchantOfRecord: Object.freeze({
    name: "Stripe Managed Payments",
    legalSellerLabel: "Stripe Managed Payments (Sold through Link)",
    handlesSummary: "checkout, regional tax (VAT/GST/sales tax) calculation, payment processing, and official tax invoicing"
  }),
  emailDelivery: Object.freeze({
    providerName: "AhaSend",
    fromAddress: ORDER_EMAIL_ADDRESS,
    fromName: STORE_CONTACT_INFO.productName,
    replyToAddress: STORE_CONTACT_INFO.supportEmail
  }),
  publisher: Object.freeze({
    roleLabel: "Software Developer & Licensor",
    legalName: STORE_CONTACT_INFO.developerName,
    productName: STORE_CONTACT_INFO.productName,
    supportEmail: STORE_CONTACT_INFO.supportEmail,
    developerDomain: STORE_CONTACT_INFO.developerDomain,
    developerUrl: STORE_CONTACT_INFO.developerUrl
  }),
  compatibility: Object.freeze({
    supportedBrowsers: Object.freeze([
      "Mozilla Firefox 129+ (MV3)",
      "Google Chrome 137+ (MV3)",
      "Microsoft Edge 137+ (MV3)"
    ]),
    comingSoonBrowsers: Object.freeze(["Apple Safari (Coming Soon)"]),
    shortLabel: "Firefox 129+, Chrome 137+, or Edge 137+ (Safari coming soon)"
  }),
  limits: Object.freeze({
    upgradeMaxActivations: SKU_AUTHORITY_CATALOG["upgrade-gold-echelon"].flags.maxActivations,
    bundleMaxActivations: SKU_AUTHORITY_CATALOG["bundle-workshop-master-kit"].flags.maxActivations,
    maxDeactivations30d: LICENSING_POLICY.maxDeactivations30d,
    offlineGraceDays: LICENSING_POLICY.graceDays,
    revalidationIntervalHours: Math.round(LICENSING_POLICY.revalidationIntervalMinutes / 60),
    refundWindowDays: 14
  }),
  pageMeta: Object.freeze({
    store: Object.freeze({
      title: "Tensor Reader Store \u2014 Passes & Workshop Bundles",
      description: "Official Tensor Reader storefront with upfront pricing, EU Consumer Rights disclosures, and Stripe Managed Payments checkout links."
    }),
    storeSuccess: Object.freeze({
      title: "Tensor Reader Order Confirmation \u2014 Thank You for Your Purchase",
      description: "Order confirmation, one-time signed license key reveal, activation steps, and support details for your Tensor Reader purchase."
    }),
    terms: Object.freeze({
      title: "Tensor Reader Terms of Sale, EULA & Refund Policy",
      description: "Tensor Reader Terms of Sale, End-User License Agreement (EULA), Stripe Managed Payments Merchant of Record disclosure, EU CRD Article 16(m) withdrawal rules, and 14-day refund policy."
    }),
    privacy: Object.freeze({
      title: "Tensor Reader Privacy Policy",
      description: "Tensor Reader Privacy Policy detailing 100% on-device reading execution, local storage, Cloudflare & Stripe licensing data flows, optional font requests, and GDPR/CCPA rights."
    }),
    notFound: Object.freeze({
      title: "Page Not Found (404) \u2014 Tensor Reader",
      description: "The page you requested could not be found on tensorreader.app. Return to the Tensor Reader homepage, storefront, or order support."
    })
  })
});
var LANDING_EXTERNAL_LINKS = Object.freeze({
  githubRepo: "https://github.com/Tensor-Speed-Reader/TensorReader-Landing",
  githubIssues: "https://github.com/Tensor-Speed-Reader/TensorReader-Landing/issues",
  githubDiscussions: "https://github.com/Tensor-Speed-Reader/TensorReader-Landing/discussions",
  githubReleases: "https://github.com/Tensor-Speed-Reader/TensorReader-Landing/releases",
  browserStores: Object.freeze({
    firefox: "https://addons.mozilla.org",
    chrome: "https://chromewebstore.google.com",
    safari: "https://apps.apple.com/safari"
  }),
  academicCitations: Object.freeze({
    rayner1998: "https://doi.org/10.1037/0033-2909.124.3.372",
    justCarpenter1980: "https://doi.org/10.1037/0033-295X.87.4.329",
    mcconkieRayner1975: "https://doi.org/10.3758/BF03203972"
  }),
  wikidataSpeedReading: "https://www.wikidata.org/wiki/Q746106"
});

// src/landing/sections/Download/download.template.ts
function renderDownload() {
  return `
        <section class="section-wrapper section-download" id="download">
            <!-- Multi-Strata Fluid Wave Parallax Background -->
            <div class="section-parallax-bg" aria-hidden="true">
                <div class="parallax-layer layer-waves-far" id="parallax-layer-waves-far">
                    <img src="static/svg/abstract-waves-far.svg" class="parallax-svg" alt="" decoding="async" />
                </div>
                <div class="parallax-layer layer-waves-mid" id="parallax-layer-waves-mid">
                    <img src="static/svg/abstract-waves-mid.svg" class="parallax-svg" alt="" decoding="async" />
                </div>
                <div class="parallax-layer layer-waves-near" id="parallax-layer-waves-near">
                    <img src="static/svg/abstract-waves-near.svg" class="parallax-svg" alt="" decoding="async" />
                </div>
            </div>

            <div class="container download-container">
                <header class="section-header">
                    <span class="section-kicker" data-i18n="downloadKicker">Download Extension</span>
                    <h2 class="section-title download-main-title" data-i18n="downloadTitle">Get the Tensor Reader - Browser Extension</h2>
                    <p class="section-subtitle" data-i18n="downloadSubtitle">
                        Tensor Reader is a browser extension that is sandboxed in your browser of choice which enables a secure environment and your decision on which pages the extension are used.
                    </p>
                </header>

                <!-- Browser Extensions Hero Card -->
                <div class="download-card platform-card">
                    <div class="platform-card-header">
                        <h3 class="platform-heading" data-i18n="platformHeading">Browser Extensions</h3>
                        <p class="platform-subheading" data-i18n="platformSubheading">
                            Tensor Reader is available for the following browsers as an extension.
                        </p>
                    </div>

                    <div class="browser-grid">
                        <!-- Temporary non-covering overlay noting Coming Soon -->
                        <div class="coming-soon-overlay browser-grid-overlay" aria-hidden="true">
                            <span class="coming-soon-pill">
                                <span class="coming-soon-pulse" aria-hidden="true"></span>
                                <span class="coming-soon-text" data-i18n="comingSoon">Coming Soon</span>
                            </span>
                        </div>

                        <!-- Toggle off Coming Soon for an individual button by removing 'is-coming-soon' -->
                        <a href="${LANDING_EXTERNAL_LINKS.browserStores.safari}" target="_blank" rel="noopener noreferrer" class="browser-btn btn-safari is-coming-soon" data-coming-soon="true" aria-label="Download for Apple Safari (Coming Soon)">
                            <span class="browser-icon" aria-hidden="true">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor" stroke="none" />
                                </svg>
                            </span>
                            <span class="browser-text">
                                <span class="browser-action" data-i18n="browserDownloadPrefix">Download for</span>
                                <span class="browser-name">Apple Safari</span>
                            </span>
                            <span class="btn-coming-soon-tag" aria-hidden="true" data-i18n="comingSoon">Coming Soon</span>
                        </a>

                        <!-- Toggle off Coming Soon for an individual button by removing 'is-coming-soon' -->
                        <a href="${LANDING_EXTERNAL_LINKS.browserStores.chrome}" target="_blank" rel="noopener noreferrer" class="browser-btn btn-chrome is-coming-soon" data-coming-soon="true" aria-label="Download for Google Chrome (Coming Soon)">
                            <span class="browser-icon" aria-hidden="true">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <circle cx="12" cy="12" r="4" />
                                    <line x1="21.17" y1="8" x2="12" y2="8" />
                                    <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
                                    <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
                                </svg>
                            </span>
                            <span class="browser-text">
                                <span class="browser-action" data-i18n="browserDownloadPrefix">Download for</span>
                                <span class="browser-name">Google Chrome</span>
                            </span>
                            <span class="btn-coming-soon-tag" aria-hidden="true" data-i18n="comingSoon">Coming Soon</span>
                        </a>

                        <!-- Toggle off Coming Soon for an individual button by removing 'is-coming-soon' -->
                        <a href="${LANDING_EXTERNAL_LINKS.browserStores.firefox}" target="_blank" rel="noopener noreferrer" class="browser-btn btn-firefox is-coming-soon" data-coming-soon="true" aria-label="Download for Mozilla Firefox (Coming Soon)">
                            <span class="browser-icon" aria-hidden="true">
                                <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" stroke="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M11.807 9.776c0.011 0 0.005 0 0 0zM8.109 7.927c0.011 0 0.005 0 0 0zM30.229 10.781c-0.667-1.604-2.021-3.333-3.079-3.885 0.865 1.692 1.365 3.396 1.552 4.661l0.005 0.027c-1.739-4.329-4.681-6.073-7.088-9.871-0.12-0.192-0.24-0.385-0.36-0.588-0.063-0.104-0.115-0.208-0.172-0.319-0.099-0.192-0.171-0.395-0.224-0.609 0-0.020-0.015-0.036-0.036-0.041-0.011 0-0.021 0-0.031 0l-0.005 0.005c-0.005 0-0.011 0.005-0.011 0.005s0-0.005 0.005-0.011c-3.417 2-4.828 5.505-5.193 7.729-1.057 0.063-2.088 0.328-3.041 0.776-0.183 0.093-0.265 0.303-0.197 0.489 0.077 0.213 0.317 0.319 0.525 0.224 0.833-0.391 1.729-0.625 2.651-0.687l0.089-0.011c0.125-0.005 0.255-0.011 0.38-0.011 0.745-0.005 1.489 0.099 2.203 0.307l0.125 0.037c0.12 0.036 0.235 0.077 0.355 0.12 0.083 0.031 0.172 0.063 0.255 0.099 0.068 0.025 0.136 0.057 0.203 0.083 0.105 0.048 0.209 0.1 0.313 0.152l0.14 0.067c0.104 0.053 0.204 0.109 0.303 0.167 0.063 0.037 0.125 0.073 0.187 0.115 1.111 0.688 2.037 1.641 2.683 2.776-0.817-0.572-2.287-1.145-3.697-0.895 5.52 2.76 4.036 12.265-3.615 11.905-0.683-0.025-1.355-0.156-1.995-0.385-0.156-0.057-0.308-0.12-0.453-0.183-0.088-0.041-0.177-0.083-0.26-0.124-1.876-0.969-3.423-2.803-3.615-5.027 0 0 0.708-2.64 5.072-2.64 0.475 0 1.824-1.319 1.849-1.699-0.011-0.125-2.683-1.187-3.724-2.213-0.557-0.547-0.817-0.812-1.052-1.011-0.125-0.109-0.26-0.208-0.401-0.301-0.348-1.224-0.364-2.521-0.041-3.751-1.579 0.719-2.803 1.855-3.693 2.855h-0.009c-0.609-0.771-0.563-3.313-0.532-3.844-0.005-0.036-0.453 0.229-0.511 0.271-0.536 0.385-1.041 0.813-1.5 1.287-0.525 0.531-1.004 1.104-1.437 1.719-0.984 1.396-1.687 2.979-2.057 4.645-0.005 0.021-0.145 0.647-0.249 1.417-0.021 0.12-0.037 0.24-0.052 0.359-0.043 0.292-0.073 0.589-0.089 0.881l-0.005 0.047c-0.009 0.172-0.020 0.339-0.031 0.511v0.077c0 8.48 6.875 15.355 15.355 15.355 7.593 0 13.9-5.516 15.135-12.756 0.027-0.197 0.047-0.395 0.068-0.593 0.307-2.631-0.031-5.401-0.995-7.713z"/>
                                </svg>
                            </span>
                            <span class="browser-text">
                                <span class="browser-action" data-i18n="browserDownloadPrefix">Download for</span>
                                <span class="browser-name">Mozilla Firefox</span>
                            </span>
                            <span class="btn-coming-soon-tag" aria-hidden="true" data-i18n="comingSoon">Coming Soon</span>
                        </a>
                    </div>
                    <a href="${LANDING_EXTERNAL_LINKS.githubReleases}" class="browser-btn direct-download-pill" target="_blank" rel="noopener noreferrer" data-i18n="directDownloadPill">
                        Or download directly
                    </a>
                </div>

                <!-- Community Feature Addition Cards (Slingshot Mechanics) -->
                <div class="download-action-row" id="download-action-row">
                    <!-- Left Action Card: Feature Idea -->
                    <a href="${LANDING_EXTERNAL_LINKS.githubDiscussions}" target="_blank" rel="noopener noreferrer" class="action-card card-feature-idea" id="btn-feature-idea" aria-label="Feature Idea: Add an Idea for possible future release">
                        <div class="action-card-content">
                            <span class="action-card-kicker" data-i18n="featureIdeaKicker">\u2605 Feature Idea \u2605</span>
                            <h4 class="action-card-title" data-i18n="featureIdeaTitle">Have an idea with potential? Submit a feature request by clicking here!</h4>
                            <span class="action-card-cta" data-i18n="featureIdeaCta">Communicate with the Team!</span>
                        </div>
                        <div class="slingshot-icon-stage" aria-hidden="true">
                            <div class="slingshot-icon-wrapper icon-feature">
                                <svg class="slingshot-svg svg-feature" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17.04 24" fill="currentColor">
                                    <path class="slingshot-path slingshot-rate-base slingshot-feature-head" d="M6.758 10.68c-2.634-.0356-5.167 1.741-6.026 4.232-.8518 2.314-.2217 5.081 1.564 6.785 1.981 1.98 5.302 2.37 7.699.9314 1.948-1.11 3.163-3.304 3.177-5.534.1157-2.391-1.276-4.823-3.494-5.786-.9142-.4122-1.917-.6231-2.919-.6281zm2.819 3.475c.7931-.0437 1.348.9658.8721 1.607-.4144.692-1.562.5797-1.84-.1753-.2925-.6597.2475-1.455.9677-1.432zm-5.623 0c.7931-.0437 1.348.9658.8721 1.607-.4144.692-1.562.5797-1.84-.1753-.2925-.6597.2475-1.455.9677-1.432zm7.055 3.804c-.2457 2.057-2.172 3.732-4.244 3.684-2.106.0502-4.081-1.693-4.247-3.799.0423-.497.5867-.4845.9603-.4666 2.374.0071 4.749-.0143 7.122.0107.257.0467.4527.3104.4079.571z"/>
                                    <path class="slingshot-path slingshot-rate-mid slingshot-feature-bulb" id="feature-bulb-rays" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width=".9743" d="M6.722.9935v.4871m3.444.9402-.3459.3459m-6.542-.3459.3459.3459m5.534 3.098c.0836-1.854-2.258-3.12-3.763-2.035-1.327.7976-1.409 2.698-.4054 3.775.3264.4987.2687 1.104.2719 1.67.0037.5005.5274.5038.8878.4871.5475-.0058 1.096.0119 1.643-.0094.3655-.0595.4182-.4516.3921-.7532-.0257-.6234.0784-1.276.5331-1.746a2.404 2.404 0 0 0 .4412-1.389z"/>
                                    <path class="slingshot-path slingshot-rate-high slingshot-feature-plus" d="M16.68 11.94h-1.915v1.915h-1.618V11.94h-1.915v-1.636h1.915V8.407h1.618v1.897h1.915z"/>
                                </svg>
                            </div>
                        </div>
                    </a>

                    <!-- Right Action Card: Issue Report -->
                    <a href="${LANDING_EXTERNAL_LINKS.githubIssues}" target="_blank" rel="noopener noreferrer" class="action-card card-issue-report" id="btn-issue-report" aria-label="Issue? Please visit Tensor Reader's GitHub to submit a report for fixing">
                        <div class="action-card-content">
                            <h4 class="action-card-title" data-i18n="issueReportTitle">Report an Issue: Click Here! To submit a report for response.</h4>
                            <span class="action-card-cta" data-i18n="issueReportCta">Notify the team.</span>
                        </div>
                        <div class="slingshot-icon-stage" aria-hidden="true">
                            <div class="slingshot-icon-wrapper icon-issue">
                                <svg class="slingshot-svg svg-issue" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 20" fill="currentColor">
                                    <path class="slingshot-path slingshot-rate-base slingshot-issue-horn" d="M4.135 15.7c-1.718-.6046-2.848-2.816-2.558-5.007.2361-1.786 1.237-3.173 2.624-3.635 1.896-.6321 3.868 1.071 4.207 3.635.2253 1.704-.4649 3.607-1.635 4.508-.7534.5799-1.829.7836-2.637.4994zm1.983-1.043c.4206-.2478 1.032-.9033 1.032-1.106 0-.196-.4883-.8324-.7898-1.029-.2324-.1517-.3925-.3461-.7706-.1267-.7126.4135-.542.354-1.14 0-.328-.0432-.514-.0203-.7429.0916-.3119.1524-.8733.8352-.8733 1.062 0 .1586.5386.7966.8449 1.001.4644.3097.7831.392 1.418.366.5-.0203.7064-.0725 1.022-.2583zm1.171-5.27c0-.2101-.7494-1.038-1.166-1.287-.3565-.2138-.4808-.2399-1.131-.2378-.663.0022-.7698.0265-1.149.2616-.4357.2704-1.149 1.055-1.149 1.264 0 .0991.4169-.3304 2.303-.3304s2.292.4295 2.292.3304zM16.58 4.419c-.3247.0068-.6277.2952-.8886.8727-.5474.8412-1.801 2.31-2.678 2.141-.3724-.079-.5153.1445-.5153.8063.4723 2.339.4934 1.684-1.457 2.432.2087.3099.4146.504.6834.7953.4561-.438.9981-.3308 1.359-.18.3749.2429.3548.0554.5297.0269.4437-.0723.8279-.4192 1.271-.4943.7019-.0893 1.395-.2132 2.018.0768.7494.3967 1.304.5446 1.658-.2392.1593-.3599.1736-.4778.1681-1.377-.0075-1.213-.169-1.983-.6523-3.109-.5017-1.169-1.022-1.76-1.497-1.75zm1.015 1.307c.9756 1.568 1.124 5.604-.0427 5.049-1.354-1.023-2.035-3.989-1.511-5.407.3834-1.097.9923-.4575 1.553.3582zm-2.048.5506c-.0387.48-.0172.9653.0506 1.49-.0236.0343-2.632.9434-2.733.9527-.1327-.2058-.0871-.4023-.0871-.6821.9956-.4916 2.083-1.061 2.77-1.76zm-3.086.9322c-.2969.0216-1.665.4974-1.781.6295-.1148.1296-.0391 1.778.1049 2.286.0644.2273.1548.411.2013.4082.5684-.1774 1.044-.2866 1.612-.5529-.0733-.7231-.5648-1.979-.1128-2.534.1567-.1889.1571-.1942.0206-.2346q-.0146-.0043-.0445-.002zm-.3123.3568c-.1343.2356-.1414.6068-.07 1.357-.317.0339-.548-.948-.7157-1.114.21-.1707.5756-.2216.7857-.2435zm-1.76.6214c-.4347.1861-.9612.426-1.168.8005-.2712.5024.2467 2.194.6774 2.643.5654.3071.7002.2776 1.506.036-.8184-.861-1.025-2.104-1.023-2.796zm-.2036.6124c-.0128.2139.0518.601-.1709.6887-.2995.1179-.7013.2003-.7523.2002-.0132-.4657.5996-.8549.9233-.8889zm4.497 2.273c-.1894-.0061-.8598.3618-.8598.4718.2832.3997.2366.8571-.072 1.106-.2087.1608-.2963.1799-.6423.1404-.3589-.041-.4007-.0305-.4007.1008 0 .177.151.4556.3843.5173.582-.2278 2.088-.9619 2.113-1.597 0-.3195-.2459-.7297-.5228-.7386zm-2.302.1736c-.1201.0006-1.462 1.223-1.553 1.415-.0661.8031.3083 1.266.3 2.149-.6266.9913-1.341 1.285-.9741 1.892.4345.7181 1.92.9449 2.518.018.4095-.5572 1.367-.514.7564-1.357-.1427-.0619-.3154-.4798-.2681-.6484-.0677-.3855-.4031-.597-.3565-.9397.0463-.3856-.1753-.4593-.3043-.7569 0-.1402-.0625-.147-.3264-.0358-.2445-.0088.1909-.3505.3614-.5414l.3912.0832c.2152.0457.4734.0597.5739.0312.2332-.0661.3908-.3419.3419-.5619-.2747-.497-.9699-.6262-1.46-.7473zm2.549 1.414c-.637.468-1.276.6275-1.922 1.13-.0566.1651.2506.7285.4465.7234 1.022-.4675 1.34-.4757 1.857-.9546.2554-.403.033-1.202-.381-.8983zm-.7219 1.728c-.8067.2987-.7818.2318-.4146 1.118.1967.4571.5265.2374.814.1228.5459-.3271.5553-.7196.5662-.9435-.2077-.7142-.4978-.47-.9657-.2976zM21.14 10.19c-.4755-.4541-.5057-.7535-.0442-.438.1985.1358.2917.1465.265.0304-.0524-.228.0333-.1954.5878.2235.4679.3534.5559.6437.1525.5032-.1273-.0444-.3016-.0446-.3874-.0004-.0876.045-.3392-.0947-.5737-.3187zm-1.606-6.792c.1363-.5204.2279-.6729.3734-.6222.1061.037.2187-.0265.2503-.141s.1264-.2282.2106-.2527c.0936-.0272.0825.2119-.0285.6142-.1258.456-.235.6402-.3549.5984-.0953-.0332-.2763.064-.4024.2162-.2004.2418-.2065.1899-.0486-.4129zM19.25 5.894c.005-.0614.3301-.302.7228-.5346.6582-.3899.6946-.4434.4658-.685-.2024-.2138-.2085-.2866-.0332-.3954.3055-.1895 2.779-.6617 2.863-.5465.0383.0527-.284.2796-.7165.5041-.7368.3827-.7725.429-.5693.7388.1192.1818.187.3572.1505.3898-.1446.1294-2.891.6331-2.883.5287zM19.6 7.423c.0162.0411.3315.1383.7007.2161.6189.1303.6594.1594.5189.3727-.1243.1887-.115.2399.0509.278.289.0664 2.418-.1245 2.464-.2209.021-.044-.2892-.1325-.6894-.1965-.6822-.1091-.7207-.1334-.6147-.388.0622-.1494.0832-.2838.0468-.2985-.1446-.0586-2.505.1674-2.477.2373z"/>
                                    <path class="slingshot-path slingshot-rate-mid slingshot-issue-horn-tip" d="M.9864 6.46C.5676 5.8441.5489 4.789.9445 4.097c.7401-1.293 1.927.2478 1.445 1.876-.4664-.6014-1.022.1791-1.403.4865zm6.785.1409c-.6706-.4324-.5333-2.274.092-2.792.3442-.2854.4822-.2883.8097-.0167.4774.3959.6581 1.352.4125 2.182-.7975-.5865-.9043-.214-1.314.6275z"/>
                                    <path class="slingshot-path slingshot-rate-high slingshot-issue-details" d="M16.51 5.759c-.062.004-.119.0366-.1666.1083-.1812.4449-.1439 1.008-.1511 1.38.026.2198.1204.8787.2367 1.3.158.5923.509 1.302 1.062 1.631.4658.1921.5232-1.199.4084-1.845-.1137-.6571-.2881-1.334-.6238-1.882-.1299-.1893-.4966-.7092-.7657-.6922zm-.3177 1.489c-.026-.2198-.0072.3726 0 0m1.122-.004c.2268 0 .4466.4086.447.8305.0004.5286-.2384.6667-.4827.279-.0793-.1256-.1442-.2718-.1442-.3246 0-.0679-.0666-.0792-.2264-.0382-.3804.0975-.4998.0861-.5243-.0502-.017-.095.0708-.1653.3257-.261.2178-.0817.365-.188.3917-.283.027-.096.1059-.1525.2133-.1525z"/>
                                    <path class="slingshot-path slingshot-rate-max slingshot-issue-waves" d="M17.62 11.18c-.5958-.8291-.9738-1.914-1.265-2.991-.2218-1.148-.3949-2.421-.0729-3.553.1717-.6272.7517-.9943 1.179-.5502.8064.7231 1.238 1.997 1.544 3.201.2518 1.16.4426 2.481.0652 3.618-.478.8677-.9888.7746-1.45.2763zm.0278-6.446c-.531-.8384-.8611-.4769-1.007-.154-.6483 1.765.047 4.187.735 5.621.2316.5345.6029.9857 1.058 1.021 1.067-.5501.4472-3.397.4169-3.533-.103-.4618-.29-1.513-1.203-2.955z"/>
                                </svg>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
  `.trim();
}

// src/landing/controllers/SectionParallaxController.ts
var tiltListeners = /* @__PURE__ */ new Set();
var tiltEnabled = false;
var tiltState = { x: 0, y: 0, active: false };
var tiltBaselineBeta = null;
var tiltBaselineGamma = null;
var tiltHandler = null;
function clampUnit(value) {
  return value < -1 ? -1 : value > 1 ? 1 : value;
}
function notifyTiltListeners() {
  const snapshot = { ...tiltState };
  tiltListeners.forEach((cb) => {
    try {
      cb(snapshot);
    } catch {
    }
  });
}
function isDeviceTiltSupported() {
  return typeof window !== "undefined" && "DeviceOrientationEvent" in window;
}
function isDeviceTiltEnabled() {
  return tiltEnabled;
}
async function enableDeviceTilt() {
  if (!isDeviceTiltSupported()) return false;
  if (tiltEnabled) return true;
  const orientationCtor = window.DeviceOrientationEvent;
  if (orientationCtor && typeof orientationCtor.requestPermission === "function") {
    try {
      const result = await orientationCtor.requestPermission();
      if (result !== "granted") {
        return false;
      }
    } catch {
      return false;
    }
  }
  tiltBaselineBeta = null;
  tiltBaselineGamma = null;
  tiltEnabled = true;
  tiltHandler = (e) => {
    if (!tiltEnabled || e.beta === null || e.gamma === null || !Number.isFinite(e.beta) || !Number.isFinite(e.gamma)) {
      return;
    }
    if (tiltBaselineBeta === null || tiltBaselineGamma === null) {
      tiltBaselineBeta = e.beta;
      tiltBaselineGamma = e.gamma;
    }
    const normX = clampUnit((e.gamma - tiltBaselineGamma) / 25);
    const normY = clampUnit((e.beta - tiltBaselineBeta) / 25);
    tiltState = {
      x: tiltState.x + (normX - tiltState.x) * 0.18,
      y: tiltState.y + (normY - tiltState.y) * 0.18,
      active: true
    };
    notifyTiltListeners();
  };
  window.addEventListener("deviceorientation", tiltHandler, { passive: true });
  tiltState = { ...tiltState, active: true };
  notifyTiltListeners();
  return true;
}
function disableDeviceTilt() {
  if (tiltHandler && typeof window !== "undefined") {
    window.removeEventListener("deviceorientation", tiltHandler);
  }
  tiltHandler = null;
  tiltEnabled = false;
  tiltBaselineBeta = null;
  tiltBaselineGamma = null;
  tiltState = { x: 0, y: 0, active: false };
  notifyTiltListeners();
}

// src/landing/layout/MotionToggle/MotionToggleController.ts
function safeGetStorage(key) {
  try {
    return typeof window !== "undefined" && window.localStorage ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}
function safeSetStorage(key, val) {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, val);
    }
  } catch {
  }
}
var _MotionToggleController = class _MotionToggleController {
  constructor() {
    __publicField(this, "motionBtn", null);
    __publicField(this, "gyroBtn", null);
    __publicField(this, "jumpToTopBtn", null);
    __publicField(this, "host", null);
    __publicField(this, "isReduced", false);
    __publicField(this, "lastScrollY", 0);
    __publicField(this, "isScrollTicking", false);
    __publicField(this, "lengthyTimeout");
    _MotionToggleController.instance = this;
    this.motionBtn = document.getElementById("btn-motion-toggle");
    this.gyroBtn = document.getElementById("btn-gyro-toggle");
    this.jumpToTopBtn = document.getElementById("btn-jump-to-top");
    this.host = document.querySelector(".accessibility-btns-host");
    if (typeof window !== "undefined") {
      window.__MOTION_CONTROLLER__ = this;
    }
    this.initInputCapability();
    this.initMotionState();
    this.bindEvents();
    this.initScrollDynamics();
  }
  static getInstance() {
    return _MotionToggleController.instance;
  }
  /**
   * Check if the primary input device is a coarse touch screen without hover support
   */
  static isTouchDevice() {
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      return window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    }
    return false;
  }
  /**
   * Static query to check current motion state anywhere in the application
   */
  static isReducedMotion() {
    if (typeof document !== "undefined") {
      const attr = document.documentElement.getAttribute(_MotionToggleController.ROOT_ATTR);
      if (attr === "true") return true;
      if (attr === "false") return false;
    }
    const saved = safeGetStorage(_MotionToggleController.STORAGE_KEY);
    if (saved === "disabled") return true;
    if (saved === "enabled") return false;
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  }
  /**
   * Register a listener callback for motion state mutations
   */
  static addMotionListener(callback) {
    _MotionToggleController.listeners.add(callback);
    return () => {
      _MotionToggleController.listeners.delete(callback);
    };
  }
  initInputCapability() {
    if (typeof document === "undefined") return;
    const syncCapability = () => {
      const isTouch = _MotionToggleController.isTouchDevice();
      document.documentElement.setAttribute("data-input-mode", isTouch ? "touch" : "pointer");
      if (isTouch && isDeviceTiltSupported()) {
        document.documentElement.setAttribute("data-gyro-available", "true");
      } else {
        document.documentElement.removeAttribute("data-gyro-available");
      }
    };
    syncCapability();
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      const mq = window.matchMedia("(hover: none) and (pointer: coarse)");
      mq.addEventListener?.("change", syncCapability);
    }
  }
  /**
   * Determine initial motion state based on localStorage or OS preferences
   */
  initMotionState() {
    const savedPref = safeGetStorage(_MotionToggleController.STORAGE_KEY);
    if (savedPref === "disabled") {
      this.isReduced = true;
    } else if (savedPref === "enabled") {
      this.isReduced = false;
    } else {
      const osReduced = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.isReduced = osReduced;
    }
    this.applyMotionState(this.isReduced, false);
  }
  syncGyroButton(active) {
    if (!this.gyroBtn) return;
    this.gyroBtn.classList.toggle("is-gyro-active", active);
    this.gyroBtn.setAttribute("aria-pressed", active ? "true" : "false");
    this.gyroBtn.setAttribute("aria-label", active ? "Disable tilt parallax" : "Enable tilt parallax");
    this.gyroBtn.setAttribute("title", active ? "Disable tilt parallax" : "Enable tilt parallax");
  }
  /**
   * Bind click and keyboard toggle events
   */
  bindEvents() {
    if (this.gyroBtn) {
      this.gyroBtn.addEventListener("click", () => {
        if (this.isReduced) return;
        if (isDeviceTiltEnabled()) {
          disableDeviceTilt();
          this.syncGyroButton(false);
        } else {
          void enableDeviceTilt().then((granted) => {
            this.syncGyroButton(granted);
          });
        }
      });
    }
    if (!this.motionBtn) return;
    this.motionBtn.addEventListener("click", () => {
      this.toggleMotion();
    });
    if (this.jumpToTopBtn) {
      this.jumpToTopBtn.addEventListener("click", () => {
        if (typeof window !== "undefined") {
          window.scrollTo({
            top: 0,
            behavior: "smooth"
          });
        }
      });
    }
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      mediaQuery.addEventListener?.("change", (e) => {
        const hasSaved = safeGetStorage(_MotionToggleController.STORAGE_KEY) !== null;
        if (!hasSaved) {
          this.applyMotionState(e.matches, false);
        }
        if (this.lengthyTimeout) clearTimeout(this.lengthyTimeout);
        this.motionBtn?.classList.toggle("timed-out", false);
        this.lengthyTimeout = setTimeout(() => {
          this.motionBtn?.classList.add("timed-out");
        }, 1e4);
      });
      this.lengthyTimeout = setTimeout(() => {
        this.motionBtn?.classList.add("timed-out");
      }, 1e4);
    }
  }
  /**
   * Toggle between motion enabled and motion paused
   */
  toggleMotion() {
    const nextState = !this.isReduced;
    this.applyMotionState(nextState, true);
  }
  /**
   * Apply motion state to DOM, attributes, and notify listeners
   */
  applyMotionState(reduced, persist = true) {
    this.isReduced = reduced;
    if (typeof document !== "undefined") {
      if (reduced) {
        document.documentElement.setAttribute(_MotionToggleController.ROOT_ATTR, "true");
        disableDeviceTilt();
        this.syncGyroButton(false);
      } else {
        document.documentElement.removeAttribute(_MotionToggleController.ROOT_ATTR);
      }
    }
    if (persist) {
      safeSetStorage(
        _MotionToggleController.STORAGE_KEY,
        reduced ? "disabled" : "enabled"
      );
    }
    if (this.motionBtn) {
      if (reduced) {
        this.motionBtn.classList.add("is-paused");
        this.motionBtn.setAttribute("aria-pressed", "true");
        this.motionBtn.setAttribute("aria-label", "Resume page motion and animations");
        this.motionBtn.setAttribute("title", "Resume page motion");
      } else {
        this.motionBtn.classList.remove("is-paused");
        this.motionBtn.setAttribute("aria-pressed", "false");
        this.motionBtn.setAttribute("aria-label", "Pause page motion and animations");
        this.motionBtn.setAttribute("title", "Pause page motion");
      }
    }
    _MotionToggleController.listeners.forEach((cb) => {
      try {
        cb(reduced);
      } catch (err) {
        console.warn("[MotionToggleController] Listener error:", err);
      }
    });
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent(":motion-change", {
          detail: { isReduced: reduced }
        })
      );
    }
  }
  initScrollDynamics() {
    if (typeof window === "undefined" || !this.host) return;
    this.lastScrollY = window.scrollY || 0;
    this.handleScrollUpdate();
    window.addEventListener(
      "scroll",
      () => {
        if (!this.isScrollTicking) {
          this.isScrollTicking = true;
          const raf = typeof window.requestAnimationFrame === "function" ? (cb) => window.requestAnimationFrame(cb) : (cb) => setTimeout(cb, 16);
          raf(() => {
            this.handleScrollUpdate();
            this.isScrollTicking = false;
          });
        }
      },
      { passive: true }
    );
  }
  handleScrollUpdate(customScrollY) {
    if (!this.host) return;
    const currentScrollY = customScrollY !== void 0 ? customScrollY : (typeof window !== "undefined" ? window.scrollY : 0) || 0;
    const delta = currentScrollY - this.lastScrollY;
    if (currentScrollY <= 60) {
      this.host.classList.add("is-top-scrolled");
      this.host.classList.remove("is-scrolled-down", "is-scrolling-down");
    } else {
      this.host.classList.remove("is-top-scrolled");
      this.host.classList.add("is-scrolled-down");
      if (delta > 8) {
        this.host.classList.add("is-scrolling-down");
        this.host.classList.remove("is-scrolling-up");
      } else if (delta < -8) {
        this.host.classList.remove("is-scrolling-down");
        this.host.classList.add("is-scrolling-up");
      }
    }
    this.lastScrollY = currentScrollY;
  }
};
__publicField(_MotionToggleController, "STORAGE_KEY", "tensorreader_motion");
__publicField(_MotionToggleController, "ROOT_ATTR", "data-reduce-motion");
__publicField(_MotionToggleController, "listeners", /* @__PURE__ */ new Set());
__publicField(_MotionToggleController, "instance", null);
var MotionToggleController = _MotionToggleController;

// src/landing/sections/Download/DownloadSlingshotController.ts
var DownloadSlingshotController = class {
  constructor() {
    __publicField(this, "featureCard");
    __publicField(this, "issueCard");
    __publicField(this, "actionRow");
    __publicField(this, "prefersReducedMotion", false);
    __publicField(this, "isTouch", false);
    __publicField(this, "pulseTimer", null);
    __publicField(this, "triggeredCards", /* @__PURE__ */ new WeakSet());
    __publicField(this, "observer", null);
    this.featureCard = document.getElementById("btn-feature-idea");
    this.issueCard = document.getElementById("btn-issue-report");
    this.actionRow = document.getElementById("download-action-row");
    if (!this.featureCard || !this.issueCard || !this.actionRow) {
      return;
    }
    this.isTouch = MotionToggleController.isTouchDevice();
    this.prefersReducedMotion = MotionToggleController.isReducedMotion();
    MotionToggleController.addMotionListener((reduced) => {
      this.prefersReducedMotion = reduced;
      if (reduced) {
        this.clearPulseTimer();
        this.handleLeave();
      }
    });
    this.init();
  }
  clearPulseTimer() {
    if (this.pulseTimer !== null && typeof window !== "undefined") {
      window.clearTimeout(this.pulseTimer);
      this.pulseTimer = null;
    }
  }
  triggerTimedSlingshot(kind, durationMs) {
    if (this.prefersReducedMotion) return;
    this.clearPulseTimer();
    if (kind === "feature") {
      this.handleFeatureEnter();
    } else {
      this.handleIssueEnter();
    }
    if (typeof window !== "undefined") {
      this.pulseTimer = window.setTimeout(() => {
        this.pulseTimer = null;
        this.handleLeave();
      }, durationMs);
    }
  }
  init() {
    if (!this.featureCard || !this.issueCard || !this.actionRow) return;
    if (!this.isTouch) {
      this.featureCard.addEventListener("pointerenter", () => this.handleFeatureEnter(), { passive: true });
      this.featureCard.addEventListener("pointerleave", () => this.handleLeave(), { passive: true });
      this.issueCard.addEventListener("pointerenter", () => this.handleIssueEnter(), { passive: true });
      this.issueCard.addEventListener("pointerleave", () => this.handleLeave(), { passive: true });
    } else {
      this.featureCard.addEventListener("pointerdown", (e) => {
        if (e.pointerType && e.pointerType !== "touch") return;
        this.triggerTimedSlingshot("feature", 750);
      }, { passive: true });
      this.issueCard.addEventListener("pointerdown", (e) => {
        if (e.pointerType && e.pointerType !== "touch") return;
        this.triggerTimedSlingshot("issue", 750);
      }, { passive: true });
      if (typeof IntersectionObserver !== "undefined") {
        this.observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const card = entry.target;
              if (entry.isIntersecting) {
                if (!this.triggeredCards.has(card) && !this.prefersReducedMotion) {
                  this.triggeredCards.add(card);
                  this.triggerTimedSlingshot(card === this.featureCard ? "feature" : "issue", 850);
                }
              } else {
                this.triggeredCards.delete(card);
              }
            }
          },
          { rootMargin: "-25% 0px -25% 0px", threshold: 0.45 }
        );
        this.observer.observe(this.featureCard);
        this.observer.observe(this.issueCard);
      }
    }
    this.featureCard.addEventListener("focus", () => this.handleFeatureEnter(), { passive: true });
    this.featureCard.addEventListener("blur", () => this.handleLeave(), { passive: true });
    this.issueCard.addEventListener("focus", () => this.handleIssueEnter(), { passive: true });
    this.issueCard.addEventListener("blur", () => this.handleLeave(), { passive: true });
  }
  handleFeatureEnter() {
    if (!this.actionRow || !this.featureCard || this.prefersReducedMotion) return;
    this.actionRow.classList.remove("pulling-right");
    this.actionRow.classList.add("pulling-left");
    this.featureCard.classList.add("is-active-hover");
  }
  handleIssueEnter() {
    if (!this.actionRow || !this.issueCard || this.prefersReducedMotion) return;
    this.actionRow.classList.remove("pulling-left");
    this.actionRow.classList.add("pulling-right");
    this.issueCard.classList.add("is-active-hover");
  }
  handleLeave() {
    if (!this.actionRow) return;
    this.actionRow.classList.remove("pulling-left", "pulling-right");
    if (this.featureCard) this.featureCard.classList.remove("is-active-hover");
    if (this.issueCard) this.issueCard.classList.remove("is-active-hover");
  }
};
export {
  DownloadSlingshotController,
  renderDownload
};
