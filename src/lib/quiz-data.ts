// Quiz Data
// Prepared by: Amr Rakha

export interface Question {
  id: number
  question: string
  questionAr: string
  type: 'multiple-choice' | 'true-false' | 'image' | 'fill-blank' | 'matching'
  options: string[]
  optionsAr: string[]
  correctAnswer: number
  explanation: string
  explanationAr: string
  image?: string
  matchingItems?: {
    left: string[]
    right: string[]
    correctMatches: number[]
  }
}

// ═══════════════════════════════════════════════════════════════
// ⬇️ غيّر الأسئلة من هنا ⬇️
// ═══════════════════════════════════════════════════════════════

// Part 1: Energy_Nutrient_Interactions (4 Questions)
export const quizPart1: Question[] = [
  {
    id: 1,
    question: "Zinc increases absorption of copper.",
    questionAr: "Zinc increases absorption of copper.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Excess Zinc vs. Copper: High zinc upregulates intestinal metallothionein, trapping copper and impairing mitochondrial cytochromes. (Lecture: Energy_Nutrient_Interactions)",
    explanationAr: "Excess Zinc vs. Copper: High zinc upregulates intestinal metallothionein, trapping copper and impairing mitochondrial cytochromes. (Lecture: Energy_Nutrient_Interactions)"
  },
  {
    id: 2,
    question: "Which nutrient pair represents a classic antagonistic interaction regarding intestinal absorption pathways?",
    questionAr: "Which nutrient pair represents a classic antagonistic interaction regarding intestinal absorption pathways?",
    type: 'multiple-choice',
    options: [
      "Vitamin C and Iron",
      "Vitamin D and Calcium",
      "Zinc and Copper",
      "Vitamin E and Selenium"
    ],
    optionsAr: [
      "Vitamin C and Iron",
      "Vitamin D and Calcium",
      "Zinc and Copper",
      "Vitamin E and Selenium"
    ],
    correctAnswer: 2,
    explanation: "High zinc upregulates intestinal metallothionein, trapping copper. (Lecture: Energy_Nutrient_Interactions)",
    explanationAr: "High zinc upregulates intestinal metallothionein, trapping copper. (Lecture: Energy_Nutrient_Interactions)"
  },
  {
    id: 3,
    question: "What is the physiological mechanism of zinc and copper antagonism?",
    questionAr: "What is the physiological mechanism of zinc and copper antagonism?",
    type: 'multiple-choice',
    options: [
      "Excess zinc induces metallothionein, which traps and prevents copper absorption",
      "Copper destroys zinc in the stomach",
      "They both use passive diffusion exclusively",
      "Copper binds to zinc to form kidney stones"
    ],
    optionsAr: [
      "Excess zinc induces metallothionein, which traps and prevents copper absorption",
      "Copper destroys zinc in the stomach",
      "They both use passive diffusion exclusively",
      "Copper binds to zinc to form kidney stones"
    ],
    correctAnswer: 0,
    explanation: "The lecture states: \"High zinc upregulates intestinal metallothionein, trapping copper and impairing mitochondrial cytochromes.\" (Lecture: Energy_Nutrient_Interactions)",
    explanationAr: "The lecture states: \"High zinc upregulates intestinal metallothionein, trapping copper and impairing mitochondrial cytochromes.\" (Lecture: Energy_Nutrient_Interactions)"
  },
  {
    id: 4,
    question: "What is the interaction between Copper and Zinc?",
    questionAr: "What is the interaction between Copper and Zinc?",
    type: 'multiple-choice',
    options: [
      "Copper and zinc act synergistically to boost iron absorption",
      "Zinc reduces/inhibits absorption of copper (antagonistic)",
      "Copper enhances zinc utilization in muscle tissue",
      "They share no common pathways"
    ],
    optionsAr: [
      "Copper and zinc act synergistically to boost iron absorption",
      "Zinc reduces/inhibits absorption of copper (antagonistic)",
      "Copper enhances zinc utilization in muscle tissue",
      "They share no common pathways"
    ],
    correctAnswer: 1,
    explanation: "High zinc upregulates intestinal metallothionein, trapping copper. (Lecture: Energy_Nutrient_Interactions)",
    explanationAr: "High zinc upregulates intestinal metallothionein, trapping copper. (Lecture: Energy_Nutrient_Interactions)"
  }
]

// Part 2: Food_Antinutrients_Lecture (45 Questions)
export const quizPart2: Question[] = [
  {
    id: 1,
    question: "Lectins can block iodine uptake, impacting thyroid function.",
    questionAr: "Lectins can block iodine uptake, impacting thyroid function.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "The lecture attributes iodine-uptake interference to goitrogens, not lectins: \"Thiocyanates competitively inhibit the Sodium-Iodide Symporter (NIS); goitrin blocks Thyroid Peroxidase (TPO) organification.\" Lectins are described separately as carbohydrate-binding proteins that bind glycoconjugates on enterocyte microvilli.",
    explanationAr: "The lecture attributes iodine-uptake interference to goitrogens, not lectins: \"Thiocyanates competitively inhibit the Sodium-Iodide Symporter (NIS); goitrin blocks Thyroid Peroxidase (TPO) organification.\" Lectins are described separately as carbohydrate-binding proteins that bind glycoconjugates on enterocyte microvilli."
  },
  {
    id: 2,
    question: "Found in legumes, grains, nuts, and seeds, which bind minerals such as iron, zinc, and calcium.",
    questionAr: "Found in legumes, grains, nuts, and seeds, which bind minerals such as iron, zinc, and calcium.",
    type: 'multiple-choice',
    options: ["Tannins", "Phytates", "Oxalates", "Goitrogens"],
    optionsAr: ["Tannins", "Phytates", "Oxalates", "Goitrogens"],
    correctAnswer: 1,
    explanation: "The lecture lists cereal bran, legumes, nuts, and seeds among the primary sources of phytic acid. It says phytate forms \"stable, insoluble phytate–mineral salts with Zn²⁺, Fe²⁺/Fe³⁺, Ca²⁺, and Mg²⁺.\"",
    explanationAr: "The lecture lists cereal bran, legumes, nuts, and seeds among the primary sources of phytic acid. It says phytate forms \"stable, insoluble phytate–mineral salts with Zn²⁺, Fe²⁺/Fe³⁺, Ca²⁺, and Mg²⁺.\""
  },
  {
    id: 3,
    question: "Present in cabbage and broccoli, they can block iodine uptake, impacting thyroid function.",
    questionAr: "Present in cabbage and broccoli, they can block iodine uptake, impacting thyroid function.",
    type: 'multiple-choice',
    options: ["Oxalates", "Tannins", "Goitrogens", "Phytates"],
    optionsAr: ["Oxalates", "Tannins", "Goitrogens", "Phytates"],
    correctAnswer: 2,
    explanation: "The lecture lists \"Brassica vegetables (cabbage, broccoli, turnips)\" as primary sources. It states that thiocyanates competitively inhibit the Sodium-Iodide Symporter (NIS).",
    explanationAr: "The lecture lists \"Brassica vegetables (cabbage, broccoli, turnips)\" as primary sources. It states that thiocyanates competitively inhibit the Sodium-Iodide Symporter (NIS)."
  },
  {
    id: 4,
    question: "Polyphenolic compounds found in tea and coffee inhibit iron absorption by binding iron in the gut.",
    questionAr: "Polyphenolic compounds found in tea and coffee inhibit iron absorption by binding iron in the gut.",
    type: 'multiple-choice',
    options: ["Tannins", "Oxalates", "Phytates", "Goitrogens"],
    optionsAr: ["Tannins", "Oxalates", "Phytates", "Goitrogens"],
    correctAnswer: 0,
    explanation: "\"Polyphenols with galloyl … or catechol … form stable, non-absorbable complexes with Fe³⁺.\" The lecture lists tea and coffee among the sources.",
    explanationAr: "\"Polyphenols with galloyl … or catechol … form stable, non-absorbable complexes with Fe³⁺.\" The lecture lists tea and coffee among the sources."
  },
  {
    id: 5,
    question: "Present in spinach, rhubarb, beet greens, and some nuts, which inhibit calcium absorption.",
    questionAr: "Present in spinach, rhubarb, beet greens, and some nuts, which inhibit calcium absorption.",
    type: 'multiple-choice',
    options: ["Lectins", "Tannins", "Phytates", "Oxalates"],
    optionsAr: ["Lectins", "Tannins", "Phytates", "Oxalates"],
    correctAnswer: 3,
    explanation: "The lecture lists \"High-Oxalate Sources: Spinach, Swiss chard, beet greens, cocoa, starfruit, almonds,\" and describes \"Insoluble Oxalate (Ca/Mg Oxalate): Locked as raphide crystals in plant vacuoles; passes unabsorbed in feces,\" blocking the plant's own calcium; calcium absorption from spinach is only \"~5%.\" Rhubarb is not named in this lecture; the other listed foods are.",
    explanationAr: "The lecture lists \"High-Oxalate Sources: Spinach, Swiss chard, beet greens, cocoa, starfruit, almonds,\" and describes \"Insoluble Oxalate (Ca/Mg Oxalate): Locked as raphide crystals in plant vacuoles; passes unabsorbed in feces,\" blocking the plant's own calcium; calcium absorption from spinach is only \"~5%.\" Rhubarb is not named in this lecture; the other listed foods are."
  },
  {
    id: 6,
    question: "Copper and …… compete for absorption, so high levels of one might lead to deficiency of the other.",
    questionAr: "Copper and …… compete for absorption, so high levels of one might lead to deficiency of the other.",
    type: 'multiple-choice',
    options: ["Vitamin C", "Iron", "Vitamin K", "Vitamin A"],
    optionsAr: ["Vitamin C", "Iron", "Vitamin K", "Vitamin A"],
    correctAnswer: 1,
    explanation: "\"Ferrous Fe²⁺ enters via Divalent Metal Transporter 1 (DMT1), competing with Zn²⁺ & Cu²⁺\" — iron and copper share the DMT1 pathway and compete. The lecture establishes the competition; a resulting deficiency is not quantified in the lecture.",
    explanationAr: "\"Ferrous Fe²⁺ enters via Divalent Metal Transporter 1 (DMT1), competing with Zn²⁺ & Cu²⁺\" — iron and copper share the DMT1 pathway and compete. The lecture establishes the competition; a resulting deficiency is not quantified in the lecture."
  },
  {
    id: 7,
    question: "These are cysteine-rich proteins that bind metals such as zinc, copper, and toxic heavy metals, helping regulate metal homeostasis and detoxification.",
    questionAr: "These are cysteine-rich proteins that bind metals such as zinc, copper, and toxic heavy metals, helping regulate metal homeostasis and detoxification.",
    type: 'multiple-choice',
    options: ["Metallothionein", "Glutathione", "Peptides", "Organic Acids"],
    optionsAr: ["Metallothionein", "Glutathione", "Peptides", "Organic Acids"],
    correctAnswer: 0,
    explanation: "Metallothionein is the only option named in the two lectures: \"Excess Zinc vs. Copper: High zinc upregulates intestinal metallothionein, trapping copper and impairing mitochondrial cytochromes.\" The question's full description (cysteine-rich proteins, heavy-metal detoxification) is not stated in the lectures — the answer is supported by elimination and is flagged as partially beyond the lecture text.",
    explanationAr: "Metallothionein is the only option named in the two lectures: \"Excess Zinc vs. Copper: High zinc upregulates intestinal metallothionein, trapping copper and impairing mitochondrial cytochromes.\" The question's full description (cysteine-rich proteins, heavy-metal detoxification) is not stated in the lectures — the answer is supported by elimination and is flagged as partially beyond the lecture text."
  },
  {
    id: 8,
    question: "Tannins from tea and coffee enhance iron absorption.",
    questionAr: "Tannins from tea and coffee enhance iron absorption.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "The lecture states that tea polyphenols form \"stable, non-absorbable complexes with Fe³⁺.\" Black tea reduces non-heme iron absorption by 60–70%, and coffee reduces it by 35–45%.",
    explanationAr: "The lecture states that tea polyphenols form \"stable, non-absorbable complexes with Fe³⁺.\" Black tea reduces non-heme iron absorption by 60–70%, and coffee reduces it by 35–45%."
  },
  {
    id: 9,
    question: "Nutrient-Nutrient interactions may affect Bioavailability in either ______ way.",
    questionAr: "Nutrient-Nutrient interactions may affect Bioavailability in either ______ way.",
    type: 'multiple-choice',
    options: ["Positive", "Negative", "Both"],
    optionsAr: ["Positive", "Negative", "Both"],
    correctAnswer: 2,
    explanation: "The Energy lecture labels the two directions \"Nutrient Synergies (+)\" and \"Nutrient Antagonisms (-).\" The Food Antinutrients lecture gives a positive example: \"Ascorbic acid reduces Fe³⁺ → Fe²⁺ and forms soluble chelates in duodenum.\"",
    explanationAr: "The Energy lecture labels the two directions \"Nutrient Synergies (+)\" and \"Nutrient Antagonisms (-).\" The Food Antinutrients lecture gives a positive example: \"Ascorbic acid reduces Fe³⁺ → Fe²⁺ and forms soluble chelates in duodenum.\""
  },
  {
    id: 10,
    question: "Non-Haem iron is found in meat and is absorbed twice as readily as Haem iron.",
    questionAr: "Non-Haem iron is found in meat and is absorbed twice as readily as Haem iron.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "The lecture states: \"Heme Iron: Bound in porphyrin ring; absorbed intact via HCP1/HRG1 (15–35% efficiency).\" It gives non-heme iron as \"2–20% efficiency.\" The question reverses the forms.",
    explanationAr: "The lecture states: \"Heme Iron: Bound in porphyrin ring; absorbed intact via HCP1/HRG1 (15–35% efficiency).\" It gives non-heme iron as \"2–20% efficiency.\" The question reverses the forms."
  },
  {
    id: 11,
    question: "Tannins from tea and coffee enhance iron absorption.",
    questionAr: "Tannins from tea and coffee enhance iron absorption.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Tannins and polyphenols form \"stable, non-absorbable complexes with Fe³⁺.\"",
    explanationAr: "Tannins and polyphenols form \"stable, non-absorbable complexes with Fe³⁺.\""
  },
  {
    id: 12,
    question: "Copper and iron compete for absorption, so high levels of one might lead to deficiency of the other.",
    questionAr: "Copper and iron compete for absorption, so high levels of one might lead to deficiency of the other.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "True for the competition stated in the question. Non-heme ferrous iron enters via Divalent Metal Transporter 1 (DMT1), \"competing with Zn²⁺ & Cu²⁺.\" The lecture establishes competition but does not quantify a resulting deficiency.",
    explanationAr: "True for the competition stated in the question. Non-heme ferrous iron enters via Divalent Metal Transporter 1 (DMT1), \"competing with Zn²⁺ & Cu²⁺.\" The lecture establishes competition but does not quantify a resulting deficiency."
  },
  {
    id: 13,
    question: "By binding metals, chelating agents can delay these activities.",
    questionAr: "By binding metals, chelating agents can delay these activities.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "True, in the sense that binding can reduce mineral uptake. Phytate forms \"stable, insoluble phytate–mineral salts\" that \"resist uptake.\"",
    explanationAr: "True, in the sense that binding can reduce mineral uptake. Phytate forms \"stable, insoluble phytate–mineral salts\" that \"resist uptake.\""
  },
  {
    id: 14,
    question: "Tannins from tea and coffee enhance iron absorption.",
    questionAr: "Tannins from tea and coffee enhance iron absorption.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "\"Black Tea (200 mL with meal): Reduces non-heme iron absorption by 60% – 70%.\" Coffee also reduces non-heme iron absorption.",
    explanationAr: "\"Black Tea (200 mL with meal): Reduces non-heme iron absorption by 60% – 70%.\" Coffee also reduces non-heme iron absorption."
  },
  {
    id: 15,
    question: "Nutrient-Nutrient interactions may affect Bioavailability in either positive or negative way.",
    questionAr: "Nutrient-Nutrient interactions may affect Bioavailability in either positive or negative way.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "The Energy lecture labels \"Nutrient Synergies (+)\" and \"Nutrient Antagonisms (-).\" The Food Antinutrients lecture states: \"Ascorbic acid reduces Fe³⁺ → Fe²⁺ and forms soluble chelates in duodenum,\" while polyphenols form \"stable, non-absorbable complexes with Fe³⁺.\"",
    explanationAr: "The Energy lecture labels \"Nutrient Synergies (+)\" and \"Nutrient Antagonisms (-).\" The Food Antinutrients lecture states: \"Ascorbic acid reduces Fe³⁺ → Fe²⁺ and forms soluble chelates in duodenum,\" while polyphenols form \"stable, non-absorbable complexes with Fe³⁺.\""
  },
  {
    id: 16,
    question: "Haem iron is absorbed more readily than non-Haem iron.",
    questionAr: "Haem iron is absorbed more readily than non-Haem iron.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "True for the comparison that heme iron is more readily absorbed; the lecture does not state a fixed twofold ratio. The lecture describes heme iron as having \"Consistently high absorption: 15% to 35%\" and non-heme iron as \"Low and highly variable: 2% to 20%.\"",
    explanationAr: "True for the comparison that heme iron is more readily absorbed; the lecture does not state a fixed twofold ratio. The lecture describes heme iron as having \"Consistently high absorption: 15% to 35%\" and non-heme iron as \"Low and highly variable: 2% to 20%.\""
  },
  {
    id: 17,
    question: "By binding metals, chelating agents can delay these activities.",
    questionAr: "By binding metals, chelating agents can delay these activities.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "True, in the sense that binding can reduce mineral uptake. Phytate forms insoluble mineral salts that \"resist uptake.\"",
    explanationAr: "True, in the sense that binding can reduce mineral uptake. Phytate forms insoluble mineral salts that \"resist uptake.\""
  },
  {
    id: 18,
    question: "Copper and iron compete for absorption, so high levels of one might lead to deficiency of the other.",
    questionAr: "Copper and iron compete for absorption, so high levels of one might lead to deficiency of the other.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "True for the competition stated in the question. The lecture states that non-heme ferrous iron enters via DMT1, \"competing with Zn²⁺ & Cu²⁺.\"",
    explanationAr: "True for the competition stated in the question. The lecture states that non-heme ferrous iron enters via DMT1, \"competing with Zn²⁺ & Cu²⁺.\""
  },
  {
    id: 19,
    question: "Vitamin C decreases the bioavailability of Iron.",
    questionAr: "Vitamin C decreases the bioavailability of Iron.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "\"Ascorbate reduces ferric (Fe³⁺) to absorbable ferrous (Fe²⁺) iron,\" enhancing non-heme iron absorption.",
    explanationAr: "\"Ascorbate reduces ferric (Fe³⁺) to absorbable ferrous (Fe²⁺) iron,\" enhancing non-heme iron absorption."
  },
  {
    id: 20,
    question: "Heme iron is absorbed more readily than non-Haem iron.",
    questionAr: "Heme iron is absorbed more readily than non-Haem iron.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "True for the comparison that heme iron is more readily absorbed; the lecture does not give a fixed twofold ratio. Heme iron bioavailability is 15–35%, while non-heme iron bioavailability is 2–20%.",
    explanationAr: "True for the comparison that heme iron is more readily absorbed; the lecture does not give a fixed twofold ratio. Heme iron bioavailability is 15–35%, while non-heme iron bioavailability is 2–20%."
  },
  {
    id: 21,
    question: "Nutrient-Nutrient interactions may affect Bioavailability in either positive or negative way.",
    questionAr: "Nutrient-Nutrient interactions may affect Bioavailability in either positive or negative way.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "The Energy lecture labels \"Nutrient Synergies (+)\" and \"Nutrient Antagonisms (-).\" The Food Antinutrients lecture states that ascorbic acid \"forms soluble chelates in duodenum\" and that phytate salts \"resist uptake.\"",
    explanationAr: "The Energy lecture labels \"Nutrient Synergies (+)\" and \"Nutrient Antagonisms (-).\" The Food Antinutrients lecture states that ascorbic acid \"forms soluble chelates in duodenum\" and that phytate salts \"resist uptake.\""
  },
  {
    id: 22,
    question: "Tannins from tea and coffee enhance iron absorption.",
    questionAr: "Tannins from tea and coffee enhance iron absorption.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "Tannins and polyphenols form \"stable, non-absorbable complexes with Fe³⁺.\"",
    explanationAr: "Tannins and polyphenols form \"stable, non-absorbable complexes with Fe³⁺.\""
  },
  {
    id: 23,
    question: "Nutrient bioavailability includes which two main components?",
    questionAr: "Nutrient bioavailability includes which two main components?",
    type: 'multiple-choice',
    options: [
      "Digestion and excretion",
      "Absorption and utilization",
      "Storage and metabolism",
      "Chelation and precipitation"
    ],
    optionsAr: [
      "Digestion and excretion",
      "Absorption and utilization",
      "Storage and metabolism",
      "Chelation and precipitation"
    ],
    correctAnswer: 1,
    explanation: "Absorption and utilization — as given in the source bank's answer key. Note: the lecture gives three linked parts, not two (Bioaccessibility × Absorption × Systemic Utilization), so B is the closest listed choice but incomplete compared with the lecture.",
    explanationAr: "Absorption and utilization — as given in the source bank's answer key. Note: the lecture gives three linked parts, not two (Bioaccessibility × Absorption × Systemic Utilization), so B is the closest listed choice but incomplete compared with the lecture."
  },
  {
    id: 24,
    question: "Which of the following is an example of a synergistic effect between nutrients?",
    questionAr: "Which of the following is an example of a synergistic effect between nutrients?",
    type: 'multiple-choice',
    options: [
      "Calcium inhibiting iron absorption",
      "Vitamin C enhancing non-heme iron absorption",
      "Zinc reducing copper absorption",
      "Fiber reducing mineral absorption"
    ],
    optionsAr: [
      "Calcium inhibiting iron absorption",
      "Vitamin C enhancing non-heme iron absorption",
      "Zinc reducing copper absorption",
      "Fiber reducing mineral absorption"
    ],
    correctAnswer: 1,
    explanation: "\"Ascorbate reduces ferric (Fe³⁺) to absorbable ferrous (Fe²⁺) iron.\"",
    explanationAr: "\"Ascorbate reduces ferric (Fe³⁺) to absorbable ferrous (Fe²⁺) iron.\""
  },
  {
    id: 25,
    question: "What happens during an antagonistic nutrient interaction?",
    questionAr: "What happens during an antagonistic nutrient interaction?",
    type: 'multiple-choice',
    options: [
      "One nutrient impedes the biological activity or absorption of another",
      "Both nutrients enhance each other’s function",
      "Nutrients combine to form highly soluble active structures",
      "Bioavailability is doubled for both nutrients"
    ],
    optionsAr: [
      "One nutrient impedes the biological activity or absorption of another",
      "Both nutrients enhance each other’s function",
      "Nutrients combine to form highly soluble active structures",
      "Bioavailability is doubled for both nutrients"
    ],
    correctAnswer: 0,
    explanation: "The lecture says phytate forms \"stable, insoluble phytate–mineral salts\" that \"resist uptake.\" The Energy lecture states: \"High zinc upregulates intestinal metallothionein, trapping copper.\"",
    explanationAr: "The lecture says phytate forms \"stable, insoluble phytate–mineral salts\" that \"resist uptake.\" The Energy lecture states: \"High zinc upregulates intestinal metallothionein, trapping copper.\""
  },
  {
    id: 26,
    question: "Which acid found in tea acts as an inhibitor for iron absorption?",
    questionAr: "Which acid found in tea acts as an inhibitor for iron absorption?",
    type: 'multiple-choice',
    options: [
      "Ascorbic acid",
      "Tannic acid (Tannins)",
      "Citric acid",
      "Lactic acid"
    ],
    optionsAr: [
      "Ascorbic acid",
      "Tannic acid (Tannins)",
      "Citric acid",
      "Lactic acid"
    ],
    correctAnswer: 1,
    explanation: "Tea polyphenols form \"stable, non-absorbable complexes with Fe³⁺.\"",
    explanationAr: "Tea polyphenols form \"stable, non-absorbable complexes with Fe³⁺.\""
  },
  {
    id: 27,
    question: "Phytic acid found in bread, grains, and legumes primarily binds to which minerals?",
    questionAr: "Phytic acid found in bread, grains, and legumes primarily binds to which minerals?",
    type: 'multiple-choice',
    options: [
      "Sodium and Chloride",
      "Calcium and Magnesium",
      "Vitamin C and Vitamin B12",
      "Potassium and Iodine"
    ],
    optionsAr: [
      "Sodium and Chloride",
      "Calcium and Magnesium",
      "Vitamin C and Vitamin B12",
      "Potassium and Iodine"
    ],
    correctAnswer: 1,
    explanation: "Calcium and Magnesium is the closest listed choice, but it is incomplete. The lecture states that phytate \"forms stable, insoluble phytate–mineral salts with Zn²⁺, Fe²⁺/Fe³⁺, Ca²⁺, and Mg²⁺ that resist uptake.\" No option lists all four.",
    explanationAr: "Calcium and Magnesium is the closest listed choice, but it is incomplete. The lecture states that phytate \"forms stable, insoluble phytate–mineral salts with Zn²⁺, Fe²⁺/Fe³⁺, Ca²⁺, and Mg²⁺ that resist uptake.\" No option lists all four."
  },
  {
    id: 28,
    question: "What is the effect of phytates on mineral absorption?",
    questionAr: "What is the effect of phytates on mineral absorption?",
    type: 'multiple-choice',
    options: [
      "They enhance the solubility of iron",
      "They bind minerals like iron, zinc, and calcium, forming insoluble complexes that reduce absorption",
      "They act as natural chelators that improve zinc transport",
      "They convert non-heme iron into heme iron"
    ],
    optionsAr: [
      "They enhance the solubility of iron",
      "They bind minerals like iron, zinc, and calcium, forming insoluble complexes that reduce absorption",
      "They act as natural chelators that improve zinc transport",
      "They convert non-heme iron into heme iron"
    ],
    correctAnswer: 1,
    explanation: "\"Stable, insoluble phytate–mineral salts with Zn²⁺, Fe²⁺/Fe³⁺, Ca²⁺, and Mg²⁺ … resist uptake.\"",
    explanationAr: "\"Stable, insoluble phytate–mineral salts with Zn²⁺, Fe²⁺/Fe³⁺, Ca²⁺, and Mg²⁺ … resist uptake.\""
  },
  {
    id: 29,
    question: "Which foods are well-known sources of oxalates that inhibit calcium absorption?",
    questionAr: "Which foods are well-known sources of oxalates that inhibit calcium absorption?",
    type: 'multiple-choice',
    options: [
      "Citrus fruits and berries",
      "Spinach, rhubarb, and beet greens",
      "Lean red meat and fish",
      "Dairy products and eggs"
    ],
    optionsAr: [
      "Citrus fruits and berries",
      "Spinach, rhubarb, and beet greens",
      "Lean red meat and fish",
      "Dairy products and eggs"
    ],
    correctAnswer: 1,
    explanation: "Spinach, rhubarb, and beet greens is the closest listed choice. The lecture lists the \"High-Oxalate Sources: Spinach, Swiss chard, beet greens, cocoa, starfruit, almonds.\" Rhubarb is not named in this lecture.",
    explanationAr: "Spinach, rhubarb, and beet greens is the closest listed choice. The lecture lists the \"High-Oxalate Sources: Spinach, Swiss chard, beet greens, cocoa, starfruit, almonds.\" Rhubarb is not named in this lecture."
  },
  {
    id: 30,
    question: "Goitrogens present in cruciferous vegetables (like cabbage and broccoli) impact which gland’s function?",
    questionAr: "Goitrogens present in cruciferous vegetables (like cabbage and broccoli) impact which gland’s function?",
    type: 'multiple-choice',
    options: [
      "Adrenal gland",
      "Thyroid gland (by blocking iodine uptake)",
      "Parathyroid gland",
      "Pituitary gland"
    ],
    optionsAr: [
      "Adrenal gland",
      "Thyroid gland (by blocking iodine uptake)",
      "Parathyroid gland",
      "Pituitary gland"
    ],
    correctAnswer: 1,
    explanation: "Thiocyanates \"competitively inhibit the Sodium-Iodide Symporter (NIS),\" and goitrin blocks thyroid peroxidase organification.",
    explanationAr: "Thiocyanates \"competitively inhibit the Sodium-Iodide Symporter (NIS),\" and goitrin blocks thyroid peroxidase organification."
  },
  {
    id: 31,
    question: "How can the adverse effects of phytates and lectins in plant foods be managed or reduced?",
    questionAr: "How can the adverse effects of phytates and lectins in plant foods be managed or reduced?",
    type: 'multiple-choice',
    options: [
      "Freezing the food for 24 hours",
      "Cooking methods such as soaking, fermenting, and sprouting",
      "Adding high amounts of calcium carbonate",
      "Consuming them exclusively with coffee"
    ],
    optionsAr: [
      "Freezing the food for 24 hours",
      "Cooking methods such as soaking, fermenting, and sprouting",
      "Adding high amounts of calcium carbonate",
      "Consuming them exclusively with coffee"
    ],
    correctAnswer: 1,
    explanation: "Cooking methods such as soaking, fermenting, and sprouting is the closest listed choice, but it does not cover lectins fully. For phytates, the lecture says heat-stable chelators \"require soaking, fermentation, or sprouting.\" For lectins, it specifies \"thorough moist-heat boiling (100°C)\" and says beans \"must be soaked and boiled at 100°C (212°F) for at least 10–15 minutes.\"",
    explanationAr: "Cooking methods such as soaking, fermenting, and sprouting is the closest listed choice, but it does not cover lectins fully. For phytates, the lecture says heat-stable chelators \"require soaking, fermentation, or sprouting.\" For lectins, it specifies \"thorough moist-heat boiling (100°C)\" and says beans \"must be soaked and boiled at 100°C (212°F) for at least 10–15 minutes.\""
  },
  {
    id: 32,
    question: "What is the chemical definition of chelation?",
    questionAr: "What is the chemical definition of chelation?",
    type: 'multiple-choice',
    options: [
      "The destruction of minerals by stomach acid",
      "A process where a single molecule (ligand) bonds to a central metal atom at multiple points, forming a stable, ring-like structure",
      "The passive diffusion of lipids across mucosal walls",
      "The enzymatic breakdown of proteins into amino acids"
    ],
    optionsAr: [
      "The destruction of minerals by stomach acid",
      "A process where a single molecule (ligand) bonds to a central metal atom at multiple points, forming a stable, ring-like structure",
      "The passive diffusion of lipids across mucosal walls",
      "The enzymatic breakdown of proteins into amino acids"
    ],
    correctAnswer: 1,
    explanation: "The lecture states: \"At intestinal pH (6.0–7.0), IP₆ carries a strong net negative charge (-6 to −8), attracting divalent and trivalent cations.\" It then describes stable phytate–mineral salts.",
    explanationAr: "The lecture states: \"At intestinal pH (6.0–7.0), IP₆ carries a strong net negative charge (-6 to −8), attracting divalent and trivalent cations.\" It then describes stable phytate–mineral salts."
  },
  {
    id: 33,
    question: "In nutrition, what is Antagonistic Chelation (“The Mineral Traps”)?",
    questionAr: "In nutrition, what is Antagonistic Chelation (“The Mineral Traps”)?",
    type: 'multiple-choice',
    options: [
      "Natural antinutrients bind tightly to essential minerals in the digestive tract, creating complexes too large or stable to absorb, leading to excretion",
      "Amino acids protect minerals and enhance their active transport",
      "Vitamins convert toxic metals into useful coenzymes",
      "The body stores iron directly in the mucosal cells"
    ],
    optionsAr: [
      "Natural antinutrients bind tightly to essential minerals in the digestive tract, creating complexes too large or stable to absorb, leading to excretion",
      "Amino acids protect minerals and enhance their active transport",
      "Vitamins convert toxic metals into useful coenzymes",
      "The body stores iron directly in the mucosal cells"
    ],
    correctAnswer: 0,
    explanation: "\"Most antinutrients … act primarily at Step 2 (Bioaccessibility) by forming insoluble precipitates in the intestinal lumen.\"",
    explanationAr: "\"Most antinutrients … act primarily at Step 2 (Bioaccessibility) by forming insoluble precipitates in the intestinal lumen.\""
  },
  {
    id: 34,
    question: "How does the gut microbiota modify chelated nutrients?",
    questionAr: "How does the gut microbiota modify chelated nutrients?",
    type: 'multiple-choice',
    options: [
      "Gut bacteria produce phytase enzymes that break down phytates, releasing bound minerals into bioavailable forms",
      "Gut bacteria destroy all mineral chelates to prevent toxicity",
      "Gut microbiota secretes excessive oxalic acid",
      "They convert all minerals into inorganic salts"
    ],
    optionsAr: [
      "Gut bacteria produce phytase enzymes that break down phytates, releasing bound minerals into bioavailable forms",
      "Gut bacteria destroy all mineral chelates to prevent toxicity",
      "Gut microbiota secretes excessive oxalic acid",
      "They convert all minerals into inorganic salts"
    ],
    correctAnswer: 0,
    explanation: "Answer key of the source bank: A. Flagged — the lecture does not state that intestinal bacteria produce phytase. It mentions \"microbial phytases\" in lactic-acid fermentation of food (sourdough), where \"pH drops to 4.5–5.5 (optimal pH for cereal phytase),\" and it states \"Humans lack endogenous intestinal phytase; unhydrolyzed complexes pass into the colon.\" Stepwise hydrolysis of IP₆/IP₅ \"dramatically reduces mineral-binding affinity and restores bioaccessability [sic],\" which is the effect option A describes.",
    explanationAr: "Answer key of the source bank: A. Flagged — the lecture does not state that intestinal bacteria produce phytase. It mentions \"microbial phytases\" in lactic-acid fermentation of food (sourdough), where \"pH drops to 4.5–5.5 (optimal pH for cereal phytase),\" and it states \"Humans lack endogenous intestinal phytase; unhydrolyzed complexes pass into the colon.\" Stepwise hydrolysis of IP₆/IP₅ \"dramatically reduces mineral-binding affinity and restores bioaccessability [sic],\" which is the effect option A describes."
  },
  {
    id: 35,
    question: "Which dietary iron form is absorbed more readily than the other?",
    questionAr: "Which dietary iron form is absorbed more readily than the other?",
    type: 'multiple-choice',
    options: [
      "Non-heme iron",
      "Heme iron (found in meat)",
      "Phytate-bound iron",
      "Inorganic iron sulfate"
    ],
    optionsAr: [
      "Non-heme iron",
      "Heme iron (found in meat)",
      "Phytate-bound iron",
      "Inorganic iron sulfate"
    ],
    correctAnswer: 1,
    explanation: "Heme iron (found in meat) — as given in the source bank's answer key; the lecture gives heme iron 15–35% absorption versus 2–20% for non-heme, so it is the more readily absorbed form, though the lecture does not state a fixed twofold ratio. The lecture states: \"Heme Iron: Bound in porphyrin ring; absorbed intact via HCP1/HRG1 (15–35% efficiency).\" Non-heme iron is given as \"2–20% efficiency.\"",
    explanationAr: "Heme iron (found in meat) — as given in the source bank's answer key; the lecture gives heme iron 15–35% absorption versus 2–20% for non-heme, so it is the more readily absorbed form, though the lecture does not state a fixed twofold ratio. The lecture states: \"Heme Iron: Bound in porphyrin ring; absorbed intact via HCP1/HRG1 (15–35% efficiency).\" Non-heme iron is given as \"2–20% efficiency.\""
  },
  {
    id: 36,
    question: "Nutrient bioavailability consists of two primary components: absorption from the intestinal lumen and utilization within the body.",
    questionAr: "Nutrient bioavailability consists of two primary components: absorption from the intestinal lumen and utilization within the body.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "True — as given in the source bank's answer key; the lecture's formula has three components, not two, so the statement is incomplete compared with the lecture (conflicting keys — confirm with your professor). Per the lecture, \"Bioavailability = Bioaccessibility (Release + Solubilization) × Absorption (Enterocyte Uptake) × Systemic Utilization\" — the statement omits bioaccessibility, so it is incomplete relative to the lecture formula.",
    explanationAr: "True — as given in the source bank's answer key; the lecture's formula has three components, not two, so the statement is incomplete compared with the lecture (conflicting keys — confirm with your professor). Per the lecture, \"Bioavailability = Bioaccessibility (Release + Solubilization) × Absorption (Enterocyte Uptake) × Systemic Utilization\" — the statement omits bioaccessibility, so it is incomplete relative to the lecture formula."
  },
  {
    id: 37,
    question: "Synergistic nutrient interactions occur when one nutrient impedes or reduces the biological activity of another nutrient.",
    questionAr: "Synergistic nutrient interactions occur when one nutrient impedes or reduces the biological activity of another nutrient.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "The lecture gives a \"Synergistic Vitamin C Pairing\" that \"counteracts phytates & polyphenols\" and increases iron uptake. It says phytate forms mineral salts \"that resist uptake.\"",
    explanationAr: "The lecture gives a \"Synergistic Vitamin C Pairing\" that \"counteracts phytates & polyphenols\" and increases iron uptake. It says phytate forms mineral salts \"that resist uptake.\""
  },
  {
    id: 38,
    question: "Phytic acid (phytates) in whole grains, legumes, and nuts binds positively charged minerals like zinc, iron, and calcium to form insoluble complexes.",
    questionAr: "Phytic acid (phytates) in whole grains, legumes, and nuts binds positively charged minerals like zinc, iron, and calcium to form insoluble complexes.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "The lecture states: \"Phytate forms stable, insoluble phytate–mineral salts with Zn²⁺, Fe²⁺/Fe³⁺, Ca²⁺, and Mg²⁺ that resist uptake.\"",
    explanationAr: "The lecture states: \"Phytate forms stable, insoluble phytate–mineral salts with Zn²⁺, Fe²⁺/Fe³⁺, Ca²⁺, and Mg²⁺ that resist uptake.\""
  },
  {
    id: 39,
    question: "Cooking, soaking, fermenting, or sprouting plant foods deactivates phytase and increases phytic acid content.",
    questionAr: "Cooking, soaking, fermenting, or sprouting plant foods deactivates phytase and increases phytic acid content.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "The lecture describes germination as \"De novo synthesis and activation of endogenous phytases and proteases.\" It also says lactic acid fermentation uses \"microbial phytases.\"",
    explanationAr: "The lecture describes germination as \"De novo synthesis and activation of endogenous phytases and proteases.\" It also says lactic acid fermentation uses \"microbial phytases.\""
  },
  {
    id: 40,
    question: "Oxalates found in spinach and beet greens enhance calcium absorption and prevent kidney stone formation.",
    questionAr: "Oxalates found in spinach and beet greens enhance calcium absorption and prevent kidney stone formation.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "The lecture states: \"Insoluble Oxalate (Ca/Mg Oxalate): Locked as raphide crystals in plant vacuoles; passes unabsorbed in feces.\" It adds: \"Consuming adequate dietary calcium … alongside oxalate-rich foods binds soluble oxalate inside the intestinal lumen.\"",
    explanationAr: "The lecture states: \"Insoluble Oxalate (Ca/Mg Oxalate): Locked as raphide crystals in plant vacuoles; passes unabsorbed in feces.\" It adds: \"Consuming adequate dietary calcium … alongside oxalate-rich foods binds soluble oxalate inside the intestinal lumen.\""
  },
  {
    id: 41,
    question: "Goitrogens found in cruciferous vegetables such as broccoli and cabbage can block iodine uptake and affect thyroid function.",
    questionAr: "Goitrogens found in cruciferous vegetables such as broccoli and cabbage can block iodine uptake and affect thyroid function.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "Thiocyanates competitively inhibit the Sodium-Iodide Symporter (NIS), affecting iodine uptake.",
    explanationAr: "Thiocyanates competitively inhibit the Sodium-Iodide Symporter (NIS), affecting iodine uptake."
  },
  {
    id: 42,
    question: "Vitamin C enhances non-heme iron absorption by oxidizing ferrous iron (Fe²⁺) into ferric iron (Fe³⁺).",
    questionAr: "Vitamin C enhances non-heme iron absorption by oxidizing ferrous iron (Fe²⁺) into ferric iron (Fe³⁺).",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 1,
    explanation: "The lecture says the reverse: \"Ascorbate reduces ferric (Fe³⁺) to absorbable ferrous (Fe²⁺) iron.\"",
    explanationAr: "The lecture says the reverse: \"Ascorbate reduces ferric (Fe³⁺) to absorbable ferrous (Fe²⁺) iron.\""
  },
  {
    id: 43,
    question: "Tannins and polyphenols in tea and coffee inhibit non-heme iron absorption by forming insoluble complexes (chelation) in the gut.",
    questionAr: "Tannins and polyphenols in tea and coffee inhibit non-heme iron absorption by forming insoluble complexes (chelation) in the gut.",
    type: 'true-false',
    options: ["True", "False"],
    optionsAr: ["True", "False"],
    correctAnswer: 0,
    explanation: "The lecture states that galloyl and catechol polyphenols form \"stable, non-absorbable complexes with Fe³⁺\" — the chelation mechanism that inhibits non-heme iron absorption (black tea reduces it by 60% – 70%). \"Cross-linking\" in the lecture refers to the separate tannin–protein mechanism: \"High-molecular-weight tannins bind proline-rich proteins via hydrogen bonding and hydrophobic interactions, forming insoluble precipitates.\" The stem's wording mixes the two mechanisms, but the inhibition of non-heme iron absorption itself is established by the lecture.",
    explanationAr: "The lecture states that galloyl and catechol polyphenols form \"stable, non-absorbable complexes with Fe³⁺\" — the chelation mechanism that inhibits non-heme iron absorption (black tea reduces it by 60% – 70%). \"Cross-linking\" in the lecture refers to the separate tannin–protein mechanism: \"High-molecular-weight tannins bind proline-rich proteins via hydrogen bonding and hydrophobic interactions, forming insoluble precipitates.\" The stem's wording mixes the two mechanisms, but the inhibition of non-heme iron absorption itself is established by the lecture."
  },
  {
    id: 44,
    question: "… ions bind to calcium to form calcium oxalate crystals. This not only reduces calcium absorption but can also crystallize in the kidneys, leading to kidney stones.",
    questionAr: "… ions bind to calcium to form calcium oxalate crystals. This not only reduces calcium absorption but can also crystallize in the kidneys, leading to kidney stones.",
    type: 'multiple-choice',
    options: ["Phytate", "Oxalate", "Tannins", "Lectins"],
    optionsAr: ["Phytate", "Oxalate", "Tannins", "Lectins"],
    correctAnswer: 1,
    explanation: "The lecture reports calcium absorption from spinach as \"~5%,\" not zero. It also notes that \"Restricting dietary calcium in calcium-oxalate stone formers INCREASES stone risk.\"",
    explanationAr: "The lecture reports calcium absorption from spinach as \"~5%,\" not zero. It also notes that \"Restricting dietary calcium in calcium-oxalate stone formers INCREASES stone risk.\""
  },
  {
    id: 45,
    question: "… has six negatively charged phosphate groups that aggressively bind to positively charged mineral ions (Zn²⁺, Fe²⁺, Mg²⁺).",
    questionAr: "… has six negatively charged phosphate groups that aggressively bind to positively charged mineral ions (Zn²⁺, Fe²⁺, Mg²⁺).",
    type: 'multiple-choice',
    options: ["Phytate", "Oxalate", "Tannins", "Lectins"],
    optionsAr: ["Phytate", "Oxalate", "Tannins", "Lectins"],
    correctAnswer: 0,
    explanation: "The lecture identifies phytic acid as \"Myo-inositol 1,2,3,4,5,6-hexaphosphate (IP₆)\" and states that it \"carries a strong net negative charge … attracting divalent and trivalent cations.\"",
    explanationAr: "The lecture identifies phytic acid as \"Myo-inositol 1,2,3,4,5,6-hexaphosphate (IP₆)\" and states that it \"carries a strong net negative charge … attracting divalent and trivalent cations.\""
  }
]
