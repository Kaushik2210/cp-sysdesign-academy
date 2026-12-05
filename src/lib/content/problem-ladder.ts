import { z } from "zod";
import data from "../../../content/extras/problem-ladder.json";

const ladderEntry = z.object({
  contest: z.number().int().positive(),
  index: z.string().regex(/^[A-Z][0-9]*$/),
  title: z.string().trim().min(1),
  rating: z.number().int().min(800).max(3500).multipleOf(100),
  lesson: z.string().regex(/^cp\/[a-z0-9-]+\/[a-z0-9-]+$/),
  focus: z.string().trim().min(1),
});

export function getProblemLadder() {
  const entries = z.array(ladderEntry).min(1).parse(data);
  const seen = new Set<string>();
  for (const { contest, index } of entries) {
    const id = String(contest) + index;
    if (seen.has(id)) throw new Error("Duplicate problem ladder entry " + id);
    seen.add(id);
  }
  return entries;
}
