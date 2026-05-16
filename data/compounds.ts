export type Rating = "excellent" | "good" | "moderate" | "poor" | "avoid";

export type CompoundEntry = {
  id: string;
  name: string;
  aliases: string[];
  category: string;
  naturalSources?: {
    plantName: string;
    scientificName: string;
    part: string;
    notes?: string;
  }[];
  commonForms: string[];
  acidBaseBehaviour: string;
  saltToFreebaseBehaviour: string;
  bestPracticalSolvents: {
    name: string;
    rating: Rating;
    notes: string;
  }[];
  baseNotes: {
    gentleBases: string[];
    strongBases: string[];
    practicalPreference: string;
    warning: string;
  };
  commonProblems: {
    problem: string;
    likelyCause: string;
    practicalNote: string;
  }[];
  reliability: "high" | "medium" | "low";
  notes: string;
};

export const compounds: CompoundEntry[] = [
  // -------------------------
  // 10 common plant alkaloids
  // -------------------------
  {
    id: "dmt",
    name: "DMT",
    aliases: ["N,N-DMT", "dimethyltryptamine"],
    category: "Tryptamine alkaloid",
    naturalSources: [
      {
        plantName: "Jurema-preta",
        scientificName: "Mimosa tenuiflora",
        part: "Root bark",
      },
      {
        plantName: "Chacruna",
        scientificName: "Psychotria viridis",
        part: "Leaves",
      },
      {
        plantName: "Acacia",
        scientificName: "Acacia spp.",
        part: "Bark / leaves depending on species",
      },
    ],
    commonForms: ["Freebase", "Fumarate", "Acetate", "Citrate"],
    acidBaseBehaviour: "Weak basic tryptamine. Salt forms are more water-compatible, freebase form is more non-polar-compatible.",
    saltToFreebaseBehaviour: "Salt form can be converted into a less polar freebase form under alkaline conditions.",
    bestPracticalSolvents: [
      {
        name: "Heptane",
        rating: "excellent",
        notes: "Cleaner and more selective non-polar solvent.",
      },
      {
        name: "Naphtha",
        rating: "good",
        notes: "Common non-polar solvent mixture, but quality varies.",
      },
      {
        name: "Hexane",
        rating: "good",
        notes: "Non-polar and selective, but less forgiving with impurities.",
      },
      {
        name: "Water",
        rating: "poor",
        notes: "Poor for freebase, better for acidic salt forms.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate", "Calcium hydroxide"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Gentler bases are usually more forgiving when emulsion risk matters.",
      warning: "Strong local alkalinity and aggressive mixing can create messy separation behaviour.",
    },
    commonProblems: [
      {
        problem: "White cloud during base addition",
        likelyCause: "Local pH shock or sudden freebase formation.",
        practicalNote: "Usually points to base being too concentrated or added too abruptly.",
      },
      {
        problem: "Persistent emulsion",
        likelyCause: "Fine plant particles, fats, overmixing, or harsh pH shift.",
        practicalNote: "This is often a technique and matrix problem, not merely a solvent problem.",
      },
    ],
    reliability: "medium",
    notes: "Useful reference compound because it clearly shows the salt/freebase polarity shift.",
  },

  {
    id: "mescaline",
    name: "Mescaline",
    aliases: ["3,4,5-trimethoxyphenethylamine"],
    category: "Phenethylamine alkaloid",
    naturalSources: [
      {
        plantName: "Peyote",
        scientificName: "Lophophora williamsii",
        part: "Cactus flesh",
      },
      {
        plantName: "San Pedro",
        scientificName: "Echinopsis pachanoi",
        part: "Cactus flesh",
      },
      {
        plantName: "Peruvian Torch",
        scientificName: "Echinopsis peruviana",
        part: "Cactus flesh",
      },
    ],
    commonForms: ["Freebase", "Hydrochloride", "Sulfate", "Citrate"],
    acidBaseBehaviour: "Basic phenethylamine. Salt forms are generally more stable and water-compatible.",
    saltToFreebaseBehaviour: "Can shift between ionic salt form and less polar freebase form depending on acid/base environment.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "More relevant for salt forms.",
      },
      {
        name: "Ethanol",
        rating: "moderate",
        notes: "Can interact with plant resins and other cactus components.",
      },
      {
        name: "Xylene / aromatic solvents",
        rating: "moderate",
        notes: "Historically discussed, but less desirable practically.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate", "Calcium hydroxide"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Cactus material is messy, so gentler handling is usually preferable.",
      warning: "Cactus mucilage can make separation difficult regardless of the base.",
    },
    commonProblems: [
      {
        problem: "Thick gel-like material",
        likelyCause: "Cactus mucilage and polysaccharides.",
        practicalNote: "This is a matrix issue, not simply failed chemistry.",
      },
    ],
    reliability: "medium",
    notes: "The plant matrix matters enormously here.",
  },

  {
    id: "caffeine",
    name: "Caffeine",
    aliases: ["1,3,7-trimethylxanthine"],
    category: "Xanthine alkaloid",
    naturalSources: [
      {
        plantName: "Coffee",
        scientificName: "Coffea arabica / Coffea canephora",
        part: "Beans",
      },
      {
        plantName: "Tea",
        scientificName: "Camellia sinensis",
        part: "Leaves",
      },
      {
        plantName: "Guaraná",
        scientificName: "Paullinia cupana",
        part: "Seeds",
      },
    ],
    commonForms: ["Neutral base", "Citrate"],
    acidBaseBehaviour: "Weakly basic xanthine. Less dramatic salt/freebase behaviour than many amine alkaloids.",
    saltToFreebaseBehaviour: "Does not behave like a classic strongly basic amine alkaloid.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Solubility increases with heat.",
      },
      {
        name: "Dichloromethane",
        rating: "good",
        notes: "Classic lab solvent, not ideal for casual use.",
      },
      {
        name: "Ethyl acetate",
        rating: "moderate",
        notes: "More accessible but less selective.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Usually more about purification than classic freebasing.",
      warning: "Do not assume all alkaloids behave like tryptamines or phenethylamines.",
    },
    commonProblems: [
      {
        problem: "Poor separation",
        likelyCause: "Too many tannins, pigments, and plant solids.",
        practicalNote: "Tea and coffee matrices bring many co-extractives.",
      },
    ],
    reliability: "high",
    notes: "Good beginner reference because it is common and well documented.",
  },

  {
    id: "nicotine",
    name: "Nicotine",
    aliases: ["nicotiana alkaloid"],
    category: "Pyridine / pyrrolidine alkaloid",
    naturalSources: [
      {
        plantName: "Tobacco",
        scientificName: "Nicotiana tabacum",
        part: "Leaves",
      },
    ],
    commonForms: ["Freebase", "Salts"],
    acidBaseBehaviour: "Volatile basic alkaloid. Freebase form is more volatile and harsher.",
    saltToFreebaseBehaviour: "Salt and freebase forms differ strongly in volatility, absorption, and harshness.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for salt forms.",
      },
      {
        name: "Ethanol",
        rating: "good",
        notes: "Compatible with many nicotine preparations.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "More relevant to freebase behaviour.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Control and caution matter because nicotine is potent.",
      warning: "Small concentration differences are significant.",
    },
    commonProblems: [
      {
        problem: "Harshness",
        likelyCause: "Higher freebase fraction.",
        practicalNote: "This is why salt/freebase balance matters so much with nicotine.",
      },
    ],
    reliability: "high",
    notes: "A very useful acid/base comparison compound.",
  },

  {
    id: "morphine",
    name: "Morphine",
    aliases: ["morphium"],
    category: "Opioid alkaloid",
    naturalSources: [
      {
        plantName: "Opium poppy",
        scientificName: "Papaver somniferum",
        part: "Latex",
      },
    ],
    commonForms: ["Freebase", "Hydrochloride", "Sulfate"],
    acidBaseBehaviour: "Basic alkaloid with phenolic functionality. Salt form is more water-compatible.",
    saltToFreebaseBehaviour: "Can move between salt and freebase forms, but behaviour is more complex than simple amines.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for salts.",
      },
      {
        name: "Alcohols",
        rating: "moderate",
        notes: "Variable depending on form and matrix.",
      },
      {
        name: "Non-polar solvents",
        rating: "poor",
        notes: "Not as straightforward as DMT-style compounds.",
      },
    ],
    baseNotes: {
      gentleBases: ["Ammonia solution", "Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Not a simple solvent-pull compound.",
      warning: "This chemistry is legally and pharmacologically high-risk.",
    },
    commonProblems: [
      {
        problem: "Assuming non-polar extraction works simply",
        likelyCause: "Overgeneralising from tryptamine chemistry.",
        practicalNote: "Morphine does not behave like DMT.",
      },
    ],
    reliability: "medium",
    notes: "Included for comparison, not procedural use.",
  },

  {
    id: "quinine",
    name: "Quinine",
    aliases: ["cinchona alkaloid"],
    category: "Quinoline alkaloid",
    naturalSources: [
      {
        plantName: "Cinchona",
        scientificName: "Cinchona spp.",
        part: "Bark",
      },
    ],
    commonForms: ["Freebase", "Sulfate", "Hydrochloride"],
    acidBaseBehaviour: "Basic alkaloid. Salt forms are commonly used pharmaceutically.",
    saltToFreebaseBehaviour: "Salt form is more polar, freebase is less polar.",
    bestPracticalSolvents: [
      {
        name: "Alcohol",
        rating: "good",
        notes: "Often useful with plant alkaloids.",
      },
      {
        name: "Chloroform-like solvents",
        rating: "good",
        notes: "Classic lab behaviour, not practical-friendly.",
      },
      {
        name: "Water",
        rating: "moderate",
        notes: "Depends strongly on salt form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Useful for studying bitter alkaloid salt behaviour.",
      warning: "Plant bark contains many tannins and co-extractives.",
    },
    commonProblems: [
      {
        problem: "Very bitter impure material",
        likelyCause: "Broad extraction of bark components.",
        practicalNote: "Bitterness does not equal purity.",
      },
    ],
    reliability: "high",
    notes: "Good example of a classic medicinal plant alkaloid.",
  },

  {
    id: "atropine",
    name: "Atropine",
    aliases: ["dl-hyoscyamine"],
    category: "Tropane alkaloid",
    naturalSources: [
      {
        plantName: "Belladonna",
        scientificName: "Atropa belladonna",
        part: "Leaves / berries",
      },
      {
        plantName: "Datura",
        scientificName: "Datura stramonium",
        part: "Seeds / leaves",
      },
    ],
    commonForms: ["Freebase", "Sulfate"],
    acidBaseBehaviour: "Basic tropane alkaloid. Salt forms are more water-compatible.",
    saltToFreebaseBehaviour: "Classic alkaloid salt/freebase shift.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for salts.",
      },
      {
        name: "Alcohol",
        rating: "moderate",
        notes: "Can extract many plant compounds too.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "Depends on form and matrix.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Conceptually simple, practically dangerous due to potency.",
      warning: "Tropane alkaloid plants are very unforgiving.",
    },
    commonProblems: [
      {
        problem: "Unpredictable plant strength",
        likelyCause: "Alkaloid content varies wildly by plant, part, and season.",
        practicalNote: "This is one of the worst categories for casual assumptions.",
      },
    ],
    reliability: "medium",
    notes: "Useful academically, but not a casual-practice compound.",
  },

  {
    id: "scopolamine",
    name: "Scopolamine",
    aliases: ["hyoscine"],
    category: "Tropane alkaloid",
    naturalSources: [
      {
        plantName: "Datura",
        scientificName: "Datura spp.",
        part: "Seeds / leaves",
      },
      {
        plantName: "Brugmansia",
        scientificName: "Brugmansia spp.",
        part: "Leaves / flowers",
      },
    ],
    commonForms: ["Freebase", "Hydrobromide"],
    acidBaseBehaviour: "Basic tropane alkaloid. Salt forms are commonly used medically.",
    saltToFreebaseBehaviour: "Freebase is less polar than salts.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for salts.",
      },
      {
        name: "Alcohol",
        rating: "moderate",
        notes: "Broad solvent, low selectivity.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "Form-dependent.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Should be treated as a high-risk reference compound.",
      warning: "Very potent and associated with severe delirium risk.",
    },
    commonProblems: [
      {
        problem: "Confusing plant identity or potency",
        likelyCause: "Similar-looking tropane plants and variable alkaloid profiles.",
        practicalNote: "The plant category is chemically unforgiving.",
      },
    ],
    reliability: "medium",
    notes: "Included for botanical chemistry reference.",
  },

  {
    id: "berberine",
    name: "Berberine",
    aliases: ["protoberberine alkaloid"],
    category: "Isoquinoline alkaloid",
    naturalSources: [
      {
        plantName: "Barberry",
        scientificName: "Berberis vulgaris",
        part: "Root / bark",
      },
      {
        plantName: "Goldenseal",
        scientificName: "Hydrastis canadensis",
        part: "Root",
      },
    ],
    commonForms: ["Chloride", "Sulfate"],
    acidBaseBehaviour: "Quaternary alkaloid-like behaviour. Does not behave like a simple freebase amine.",
    saltToFreebaseBehaviour: "Not a simple salt-to-freebase case compared with DMT or nicotine.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Often relevant for salts.",
      },
      {
        name: "Alcohol",
        rating: "good",
        notes: "Commonly useful for botanical extraction.",
      },
      {
        name: "Non-polar solvents",
        rating: "poor",
        notes: "Usually not the intuitive choice.",
      },
    ],
    baseNotes: {
      gentleBases: ["Not usually approached like simple freebasing"],
      strongBases: ["Not preferred"],
      practicalPreference: "Treat as a different acid/base category.",
      warning: "Do not force the DMT-style model onto berberine.",
    },
    commonProblems: [
      {
        problem: "Poor non-polar behaviour",
        likelyCause: "Its ionic/quaternary-like structure.",
        practicalNote: "This is a structure issue, not just a bad solvent choice.",
      },
    ],
    reliability: "high",
    notes: "Excellent example of why not all alkaloids follow the same pattern.",
  },

  {
    id: "harmine",
    name: "Harmine",
    aliases: ["banisterine"],
    category: "Beta-carboline alkaloid",
    naturalSources: [
      {
        plantName: "Caapi",
        scientificName: "Banisteriopsis caapi",
        part: "Vine",
      },
      {
        plantName: "Syrian rue",
        scientificName: "Peganum harmala",
        part: "Seeds",
      },
    ],
    commonForms: ["Freebase", "Hydrochloride", "Acetate"],
    acidBaseBehaviour: "Weakly basic beta-carboline alkaloid.",
    saltToFreebaseBehaviour: "Can shift between salt and freebase forms, with solubility changing accordingly.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant to salt forms.",
      },
      {
        name: "Alcohol",
        rating: "moderate",
        notes: "Broad extraction solvent.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "More relevant for freebase form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate", "Ammonia solution"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Gentler approaches are usually cleaner with plant-heavy matrices.",
      warning: "Beta-carbolines have biological activity beyond simple alkaloid chemistry.",
    },
    commonProblems: [
      {
        problem: "Mixed alkaloid profile",
        likelyCause: "Harmine, harmaline, and related compounds occur together.",
        practicalNote: "A single plant source may contain several related alkaloids.",
      },
    ],
    reliability: "medium",
    notes: "Good bridge between botanical and acid/base chemistry.",
  },

  // -----------------------------------------
  // 10 common salt/freebase comparison entries
  // -----------------------------------------
  {
    id: "lidocaine",
    name: "Lidocaine",
    aliases: ["lignocaine"],
    category: "Local anaesthetic amide",
    naturalSources: [],
    commonForms: ["Freebase", "Hydrochloride"],
    acidBaseBehaviour: "Weak base. Hydrochloride salt is water-compatible, freebase is less polar.",
    saltToFreebaseBehaviour: "Classic pharmaceutical salt/freebase relationship.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Good for hydrochloride salt.",
      },
      {
        name: "Alcohol",
        rating: "good",
        notes: "Often compatible.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "More relevant to freebase form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium bicarbonate", "Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Good model compound for learning salt/freebase behaviour.",
      warning: "Do not assume pharmaceutical purity from visual appearance.",
    },
    commonProblems: [
      {
        problem: "Confusing solubility by form",
        likelyCause: "Salt and freebase behave very differently.",
        practicalNote: "Always track the form before judging solvent suitability.",
      },
    ],
    reliability: "high",
    notes: "Very useful educational comparison compound.",
  },

  {
    id: "benzocaine",
    name: "Benzocaine",
    aliases: ["ethyl aminobenzoate"],
    category: "Local anaesthetic ester",
    naturalSources: [],
    commonForms: ["Freebase", "Hydrochloride"],
    acidBaseBehaviour: "Weak base, but less basic than many amines.",
    saltToFreebaseBehaviour: "Salt/freebase behaviour exists but is less dramatic than stronger amines.",
    bestPracticalSolvents: [
      {
        name: "Ethanol",
        rating: "good",
        notes: "Commonly compatible.",
      },
      {
        name: "Water",
        rating: "poor",
        notes: "Freebase has poor water solubility.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "Can be relevant depending on form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Useful contrast against lidocaine.",
      warning: "Ester compounds can be sensitive to harsh conditions.",
    },
    commonProblems: [
      {
        problem: "Expecting strong amine behaviour",
        likelyCause: "Benzocaine is only weakly basic.",
        practicalNote: "Its chemistry is not identical to lidocaine.",
      },
    ],
    reliability: "high",
    notes: "Good for comparing weak base strength.",
  },

  {
    id: "diphenhydramine",
    name: "Diphenhydramine",
    aliases: ["DPH"],
    category: "Antihistamine",
    naturalSources: [],
    commonForms: ["Freebase", "Hydrochloride"],
    acidBaseBehaviour: "Basic amine. Salt is more water-compatible.",
    saltToFreebaseBehaviour: "Clear salt/freebase solubility difference.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for hydrochloride salt.",
      },
      {
        name: "Alcohol",
        rating: "good",
        notes: "Broad compatibility.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "More relevant to freebase form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Conceptually straightforward salt/freebase compound.",
      warning: "Biological potency and deliriant risk make it a poor casual target.",
    },
    commonProblems: [
      {
        problem: "Messy tablet material",
        likelyCause: "Binders, coatings, dyes, and excipients.",
        practicalNote: "Commercial formulations are not clean chemical samples.",
      },
    ],
    reliability: "high",
    notes: "Useful model for salt/freebase plus formulation complications.",
  },

  {
    id: "pseudoephedrine",
    name: "Pseudoephedrine",
    aliases: ["PSE"],
    category: "Phenethylamine-like amine",
    naturalSources: [],
    commonForms: ["Freebase", "Hydrochloride", "Sulfate"],
    acidBaseBehaviour: "Basic amine. Salts are water-compatible.",
    saltToFreebaseBehaviour: "Classic amine salt/freebase shift.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for salts.",
      },
      {
        name: "Alcohol",
        rating: "moderate",
        notes: "Can interact with formulation materials.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "More relevant to freebase form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Useful chemistry example but legally sensitive.",
      warning: "Highly regulated in many places due to misuse pathways.",
    },
    commonProblems: [
      {
        problem: "Unexpected poor behaviour",
        likelyCause: "Modern tablets contain complex excipients and abuse-deterrent systems.",
        practicalNote: "Real formulations are intentionally not simple.",
      },
    ],
    reliability: "medium",
    notes: "Include as restricted/sensitive reference only.",
  },

  {
    id: "ephedrine",
    name: "Ephedrine",
    aliases: ["ephedra alkaloid"],
    category: "Phenethylamine-like alkaloid",
    naturalSources: [
      {
        plantName: "Ephedra",
        scientificName: "Ephedra sinica",
        part: "Aerial parts",
      },
    ],
    commonForms: ["Freebase", "Hydrochloride", "Sulfate"],
    acidBaseBehaviour: "Basic amine. Salt forms are more water-compatible.",
    saltToFreebaseBehaviour: "Classic salt/freebase relationship.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for salts.",
      },
      {
        name: "Alcohol",
        rating: "moderate",
        notes: "Broad but not very selective.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "More relevant to freebase form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Regulatory context matters strongly.",
      warning: "Often controlled or restricted because of misuse.",
    },
    commonProblems: [
      {
        problem: "Variable plant content",
        likelyCause: "Species, harvest, and processing differences.",
        practicalNote: "Botanical identity matters.",
      },
    ],
    reliability: "medium",
    notes: "Useful for comparing natural and pharmaceutical amines.",
  },

  {
    id: "amphetamine",
    name: "Amphetamine",
    aliases: ["alpha-methylphenethylamine"],
    category: "Phenethylamine stimulant",
    naturalSources: [],
    commonForms: ["Freebase", "Sulfate", "Hydrochloride"],
    acidBaseBehaviour: "Basic amine. Freebase is volatile/oily, salts are usually crystalline and water-compatible.",
    saltToFreebaseBehaviour: "Strong practical difference between freebase and salt forms.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for salts.",
      },
      {
        name: "Alcohol",
        rating: "moderate",
        notes: "Form-dependent.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "Relevant to freebase form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Use only as a conceptual salt/freebase reference.",
      warning: "Controlled substance. Avoid procedural handling details.",
    },
    commonProblems: [
      {
        problem: "Assuming all salts behave equally",
        likelyCause: "Different counterions change physical properties.",
        practicalNote: "Sulfate, hydrochloride, phosphate, and citrate salts can behave differently.",
      },
    ],
    reliability: "high",
    notes: "Good conceptual model, legally sensitive.",
  },

  {
    id: "methamphetamine",
    name: "Methamphetamine",
    aliases: ["N-methylamphetamine"],
    category: "Phenethylamine stimulant",
    naturalSources: [],
    commonForms: ["Freebase", "Hydrochloride"],
    acidBaseBehaviour: "Basic amine. Salt/freebase difference is strong.",
    saltToFreebaseBehaviour: "Freebase and hydrochloride salt have very different physical behaviour.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for hydrochloride salt.",
      },
      {
        name: "Alcohol",
        rating: "moderate",
        notes: "Form-dependent.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "Relevant to freebase form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Keep as chemistry reference only.",
      warning: "Controlled substance. Do not store procedural instructions.",
    },
    commonProblems: [
      {
        problem: "Overgeneralising from appearance",
        likelyCause: "Physical form is not reliable proof of identity or purity.",
        practicalNote: "Appearance-based identification is weak.",
      },
    ],
    reliability: "high",
    notes: "Legally sensitive, reference only.",
  },

  {
    id: "cocaine",
    name: "Cocaine",
    aliases: ["benzoylmethylecgonine"],
    category: "Tropane alkaloid stimulant",
    naturalSources: [
      {
        plantName: "Coca",
        scientificName: "Erythroxylum coca",
        part: "Leaves",
      },
    ],
    commonForms: ["Freebase", "Hydrochloride"],
    acidBaseBehaviour: "Basic tropane alkaloid. Hydrochloride salt is water-compatible, freebase is less polar.",
    saltToFreebaseBehaviour: "Classic and very strong salt/freebase contrast.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for hydrochloride salt.",
      },
      {
        name: "Alcohol",
        rating: "moderate",
        notes: "Form-dependent.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "Relevant to freebase form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium bicarbonate", "Sodium carbonate"],
      strongBases: ["Ammonia solution", "Sodium hydroxide"],
      practicalPreference: "Reference only. Do not build this into procedural logic.",
      warning: "Controlled substance with major legal and health risks.",
    },
    commonProblems: [
      {
        problem: "Adulterants confuse behaviour",
        likelyCause: "Street samples often contain other local anaesthetics or fillers.",
        practicalNote: "Solubility behaviour is not reliable identity proof.",
      },
    ],
    reliability: "medium",
    notes: "Useful for acid/base comparison, but legally sensitive.",
  },

  {
    id: "ketamine",
    name: "Ketamine",
    aliases: ["ketamine hydrochloride"],
    category: "Arylcyclohexylamine",
    naturalSources: [],
    commonForms: ["Freebase", "Hydrochloride"],
    acidBaseBehaviour: "Basic amine. Hydrochloride salt is more water-compatible.",
    saltToFreebaseBehaviour: "Salt and freebase differ clearly in polarity and handling.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "good",
        notes: "Relevant for hydrochloride salt.",
      },
      {
        name: "Alcohol",
        rating: "moderate",
        notes: "Form-dependent.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "More relevant to freebase form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Useful as a conceptual salt/freebase example.",
      warning: "Controlled in many jurisdictions.",
    },
    commonProblems: [
      {
        problem: "Confusing medical formulation with pure compound",
        likelyCause: "Commercial solutions contain salts, water, preservatives, and concentration labels.",
        practicalNote: "Formulation context matters.",
      },
    ],
    reliability: "high",
    notes: "Useful comparison compound but legally sensitive.",
  },

  {
    id: "dxm",
    name: "Dextromethorphan",
    aliases: ["DXM"],
    category: "Morphinan compound",
    naturalSources: [],
    commonForms: ["Freebase", "Hydrobromide"],
    acidBaseBehaviour: "Basic amine. Hydrobromide salt is common in commercial products.",
    saltToFreebaseBehaviour: "Salt form is more polar, freebase less polar.",
    bestPracticalSolvents: [
      {
        name: "Water",
        rating: "moderate",
        notes: "Relevant to salt form, but formulations complicate behaviour.",
      },
      {
        name: "Alcohol",
        rating: "moderate",
        notes: "Broad compatibility.",
      },
      {
        name: "Non-polar solvents",
        rating: "moderate",
        notes: "More relevant to freebase form.",
      },
    ],
    baseNotes: {
      gentleBases: ["Sodium carbonate"],
      strongBases: ["Sodium hydroxide"],
      practicalPreference: "Formulation additives are the main complication.",
      warning: "Commercial syrups/tablets can contain dangerous co-ingredients.",
    },
    commonProblems: [
      {
        problem: "Messy formulation",
        likelyCause: "Syrups contain sweeteners, dyes, gums, and other active ingredients.",
        practicalNote: "The product matrix is often worse than the compound chemistry.",
      },
    ],
    reliability: "medium",
    notes: "Good example of formulation complexity.",
  },
];
