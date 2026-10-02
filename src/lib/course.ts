export type Question = {
  prompt: string;
  choices: string[];
  answer: number;
  why: string;
};

export type Lesson = {
  id: string;
  n: string;
  title: string;
  kicker: string;
  lede: string;
  body: string;
  questions: Question[];
};

export type Organelle = {
  id: string;
  name: string;
  lesson: string;
  modes: Array<"animal" | "plant">;
  job: string;
  note: string;
};

export const lessons: Lesson[] = [
  {
    id: "scale",
    n: "01",
    title: "Scale",
    kicker: "How small a cell is",
    lede: "Cells work at a size you cannot see. This station puts that size on one ruler, from your height down to the width of the DNA helix.",
    body: "Most animal cells are about 10–30 micrometers across. A micrometer is a thousandth of a millimeter. Cells stay in that range because volume grows faster than surface: a cell that got much larger could not exchange food, gases, and waste fast enough through its membrane.",
    questions: [
      {
        prompt: "A typical human body cell is closest to which size?",
        choices: ["20 mm", "20 μm", "20 nm", "2 m"],
        answer: 1,
        why: "20 micrometers. A millimeter would be visible; a nanometer is the scale of a small molecule.",
      },
      {
        prompt: "Why do most cells stay microscopic?",
        choices: [
          "DNA cannot be copied in a large cell",
          "Volume grows faster than membrane area, so exchange cannot keep up",
          "Membranes dissolve above 30 μm",
          "Ribosomes only function in small cells",
        ],
        answer: 1,
        why: "Surface-to-volume ratio. As size increases, the interior outgrows the membrane that feeds it.",
      },
      {
        prompt: "Which of these is not a cell?",
        choices: ["A bacterium", "A human egg", "A virus", "A yeast cell"],
        answer: 2,
        why: "A virus has no metabolism of its own and cannot reproduce without a host cell.",
      },
    ],
  },
  {
    id: "kinds",
    n: "02",
    title: "Two designs",
    kicker: "Prokaryote and eukaryote",
    lede: "Life uses two cell plans. One keeps its DNA in the open cytosol. The other wraps chromosomes in a nucleus and builds rooms out of membrane.",
    body: "Bacteria and archaea are prokaryotes: small, usually with one circular chromosome in a nucleoid, and no membrane-bound organelles. Animals, plants, fungi, and protists are eukaryotes. Both plans have a plasma membrane and ribosomes. The ribosomes are not the same size — 70S in prokaryotes, 80S in the eukaryotic cytosol.",
    questions: [
      {
        prompt: "Which structure is found in both a bacterium and an animal cell?",
        choices: ["Nucleus", "Mitochondrion", "Plasma membrane", "Endoplasmic reticulum"],
        answer: 2,
        why: "Every cell has a plasma membrane. The nucleus, mitochondria, and ER are eukaryotic.",
      },
      {
        prompt: "Where is the bacterial chromosome?",
        choices: ["In a nucleolus", "In the nucleoid", "Inside a mitochondrion", "In the Golgi"],
        answer: 1,
        why: "The nucleoid is the region of cytosol that holds the DNA. It is not enclosed by a membrane.",
      },
      {
        prompt: "Prokaryotic ribosomes are",
        choices: [
          "80S, like ribosomes in the eukaryotic cytosol",
          "70S",
          "absent — only eukaryotes have ribosomes",
          "attached to a rough endoplasmic reticulum",
        ],
        answer: 1,
        why: "Prokaryotic ribosomes are 70S; eukaryotic cytosolic ribosomes are 80S. Chloroplast ribosomes are typically 70S, but mitochondrial ribosomes vary: mammalian mitochondrial ribosomes are 55S. S describes sedimentation behaviour, not an additive size count.",
      },
    ],
  },
  {
    id: "membrane",
    n: "03",
    title: "The membrane",
    kicker: "What may cross",
    lede: "Every cell is bounded by a bilayer of phospholipids. It is not a bag. Proteins set into that sheet decide which molecules get a door.",
    body: "Each phospholipid has a hydrophilic head and two hydrophobic tails. Heads face the water on both sides; tails meet in the middle. Small nonpolar molecules slip through. Ions and large polar molecules do not — they need channels or carriers. Animal membranes also contain cholesterol, which keeps the sheet from becoming too stiff in the cold or too loose when warm.",
    questions: [
      {
        prompt: "Phospholipid heads face watery fluid because they are",
        choices: ["Hydrophobic", "Hydrophilic", "Made of cellulose", "Charged ions"],
        answer: 1,
        why: "Hydrophilic means water-loving. The tails are the hydrophobic part, hidden inside the bilayer.",
      },
      {
        prompt: "How does glucose usually enter a cell?",
        choices: [
          "It slips between the lipid tails",
          "Through a transport protein",
          "By dissolving a hole in the membrane",
          "Only through a cell wall",
        ],
        answer: 1,
        why: "Glucose is large and polar. Carrier proteins such as GLUT move it down its gradient.",
      },
      {
        prompt: "In animal cells, cholesterol mainly",
        choices: [
          "Stores the genes",
          "Makes most of the ATP",
          "Moderates membrane fluidity",
          "Digests worn-out proteins",
        ],
        answer: 2,
        why: "Cholesterol sits among the tails and buffers fluidity. It is not a fuel or a genetic store.",
      },
    ],
  },
  {
    id: "organelles",
    n: "04",
    title: "Organelles",
    kicker: "Rooms inside the cell",
    lede: "A eukaryotic cell is a set of compartments. Walk the path a secreted protein takes, then read what the other rooms are for.",
    body: "Ribosomes assemble the polypeptide. If the protein is destined to leave the cell, that ribosome is docked on the rough ER, where the protein is folded. Vesicles carry it to the Golgi, which modifies and sorts it. A secretory vesicle then fuses with the plasma membrane. That last step is exocytosis. Other rooms — mitochondria, lysosomes, the vacuole — are not on this path.",
    questions: [
      {
        prompt: "A protein destined for secretion is folded in the",
        choices: ["Nucleolus", "Rough endoplasmic reticulum", "Mitochondrion", "Centriole"],
        answer: 1,
        why: "Ribosomes on the rough ER thread the new protein into the ER lumen, where folding begins.",
      },
      {
        prompt: "The Golgi apparatus",
        choices: [
          "Copies the chromosomes",
          "Sorts and ships proteins",
          "Is the site of glycolysis",
          "Is the bacterial nucleoid",
        ],
        answer: 1,
        why: "The cis face receives vesicles from the ER. The trans face sends vesicles onward.",
      },
      {
        prompt: "Which compartment makes most of a cell’s ATP during aerobic respiration?",
        choices: ["The nucleus", "A ribosome", "The mitochondrion", "A lysosome"],
        answer: 2,
        why: "The citric acid cycle and oxidative phosphorylation run in the mitochondrion. Glycolysis, in the cytosol, yields only a little ATP.",
      },
    ],
  },
  {
    id: "energy",
    n: "05",
    title: "Energy",
    kicker: "From glucose to ATP",
    lede: "Most of the ATP you use is made in mitochondria, but the path starts in the cytosol and only ends at the inner membrane. Oxygen is the last stop for the electrons, not the fuel.",
    body: "Glycolysis splits glucose into two pyruvate in the cytosol and nets 2 ATP, with or without oxygen. If oxygen is present, pyruvate enters the mitochondrial matrix, becomes acetyl-CoA, and the citric acid cycle harvests electrons onto NADH and FADH₂. Those electrons power the transport chain on the inner membrane. Oxygen accepts them, forming water. The proton gradient drives ATP synthase. NADH and FADH₂ carry high-energy electrons; acetyl-CoA carries a two-carbon group into the cycle. A proton gradient is a difference in hydrogen-ion concentration and electrical potential across the inner membrane. Its stored energy powers ATP synthase, the enzyme that makes ATP. In this eukaryotic model, the approximate total is 30–32 ATP per glucose.",
    questions: [
      {
        prompt: "Glycolysis",
        choices: [
          "Requires oxygen and runs in the mitochondrial matrix",
          "Runs in the cytosol and does not require oxygen",
          "Runs on the inner mitochondrial membrane",
          "Splits water using light",
        ],
        answer: 1,
        why: "Glycolysis is anaerobic and cytosolic. Fermentation exists so a cell can keep oxidizing glucose this way when oxygen is missing — still only the net 2 ATP.",
      },
      {
        prompt: "The final electron acceptor of the electron transport chain is",
        choices: ["Glucose", "NAD⁺", "Oxygen", "Carbon dioxide"],
        answer: 2,
        why: "Oxygen accepts the electrons and combines with protons to form water. Carbon dioxide is released earlier, from pyruvate oxidation and the citric acid cycle.",
      },
      {
        prompt: "Compared with glycolysis, oxidative phosphorylation yields",
        choices: [
          "Far more ATP per glucose",
          "The same net of 2 ATP",
          "Only carbon dioxide, no ATP",
          "ATP only when oxygen is absent",
        ],
        answer: 0,
        why: "Substrate-level phosphorylation (glycolysis and the citric acid cycle) makes only 4 ATP. The rest, roughly 26–28, comes from oxidative phosphorylation.",
      },
    ],
  },
  {
    id: "information",
    n: "06",
    title: "Information",
    kicker: "Gene to protein",
    lede: "DNA is not turned into protein directly. A gene is transcribed into mRNA, and a ribosome translates that message three bases at a time.",
    body: "Transcription in the nucleus builds mRNA complementary to the template strand. Uracil takes the place thymine holds in DNA. The mRNA leaves through a nuclear pore. In the cytosol a ribosome starts at AUG, which codes for methionine, and stops at a stop codon. The polypeptide then folds, sometimes with help, into a working protein.",
    questions: [
      {
        prompt: "Transcription produces",
        choices: ["A polypeptide", "RNA from a DNA template", "DNA from an RNA template", "ATP"],
        answer: 1,
        why: "Transcription is DNA → RNA. Translation is RNA → protein. Copying DNA itself is replication.",
      },
      {
        prompt: "In RNA, adenine pairs with",
        choices: ["Thymine", "Uracil", "Guanine", "Methionine"],
        answer: 1,
        why: "RNA uses uracil instead of thymine. Adenine–uracil is the pair. Methionine is an amino acid, not a base.",
      },
      {
        prompt: "The codon AUG",
        choices: [
          "Always stops translation",
          "Codes for methionine and usually starts translation",
          "Appears only in DNA",
          "Codes for phenylalanine",
        ],
        answer: 1,
        why: "AUG is the start codon and codes for methionine. Stop codons include UAA, UAG, and UGA.",
      },
    ],
  },
  {
    id: "division",
    n: "07",
    title: "Division",
    kicker: "Copying, then splitting",
    lede: "A cell copies its DNA before it divides. Mitosis separates the two copies. Cytokinesis splits the cytoplasm. The order is the whole lesson.",
    body: "Interphase is not a phase of mitosis. During its S phase the chromosomes are duplicated, so each one is made of two sister chromatids. Mitosis then parcels one chromatid of each pair to each daughter nucleus: condense, line up, separate, rebuild the nuclei. Animal cells pinch the cytoplasm with a cleavage furrow. Plant cells build a cell plate that becomes a new wall.",
    questions: [
      {
        prompt: "A cell copies its DNA during",
        choices: ["Anaphase", "S phase of interphase", "Cytokinesis", "Telophase"],
        answer: 1,
        why: "Synthesis phase is part of interphase, before mitosis begins. Mitosis separates copies that already exist.",
      },
      {
        prompt: "Sister chromatids separate during",
        choices: ["Prophase", "Metaphase", "Anaphase", "Interphase"],
        answer: 2,
        why: "At anaphase the chromatids are pulled to opposite poles. At metaphase they are still paired at the midline.",
      },
      {
        prompt: "Animal cells divide the cytoplasm using",
        choices: [
          "A cellulose cell plate",
          "A cleavage furrow",
          "The nucleolus",
          "A peptidoglycan wall",
        ],
        answer: 1,
        why: "A ring of actin pinches animal cells in two. Plant cells assemble a cell plate instead. Peptidoglycan is a bacterial wall material.",
      },
    ],
  },
];

export const organelles: Organelle[] = [
  {
    id: "membrane",
    name: "Plasma membrane",
    lesson: "membrane",
    modes: ["animal", "plant"],
    job: "A fluid bilayer that decides what enters and leaves.",
    note: "Phospholipids plus proteins. Animal cells also set cholesterol among the tails. This is not a rigid wall.",
  },
  {
    id: "nucleus",
    name: "Nucleus",
    lesson: "information",
    modes: ["animal", "plant"],
    job: "Holds the chromosomes. Transcription starts here.",
    note: "A double membrane, pierced by pores. DNA stays inside; mRNA leaves.",
  },
  {
    id: "nucleolus",
    name: "Nucleolus",
    lesson: "information",
    modes: ["animal", "plant"],
    job: "Assembles ribosomal subunits.",
    note: "A dense region inside the nucleus, not a compartment with its own membrane.",
  },
  {
    id: "ribosome",
    name: "Ribosome",
    lesson: "information",
    modes: ["animal", "plant"],
    job: "Reads mRNA and joins amino acids into a polypeptide.",
    note: "Free cytosolic ribosomes make proteins that may stay in the cytosol or be imported into the nucleus, mitochondria, or other compartments. Ribosomes attached to rough ER make many secreted and membrane proteins. Ribosomes themselves have no surrounding membrane.",
  },
  {
    id: "rer",
    name: "Rough endoplasmic reticulum",
    lesson: "organelles",
    modes: ["animal", "plant"],
    job: "Folds proteins that will be secreted or embedded in membranes.",
    note: "The rough look is ribosomes on the cytosolic face. The rough ER is continuous with the nuclear envelope.",
  },
  {
    id: "ser",
    name: "Smooth endoplasmic reticulum",
    lesson: "organelles",
    modes: ["animal", "plant"],
    job: "Makes lipids. In liver cells it helps detoxify. In muscle it stores calcium.",
    note: "The same membrane system as the rough ER, without ribosomes.",
  },
  {
    id: "golgi",
    name: "Golgi apparatus",
    lesson: "organelles",
    modes: ["animal", "plant"],
    job: "Modifies, sorts, and packs proteins into vesicles.",
    note: "The cis face receives from the ER. The trans face ships toward the membrane or other organelles.",
  },
  {
    id: "mitochondrion",
    name: "Mitochondrion",
    lesson: "energy",
    modes: ["animal", "plant"],
    job: "Runs the citric acid cycle and makes most of the cell’s ATP.",
    note: "Two membranes. The inner one folds into cristae, adding surface for the electron transport chain. It keeps its own small circular DNA.",
  },
  {
    id: "lysosome",
    name: "Lysosome",
    lesson: "organelles",
    modes: ["animal"],
    job: "Digests worn-out parts and material taken in from outside.",
    note: "An acidic interior full of hydrolytic enzymes. Plant cells do more of this work in the vacuole.",
  },
  {
    id: "cytoskeleton",
    name: "Cytoskeleton",
    lesson: "division",
    modes: ["animal", "plant"],
    job: "Shape, internal tracks, and the spindle that pulls chromosomes apart.",
    note: "Microtubules, actin filaments, and intermediate filaments. Not a membrane-bound organelle.",
  },
  {
    id: "centriole",
    name: "Centrioles",
    lesson: "division",
    modes: ["animal"],
    job: "Help organize the spindle in many animal cells.",
    note: "A pair sits in the centrosome. Most plant cells build a spindle without centrioles.",
  },
  {
    id: "chloroplast",
    name: "Chloroplast",
    lesson: "energy",
    modes: ["plant"],
    job: "Captures light and fixes carbon dioxide into sugar.",
    note: "Light reactions sit in the thylakoid membranes. The Calvin cycle runs in the stroma. Chloroplasts carry their own circular DNA.",
  },
  {
    id: "wall",
    name: "Cell wall",
    lesson: "membrane",
    modes: ["plant"],
    job: "A rigid cellulose layer outside the membrane. It resists swelling.",
    note: "The wall is porous. Traffic control still belongs to the plasma membrane. Bacterial walls are peptidoglycan, not cellulose.",
  },
  {
    id: "vacuole",
    name: "Central vacuole",
    lesson: "organelles",
    modes: ["plant"],
    job: "Stores water, ions, and pigments, and keeps the cell turgid.",
    note: "It can take up most of the cell’s volume. The membrane around it is the tonoplast.",
  },
];

export function getLesson(id: string) {
  return lessons.find((lesson) => lesson.id === id);
}

export function getOrganelle(id: string) {
  return organelles.find((organelle) => organelle.id === id);
}

export const scales = [
  {
    id: "human",
    label: "You",
    size: "1.7 m",
    meters: 1.7,
    note: "The organism. Everything else on this ruler fits inside it, many times over.",
  },
  {
    id: "heart",
    label: "Heart",
    size: "12 cm",
    meters: 0.12,
    note: "An organ: tissue built from many cells working as one piece.",
  },
  {
    id: "ant",
    label: "Ant",
    size: "5 mm",
    meters: 5e-3,
    note: "A small animal: millions of cells acting together. You are about 340 ants tall.",
  },
  {
    id: "egg",
    label: "Human egg",
    size: "100 μm",
    meters: 1e-4,
    note: "One of the largest human cells. Just visible as a speck, and an exception to the usual size.",
  },
  {
    id: "cell",
    label: "Body cell",
    size: "20 μm",
    meters: 2e-5,
    note: "A cheek cell, a liver cell, a white blood cell — the size this course means by “a cell.”",
  },
  {
    id: "mito",
    label: "Mitochondrion",
    size: "2 μm",
    meters: 2e-6,
    note: "An organelle. Tens to hundreds of them fit in one typical cell.",
  },
  {
    id: "bact",
    label: "Bacterium",
    size: "1 μm",
    meters: 1e-6,
    note: "A whole prokaryotic cell. E. coli is about this long.",
  },
  {
    id: "virus",
    label: "Virus",
    size: "100 nm",
    meters: 1e-7,
    note: "Not a cell. No ribosomes, no metabolism. It must enter a cell to make copies.",
  },
  {
    id: "ribo",
    label: "Ribosome",
    size: "25 nm",
    meters: 2.5e-8,
    note: "The machine that translates mRNA. A cell holds millions of them.",
  },
  {
    id: "protein",
    label: "Protein",
    size: "5 nm",
    meters: 5e-9,
    note: "A folded chain of amino acids. Many proteins are about this wide.",
  },
  {
    id: "dna",
    label: "DNA helix",
    size: "2 nm",
    meters: 2e-9,
    note: "That is the width, not the length. The DNA in one human cell, stretched out, is about two meters.",
  },
] as const;

export function shorterThanYou(meters: number) {
  const ratio = 1.7 / meters;
  if (ratio < 1.5) return "This is you.";
  if (ratio < 10) return `About ${Math.round(ratio)}× shorter than you.`;
  if (ratio < 1_000) return `About ${Math.round(ratio)}× shorter than you.`;
  if (ratio < 1_000_000) {
    return `About ${Math.round(ratio / 1_000)} thousand times shorter than you.`;
  }
  if (ratio < 1_000_000_000) {
    return `About ${Math.round(ratio / 1_000_000)} million times shorter than you.`;
  }
  return `About ${Math.round(ratio / 1_000_000_000)} billion times shorter than you.`;
}
