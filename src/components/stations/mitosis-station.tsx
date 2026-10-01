import { SequenceTask, type SequenceItem } from "@/components/sequence-task";
import { Note } from "@/components/ui";
import { PhaseGlyph } from "@/components/stations/phase-glyph";

const items: SequenceItem[] = [
  {
    id: "metaphase",
    title: "Metaphase",
    detail: "Chromosomes line up across the middle. Fibers of the spindle attach at the kinetochores.",
  },
  {
    id: "telophase",
    title: "Telophase",
    detail: "Nuclear envelopes form again. Chromosomes begin to uncoil.",
  },
  {
    id: "prophase",
    title: "Prophase",
    detail: "Chromosomes condense. The nuclear envelope breaks down and the spindle assembles.",
  },
  {
    id: "cytokinesis",
    title: "Cytokinesis",
    detail: "The cytoplasm splits. Animals pinch with a furrow; plants build a cell plate.",
  },
  {
    id: "anaphase",
    title: "Anaphase",
    detail: "Sister chromatids separate and are pulled toward opposite poles.",
  },
];

const answer = ["prophase", "metaphase", "anaphase", "telophase", "cytokinesis"];

export function MitosisStation() {
  return (
    <div className="grid gap-6">
      <Note>
        DNA was already copied in S phase of interphase. Each chromosome entering this sequence is two sister chromatids. What you are ordering is mitosis, then the split of the cytoplasm.
      </Note>
      <SequenceTask
        prompt="Select a phase, then tap the step it belongs in. The drawings show the chromosomes; the sentences say what is happening."
        items={items}
        answer={answer}
        render={(id) => <PhaseGlyph phase={id} />}
      />
    </div>
  );
}
