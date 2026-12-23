/* Runs every reference solution against every test case. Exit 1 on any failure.
 * Python (python3/python), Java (single-file `java Main.java`), C++ (g++), JavaScript (node).
 * A missing toolchain is skipped locally with a warning, but is an error when CI=true. */
import { getAllProblems } from "../src/lib/content/problems";
import { Verifier, type Lang } from "./lib/runner";

const only = process.argv[2]; // optional id prefix filter, e.g. `pnpm verify m05-`
// SHARD=2/4 runs every fourth problem starting at the second, so CI can split the work across jobs.
const [shard, shards] = (process.env.SHARD || "1/1").split("/").map(Number);
if (!Number.isInteger(shard) || !Number.isInteger(shards) || shard < 1 || shard > shards) {
  console.error(`verify-solutions: SHARD must look like 1/4, got ${process.env.SHARD}`);
  process.exit(1);
}
const selected = getAllProblems()
  .filter((x) => !only || x.id.startsWith(only))
  .filter((_, i) => i % shards === shard - 1);
console.log(`verify-solutions: shard ${shard}/${shards}, ${selected.length} problems`);
const v = new Verifier();
for (const p of selected) {
  for (const [lang, code] of Object.entries(p.solutions)) {
    v.check(`${p.id}/${lang}`, lang as Lang, code, p.tests);
  }
}
v.finish("verify-solutions");