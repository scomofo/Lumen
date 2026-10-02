export type Gate = "free" | "protein" | "blocked";

export const molecules: { id: string; name: string; hint: string; answer: Gate; why: string }[] = [
  {
    id: "o2",
    name: "Oxygen",
    hint: "Small, nonpolar",
    answer: "free",
    why: "Oxygen dissolves in the lipid tails and crosses without a protein.",
  },
  {
    id: "water",
    name: "Water",
    hint: "Small, polar",
    answer: "free",
    why: "Water can cross the lipids directly. Aquaporin channels provide an additional, faster passive route in many membranes; neither route pumps water using ATP.",
  },
  {
    id: "glucose",
    name: "Glucose",
    hint: "Larger, polar",
    answer: "protein",
    why: "Glucose needs a carrier, such as a GLUT transporter.",
  },
  {
    id: "sodium",
    name: "Sodium ion",
    hint: "Charged",
    answer: "protein",
    why: "Charge keeps ions out of the hydrophobic core. They use channels or pumps.",
  },
  {
    id: "estrogen",
    name: "Estrogen",
    hint: "Steroid hormone",
    answer: "free",
    why: "Steroids are lipids. They cross the bilayer, and their receptors are usually inside the cell.",
  },
  {
    id: "starch",
    name: "Starch",
    hint: "A polymer",
    answer: "blocked",
    why: "Far too large. It is digested to sugars first; those sugars then use transporters.",
  },
];

export const gates: { id: Gate; label: string }[] = [
  { id: "free", label: "Can cross lipids directly" },
  { id: "protein", label: "Needs a transport protein" },
  { id: "blocked", label: "Does not cross" },
];
