import Link from "next/link";
import { PageTitle } from "@/components/fx/PageTitle";
import { getAllLessons } from "@/lib/content/loader";
import { getProblemLadder } from "@/lib/content/problem-ladder";

export const metadata = {
  title: "Problem ladder",
  description: "Practice competitive programming with rated Codeforces problems and related academy lessons.",
};

const bands = [
  { min: 800, max: 1099, label: "800–1000", goal: "Translate statements into small, reliable programs." },
  { min: 1100, max: 1399, label: "1100–1300", goal: "Practice sorting, prefix sums, and maintaining a window." },
  { min: 1400, max: 1699, label: "1400–1600", goal: "Recognize reusable DP states and graph constraints." },
  { min: 1700, max: 1999, label: "1700–1900", goal: "Build stronger recurrences and reason about path updates." },
  { min: 2000, max: 2399, label: "2000–2300", goal: "Combine range data structures with graph and tree reductions." },
  { min: 2400, max: Infinity, label: "2400+", goal: "Compose advanced techniques and prove each transition." },
];

export default function ProblemLadderPage() {
  const entries = getProblemLadder();
  const lessons = new Map(getAllLessons().map((lesson) => [lesson.id, lesson]));
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageTitle>Problem ladder</PageTitle>
      <p className="mt-2 max-w-2xl text-muted-fg">
        Start in a band where you can solve some problems unaided. After each attempt, use the practice cue or review
        the linked academy lesson before trying the next problem.
      </p>
      <nav aria-label="Problem rating bands" className="my-6 flex flex-wrap gap-2">
        {bands.map(({ min, label }) => (
          <a key={min} href={"#rating-" + min} className="inline-flex min-h-11 items-center rounded-full border border-border px-3 text-sm font-medium hover:bg-muted focus-visible:outline focus-visible:outline-2">
            {label}
          </a>
        ))}
      </nav>
      {bands.map(({ min, max, label, goal }) => (
        <section key={min} aria-labelledby={"rating-" + min} className="mb-10">
          <h2 id={"rating-" + min} className="scroll-mt-32 border-l-2 border-accent pl-3 text-2xl font-semibold tabular-nums">{label}</h2>
          <p className="mb-3 mt-2 text-sm text-muted-fg">{goal}</p>
          <ol className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {entries.filter(({ rating }) => rating >= min && rating <= max).map((entry) => {
              const { contest, index, title, rating, focus } = entry;
              const lesson = lessons.get(entry.lesson);
              return (
                <li key={String(contest) + index} className="px-4 py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <a href={"https://codeforces.com/problemset/problem/" + contest + "/" + index} className="inline-flex min-h-11 items-center font-semibold underline decoration-border underline-offset-4 hover:decoration-current">{title}</a>
                    <span className="font-mono text-sm text-muted-fg">{contest}{index} · {rating}</span>
                  </div>
                  <details className="text-sm text-muted-fg">
                    <summary className="min-h-11 cursor-pointer py-3">
                      Practice cue<span className="sr-only"> for {title}</span>
                    </summary>
                    <p>{focus}</p>
                    {lesson && (
                      <Link href={lesson.href} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
                        {lesson.title}
                      </Link>
                    )}
                  </details>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
      <p className="text-sm text-muted-fg">
        Problem ratings and titles are from the <a href="https://codeforces.com/problemset" className="underline underline-offset-4">Codeforces problemset</a>.
      </p>
    </main>
  );
}
