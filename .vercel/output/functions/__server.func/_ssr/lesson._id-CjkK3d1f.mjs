import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useProgress, n as Route } from "./router-CDibRvxy.mjs";
import { a as TopBar, c as lessons, i as OrganelleStation, l as scales, n as Chip, o as cn, r as Note, s as getLesson, t as Button, u as shorterThanYou } from "./organelle-station-BG30HjTu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lesson._id-CjkK3d1f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LessonCheck({ lessonId }) {
	const lesson = getLesson(lessonId);
	const markPassed = useProgress((state) => state.markPassed);
	const already = useProgress((state) => Boolean(state.passed[lessonId]));
	const [index, setIndex] = (0, import_react.useState)(0);
	const [choice, setChoice] = (0, import_react.useState)(null);
	const [revealed, setRevealed] = (0, import_react.useState)(false);
	const [correct, setCorrect] = (0, import_react.useState)(0);
	const [finished, setFinished] = (0, import_react.useState)(false);
	if (!lesson) return null;
	const questions = lesson.questions;
	const question = questions[index];
	function reveal() {
		if (choice === null || revealed || !question) return;
		setRevealed(true);
		if (choice === question.answer) setCorrect((count) => count + 1);
	}
	function next() {
		if (!question) return;
		const total = correct;
		if (index + 1 >= questions.length) {
			setFinished(true);
			if (total === questions.length) markPassed(lessonId);
			return;
		}
		setIndex((value) => value + 1);
		setChoice(null);
		setRevealed(false);
	}
	function retry() {
		setIndex(0);
		setChoice(null);
		setRevealed(false);
		setCorrect(0);
		setFinished(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-12 border-t border-line pt-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl text-ink",
				children: "Check"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 max-w-2xl text-sm text-muted",
				children: ["Three questions. All three correct passes the station.", already ? " You have already passed this one." : ""]
			}),
			finished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-2xl rounded-lg border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-xl tabular-nums",
						children: [
							correct,
							" / ",
							questions.length
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted",
						children: correct === questions.length ? "Passed. The station stays marked in this browser." : "Not a pass yet. The plate and the bench are still there if you want another look."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "quiet",
						className: "mt-4",
						onClick: retry,
						children: "Try the check again"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-faint tabular-nums",
						children: [
							index + 1,
							" / ",
							questions.length
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-2 font-display text-lg text-ink",
						children: question.prompt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-2",
						role: "radiogroup",
						"aria-label": question.prompt,
						children: question.choices.map((label, option) => {
							const isChoice = choice === option;
							const isAnswer = question.answer === option;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "radio",
								"aria-checked": isChoice,
								disabled: revealed,
								onClick: () => setChoice(option),
								className: cn("press min-h-11 rounded-md border px-4 py-3 text-left text-sm", !revealed && isChoice && "border-ink bg-surface", !revealed && !isChoice && "border-line bg-surface", revealed && isAnswer && "border-accent bg-surface", revealed && isChoice && !isAnswer && "border-miss bg-surface", revealed && !isAnswer && !isChoice && "border-line bg-surface text-muted"),
								children: label
							}, label);
						})
					}),
					revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: question.why
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex gap-2",
						children: !revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							tone: "inverse",
							disabled: choice === null,
							onClick: reveal,
							children: "Answer"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							tone: "inverse",
							onClick: next,
							children: index + 1 === questions.length ? "See result" : "Next question"
						})
					})
				]
			})
		]
	});
}
var template = [
	"T",
	"A",
	"C",
	"C",
	"G",
	"A",
	"A",
	"A",
	"G",
	"A",
	"T",
	"T"
];
var mrna = [
	"A",
	"U",
	"G",
	"G",
	"C",
	"U",
	"U",
	"U",
	"C",
	"U",
	"A",
	"A"
];
var bases = [
	"A",
	"U",
	"G",
	"C"
];
var peptides = [
	{
		id: "right",
		label: "Met — Ala — Phe"
	},
	{
		id: "gly",
		label: "Met — Gly — Phe"
	},
	{
		id: "ile",
		label: "Ile — Ala — Leu"
	},
	{
		id: "ser",
		label: "Met — Ala — Ser"
	}
];
var codonRows = [
	["AUG", "Methionine, start"],
	["GCU", "Alanine"],
	["UUC", "Phenylalanine"],
	["UAA", "Stop"],
	["UUU", "Phenylalanine"],
	["GCA", "Alanine"],
	["AUA", "Isoleucine"]
];
function DogmaStation() {
	const [built, setBuilt] = (0, import_react.useState)([]);
	const [checked, setChecked] = (0, import_react.useState)(false);
	const [peptide, setPeptide] = (0, import_react.useState)(null);
	const [peptideChecked, setPeptideChecked] = (0, import_react.useState)(false);
	const transcriptOk = checked && built.length === mrna.length && built.every((base, index) => base === mrna[index]);
	const transcriptBad = checked && !transcriptOk;
	function add(base) {
		if (built.length >= mrna.length) return;
		setChecked(false);
		setBuilt((prev) => [...prev, base]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-muted",
				children: "The template strand is already written 3′ to 5′. Build the mRNA 5′ to 3′, left to right. Pair A with U, T with A, C with G, and G with C."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-faint",
						children: "Template DNA · 3′ to 5′"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-3",
						children: chunk(template).map((codon, codonIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1",
							children: codon.map((base, baseIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex h-10 w-8 items-center justify-center rounded-sm bg-subtle font-medium tabular-nums",
								children: base
							}, baseIndex))
						}, codonIndex))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-sm text-faint",
						children: "mRNA · 5′ to 3′"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-3",
						"aria-live": "polite",
						children: chunk(pad(built)).map((codon, codonIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1",
							children: codon.map((base, baseIndex) => {
								const index = codonIndex * 3 + baseIndex;
								const wrong = transcriptBad && base !== "" && base !== mrna[index];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("inline-flex h-10 w-8 items-center justify-center rounded-sm border font-medium tabular-nums", base === "" ? "border-line text-faint" : "border-ink", wrong && "border-miss text-miss", transcriptOk && "border-accent text-accent"),
									children: base || "·"
								}, baseIndex);
							})
						}, codonIndex))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					bases.map((base) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => add(base),
						className: "press h-11 w-11 rounded-sm bg-ink text-bg font-medium",
						children: base
					}, base)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "quiet",
						onClick: () => {
							setBuilt((prev) => prev.slice(0, -1));
							setChecked(false);
						},
						children: "Delete"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "inverse",
						disabled: built.length !== mrna.length,
						onClick: () => setChecked(true),
						children: "Check transcript"
					})
				]
			}),
			transcriptBad ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-miss",
				children: "A base is off. Read the template left to right and use U wherever DNA had A."
			}) : null,
			transcriptOk ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 border-t border-line pt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg",
						children: "Translate it"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-2xl text-muted",
						children: "The message is AUG GCU UUC UAA. Use the table. Do not include the stop in the chain."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
						className: "max-w-md text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: codonRows.map(([codon, name]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-line",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "py-2 pr-6 text-left font-medium tabular-nums",
								children: codon
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 text-muted",
								children: name
							})]
						}, codon)) })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-2",
						role: "radiogroup",
						"aria-label": "Polypeptide",
						children: peptides.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "radio",
							"aria-checked": peptide === option.id,
							onClick: () => {
								setPeptide(option.id);
								setPeptideChecked(false);
							},
							className: cn("press min-h-11 rounded-md border px-4 text-left text-sm", peptide === option.id ? "border-ink bg-surface" : "border-line bg-surface", peptideChecked && option.id === "right" && "border-accent", peptideChecked && peptide === option.id && option.id !== "right" && "border-miss"),
							children: option.label
						}, option.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "inverse",
						disabled: !peptide,
						onClick: () => setPeptideChecked(true),
						children: "Check protein"
					}),
					peptideChecked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: peptide === "right" ? "text-sm text-accent" : "text-sm text-miss",
						children: peptide === "right" ? "AUG methionine, GCU alanine, UUC phenylalanine. UAA stops and is not an amino acid." : "Match each codon in the table. UAA ends the chain and is not added."
					}) : null
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "Real mRNA also has a cap and a poly-A tail, and in eukaryotes introns are spliced out before the ribosome sees the message. This station is only the coding stretch." })
		]
	});
}
function chunk(bases) {
	const groups = [];
	for (let index = 0; index < bases.length; index += 3) groups.push(bases.slice(index, index + 3));
	return groups;
}
function pad(bases) {
	return Array.from({ length: 12 }, (_, index) => bases[index] ?? "");
}
function SequenceTask({ prompt, items, answer, render, onCorrect }) {
	const [slots, setSlots] = (0, import_react.useState)(() => answer.map(() => null));
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [checked, setChecked] = (0, import_react.useState)(false);
	const byId = new Map(items.map((item) => [item.id, item]));
	const used = new Set(slots.filter((id) => Boolean(id)));
	const filled = slots.every(Boolean);
	const correct = checked && slots.every((id, index) => id === answer[index]);
	function place(index) {
		setChecked(false);
		if (!picked) {
			setSlots((prev) => prev.map((id, i) => i === index ? null : id));
			return;
		}
		setSlots((prev) => {
			const next = prev.map((id) => id === picked ? null : id);
			next[index] = picked;
			return next;
		});
		setPicked(null);
	}
	function check() {
		setChecked(true);
		if (slots.every((id, index) => id === answer[index])) onCorrect?.();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-muted",
				children: prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "grid gap-2",
				children: slots.map((id, index) => {
					const item = id ? byId.get(id) : void 0;
					const slotOk = checked && id === answer[index];
					const slotBad = checked && id !== answer[index];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => place(index),
						className: cn("press flex min-h-16 w-full items-center gap-4 rounded-lg border px-4 py-3 text-left", slotOk && "border-accent bg-surface", slotBad && "border-miss bg-surface", !checked && "border-line bg-surface"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-6 shrink-0 text-sm text-faint tabular-nums",
								children: index + 1
							}),
							item && render ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0",
								children: render(item.id)
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-medium",
									children: item ? item.title : "Empty step"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm text-muted",
									children: item ? item.detail : picked ? "Place the selected stage" : "Select a stage below, then tap here"
								})]
							})
						]
					}) }, index);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": picked === item.id,
					disabled: used.has(item.id),
					onClick: () => setPicked((current) => current === item.id ? null : item.id),
					className: cn("press min-h-11 rounded-full border px-3 text-sm disabled:opacity-35", picked === item.id ? "border-ink bg-ink text-bg" : "border-line bg-surface text-ink"),
					children: item.title
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "inverse",
						disabled: !filled,
						onClick: check,
						children: "Check order"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "quiet",
						onClick: () => {
							setSlots(answer.map(() => null));
							setPicked(null);
							setChecked(false);
						},
						children: "Clear"
					}),
					checked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: correct ? "text-sm text-accent" : "text-sm text-miss",
						children: correct ? "That order is right." : "Not yet. Read each line and try the sequence again."
					}) : null
				]
			})
		]
	});
}
var items$1 = [
	{
		id: "tca",
		title: "Citric acid cycle",
		detail: "Acetyl-CoA is oxidized. The main harvest is NADH and FADH₂, plus CO₂, and 2 ATP."
	},
	{
		id: "gly",
		title: "Glycolysis",
		detail: "Glucose splits into two pyruvate. Net 2 ATP and 2 NADH. No oxygen required."
	},
	{
		id: "ox",
		title: "Oxidative phosphorylation",
		detail: "Electrons drive the chain. Oxygen is the final acceptor. About 28 ATP."
	},
	{
		id: "pyr",
		title: "Pyruvate oxidation",
		detail: "Each pyruvate becomes acetyl-CoA. NADH is made and CO₂ is released. No ATP."
	}
];
var answer$1 = [
	"gly",
	"pyr",
	"tca",
	"ox"
];
var locations = [
	{
		id: "gly",
		title: "Glycolysis",
		where: "cytosol"
	},
	{
		id: "pyr",
		title: "Pyruvate oxidation",
		where: "matrix"
	},
	{
		id: "tca",
		title: "Citric acid cycle",
		where: "matrix"
	},
	{
		id: "ox",
		title: "Oxidative phosphorylation",
		where: "inner"
	}
];
var wheres = [
	{
		id: "cytosol",
		label: "Cytosol"
	},
	{
		id: "matrix",
		label: "Mitochondrial matrix"
	},
	{
		id: "inner",
		label: "Inner membrane"
	}
];
function EnergyStation() {
	const [ordered, setOrdered] = (0, import_react.useState)(false);
	const [picked, setPicked] = (0, import_react.useState)({});
	const [checked, setChecked] = (0, import_react.useState)(false);
	const ready = locations.every((stage) => picked[stage.id]);
	const right = locations.every((stage) => picked[stage.id] === stage.where);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SequenceTask, {
				prompt: "Put respiration in order. The pool is scrambled. Select a stage, then tap the step that should hold it.",
				items: items$1,
				answer: answer$1,
				onCorrect: () => setOrdered(true)
			}),
			ordered ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 border-t border-line pt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg",
						children: "Where does each stage run?"
					}),
					locations.map((stage) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: stage.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-2",
						role: "radiogroup",
						"aria-label": stage.title,
						children: wheres.map((place) => {
							const on = picked[stage.id] === place.id;
							const show = checked && on;
							const ok = show && place.id === stage.where;
							const bad = show && place.id !== stage.where;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "radio",
								"aria-checked": on,
								onClick: () => {
									setChecked(false);
									setPicked((prev) => ({
										...prev,
										[stage.id]: place.id
									}));
								},
								className: cn("press min-h-11 rounded-full border px-3 text-sm", on && !checked && "border-ink bg-ink text-bg", !on && "border-line bg-surface text-ink", ok && "border-accent bg-accent text-accent-fg", bad && "border-miss bg-surface text-miss"),
								children: place.label
							}, place.id);
						})
					})] }, stage.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "inverse",
						disabled: !ready,
						onClick: () => setChecked(true),
						children: "Check places"
					}),
					checked && right ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-accent",
								children: "Places match the path."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-3 w-full gap-px",
								"aria-hidden": true,
								children: Array.from({ length: 32 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: index < 4 ? "flex-1 bg-ink" : "flex-1 bg-accent" }, index))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-2xl text-sm text-muted",
								children: "Four dark marks are the ATP from glycolysis and the citric acid cycle. The rest is oxidative phosphorylation — about 28 more. Shuttle costs often bring a real cell nearer 30 than 32."
							})
						]
					}) : null,
					checked && !right ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-miss",
						children: "One or more rooms are wrong."
					}) : null
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "Without oxygen the chain stops, because electrons have nowhere to go. The cell can ferment: pyruvate is converted so NADH becomes NAD⁺ again, and glycolysis continues at a net of 2 ATP." })
		]
	});
}
var traits = [
	{
		id: "mem",
		label: "Plasma membrane",
		answer: "both",
		why: "Every cell has one."
	},
	{
		id: "ribo",
		label: "Ribosomes",
		answer: "both",
		why: "Both build proteins, though the ribosomes differ in size."
	},
	{
		id: "nuc",
		label: "Nucleus",
		answer: "euk",
		why: "A membrane around the chromosomes is the eukaryotic plan."
	},
	{
		id: "noid",
		label: "Nucleoid",
		answer: "pro",
		why: "Bacterial and archaeal DNA sits in the cytosol, in the nucleoid."
	},
	{
		id: "mito",
		label: "Mitochondria",
		answer: "euk",
		why: "Membrane-bound organelles are eukaryotic."
	},
	{
		id: "circ",
		label: "Circular chromosome",
		answer: "pro",
		why: "The typical bacterial chromosome is one circular DNA molecule."
	},
	{
		id: "lin",
		label: "Linear chromosomes",
		answer: "euk",
		why: "Eukaryotic chromosomes are linear and wrapped on histones."
	},
	{
		id: "pep",
		label: "Peptidoglycan wall",
		answer: "pro",
		why: "Typical of bacteria. Archaeal walls are different, and animal cells have none."
	}
];
var bins = [
	{
		id: "pro",
		label: "Prokaryote"
	},
	{
		id: "euk",
		label: "Eukaryote"
	},
	{
		id: "both",
		label: "Both"
	}
];
function KindsStation() {
	const [placed, setPlaced] = (0, import_react.useState)({});
	const [checked, setChecked] = (0, import_react.useState)(false);
	const allPlaced = traits.every((trait) => placed[trait.id]);
	const correctCount = traits.filter((trait) => placed[trait.id] === trait.answer).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-muted",
				children: "Sort each feature. “Both” means the feature is part of the two cell plans, not that it looks identical."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-3",
				children: traits.map((trait) => {
					const value = placed[trait.id] ?? null;
					const ok = checked && value === trait.answer;
					const bad = checked && value !== trait.answer;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: cn("rounded-lg border bg-surface p-3", ok && "border-accent", bad && "border-miss", !checked && "border-line"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: trait.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								role: "radiogroup",
								"aria-label": trait.label,
								children: bins.map((bin) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "radio",
									"aria-checked": value === bin.id,
									onClick: () => {
										setChecked(false);
										setPlaced((prev) => ({
											...prev,
											[trait.id]: bin.id
										}));
									},
									className: cn("press min-h-11 rounded-full border px-3 text-sm", value === bin.id ? "border-ink bg-ink text-bg" : "border-line bg-bg text-ink"),
									children: bin.label
								}, bin.id))
							}),
							checked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: trait.why
							}) : null
						]
					}, trait.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					tone: "inverse",
					disabled: !allPlaced,
					onClick: () => setChecked(true),
					children: "Check placements"
				}), checked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: correctCount === traits.length ? "text-sm text-accent" : "text-sm text-miss",
					children: [
						correctCount,
						" / ",
						traits.length,
						correctCount === traits.length ? " — the two plans are sorted." : " — adjust the ones that missed."
					]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "Archaea are prokaryotes too, but their walls are not peptidoglycan and their membranes use different lipids. “Prokaryote” here means the shared plan: no nucleus, no membrane-bound organelles." })
		]
	});
}
var molecules = [
	{
		id: "o2",
		name: "Oxygen",
		hint: "Small, nonpolar",
		answer: "free",
		why: "Oxygen dissolves in the lipid tails and crosses without a protein."
	},
	{
		id: "water",
		name: "Water",
		hint: "Small, polar",
		answer: "protein",
		why: "A little water leaks through the bilayer. Most of it moves through aquaporins."
	},
	{
		id: "glucose",
		name: "Glucose",
		hint: "Larger, polar",
		answer: "protein",
		why: "Glucose needs a carrier, such as a GLUT transporter."
	},
	{
		id: "sodium",
		name: "Sodium ion",
		hint: "Charged",
		answer: "protein",
		why: "Charge keeps ions out of the hydrophobic core. They use channels or pumps."
	},
	{
		id: "estrogen",
		name: "Estrogen",
		hint: "Steroid hormone",
		answer: "free",
		why: "Steroids are lipids. They cross the bilayer, and their receptors are usually inside the cell."
	},
	{
		id: "starch",
		name: "Starch",
		hint: "A polymer",
		answer: "blocked",
		why: "Far too large. It is digested to sugars first; those sugars then use transporters."
	}
];
var gates = [
	{
		id: "free",
		label: "Crosses the bilayer"
	},
	{
		id: "protein",
		label: "Needs a protein"
	},
	{
		id: "blocked",
		label: "Does not cross"
	}
];
function MembraneStation() {
	const [cholesterol, setCholesterol] = (0, import_react.useState)(true);
	const [channel, setChannel] = (0, import_react.useState)(true);
	const [sugar, setSugar] = (0, import_react.useState)(true);
	const [placed, setPlaced] = (0, import_react.useState)({});
	const [checked, setChecked] = (0, import_react.useState)(false);
	const ready = molecules.every((molecule) => placed[molecule.id]);
	const score = molecules.filter((molecule) => placed[molecule.id] === molecule.answer).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg bg-well p-4 text-well-fg sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 360 210",
					className: "h-auto w-full",
					"aria-hidden": true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: "12",
							y: "22",
							fill: "currentColor",
							fontSize: "12",
							children: "Outside"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: "12",
							y: "200",
							fill: "currentColor",
							fontSize: "12",
							children: "Cytosol"
						}),
						Array.from({ length: 8 }, (_, i) => {
							const x = 36 + i * 40;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
								fill: "currentColor",
								stroke: "currentColor",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: x,
										y1: "62",
										x2: x - 7,
										y2: "96",
										strokeWidth: "1.4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: x,
										y1: "62",
										x2: x + 7,
										y2: "96",
										strokeWidth: "1.4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: x,
										cy: "52",
										r: "10",
										stroke: "none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: x,
										y1: "148",
										x2: x - 7,
										y2: "114",
										strokeWidth: "1.4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: x,
										y1: "148",
										x2: x + 7,
										y2: "114",
										strokeWidth: "1.4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: x,
										cy: "158",
										r: "10",
										stroke: "none"
									})
								]
							}, i);
						}),
						cholesterol ? [
							78,
							158,
							238
						].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
							cx: x,
							cy: "104",
							rx: "5",
							ry: "12",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.4"
						}, x)) : null,
						channel ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: "168",
							y: "40",
							width: "28",
							height: "128",
							rx: "8",
							fill: "var(--color-well)",
							stroke: "currentColor",
							strokeWidth: "1.6"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
							x: "178",
							y: "58",
							width: "8",
							height: "92",
							rx: "4",
							fill: "currentColor",
							opacity: "0.35"
						})] }) : null,
						sugar ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M250 52 V36" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "250",
									cy: "30",
									r: "5",
									fill: "currentColor"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M250 30 L262 18" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "266",
									cy: "15",
									r: "4",
									fill: "currentColor"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M250 30 L238 16" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "234",
									cy: "13",
									r: "4",
									fill: "currentColor"
								})
							]
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							onDark: true,
							pressed: cholesterol,
							onClick: () => setCholesterol((value) => !value),
							children: "Cholesterol"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							onDark: true,
							pressed: channel,
							onClick: () => setChannel((value) => !value),
							children: "Channel protein"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							onDark: true,
							pressed: sugar,
							onClick: () => setSugar((value) => !value),
							children: "Glycoprotein"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-2xl text-muted",
					children: "Where does each molecule go? Heads face the water. The tails are the barrier."
				}), molecules.map((molecule) => {
					const value = placed[molecule.id] ?? null;
					const ok = checked && value === molecule.answer;
					const bad = checked && value !== molecule.answer;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("rounded-lg border bg-surface p-3", ok && "border-accent", bad && "border-miss", !checked && "border-line"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: molecule.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: molecule.hint
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex flex-wrap gap-2",
								role: "radiogroup",
								"aria-label": molecule.name,
								children: gates.map((gate) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "radio",
									"aria-checked": value === gate.id,
									onClick: () => {
										setChecked(false);
										setPlaced((prev) => ({
											...prev,
											[molecule.id]: gate.id
										}));
									},
									className: cn("press min-h-11 rounded-full border px-3 text-sm", value === gate.id ? "border-ink bg-ink text-bg" : "border-line bg-bg text-ink"),
									children: gate.label
								}, gate.id))
							}),
							checked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted",
								children: molecule.why
							}) : null
						]
					}, molecule.id);
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					tone: "inverse",
					disabled: !ready,
					onClick: () => setChecked(true),
					children: "Check traffic"
				}), checked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: score === molecules.length ? "text-sm text-accent" : "text-sm text-miss",
					children: [
						score,
						" / ",
						molecules.length
					]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "The drawing is a fluid mosaic: lipids can drift sideways, and proteins float in that sheet unless they are anchored. Glycoproteins face the outside and help cells recognize one another." })
		]
	});
}
function Chromosome({ x, y, rot = 0 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
		transform: `translate(${x} ${y}) rotate(${rot})`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M-4 -6 L4 6 M4 -6 L-4 6",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.5",
			strokeLinecap: "round"
		})
	});
}
function Chromatid({ x, y, rot = 0 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
		transform: `translate(${x} ${y}) rotate(${rot})`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M0 -7 L0 7",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6",
			strokeLinecap: "round"
		})
	});
}
function PhaseGlyph({ phase }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 72 72",
		className: "h-14 w-14 text-ink",
		"aria-hidden": true,
		children: [
			phase === "cytokinesis" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "24",
				cy: "36",
				rx: "14",
				ry: "18",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "48",
				cy: "36",
				rx: "14",
				ry: "18",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5"
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "36",
				cy: "36",
				r: "24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5"
			}),
			phase === "prophase" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromosome, {
					x: 28,
					y: 30,
					rot: -20
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromosome, {
					x: 42,
					y: 28,
					rot: 15
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromosome, {
					x: 34,
					y: 44,
					rot: 40
				})
			] }) : null,
			phase === "metaphase" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M36 16 V56",
					stroke: "currentColor",
					strokeWidth: "1",
					strokeDasharray: "2 2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromosome, {
					x: 36,
					y: 26
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromosome, {
					x: 36,
					y: 36
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromosome, {
					x: 36,
					y: 46
				})
			] }) : null,
			phase === "anaphase" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromatid, {
					x: 22,
					y: 28,
					rot: -12
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromatid, {
					x: 20,
					y: 40,
					rot: 8
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromatid, {
					x: 50,
					y: 28,
					rot: 10
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromatid, {
					x: 52,
					y: 42,
					rot: -8
				})
			] }) : null,
			phase === "telophase" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "24",
					cy: "36",
					r: "10",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "48",
					cy: "36",
					r: "10",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromatid, {
					x: 24,
					y: 34
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chromatid, {
					x: 48,
					y: 38
				})
			] }) : null
		]
	});
}
var items = [
	{
		id: "metaphase",
		title: "Metaphase",
		detail: "Chromosomes line up across the middle. Fibers of the spindle attach at the kinetochores."
	},
	{
		id: "telophase",
		title: "Telophase",
		detail: "Nuclear envelopes form again. Chromosomes begin to uncoil."
	},
	{
		id: "prophase",
		title: "Prophase",
		detail: "Chromosomes condense. The nuclear envelope breaks down and the spindle assembles."
	},
	{
		id: "cytokinesis",
		title: "Cytokinesis",
		detail: "The cytoplasm splits. Animals pinch with a furrow; plants build a cell plate."
	},
	{
		id: "anaphase",
		title: "Anaphase",
		detail: "Sister chromatids separate and are pulled toward opposite poles."
	}
];
var answer = [
	"prophase",
	"metaphase",
	"anaphase",
	"telophase",
	"cytokinesis"
];
function MitosisStation() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Note, { children: "DNA was already copied in S phase of interphase. Each chromosome entering this sequence is two sister chromatids. What you are ordering is mitosis, then the split of the cytoplasm." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SequenceTask, {
			prompt: "Select a phase, then tap the step it belongs in. The drawings show the chromosomes; the sentences say what is happening.",
			items,
			answer,
			render: (id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhaseGlyph, { phase: id })
		})]
	});
}
var minLog = Math.log10(scales[scales.length - 1].meters);
var maxLog = Math.log10(scales[0].meters);
function ScaleStation() {
	const [index, setIndex] = (0, import_react.useState)(3);
	const current = scales[index];
	const pos = (Math.log10(current.meters) - minLog) / (maxLog - minLog) * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg bg-well px-5 py-6 text-well-fg sm:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-plate",
						children: current.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-2xl tabular-nums",
						children: current.size
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xl text-well-fg",
						children: shorterThanYou(current.meters)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-xl text-sm text-plate",
						children: current.note
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative mt-8 h-2 rounded-full bg-plate/25",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-1/2 h-4 w-4 rounded-full bg-accent-fg",
							style: {
								left: `${pos}%`,
								transform: "translate(-50%, -50%)"
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex justify-between gap-3 text-xs text-plate",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "2 nm" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Each mark is a factor of ten"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.7 m" })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-2 text-sm text-muted",
				children: ["Drag the ruler", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "range",
					type: "range",
					min: 0,
					max: scales.length - 1,
					step: 1,
					value: scales.length - 1 - index,
					onChange: (event) => setIndex(scales.length - 1 - Number(event.target.value)),
					"aria-valuetext": `${current.label}, ${current.size}`
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: scales.map((scale, scaleIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": scaleIndex === index,
					onClick: () => setIndex(scaleIndex),
					className: scaleIndex === index ? "press min-h-11 rounded-full bg-ink px-3 text-sm text-bg" : "press min-h-11 rounded-full border border-line bg-surface px-3 text-sm text-ink",
					children: scale.label
				}, scale.id))
			})
		]
	});
}
function Station({ id }) {
	switch (id) {
		case "scale": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScaleStation, {});
		case "kinds": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KindsStation, {});
		case "membrane": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MembraneStation, {});
		case "organelles": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrganelleStation, {});
		case "energy": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnergyStation, {});
		case "information": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DogmaStation, {});
		case "division": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MitosisStation, {});
		default: return null;
	}
}
function LessonPage() {
	const { id } = Route.useParams();
	const lesson = getLesson(id);
	const passed = useProgress((state) => Boolean(state.passed[id]));
	if (!lesson) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-3xl px-4 py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-xl",
				children: "No station by that name"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-4 inline-flex min-h-11 items-center text-sm text-accent",
				children: "Back to the atlas"
			})]
		})]
	});
	const index = lessons.findIndex((item) => item.id === lesson.id);
	const previous = index > 0 ? lessons[index - 1] : void 0;
	const next = index < lessons.length - 1 ? lessons[index + 1] : void 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto w-full max-w-5xl px-4 pb-20 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "inline-flex min-h-11 items-center text-sm text-muted",
					children: "Atlas"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-muted",
					children: [
						"Station ",
						lesson.n,
						passed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent",
							children: " · Passed"
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-2xl text-ink",
					children: lesson.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-lg text-ink",
					children: lesson.lede
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-muted",
					children: lesson.body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Station, { id: lesson.id })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonCheck, { lessonId: lesson.id }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "mt-10 flex items-center justify-between gap-4 border-t border-line pt-6",
					children: [previous ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/lesson/$id",
						params: { id: previous.id },
						className: "inline-flex min-h-11 items-center text-sm text-ink",
						children: [
							previous.n,
							" ",
							previous.title
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/lesson/$id",
						params: { id: next.id },
						className: "inline-flex min-h-11 items-center text-sm text-accent",
						children: next.title
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex min-h-11 items-center text-sm text-accent",
						children: "Back to the atlas"
					})]
				})
			]
		})]
	});
}
//#endregion
export { LessonPage as component };
