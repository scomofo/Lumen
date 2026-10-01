import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as usePassedCount } from "./router-CDibRvxy.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/organelle-station-BG30HjTu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var lessons = [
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
				choices: [
					"20 mm",
					"20 μm",
					"20 nm",
					"2 m"
				],
				answer: 1,
				why: "20 micrometers. A millimeter would be visible; a nanometer is the scale of a small molecule."
			},
			{
				prompt: "Why do most cells stay microscopic?",
				choices: [
					"DNA cannot be copied in a large cell",
					"Volume grows faster than membrane area, so exchange cannot keep up",
					"Membranes dissolve above 30 μm",
					"Ribosomes only function in small cells"
				],
				answer: 1,
				why: "Surface-to-volume ratio. As size increases, the interior outgrows the membrane that feeds it."
			},
			{
				prompt: "Which of these is not a cell?",
				choices: [
					"A bacterium",
					"A human egg",
					"A virus",
					"A yeast cell"
				],
				answer: 2,
				why: "A virus has no metabolism of its own and cannot reproduce without a host cell."
			}
		]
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
				choices: [
					"Nucleus",
					"Mitochondrion",
					"Plasma membrane",
					"Endoplasmic reticulum"
				],
				answer: 2,
				why: "Every cell has a plasma membrane. The nucleus, mitochondria, and ER are eukaryotic."
			},
			{
				prompt: "Where is the bacterial chromosome?",
				choices: [
					"In a nucleolus",
					"In the nucleoid",
					"Inside a mitochondrion",
					"In the Golgi"
				],
				answer: 1,
				why: "The nucleoid is the region of cytosol that holds the DNA. It is not enclosed by a membrane."
			},
			{
				prompt: "Prokaryotic ribosomes are",
				choices: [
					"80S, like ribosomes in the eukaryotic cytosol",
					"70S",
					"absent — only eukaryotes have ribosomes",
					"attached to a rough endoplasmic reticulum"
				],
				answer: 1,
				why: "70S ribosomes are the prokaryotic ones. Mitochondria and chloroplasts also carry 70S ribosomes, a trace of their bacterial origin."
			}
		]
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
				choices: [
					"Hydrophobic",
					"Hydrophilic",
					"Made of cellulose",
					"Charged ions"
				],
				answer: 1,
				why: "Hydrophilic means water-loving. The tails are the hydrophobic part, hidden inside the bilayer."
			},
			{
				prompt: "How does glucose usually enter a cell?",
				choices: [
					"It slips between the lipid tails",
					"Through a transport protein",
					"By dissolving a hole in the membrane",
					"Only through a cell wall"
				],
				answer: 1,
				why: "Glucose is large and polar. Carrier proteins such as GLUT move it down its gradient."
			},
			{
				prompt: "In animal cells, cholesterol mainly",
				choices: [
					"Stores the genes",
					"Makes most of the ATP",
					"Moderates membrane fluidity",
					"Digests worn-out proteins"
				],
				answer: 2,
				why: "Cholesterol sits among the tails and buffers fluidity. It is not a fuel or a genetic store."
			}
		]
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
				choices: [
					"Nucleolus",
					"Rough endoplasmic reticulum",
					"Mitochondrion",
					"Centriole"
				],
				answer: 1,
				why: "Ribosomes on the rough ER thread the new protein into the ER lumen, where folding begins."
			},
			{
				prompt: "The Golgi apparatus",
				choices: [
					"Copies the chromosomes",
					"Sorts and ships proteins",
					"Is the site of glycolysis",
					"Is the bacterial nucleoid"
				],
				answer: 1,
				why: "The cis face receives vesicles from the ER. The trans face sends vesicles onward."
			},
			{
				prompt: "Which compartment makes most of a cell’s ATP during aerobic respiration?",
				choices: [
					"The nucleus",
					"A ribosome",
					"The mitochondrion",
					"A lysosome"
				],
				answer: 2,
				why: "The citric acid cycle and oxidative phosphorylation run in the mitochondrion. Glycolysis, in the cytosol, yields only a little ATP."
			}
		]
	},
	{
		id: "energy",
		n: "05",
		title: "Energy",
		kicker: "From glucose to ATP",
		lede: "Most of the ATP you use is made in mitochondria, but the path starts in the cytosol and only ends at the inner membrane. Oxygen is the last stop for the electrons, not the fuel.",
		body: "Glycolysis splits glucose into two pyruvate in the cytosol and nets 2 ATP, with or without oxygen. If oxygen is present, pyruvate enters the mitochondrial matrix, becomes acetyl-CoA, and the citric acid cycle harvests electrons onto NADH and FADH₂. Those electrons power the transport chain on the inner membrane. Oxygen accepts them, forming water. The proton gradient drives ATP synthase. A working total is about 30–32 ATP per glucose.",
		questions: [
			{
				prompt: "Glycolysis",
				choices: [
					"Requires oxygen and runs in the mitochondrial matrix",
					"Runs in the cytosol and does not require oxygen",
					"Runs on the inner mitochondrial membrane",
					"Splits water using light"
				],
				answer: 1,
				why: "Glycolysis is anaerobic and cytosolic. Fermentation exists so a cell can keep oxidizing glucose this way when oxygen is missing — still only the net 2 ATP."
			},
			{
				prompt: "The final electron acceptor of the electron transport chain is",
				choices: [
					"Glucose",
					"NAD⁺",
					"Oxygen",
					"Carbon dioxide"
				],
				answer: 2,
				why: "Oxygen accepts the electrons and combines with protons to form water. Carbon dioxide is released earlier, from pyruvate oxidation and the citric acid cycle."
			},
			{
				prompt: "Compared with glycolysis, oxidative phosphorylation yields",
				choices: [
					"Far more ATP per glucose",
					"The same net of 2 ATP",
					"Only carbon dioxide, no ATP",
					"ATP only when oxygen is absent"
				],
				answer: 0,
				why: "Substrate-level phosphorylation (glycolysis and the citric acid cycle) makes only 4 ATP. The rest, roughly 26–28, comes from oxidative phosphorylation."
			}
		]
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
				choices: [
					"A polypeptide",
					"RNA from a DNA template",
					"DNA from an RNA template",
					"ATP"
				],
				answer: 1,
				why: "Transcription is DNA → RNA. Translation is RNA → protein. Copying DNA itself is replication."
			},
			{
				prompt: "In RNA, adenine pairs with",
				choices: [
					"Thymine",
					"Uracil",
					"Guanine",
					"Methionine"
				],
				answer: 1,
				why: "RNA uses uracil instead of thymine. Adenine–uracil is the pair. Methionine is an amino acid, not a base."
			},
			{
				prompt: "The codon AUG",
				choices: [
					"Always stops translation",
					"Codes for methionine and usually starts translation",
					"Appears only in DNA",
					"Codes for phenylalanine"
				],
				answer: 1,
				why: "AUG is the start codon and codes for methionine. Stop codons include UAA, UAG, and UGA."
			}
		]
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
				choices: [
					"Anaphase",
					"S phase of interphase",
					"Cytokinesis",
					"Telophase"
				],
				answer: 1,
				why: "Synthesis phase is part of interphase, before mitosis begins. Mitosis separates copies that already exist."
			},
			{
				prompt: "Sister chromatids separate during",
				choices: [
					"Prophase",
					"Metaphase",
					"Anaphase",
					"Interphase"
				],
				answer: 2,
				why: "At anaphase the chromatids are pulled to opposite poles. At metaphase they are still paired at the midline."
			},
			{
				prompt: "Animal cells divide the cytoplasm using",
				choices: [
					"A cellulose cell plate",
					"A cleavage furrow",
					"The nucleolus",
					"A peptidoglycan wall"
				],
				answer: 1,
				why: "A ring of actin pinches animal cells in two. Plant cells assemble a cell plate instead. Peptidoglycan is a bacterial wall material."
			}
		]
	}
];
var organelles = [
	{
		id: "membrane",
		name: "Plasma membrane",
		lesson: "membrane",
		modes: ["animal", "plant"],
		job: "A fluid bilayer that decides what enters and leaves.",
		note: "Phospholipids plus proteins. Animal cells also set cholesterol among the tails. This is not a rigid wall."
	},
	{
		id: "nucleus",
		name: "Nucleus",
		lesson: "information",
		modes: ["animal", "plant"],
		job: "Holds the chromosomes. Transcription starts here.",
		note: "A double membrane, pierced by pores. DNA stays inside; mRNA leaves."
	},
	{
		id: "nucleolus",
		name: "Nucleolus",
		lesson: "information",
		modes: ["animal", "plant"],
		job: "Assembles ribosomal subunits.",
		note: "A dense region inside the nucleus, not a compartment with its own membrane."
	},
	{
		id: "ribosome",
		name: "Ribosome",
		lesson: "information",
		modes: ["animal", "plant"],
		job: "Reads mRNA and joins amino acids into a polypeptide.",
		note: "Free ribosomes make proteins that stay in the cytosol. Bound ribosomes feed the secretory path. Ribosomes are not membrane-bound."
	},
	{
		id: "rer",
		name: "Rough endoplasmic reticulum",
		lesson: "organelles",
		modes: ["animal", "plant"],
		job: "Folds proteins that will be secreted or embedded in membranes.",
		note: "The rough look is ribosomes on the cytosolic face. The rough ER is continuous with the nuclear envelope."
	},
	{
		id: "ser",
		name: "Smooth endoplasmic reticulum",
		lesson: "organelles",
		modes: ["animal", "plant"],
		job: "Makes lipids. In liver cells it helps detoxify. In muscle it stores calcium.",
		note: "The same membrane system as the rough ER, without ribosomes."
	},
	{
		id: "golgi",
		name: "Golgi apparatus",
		lesson: "organelles",
		modes: ["animal", "plant"],
		job: "Modifies, sorts, and packs proteins into vesicles.",
		note: "The cis face receives from the ER. The trans face ships toward the membrane or other organelles."
	},
	{
		id: "mitochondrion",
		name: "Mitochondrion",
		lesson: "energy",
		modes: ["animal", "plant"],
		job: "Runs the citric acid cycle and makes most of the cell’s ATP.",
		note: "Two membranes. The inner one folds into cristae, adding surface for the electron transport chain. It keeps its own small circular DNA."
	},
	{
		id: "lysosome",
		name: "Lysosome",
		lesson: "organelles",
		modes: ["animal"],
		job: "Digests worn-out parts and material taken in from outside.",
		note: "An acidic interior full of hydrolytic enzymes. Plant cells do more of this work in the vacuole."
	},
	{
		id: "cytoskeleton",
		name: "Cytoskeleton",
		lesson: "division",
		modes: ["animal", "plant"],
		job: "Shape, internal tracks, and the spindle that pulls chromosomes apart.",
		note: "Microtubules, actin filaments, and intermediate filaments. Not a membrane-bound organelle."
	},
	{
		id: "centriole",
		name: "Centrioles",
		lesson: "division",
		modes: ["animal"],
		job: "Help organize the spindle in many animal cells.",
		note: "A pair sits in the centrosome. Most plant cells build a spindle without centrioles."
	},
	{
		id: "chloroplast",
		name: "Chloroplast",
		lesson: "energy",
		modes: ["plant"],
		job: "Captures light and fixes carbon dioxide into sugar.",
		note: "Light reactions sit in the thylakoid membranes. The Calvin cycle runs in the stroma. Chloroplasts carry their own circular DNA."
	},
	{
		id: "wall",
		name: "Cell wall",
		lesson: "membrane",
		modes: ["plant"],
		job: "A rigid cellulose layer outside the membrane. It resists swelling.",
		note: "The wall is porous. Traffic control still belongs to the plasma membrane. Bacterial walls are peptidoglycan, not cellulose."
	},
	{
		id: "vacuole",
		name: "Central vacuole",
		lesson: "organelles",
		modes: ["plant"],
		job: "Stores water, ions, and pigments, and keeps the cell turgid.",
		note: "It can take up most of the cell’s volume. The membrane around it is the tonoplast."
	}
];
function getLesson(id) {
	return lessons.find((lesson) => lesson.id === id);
}
function getOrganelle(id) {
	return organelles.find((organelle) => organelle.id === id);
}
var scales = [
	{
		id: "human",
		label: "You",
		size: "1.7 m",
		meters: 1.7,
		note: "The organism. Everything else on this ruler fits inside it, many times over."
	},
	{
		id: "heart",
		label: "Heart",
		size: "12 cm",
		meters: .12,
		note: "An organ: tissue built from many cells working as one piece."
	},
	{
		id: "egg",
		label: "Human egg",
		size: "100 μm",
		meters: 1e-4,
		note: "One of the largest human cells. Just visible as a speck, and an exception to the usual size."
	},
	{
		id: "cell",
		label: "Body cell",
		size: "20 μm",
		meters: 2e-5,
		note: "A cheek cell, a liver cell, a white blood cell — the size this course means by “a cell.”"
	},
	{
		id: "mito",
		label: "Mitochondrion",
		size: "2 μm",
		meters: 2e-6,
		note: "An organelle. Tens to hundreds of them fit in one typical cell."
	},
	{
		id: "bact",
		label: "Bacterium",
		size: "1 μm",
		meters: 1e-6,
		note: "A whole prokaryotic cell. E. coli is about this long."
	},
	{
		id: "virus",
		label: "Virus",
		size: "100 nm",
		meters: 1e-7,
		note: "Not a cell. No ribosomes, no metabolism. It must enter a cell to make copies."
	},
	{
		id: "ribo",
		label: "Ribosome",
		size: "25 nm",
		meters: 25e-9,
		note: "The machine that translates mRNA. A cell holds millions of them."
	},
	{
		id: "protein",
		label: "Protein",
		size: "5 nm",
		meters: 5e-9,
		note: "A folded chain of amino acids. Many proteins are about this wide."
	},
	{
		id: "dna",
		label: "DNA helix",
		size: "2 nm",
		meters: 2e-9,
		note: "That is the width, not the length. The DNA in one human cell, stretched out, is about two meters."
	}
];
function shorterThanYou(meters) {
	const ratio = 1.7 / meters;
	if (ratio < 1.5) return "This is you.";
	if (ratio < 10) return `About ${Math.round(ratio)}× shorter than you.`;
	if (ratio < 1e3) return `About ${Math.round(ratio)}× shorter than you.`;
	if (ratio < 1e6) return `About ${Math.round(ratio / 1e3)} thousand times shorter than you.`;
	if (ratio < 1e9) return `About ${Math.round(ratio / 1e6)} million times shorter than you.`;
	return `About ${Math.round(ratio / 1e9)} billion times shorter than you.`;
}
function TopBar() {
	const passed = usePassedCount();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/",
			className: "min-h-11 rounded-sm pr-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-display text-xl text-ink",
				children: "Lumen"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-sm text-muted",
				children: "Cell biology"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted tabular-nums",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-ink",
				children: passed
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				" / ",
				lessons.length,
				" passed"
			] })]
		})]
	});
}
function Part({ id, selected, onSelect, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
		"data-id": id,
		"data-on": selected === id ? "true" : "false",
		onClick: () => onSelect(id),
		children
	});
}
function CellPlate({ mode, selected, onSelect }) {
	const plant = mode === "plant";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 760 520",
		className: "cell-plate h-auto w-full",
		role: "img",
		"aria-label": "Cell diagram",
		children: [
			plant ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					className: "cytosol",
					x: "78",
					y: "58",
					width: "604",
					height: "404",
					rx: "28"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
					id: "wall",
					selected,
					onSelect,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "62",
						y: "42",
						width: "636",
						height: "436",
						rx: "36",
						fill: "none",
						stroke: "transparent",
						strokeWidth: "22",
						pointerEvents: "stroke"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						className: "line",
						x: "62",
						y: "42",
						width: "636",
						height: "436",
						rx: "36",
						pointerEvents: "none"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
					id: "membrane",
					selected,
					onSelect,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "78",
						y: "58",
						width: "604",
						height: "404",
						rx: "28",
						fill: "none",
						stroke: "transparent",
						strokeWidth: "18",
						pointerEvents: "stroke"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						className: "line",
						x: "78",
						y: "58",
						width: "604",
						height: "404",
						rx: "28",
						pointerEvents: "none"
					})]
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				className: "cytosol",
				cx: "380",
				cy: "260",
				rx: "292",
				ry: "196"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
				id: "membrane",
				selected,
				onSelect,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "380",
					cy: "260",
					rx: "292",
					ry: "196",
					fill: "none",
					stroke: "transparent",
					strokeWidth: "22",
					pointerEvents: "stroke"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					className: "line",
					cx: "380",
					cy: "260",
					rx: "292",
					ry: "196",
					pointerEvents: "none"
				})]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
				id: "cytoskeleton",
				selected,
				onSelect,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "400",
						y: "400",
						width: "230",
						height: "50",
						fill: "transparent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "line",
						d: "M410 418 C 490 398, 540 446, 640 420"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "line",
						d: "M418 432 C 500 414, 548 458, 632 434"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "line",
						d: "M426 446 C 508 430, 556 470, 620 448"
					})
				]
			}),
			plant ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Part, {
				id: "vacuole",
				selected,
				onSelect,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					className: "ghost",
					cx: "545",
					cy: "330",
					rx: "108",
					ry: "70"
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
				id: "ser",
				selected,
				onSelect,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "130",
						y: "118",
						width: "180",
						height: "70",
						fill: "transparent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "line",
						d: "M140 140 C 190 112, 230 162, 290 136"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "line",
						d: "M148 160 C 198 136, 238 180, 298 156"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
				id: "nucleus",
				selected,
				onSelect,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					className: "ghost",
					cx: "268",
					cy: "252",
					r: "78"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					className: "line",
					cx: "268",
					cy: "252",
					r: "70"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Part, {
				id: "nucleolus",
				selected,
				onSelect,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					className: "dot",
					cx: "292",
					cy: "238",
					r: "18",
					opacity: "0.85"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
				id: "rer",
				selected,
				onSelect,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "150",
						y: "300",
						width: "200",
						height: "80",
						fill: "transparent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "line",
						d: "M160 328 C 210 300, 250 356, 330 328"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "line",
						d: "M154 350 C 214 324, 258 378, 338 348"
					}),
					[
						[176, 322],
						[214, 312],
						[258, 334],
						[300, 322],
						[188, 356],
						[236, 362],
						[286, 356]
					].map(([x, y]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						className: "dot",
						cx: x,
						cy: y,
						r: "3.2"
					}, `${x}-${y}`))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
				id: "ribosome",
				selected,
				onSelect,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "430",
					cy: "168",
					r: "28",
					fill: "transparent"
				}), [
					[418, 158],
					[436, 154],
					[448, 168],
					[426, 174],
					[442, 182]
				].map(([x, y]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					className: "dot",
					cx: x,
					cy: y,
					r: "4.2"
				}, `${x}-${y}`))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
				id: "golgi",
				selected,
				onSelect,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "430",
					y: "196",
					width: "120",
					height: "100",
					fill: "transparent"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(488 246)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							className: "line",
							d: "M-46 -28 C -8 -42, 22 -36, 50 -20"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							className: "line",
							d: "M-42 -12 C -6 -24, 24 -18, 46 -4"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							className: "line",
							d: "M-38 4 C -4 -6, 26 0, 42 12"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							className: "line",
							d: "M-34 18 C -2 10, 24 16, 38 26"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
				id: "mitochondrion",
				selected,
				onSelect,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(575 168) rotate(-16)",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						className: "ghost",
						cx: "0",
						cy: "0",
						rx: "48",
						ry: "18"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "line",
						d: "M-22 0 H-8 M-2 -8 Q 8 0 -2 8 M14 -7 Q 24 0 14 7"
					})]
				}), plant ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(548 360) rotate(24)",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
						className: "ghost",
						cx: "0",
						cy: "0",
						rx: "42",
						ry: "16"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "line",
						d: "M-18 0 H-6 M2 -7 Q 12 0 2 7 M16 0 H24"
					})]
				})]
			}),
			plant ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Part, {
				id: "chloroplast",
				selected,
				onSelect,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(176 400)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
							className: "ghost",
							cx: "0",
							cy: "0",
							rx: "58",
							ry: "26"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							className: "line",
							d: "M-34 -8 H-8 M-34 0 H-8 M-34 8 H-8"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							className: "line",
							d: "M10 -8 H36 M10 0 H36 M10 8 H36"
						})
					]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
				id: "lysosome",
				selected,
				onSelect,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						className: "ghost",
						cx: "168",
						cy: "400",
						r: "20"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						className: "dot",
						cx: "162",
						cy: "396",
						r: "2.4"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						className: "dot",
						cx: "174",
						cy: "404",
						r: "2.2"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Part, {
				id: "centriole",
				selected,
				onSelect,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "196",
						cy: "150",
						r: "26",
						fill: "transparent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						className: "ghost",
						x: "176",
						y: "146",
						width: "34",
						height: "11",
						rx: "3",
						transform: "rotate(-28 193 151)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						className: "ghost",
						x: "190",
						y: "132",
						width: "11",
						height: "34",
						rx: "3"
					})
				]
			})] })
		]
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var tones = {
	solid: "bg-accent text-accent-fg",
	quiet: "border border-line bg-surface text-ink",
	inverse: "bg-ink text-bg",
	well: "border border-plate bg-transparent text-well-fg"
};
function Button({ tone = "solid", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("press inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-4 text-sm font-medium disabled:opacity-40", tones[tone], className),
		...props
	});
}
function Chip({ pressed, onDark, className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		"aria-pressed": pressed,
		className: cn("press inline-flex min-h-11 shrink-0 items-center rounded-full px-3 text-sm", onDark ? pressed ? "bg-accent-fg text-well" : "border border-plate text-well-fg" : pressed ? "bg-ink text-bg" : "border border-line bg-surface text-ink", className),
		...props
	});
}
function Note({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted",
		children
	});
}
var path = [
	"ribosome",
	"rer",
	"golgi",
	"membrane"
];
var prompts = [
	"Tap where amino acids are joined into a chain.",
	"Tap where that protein is folded for export.",
	"Tap where it is sorted and packed.",
	"Tap the boundary it crosses to leave the cell."
];
function OrganelleStation({ guided = true }) {
	const [mode, setMode] = (0, import_react.useState)("animal");
	const [selected, setSelected] = (0, import_react.useState)("nucleus");
	const [step, setStep] = (0, import_react.useState)(0);
	const [miss, setMiss] = (0, import_react.useState)(false);
	const organelle = selected ? getOrganelle(selected) : void 0;
	const visible = organelles.filter((item) => item.modes.includes(mode));
	const done = step >= path.length;
	function choose(id) {
		setSelected(id);
		if (!guided || done) return;
		if (id === path[step]) {
			setStep((value) => value + 1);
			setMiss(false);
		} else setMiss(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-full overflow-hidden rounded-xl bg-well p-3 text-well-fg sm:p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								onDark: true,
								pressed: mode === "animal",
								onClick: () => setMode("animal"),
								children: "Animal"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								onDark: true,
								pressed: mode === "plant",
								onClick: () => setMode("plant"),
								children: "Plant"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-plate",
							children: organelle ? organelle.name : "Select a structure"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CellPlate, {
						mode,
						selected,
						onSelect: choose
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: visible.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							onDark: true,
							pressed: selected === item.id,
							onClick: () => choose(item.id),
							children: item.name
						}, item.id))
					})
				]
			}),
			organelle ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg",
						children: organelle.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2",
						children: organelle.job
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: organelle.note
					}),
					!guided ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/lesson/$id",
						params: { id: organelle.lesson },
						className: "mt-3 inline-flex min-h-11 items-center text-sm text-accent",
						children: "Open the station for this structure"
					}) : null
				]
			}) : null,
			guided ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl rounded-lg border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-faint tabular-nums",
						children: [
							"Secretory path · ",
							Math.min(step, path.length),
							" / ",
							path.length
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2",
						children: done ? "Ribosome, rough ER, Golgi, then out across the plasma membrane." : prompts[step]
					}),
					miss && !done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-miss",
						children: "That structure is not the next stop. The note above says what it actually does."
					}) : null,
					done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Vesicles bud from the Golgi and fuse with the plasma membrane. That fusion is exocytosis."
					}) : null
				]
			}) : null,
			guided ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "Switch to the plant plate for the wall, the chloroplast, and the central vacuole. Centrioles and a classic lysosome drop out — plant cells divide without centrioles and digest largely in the vacuole." }) : null
		]
	});
}
//#endregion
export { TopBar as a, lessons as c, OrganelleStation as i, scales as l, Chip as n, cn as o, Note as r, getLesson as s, Button as t, shorterThanYou as u };
