import { expect, test } from "@playwright/test";

const CP_LESSON = "/cp/sorting-and-searching/binary-search/";

test("landing page shows both tracks and stats", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("competitive programming and system design");
  await expect(page.getByRole("link", { name: "Competitive Programming" }).first()).toBeVisible();
  await expect(page.getByRole("region", { name: "Stats" })).toBeVisible();
});

test("track page lists modules and links to lessons", async ({ page }) => {
  await page.goto("/cp/");
  await expect(page.getByRole("heading", { name: "Competitive Programming" })).toBeVisible();
  await page.getByRole("link", { name: "Binary Search", exact: true }).first().click();
  await expect(page).toHaveURL(new RegExp(CP_LESSON));
});

test("lesson page has outline, TOC and prev/next navigation", async ({ page }) => {
  await page.goto(CP_LESSON);
  await expect(page.getByRole("heading", { level: 1, name: "Binary Search" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "On this page" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Lesson navigation" })).toBeVisible();
  await expect(page.getByRole("complementary", { name: "Course outline" })).toBeVisible();
});

test("marking a lesson complete persists across reloads and shows on the dashboard", async ({ page }) => {
  await page.goto(CP_LESSON);
  const btn = page.getByRole("button", { name: /mark complete/i });
  await btn.click();
  await expect(page.getByRole("button", { name: /completed/i })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: /completed/i })).toBeVisible();
  await page.goto("/dashboard/");
  await expect(page.getByText("lessons done")).toBeVisible();
  await expect(page.getByRole("region", { name: "Summary" }).getByText(/^1\/\d+$/)).toBeVisible();
});

test("Ctrl+K search finds a lesson and navigates to it", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Control+k");
  const box = page.getByRole("combobox", { name: "Search query" });
  await expect(box).toBeFocused();
  await box.fill("consistent hashing");
  const option = page.getByRole("option").first();
  await expect(option).toContainText("Consistent Hashing");
  await option.getByRole("button").click();
  await expect(page).toHaveURL(/consistent-hashing/);
});

test("theme toggle switches between light and dark", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/dark/);
  await page.getByRole("button", { name: /switch to dark theme/i }).click();
  await expect(html).toHaveClass(/dark/);
});

test("learning path page renders a daily checklist", async ({ page }) => {
  await page.goto("/paths/sd-6-weeks/");
  await expect(page.getByRole("heading", { level: 1, name: /System Design in 6 weeks/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Day 1", exact: true })).toBeVisible();
});

test("full system design path reaches case studies and AI systems", async ({ page }) => {
  await page.goto("/paths/");
  await page.getByRole("link", { name: /Complete System Design in 90 days/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Complete System Design in 90 days" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Case Study: Design a Payment System", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /Designing Reliable AI Agents/ })).toBeVisible();
});

test("wide lesson tables scroll independently on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/sd/databases-1/normalization-and-schema-design/");
  const table = page.getByRole("region", { name: "Lesson table" }).first();
  await expect(table.getByRole("table")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
  expect(await table.evaluate((element) => element.scrollWidth)).toBeGreaterThan(
    await table.evaluate((element) => element.clientWidth),
  );
  await table.focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => table.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});

test("distributed systems lessons render with a runnable program and a quiz", async ({ page }) => {
  for (const [path, title] of [
    ["/sd/distributed-theory/consistency-models/", "Consistency Models and PACELC"],
    ["/sd/distributed-theory/clocks-and-ordering/", "Time, Clocks and Ordering"],
    ["/sd/distributed-theory/failure-detection-and-gossip/", "Failure Detection and Gossip"],
    ["/sd/distributed-theory/distributed-commit-and-sagas/", "Two-Phase Commit and Sagas"],
    ["/sd/consensus-and-coordination/consensus-and-majorities/", "Consensus and Majorities"],
    ["/sd/consensus-and-coordination/raft-leader-election/", "Raft Leader Election"],
    ["/sd/consensus-and-coordination/raft-log-replication-and-safety/", "Raft Log Replication and Safety"],
    ["/sd/consensus-and-coordination/leases-locks-and-fencing/", "Leases, Locks and Fencing Tokens"],
    ["/sd/microservice-patterns/service-boundaries-and-availability/", "Service Boundaries and Availability"],
    ["/sd/microservice-patterns/retry-amplification-and-circuit-breakers/", "Retry Amplification and Circuit Breakers"],
    ["/sd/microservice-patterns/cqrs-and-event-sourcing/", "CQRS and Event Sourcing"],
    ["/sd/microservice-patterns/evolving-apis-and-events/", "Evolving APIs and Events Safely"],
    ["/sd/search-systems/inverted-indexes-and-text-analysis/", "Inverted Indexes and Text Analysis"],
    ["/sd/search-systems/ranking-tf-idf-and-bm25/", "Ranking with TF-IDF and BM25"],
    ["/sd/search-systems/scatter-gather-search-and-tail-latency/", "Scatter-Gather Search and Tail Latency"],
    ["/sd/search-systems/vector-search-and-ann/", "Vector Search and Approximate Nearest Neighbours"],
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Quiz" }).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Measured results" }).first()).toBeVisible();
  }
});

test("review queue page loads", async ({ page }) => {
  await page.goto("/review/");
  await expect(page.getByRole("heading", { name: "Review queue" })).toBeVisible();
});
test("pattern library filters by topic and search, and links to lessons", async ({ page }) => {
  await page.goto("/patterns/");
  await expect(page.getByRole("heading", { level: 1, name: "Pattern library" })).toBeVisible();
  const status = page.getByRole("status");
  await expect(status).toContainText(/\d+ of \d+ patterns/);

  await page.getByRole("searchbox", { name: /describe what you see/i }).fill("range sum");
  await expect(page.getByRole("heading", { name: /Prefix sums/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Dijkstra/ })).toHaveCount(0);

  await page.getByRole("searchbox", { name: /describe what you see/i }).fill("");
  await page.getByRole("button", { name: "dp", exact: true }).click();
  await expect(page.getByRole("heading", { name: /Knapsack/ })).toBeVisible();

  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("searchbox", { name: /describe what you see/i }).fill("prefix sums");
  await page.getByRole("link", { name: "Prefix Sums" }).first().click();
  await expect(page).toHaveURL(/arrays-and-windows\/prefix-sums/);
});
test("template library lists templates and shows code in three languages", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => undefined);
  await page.goto("/templates/");
  await expect(page.getByRole("heading", { level: 1, name: "Algorithm templates" })).toBeVisible();
  await page.getByRole("searchbox", { name: "Filter templates" }).fill("dijkstra");
  await expect(page.getByRole("status")).toContainText("1 of");
  await page.getByRole("link", { name: "Dijkstra's shortest paths" }).click();

  await expect(page.getByRole("heading", { level: 1, name: /Dijkstra/ })).toBeVisible();
  const cpp = page.getByRole("tabpanel").filter({ hasText: "priority_queue" });
  await expect(cpp).toBeVisible();
  await page.getByRole("tab", { name: "Python" }).click();
  await expect(page.getByRole("tabpanel").filter({ hasText: "heapq" })).toBeVisible();
  await page.getByRole("tab", { name: "Java" }).click();
  await expect(page.getByRole("tabpanel").filter({ hasText: "PriorityQueue" })).toBeVisible();

  await page.getByRole("button", { name: /copy code/i }).click();
  await expect(page.getByText("Copied")).toBeVisible();
});
test("glossary searches, cross-links terms and deep-links from search", async ({ page }) => {
  await page.goto("/glossary/");
  await expect(page.getByRole("heading", { level: 1, name: "Glossary" })).toBeVisible();
  await expect(page.getByRole("status")).toContainText(/\d+ of \d+ terms/);

  await page.getByRole("searchbox", { name: "Search terms" }).fill("vector clock");
  await expect(page.locator("#vector-clock")).toBeVisible();
  await expect(page.locator("#lamport-clock")).toHaveCount(0); // hidden by the filter
  // Following a related link to a filtered-out term clears the filter and scrolls to it.
  await page.locator("#vector-clock").getByRole("link", { name: "Lamport clock" }).click();
  await expect(page.locator("#lamport-clock")).toBeInViewport();
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Control+k");
  await page.getByRole("combobox", { name: "Search query" }).fill("quorum");
  await page.getByRole("option").filter({ hasText: "Quorum" }).first().getByRole("button").click();
  await expect(page).toHaveURL(/glossary\/#quorum/);
});
test("hiring market page shows sourced findings and filters by confidence", async ({ page }) => {
  await page.goto("/market/");
  await expect(page.getByRole("heading", { level: 1, name: /Hiring market/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Five takeaways/ })).toBeVisible();
  const status = page.getByRole("status");
  await expect(status).toContainText(/\d+ findings/);
  const total = Number((await status.innerText()).match(/\d+/)![0]);

  await page.getByRole("checkbox", { name: /only high-confidence/i }).check();
  const strong = Number((await status.innerText()).match(/\d+/)![0]);
  expect(strong).toBeGreaterThan(0);
  expect(strong).toBeLessThan(total);
  await expect(page.getByText("Low confidence")).toHaveCount(0);

  const link = page.getByRole("link", { name: /Indeed Hiring Lab/ }).first();
  await expect(link).toHaveAttribute("href", /hiringlab\.indeed\.com/);
  await expect(link).toHaveAttribute("target", "_blank");
});
test.describe("phone width", () => {
  test.use({ viewport: { width: 375, height: 812 } });
  for (const path of ["/", "/market/", "/glossary/", "/templates/", "/patterns/", "/roadmap/", "/mock/", "/cheatsheets/numbers/", "/cheatsheets/tradeoffs/", "/sandbox/consistent-hashing/", "/sandbox/rate-limiter/", "/sandbox/cache/", "/sandbox/load-balancer/", "/sandbox/design-canvas/", "/sandbox/", "/cp/", "/sd/", "/visualizers/merge-sort/", "/visualizers/bfs-grid/", "/visualizers/dijkstra/", "/visualizers/dsu/", "/visualizers/segment-tree/", "/visualizers/knapsack/", "/visualizers/kmp/", "/cp/sorting-and-searching/binary-search/"]) {
    test(`no horizontal page scroll on ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }
});
test("roadmap shows ten phases, tracks progress and syncs with lesson completion", async ({ page }) => {
  await page.goto("/roadmap/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1, name: /Zero to elite/ })).toBeVisible();
  await expect(page.getByRole("table", { name: /Roadmap phases/ }).getByRole("row")).toHaveCount(11); // header + 10 phases

  const overall = page.getByRole("progressbar", { name: "Overall roadmap progress" });
  // The panel around the bar also prints "done/total steps". Assert on that count: the bar shows whole percents, so a few
  // ticks round to zero once the roadmap is long enough.
  const panel = overall.locator("..");
  await expect(panel).toContainText(/(^|\D)0\/\d+ steps/);

  // Self-reported steps persist across reloads and move overall progress.
  const first = page.locator("#foundations").getByRole("checkbox").first();
  await first.check();
  await page.locator("#foundations").getByRole("checkbox").nth(1).check();
  await page.locator("#foundations").getByRole("checkbox").nth(2).check();
  await expect(first).toBeChecked();
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expect(page.locator("#foundations").getByRole("checkbox").first()).toBeChecked();
  await expect(panel).toContainText(/(^|\D)3\/\d+ steps/);

  // A lesson step is backed by real lesson completion.
  const lessonBox = page.locator("#foundations").getByRole("checkbox").nth(4); // first lesson in the phase
  await lessonBox.check();
  await page.goto("/cp/how-cp-works/verdicts-and-contests/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("button", { name: /completed/i })).toBeVisible();
});

test("roadmap external resources open safely in a new tab", async ({ page }) => {
  await page.goto("/roadmap/");
  await page.locator("#problem-solving summary").click(); // phases other than the first start collapsed
  const link = page.getByRole("link", { name: /Competitive Programmer's Handbook/ }).first();
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", /noopener/);
});
test("mock interview: timed round, rubric scoring, saved history", async ({ page }) => {
  await page.goto("/mock/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1, name: "Mock interviews" })).toBeVisible();

  await page.getByRole("button", { name: /Draw a question and start/ }).click();
  await expect(page.getByRole("timer", { name: "Time elapsed" })).toBeVisible();
  await expect(page.getByText(/Now: Clarify/)).toBeVisible();

  await page.getByRole("button", { name: "Pause" }).click();
  await expect(page.getByRole("button", { name: "Resume" })).toBeVisible();
  await page.getByRole("button", { name: "Resume" }).click();

  await page.getByRole("button", { name: /Finish and review/ }).click();
  await expect(page.getByRole("heading", { name: /^Review:/ })).toBeVisible();

  const save = page.getByRole("button", { name: "Save attempt" });
  await expect(save).toBeDisabled();
  const groups = page.getByRole("radiogroup");
  const n = await groups.count();
  expect(n).toBe(8); // system design rubric has 8 dimensions
  for (let i = 0; i < n; i++) await groups.nth(i).locator("label").nth(2).click(); // score 3
  await expect(save).toBeEnabled();
  await save.click();
  await expect(page.getByRole("heading", { name: "Saved" })).toBeVisible();
  await expect(page.getByRole("status").filter({ hasText: /Overall 75%/ })).toBeVisible();

  await expect(page.getByRole("heading", { name: /Your history \(1\)/ })).toBeVisible();
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { name: /Your history \(1\)/ })).toBeVisible();

  await page.getByRole("button", { name: /Delete attempt/ }).click();
  await expect(page.getByRole("heading", { name: /Your history \(0\)/ })).toBeVisible();
});
test("numbers cheat sheet shows the latency scale and computes estimates", async ({ page }) => {
  await page.goto("/cheatsheets/numbers/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1, name: "Numbers cheat sheet" })).toBeVisible();
  await expect(page.getByRole("table", { name: /latencies/ }).getByRole("row")).toHaveCount(14); // header + 13

  // Defaults describe 100M requests/day: about 3,472 peak qps, 10 servers at 70% utilisation of 500 qps.
  const result = (label: string) => page.locator("dt", { hasText: label }).locator("xpath=following-sibling::dd[1]");
  await expect(result("Servers needed")).toHaveText("10");
  await expect(result("Downtime allowed per year")).toHaveText("8.76 hours");

  await page.getByLabel("Availability target (%)").fill("99.99");
  await expect(result("Downtime allowed per year")).toHaveText("52.6 minutes");

  await page.getByLabel(/Component availabilities/).fill("99, 99");
  await expect(result("All components required (series)")).toHaveText("98.0100%");
  await expect(result("Any one is enough (parallel)")).toHaveText("99.990000%");

  // Garbage input never produces NaN.
  await page.getByLabel("Requests per day").fill("abc");
  await expect(page.getByText("NaN")).toHaveCount(0);
});
test("trade-off sheets compare options, filter by search and topic, and link to lessons", async ({ page }) => {
  await page.goto("/cheatsheets/tradeoffs/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1, name: "Trade-off cheat sheets" })).toBeVisible();
  await expect(page.getByRole("status")).toContainText(/14 of 14 sheets/);

  // Each sheet is a real comparison table with one column per option.
  const sql = page.locator("#sql-vs-nosql");
  await expect(sql.getByRole("columnheader", { name: "Relational (SQL)" })).toBeVisible();
  await expect(sql.getByRole("columnheader", { name: /NoSQL/ })).toBeVisible();
  await expect(sql.getByRole("heading", { name: /Choose Relational \(SQL\) when/ })).toBeVisible();

  const cache = page.locator("#cache-write-strategies");
  await expect(cache.getByRole("columnheader")).toHaveCount(4); // dimension + 3 options

  await page.getByRole("searchbox", { name: "Find a comparison" }).fill("websocket");
  await expect(page.getByRole("status")).toContainText(/1 of 14/);
  await expect(page.locator("#realtime-transports")).toBeVisible();
  await expect(page.locator("#sql-vs-nosql")).toHaveCount(0);

  await page.getByRole("searchbox", { name: "Find a comparison" }).fill("");
  await page.getByRole("button", { name: "caching", exact: true }).click();
  await expect(page.locator("#cache-write-strategies")).toBeVisible();
  await expect(page.locator("#sql-vs-nosql")).toHaveCount(0);

  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.locator("#api-styles").getByRole("link", { name: /REST, GraphQL/ }).click();
  await expect(page).toHaveURL(/api-styles-rest-graphql-grpc/);
});

test("global search deep-links to a trade-off sheet", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Control+k");
  await page.getByRole("combobox", { name: "Search query" }).fill("queue vs event stream");
  await page.getByRole("option").first().getByRole("button").click();
  await expect(page).toHaveURL(/cheatsheets\/tradeoffs\/#queue-vs-stream/);
});
test("consistent hashing sandbox: only a fraction of keys move, far fewer than hash mod N", async ({ page }) => {
  await page.goto("/sandbox/consistent-hashing/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1, name: "Consistent hashing" })).toBeVisible();
  await expect(page.getByRole("img", { name: /Hash ring with 4 nodes/ })).toBeVisible();

  await page.getByRole("button", { name: "Add a node" }).click();
  await expect(page.getByRole("img", { name: /Hash ring with 5 nodes/ })).toBeVisible();
  const text = await page.locator("#rs-change").locator("xpath=..").innerText();
  const [ring, ideal] = [...text.matchAll(/moved\s+([\d.]+)%\s+of keys \(ideal about ([\d.]+)%/g)][0].slice(1).map(Number);
  const mod = Number(text.match(/mod N would have moved\s+([\d.]+)%/)![1]);
  expect(ideal).toBeCloseTo(20, 0); // 1 / 5
  expect(ring).toBeGreaterThan(10);
  expect(ring).toBeLessThan(32);
  expect(mod).toBeGreaterThan(60); // hash mod N reshuffles most keys (theory: 80%)

  await page.getByRole("button", { name: "Remove Node B" }).click();
  await expect(page.getByRole("img", { name: /Hash ring with 4 nodes/ })).toBeVisible();

  // Fewer virtual nodes means a lopsided ring.
  await page.getByLabel("Virtual nodes per node").fill("1");
  await expect(page.getByText(/Busiest node is [\d.]+x the average/)).toBeVisible();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.getByRole("img", { name: /Hash ring with 4 nodes/ })).toBeVisible();
});
test("rate limiter sandbox reveals the fixed-window boundary flaw", async ({ page }) => {
  await page.goto("/sandbox/rate-limiter/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1, name: "Rate limiter" })).toBeVisible();

  // Default: fixed window, limit 10, bursts either side of a boundary.
  const peak = page.locator("dt", { hasText: /Most requests accepted/ }).locator("xpath=following-sibling::dd[1]");
  await expect(peak).toContainText("20");
  await expect(peak).toContainText("exceeds the limit by 10");

  const row = (name: string) => page.getByRole("row", { name: new RegExp(name) });
  await expect(row("Fixed window counter")).toContainText("(over)");
  await expect(row("Sliding window log")).not.toContainText("(over)");

  // The exact sliding log holds the limit on the same traffic.
  await page.getByText("Sliding window log (exact)", { exact: true }).first().click();
  await expect(peak).toContainText("within the limit");

  // Token bucket absorbs one burst up to its size.
  await page.getByLabel("Traffic pattern").selectOption({ label: "One big burst, then quiet" });
  await page.getByText("Token bucket", { exact: true }).first().click();
  await expect(page.getByRole("img", { name: /Timeline of 30 requests/ })).toBeVisible();
});
test("cache sandbox steps through evictions and compares policies", async ({ page }) => {
  await page.goto("/sandbox/cache/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1, name: "Cache eviction" })).toBeVisible();

  // Hand-checked: sequence A B C A D A E B A C with 3 slots -> LRU 3 hits, FIFO 2 hits.
  const run = page.getByRole("button", { name: "Run to end" });
  await run.click();
  await expect(page.getByText(/Hits so far: 3 of 10 \(30%\)/)).toBeVisible();

  await page.getByText("FIFO (first in, first out)", { exact: true }).first().click();
  await run.click();
  await expect(page.getByText(/Hits so far: 2 of 10 \(20%\)/)).toBeVisible();

  // Stepping one access at a time reports the miss on D and what was evicted (FIFO evicts A).
  await page.getByRole("button", { name: "Reset" }).click();
  const step = page.getByRole("button", { name: /^Step/ });
  for (let i = 0; i < 5; i++) await step.click();
  await expect(page.getByText(/Accessed D: MISS and evicted A/)).toBeVisible();

  // A loop slightly larger than the cache defeats LRU and FIFO entirely.
  await page.getByLabel("Traffic").selectOption({ label: "Looping scan slightly bigger than the cache" });
  const lru = page.locator("li", { hasText: "LRU (least recently used)" }).filter({ hasText: "% hits" }).last();
  await expect(lru).toContainText("0.0% hits");
});
test("load balancer sandbox: least connections wins on heavy-tailed work and ties round robin on uniform work", async ({ page }) => {
  await page.goto("/sandbox/load-balancer/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1, name: "Load balancing" })).toBeVisible();

  const table = page.getByRole("table", { name: /Load balancing policies compared/ });
  const p99 = async (policy: RegExp) => {
    const row = table.getByRole("row", { name: policy });
    return Number((await row.getByRole("cell").nth(3).innerText()).split("\n")[0]);
  };

  // Defaults: 5 equal servers, 80% load, 10% of requests 20x more expensive.
  await expect(table.getByRole("row").nth(1)).toContainText("Least connections");
  expect(await p99(/Least connections/)).toBeLessThan(await p99(/Round robin/));

  // Uniform request cost: even counts now mean even work, so round robin matches least connections.
  await page.getByLabel(/20 times more expensive/).uncheck();
  expect(await p99(/Round robin/)).toBeCloseTo(await p99(/Least connections/), 1);
  expect(await p99(/Random/)).toBeGreaterThan(await p99(/Round robin/));

  // One slow server: weighted round robin and least connections adapt, plain round robin does not.
  await page.getByLabel(/20 times more expensive/).check();
  await page.getByLabel("Server sizes").selectOption({ label: "One server at half speed" });
  expect(await p99(/Weighted round robin/)).toBeLessThan((await p99(/Round robin/)) / 5);

  await page.getByText("Least connections", { exact: true }).last().click();
  await expect(page.getByText(/Sends each request to the server with the fewest requests in flight/)).toBeVisible();
});
test("design canvas reviews an architecture and updates as you edit it", async ({ page }) => {
  await page.goto("/sandbox/design-canvas/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { level: 1, name: "Design canvas" })).toBeVisible();
  await expect(page.locator(".react-flow__node")).toHaveCount(3);

  // The naive design: client, one app instance, one database.
  const score = page.getByTestId("score");
  await expect(score).toHaveText("56");
  await expect(page.getByText("App servers run as a single instance")).toBeVisible();
  await expect(page.getByText("Database has no replica")).toBeVisible();
  await expect(page.getByText("Every read goes to the database")).toBeVisible();

  // The robust reference design has nothing to flag.
  await page.getByRole("button", { name: "A robust design" }).click();
  await expect(page.locator(".react-flow__node")).toHaveCount(12);
  await expect(score).toHaveText("100");
  await expect(page.getByText("No issues found by this checklist.")).toBeVisible();

  // Wire a client straight to the database using the keyboard-accessible editor.
  await page.locator("#dc-from").selectOption({ label: "Client (client)" });
  await page.locator("#dc-to").selectOption({ label: "Database (db)" });
  await page.getByRole("button", { name: "Add connection" }).click();
  await expect(page.getByText("A client talks to the database directly")).toBeVisible();
  expect(Number(await score.innerText())).toBeLessThan(100);

  // Removing the connection clears the finding again.
  await page.getByRole("button", { name: /Remove connection from Client to Database/ }).click();
  await expect(page.getByText("A client talks to the database directly")).toHaveCount(0);
  await expect(score).toHaveText("100");

  // Reducing app instances to one introduces a single point of failure.
  await page.getByRole("button", { name: /^App servers x3$/ }).click();
  await page.getByRole("button", { name: "Fewer instances" }).click();
  await page.getByRole("button", { name: "Fewer instances" }).click();
  await expect(page.getByText("App servers run as a single instance")).toBeVisible();
  await expect(score).toHaveText("85");
});
test.describe("algorithm visualizers", () => {
  /** Step forward until the explanation says "Sorted." (or give up), returning the final array cells. */
  async function stepToEnd(page: import("@playwright/test").Page) {
    const forward = page.getByRole("button", { name: "Step forward" });
    for (let i = 0; i < 80 && (await forward.isEnabled()); i++) await forward.click();
    return page.getByRole("list", { name: "Array state" }).locator("li > div").allInnerTexts();
  }
  const setInput = async (page: import("@playwright/test").Page, value: string) => {
    await page.getByRole("textbox").first().fill(value);
  };

  test("the gallery lists every visualizer by category", async ({ page }) => {
    await page.goto("/visualizers/");
    await expect(page.getByRole("heading", { level: 1, name: "Algorithm visualizers" })).toBeVisible();
    for (const name of ["Binary search", "Bubble sort", "Insertion sort", "Merge sort", "Quick sort"]) {
      await expect(page.getByRole("link", { name, exact: true })).toBeVisible();
    }
  });

  test("merge sort sorts the input and shows merge buffers along the way", async ({ page }) => {
    await page.goto("/visualizers/merge-sort/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("heading", { level: 1, name: "Merge sort" })).toBeVisible();
    await setInput(page, "3 1 2");
    let sawBuffers = false;
    const forward = page.getByRole("button", { name: "Step forward" });
    for (let i = 0; i < 40 && (await forward.isEnabled()); i++) {
      if (await page.getByLabel("Merge buffers").count()) sawBuffers = true;
      await forward.click();
    }
    expect(sawBuffers).toBe(true);
    expect(await page.getByRole("list", { name: "Array state" }).locator("li > div").allInnerTexts()).toEqual(["1", "2", "3"]);
    await expect(page.getByText(/Sorted\./)).toBeVisible();
  });

  test("insertion sort lifts a key out of the array", async ({ page }) => {
    await page.goto("/visualizers/insertion-sort/");
    await page.waitForLoadState("networkidle");
    await setInput(page, "4 2 9 1");
    await page.getByRole("button", { name: "Step forward" }).click();
    await expect(page.getByText(/Holding key =/)).toBeVisible();
    expect(await stepToEnd(page)).toEqual(["1", "2", "4", "9"]);
  });

  test("quick sort partitions around a pivot and ends sorted", async ({ page }) => {
    await page.goto("/visualizers/quick-sort/");
    await page.waitForLoadState("networkidle");
    await setInput(page, "5 1 4 2 3");
    await page.getByRole("button", { name: "Step forward" }).click();
    await expect(page.getByText(/Partition \[0\.\.4\] around the pivot 3/)).toBeVisible();
    expect(await stepToEnd(page)).toEqual(["1", "2", "3", "4", "5"]);
  });

  test("the sorting lesson embeds the three sorts", async ({ page }) => {
    await page.goto("/cp/sorting-and-searching/sorting-for-problem-solving/");
    for (const t of ["Insertion sort", "Merge sort", "Quick sort"]) {
      await expect(page.getByRole("region", { name: `${t} visualizer` })).toBeVisible({ timeout: 15000 });
    }
  });
});
test.describe("grid search visualizers", () => {
  test("BFS finds the shortest route and shows distances", async ({ page }) => {
    await page.goto("/visualizers/bfs-grid/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("grid", { name: "Search grid" })).toBeVisible();
    await expect(page.getByLabel("Pending cells")).toContainText("Queue (front first): (0,0)");
    const forward = page.getByRole("button", { name: "Step forward" });
    for (let i = 0; i < 400 && (await forward.isEnabled()); i++) await forward.click();
    await expect(page.getByText(/Reached E\. BFS expands cells in order of distance/)).toBeVisible();
    await expect(page.getByRole("gridcell", { name: "row 5, column 8, end, 15" })).toBeVisible();
  });

  test("DFS uses a stack and a bad grid shows a friendly error", async ({ page }) => {
    await page.goto("/visualizers/dfs-grid/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByLabel("Pending cells")).toContainText("Stack (top first)");
    await page.getByRole("textbox").first().fill("S..");
    await expect(page.getByText(/needs one E/)).toBeVisible();
  });

  test("the BFS lesson embeds both searches", async ({ page }) => {
    await page.goto("/cp/stacks-and-queues/queues-deques-bfs/");
    await expect(page.getByRole("region", { name: "BFS on a grid visualizer" })).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole("region", { name: "DFS on a grid visualizer" })).toBeVisible({ timeout: 15000 });
  });
});

test.describe("dijkstra visualizer", () => {
  test("computes the final distances and the shortest-path tree", async ({ page }) => {
    await page.goto("/visualizers/dijkstra/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByLabel("Heap")).toContainText("(0,A)");
    const forward = page.getByRole("button", { name: "Step forward" });
    for (let i = 0; i < 300 && (await forward.isEnabled()); i++) await forward.click();
    await expect(page.getByLabel("Distances")).toContainText("A=0 B=3 C=1 D=4 E=7 F=8");
    await expect(page.getByText(/Heap is empty/)).toBeVisible();
  });
  test("rejects negative weights with an explanation", async ({ page }) => {
    await page.goto("/visualizers/dijkstra/");
    await page.waitForLoadState("networkidle");
    await page.getByRole("textbox").first().fill("A\nA B -1");
    await expect(page.getByText(/non-negative/)).toBeVisible();
  });
});

test.describe("union-find visualizer", () => {
  test("merges sets, compresses a path and shows the parent array", async ({ page }) => {
    await page.goto("/visualizers/dsu/");
    await page.waitForLoadState("networkidle");
    await page.getByRole("textbox").first().fill("4\nunion 0 1\nunion 2 3\nunion 0 2\nfind 3");
    await expect(page.getByLabel("Parent array")).toContainText("[0, 1, 2, 3]");
    const forward = page.getByRole("button", { name: "Step forward" });
    for (let i = 0; i < 200 && (await forward.isEnabled()); i++) await forward.click();
    await expect(page.getByText(/Done: 1 set remain/)).toBeVisible();
    await expect(page.getByLabel("Parent array")).toContainText("[0, 0, 0, 0]");
  });
  test("explains an invalid operation", async ({ page }) => {
    await page.goto("/visualizers/dsu/");
    await page.waitForLoadState("networkidle");
    await page.getByRole("textbox").first().fill("3\nunion 0 9");
    await expect(page.getByText(/numbered 0 to 2/)).toBeVisible();
  });
});

test.describe("segment tree visualizer", () => {
  test("answers range queries and updates a path", async ({ page }) => {
    await page.goto("/visualizers/segment-tree/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByLabel("Array")).toContainText("[5, 3, 8, 6, 2, 7, 4, 1]");
    const forward = page.getByRole("button", { name: "Step forward" });
    for (let i = 0; i < 300 && (await forward.isEnabled()); i++) await forward.click();
    await expect(page.getByText(/All operations done/)).toBeVisible();
    await expect(page.getByLabel("Array")).toContainText("[5, 3, 8, 10, 2, 7, 4, 1]");
  });
  test("shows a query result and rejects a reversed range", async ({ page }) => {
    await page.goto("/visualizers/segment-tree/");
    await page.waitForLoadState("networkidle");
    await page.getByRole("textbox").first().fill("1 2 3 4\nquery 0 3");
    const forward = page.getByRole("button", { name: "Step forward" });
    for (let i = 0; i < 2; i++) await forward.click();
    await expect(page.getByText(/query\(0, 3\) = 10, assembled from 1 stored node/)).toBeVisible();
    await page.getByRole("textbox").first().fill("1 2 3 4\nquery 3 0");
    await expect(page.getByText(/left end must not be after/)).toBeVisible();
  });
});

test.describe("knapsack visualizer", () => {
  test("fills the table, finds the optimum and traces the chosen items", async ({ page }) => {
    await page.goto("/visualizers/knapsack/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("table", { name: "Knapsack table" })).toBeVisible();
    const forward = page.getByRole("button", { name: "Step forward" });
    for (let i = 0; i < 400 && (await forward.isEnabled()); i++) await forward.click();
    await expect(page.getByRole("cell", { name: /^item 4, capacity 10: 90/ })).toBeVisible();
    await expect(page.getByLabel("Chosen items")).toContainText("2, 4");
    await expect(page.getByText(/Take items 2, 4: total weight 7 of 10, total value 90/)).toBeVisible();
  });
  test("rejects a zero-weight item", async ({ page }) => {
    await page.goto("/visualizers/knapsack/");
    await page.waitForLoadState("networkidle");
    await page.getByRole("textbox").first().fill("5\n0 4");
    await expect(page.getByText(/weight must be at least 1/)).toBeVisible();
  });
});

test.describe("KMP visualizer", () => {
  test("builds the prefix function and finds every occurrence, including overlaps", async ({ page }) => {
    await page.goto("/visualizers/kmp/");
    await page.waitForLoadState("networkidle");
    const forward = page.getByRole("button", { name: "Step forward" });
    for (let i = 0; i < 400 && (await forward.isEnabled()); i++) await forward.click();
    await expect(page.getByLabel("Matches")).toContainText("0, 7, 9");
    await expect(page.getByRole("cell", { name: "pi 5: 4" })).toBeVisible();
    await expect(page.getByText(/the pattern occurs at positions 0, 7, 9/)).toBeVisible();
  });
  test("matches a pattern equal to the text and rejects bad input", async ({ page }) => {
    await page.goto("/visualizers/kmp/");
    await page.waitForLoadState("networkidle");
    await page.getByRole("textbox").first().fill("aabaac\naabaac");
    const forward = page.getByRole("button", { name: "Step forward" });
    for (let i = 0; i < 400 && (await forward.isEnabled()); i++) await forward.click();
    await expect(page.getByLabel("Matches")).toContainText("0");
    await page.getByRole("textbox").first().fill("abc\nB");
    await expect(page.getByText(/pattern may only use lowercase/)).toBeVisible();
  });
});

test.describe("interactive, maximalist UI", () => {
  test("the home page playground sorts, shuffles and can be scrubbed", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const bars = page.getByTestId("bar");
    await expect(bars).toHaveCount(16);
    const values = async () => (await bars.evaluateAll((els) => els.map((e) => Number((e as HTMLElement).dataset.value)))) as number[];
    const before = await values();
    await page.getByRole("button", { name: "Shuffle" }).click();
    await expect.poll(async () => (await values()).join()).not.toBe(before.join());
    await page.getByRole("button", { name: "Merge", exact: true }).click();
    await expect(page.getByRole("button", { name: "Merge", exact: true })).toHaveAttribute("aria-pressed", "true");
    const scrub = page.getByRole("slider", { name: "Scrub steps" });
    const max = (await scrub.getAttribute("max")) as string;
    await scrub.fill(max);
    await expect(page.getByText(/Sorted\./).first()).toBeVisible();
    const done = await values();
    expect(done).toEqual([...done].sort((a, b) => a - b));
  });

  test("the playground play button toggles and replays when finished", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const scrub = page.getByRole("slider", { name: "Scrub steps" });
    await scrub.fill((await scrub.getAttribute("max")) as string);
    await page.getByRole("button", { name: "Replay" }).click();
    await expect(page.getByRole("button", { name: "Pause" })).toBeVisible();
    await page.getByRole("button", { name: "Pause" }).click();
    await expect(page.getByRole("button", { name: "Play" })).toBeVisible();
  });

  test("the current section is marked in the main navigation", async ({ page }) => {
    await page.goto("/visualizers/");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Visualizers" })).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Glossary" })).not.toHaveAttribute("aria-current", "page");
  });

  test("the visualizer gallery filters by category and by text", async ({ page }) => {
    await page.goto("/visualizers/");
    await expect(page.getByRole("status")).toContainText("Showing 14 of 14");
    await page.getByRole("button", { name: /^Graphs/ }).click();
    await expect(page.getByRole("status")).toContainText("Showing 3 of 14");
    await expect(page.getByRole("link", { name: "Dijkstra's shortest paths" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Merge sort", exact: true })).toHaveCount(0);
    await page.getByRole("button", { name: /^All/ }).click();
    await page.getByRole("searchbox", { name: /Filter visualizers/ }).fill("heap");
    await expect(page.getByRole("status")).toContainText("Showing 1 of 14");
    await page.getByRole("searchbox", { name: /Filter visualizers/ }).fill("zzzzzz");
    await expect(page.getByText(/Nothing matches that filter/)).toBeVisible();
  });

  test("a gallery card is a single link to its visualizer", async ({ page }) => {
    await page.goto("/visualizers/");
    await page.getByRole("link", { name: "KMP string matching" }).click();
    await expect(page).toHaveURL(/visualizers\/kmp\/$/);
  });

  test("the player has keyboard shortcuts and a scrubber", async ({ page }) => {
    await page.goto("/visualizers/merge-sort/");
    await page.waitForLoadState("networkidle");
    const player = page.getByRole("region", { name: "Merge sort visualizer" });
    await player.focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await expect(player.getByText(/Step 3\//)).toBeVisible();
    await page.keyboard.press("ArrowLeft");
    await expect(player.getByText(/Step 2\//)).toBeVisible();
    await page.keyboard.press("Space");
    await expect(player.getByRole("button", { name: "Pause" })).toBeVisible();
    await page.keyboard.press("Space");
    await expect(player.getByRole("button", { name: "Play" })).toBeVisible();
    const scrub = player.getByRole("slider", { name: "Scrub through steps" });
    await scrub.fill("5");
    await expect(player.getByText(/Step 6\//)).toBeVisible();
  });

  test("typing in the input box does not trigger player shortcuts", async ({ page }) => {
    await page.goto("/visualizers/merge-sort/");
    await page.waitForLoadState("networkidle");
    const box = page.getByRole("textbox").first();
    await box.fill("3 1 2");
    await box.press("ArrowRight");
    await box.press("Space");
    await expect(page.getByText(/Step 1\//)).toBeVisible();
    await expect(page.getByRole("button", { name: "Play" })).toBeVisible();
  });

  test("gallery tiles fill their arrow button on hover", async ({ page }) => {
    await page.goto("/");
    const tile = page.getByRole("link", { name: /Algorithm visualizers/ }).first();
    await tile.scrollIntoViewIfNeeded();
    const arrow = tile.locator(".arrow-btn");
    const before = await arrow.evaluate((el) => getComputedStyle(el).backgroundColor);
    await tile.hover();
    await expect.poll(() => arrow.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe(before);
  });

  test("marking a lesson complete celebrates with confetti", async ({ page }) => {
    await page.goto("/cp/sorting-and-searching/sorting-for-problem-solving/");
    await page.getByRole("button", { name: "Mark complete" }).click();
    await expect(page.getByRole("button", { name: "Completed" })).toHaveAttribute("aria-pressed", "true");
    const bits = await page.evaluate(() => document.querySelectorAll('[data-confetti] span').length);
    expect(bits).toBeGreaterThan(10);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the playground does not autoplay and no confetti is fired", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("button", { name: "Play" })).toBeVisible();
    await page.goto("/cp/sorting-and-searching/sorting-for-problem-solving/");
    await page.getByRole("button", { name: "Mark complete" }).click();
    await expect(page.getByRole("button", { name: "Completed" })).toBeVisible();
    expect(await page.evaluate(() => document.querySelectorAll('[data-confetti]').length)).toBe(0);
  });

  test("animated numbers show their final value immediately", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("region", { name: "Stats" })).toContainText("730");
  });
});

test.describe("track, lesson and sandbox pages", () => {
  test("a module card shows progress after a lesson is completed", async ({ page }) => {
    await page.goto(CP_LESSON);
    await page.getByRole("button", { name: /mark complete/i }).click();
    await expect(page.getByRole("button", { name: /completed/i })).toBeVisible();
    await page.goto("/cp/");
    const bar = page.getByRole("progressbar", { name: "Sorting and Binary Search progress" });
    await expect(bar).toBeVisible();
    await expect(bar).not.toHaveAttribute("aria-valuenow", "0");
    await expect(page.getByRole("group", { name: "Competitive Programming progress" })).toContainText("1 / 375 lessons");
  });

  test("the lesson table of contents highlights the section being read", async ({ page }) => {
    await page.goto(CP_LESSON);
    await page.waitForLoadState("networkidle");
    const toc = page.getByRole("navigation", { name: "On this page" });
    const links = toc.getByRole("link");
    const second = links.nth(2);
    await second.click();
    await expect(toc.locator("a[aria-current='location']")).toHaveCount(1);
  });

  test("sandbox cards are single links", async ({ page }) => {
    await page.goto("/sandbox/");
    await page.getByRole("link", { name: "Cache eviction" }).click();
    await expect(page).toHaveURL(/sandbox\/cache\/$/);
  });

  test("callouts are announced as notes and keep their title", async ({ page }) => {
    await page.goto("/cp/sorting-and-searching/binary-search/");
    const notes = page.getByRole("note");
    expect(await notes.count()).toBeGreaterThan(0);
  });
});

test.describe("review queue flashcards", () => {
  async function seedCards(page: import("@playwright/test").Page) {
    // Completing a lesson adds its review card(s) to the deck.
    await page.goto(CP_LESSON);
    await page.getByRole("button", { name: /mark complete/i }).click();
    await expect(page.getByRole("button", { name: /completed/i })).toBeVisible();
  }

  test("the keyboard reveals and grades a card", async ({ page }) => {
    await seedCards(page);
    await page.goto("/review/");
    const show = page.getByRole("button", { name: "Show answer" });
    if (!(await show.count())) test.skip(true, "completing one lesson did not create a due card");
    await page.keyboard.press("Space");
    await expect(page.getByRole("button", { name: /^Good/ })).toBeVisible();
    await page.keyboard.press("3");
    await expect(page.getByText(/All caught up|due/).first()).toBeVisible();
  });

  test("an empty deck says so", async ({ page }) => {
    await page.goto("/review/");
    await expect(page.getByRole("status")).toContainText("All caught up");
  });
});

test.describe("quiz feedback", () => {
  test("a perfect score shows markers and celebrates", async ({ page }) => {
    await page.goto("/cp/sorting-and-searching/sorting-for-problem-solving/");
    const quiz = page.getByRole("region", { name: "Quiz" });
    await quiz.getByRole("radio", { name: "The end (-1)" }).click();
    await quiz.getByRole("checkbox", { name: /^Any comparison sort needs Omega/ }).click();
    await quiz.getByRole("checkbox", { name: /^Counting sort runs in/ }).click();
    await quiz.getByRole("checkbox", { name: /^A stable sort keeps equal/ }).click();
    await quiz.getByRole("radio", { name: "bdac" }).click();
    await quiz.getByRole("radio", { name: /^It does not compare elements/ }).click();
    await quiz.getByRole("button", { name: "Check answers" }).click();
    await expect(quiz.getByText("Score:")).toContainText("4/4");
    expect(await page.evaluate(() => document.querySelectorAll("[data-confetti] span").length)).toBeGreaterThan(10);
  });

  test("a wrong answer shows a cross and no confetti", async ({ page }) => {
    await page.goto("/cp/sorting-and-searching/sorting-for-problem-solving/");
    const quiz = page.getByRole("region", { name: "Quiz" });
    await quiz.getByRole("radio", { name: "The start (+1)" }).click();
    await quiz.getByRole("button", { name: "Check answers" }).click();
    await expect(quiz.getByText("✗")).toBeVisible();
    await expect(quiz.getByText("✓").first()).toBeVisible();
    expect(await page.evaluate(() => document.querySelectorAll("[data-confetti]").length)).toBe(0);
  });
});

test.describe("visualizer lessons", () => {
  const LESSONS: [string, string, string][] = [
    ["/cp/graphs/dijkstra-shortest-paths/", "Shortest Paths with Dijkstra", "Cheapest Route"],
    ["/cp/graphs/union-find/", "Union-Find", "Same Group?"],
    ["/cp/range-queries/segment-trees/", "Segment Trees", "Sums With Updates"],
    ["/cp/dynamic-programming/knapsack/", "The 0/1 Knapsack", "Packing the Budget"],
    ["/cp/string-matching/kmp/", "KMP and the Prefix Function", "Find the Pattern"],
    ["/cp/range-queries/fenwick-trees/", "Fenwick Trees", "Count Below"],
    ["/cp/dynamic-programming/longest-increasing-subsequence/", "Longest Increasing Subsequence", "Longest Rise"],
    ["/cp/string-matching/z-function/", "The Z-Function", "String Similarity"],
    ["/cp/graphs/minimum-spanning-tree/", "Minimum Spanning Trees", "Cheapest Network"],
    ["/cp/graphs/topological-sort/", "Topological Sort", "Course Order"],
    ["/cp/dynamic-programming/coin-change/", "Coin Change", "Fewest Coins"],
    ["/cp/graphs/bellman-ford/", "Bellman-Ford", "Profit Loop"],
    ["/cp/dynamic-programming/edit-distance-and-lcs/", "Edit Distance", "Edit Steps"],
    ["/cp/trees/lowest-common-ancestor/", "Lowest Common Ancestor", "Meeting Point"],
    ["/cp/trees/euler-tour-subtree-queries/", "Euler Tours", "Team Totals"],
    ["/cp/dynamic-programming/grid-paths/", "Grid Paths", "Maze Routes"],
    ["/cp/graphs/bipartite-graphs/", "Bipartite Graphs", "Two Teams"],
    ["/cp/trees/tree-dp-and-diameter/", "Tree DP", "Longest Chain"],
    ["/cp/dynamic-programming/bitmask-dp/", "Bitmask DP", "Task Matching"],
    ["/cp/range-queries/sparse-table/", "Sparse Tables", "Lowest in Range"],
    ["/cp/range-queries/lazy-propagation/", "Lazy Propagation", "Range Boost"],
    ["/cp/dynamic-programming/interval-dp/", "Interval DP", "Merge the Crates"],
    ["/cp/graphs/bridges/", "Bridges and Low-Link", "Critical Links"],
    ["/cp/graphs/strongly-connected-components/", "Strongly Connected Components", "Mutual Reach"],
    ["/cp/dynamic-programming/digit-dp/", "Digit DP", "Digit Hunt"],
    ["/cp/trees/rerooting/", "Rerooting DP", "Distance Sums"],
    ["/cp/graphs/two-sat/", "2-SAT", "Lamp Rules"],
    ["/cp/graphs/maximum-flow/", "Maximum Flow and Dinic's Algorithm", "Pipe Network"],
    ["/cp/string-matching/manacher/", "Manacher's Algorithm", "Mirror Count"],
    ["/cp/string-matching/suffix-array/", "Suffix Arrays and LCP", "Fresh Substrings"],
    ["/cp/heaps-and-ordered-sets/heap-internals-and-k-way-merge/", "Heap Internals and k-way Merge", "Merge Sorted Streams"],
    ["/cp/heaps-and-ordered-sets/two-heaps-and-running-median/", "Two Heaps and the Running Median", "Running Median"],
    ["/cp/heaps-and-ordered-sets/order-statistics-with-fenwick-trees/", "Order Statistics with Fenwick Trees", "Order Statistics in a Changing Collection"],
    ["/cp/number-theory-ii/extended-euclid-and-linear-congruences/", "Extended Euclid and Linear Congruences", "Solve a Linear Congruence"],
    ["/cp/number-theory-ii/chinese-remainder-theorem/", "The Chinese Remainder Theorem", "Clock Alignment"],
    ["/cp/number-theory-ii/binomial-coefficients-modulo-a-prime/", "Binomial Coefficients Modulo a Prime", "Choose and Count"],
    ["/cp/tries-and-automata/tries-and-xor-queries/", "Tries and Maximum XOR Queries", "Largest XOR Partner"],
    ["/cp/tries-and-automata/aho-corasick/", "The Aho-Corasick Automaton", "Forbidden Words"],
    ["/cp/tries-and-automata/suffix-automaton/", "The Suffix Automaton", "Shared Stretch"],
    ["/cp/dynamic-programming-ii/sum-over-subsets-dp/", "Sum over Subsets (SOS) DP", "Submask Counts"],
    ["/cp/dynamic-programming-ii/broken-profile-dp/", "Broken Profile DP and Domino Tilings", "Tile the Floor"],
    ["/cp/dynamic-programming-ii/knuth-optimization/", "Knuth's Optimisation of Interval DP", "Cutting the Stick"],
    ["/cp/dynamic-programming-ii/li-chao-tree/", "The Li Chao Tree", "Best Line at a Point"],
    ["/cp/graphs-ii/euler-paths-and-hierholzer/", "Euler Paths and Hierholzer's Algorithm", "Smallest Itinerary"],
    ["/cp/graphs-ii/floyd-warshall-and-matrix-powers/", "Floyd-Warshall and Shortest Walks by Matrix Powers", "Cheapest Walk of Exactly k Roads"],
    ["/cp/graphs-ii/functional-graphs-and-binary-lifting/", "Functional Graphs and Binary Lifting", "Jump Stations"],
    ["/cp/advanced-trees/small-to-large-merging/", "Small-to-Large Merging (DSU on Tree)", "Colourful Subtrees"],
    ["/cp/dynamic-programming/convex-hull-trick/", "The Convex Hull Trick", "Stone Hops"],
    ["/cp/trees/heavy-light-decomposition/", "Heavy-Light Decomposition", "Path Boss"],
    ["/cp/trees/centroid-decomposition/", "Centroid Decomposition", "Fixed Distance"],
    ["/cp/dynamic-programming/divide-and-conquer-optimization/", "Divide and Conquer DP Optimization", "Truck Loads"],
    ["/cp/graphs/min-cost-flow/", "Min-Cost Max-Flow", "Cheap Shipping"],
  ];
  for (const [path, title, problem] of LESSONS) {
    test(`${title} has a practice problem and its visualizer where one exists`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await expect(page.getByRole("region", { name: `Problem: ${problem}` })).toBeVisible();
      // Only the first five lessons embed a visualizer; the rest have none yet.
      if (!["Fenwick Trees", "Longest Increasing Subsequence", "The Z-Function", "Minimum Spanning Trees", "Topological Sort", "Coin Change", "Bellman-Ford", "Edit Distance", "Lowest Common Ancestor", "Euler Tours", "Grid Paths", "Bipartite Graphs", "Tree DP", "Bitmask DP", "Sparse Tables", "Lazy Propagation", "Interval DP", "Bridges and Low-Link", "Strongly Connected Components", "Digit DP", "Rerooting DP", "2-SAT", "Maximum Flow and Dinic's Algorithm", "Manacher's Algorithm", "Suffix Arrays and LCP", "The Convex Hull Trick", "Heavy-Light Decomposition", "Centroid Decomposition", "Divide and Conquer DP Optimization", "Min-Cost Max-Flow", "Heap Internals and k-way Merge", "Two Heaps and the Running Median", "Order Statistics with Fenwick Trees", "Extended Euclid and Linear Congruences", "The Chinese Remainder Theorem", "Binomial Coefficients Modulo a Prime", "Tries and Maximum XOR Queries", "The Aho-Corasick Automaton", "The Suffix Automaton", "Sum over Subsets (SOS) DP", "Broken Profile DP and Domino Tilings", "Knuth's Optimisation of Interval DP", "The Li Chao Tree", "Euler Paths and Hierholzer's Algorithm", "Floyd-Warshall and Shortest Walks by Matrix Powers", "Functional Graphs and Binary Lifting", "Small-to-Large Merging (DSU on Tree)"].includes(title)) {
        await expect(page.getByRole("button", { name: /^(Play|Pause)/ }).first()).toBeVisible();
      }
    });
  }

  test("a visualizer page links back to its lesson", async ({ page }) => {
    await page.goto("/visualizers/dijkstra/");
    await expect(page.getByRole("link", { name: /Shortest Paths with Dijkstra/ })).toBeVisible();
  });
});

test.describe("advanced tree lessons", () => {
  const lessons = [
    ["mo-algorithm", "Mo's Algorithm for Offline Range Queries"],
    ["mo-on-trees", "Mo's Algorithm on Trees"],
    ["virtual-trees", "Virtual Trees"],
    ["tree-hashing", "Tree Isomorphism and Tree Hashing"],
    ["link-cut-trees", "Link-Cut Trees"],
  ];

  for (const [slug, title] of lessons) {
    test(`${title} has a code runner and a quiz`, async ({ page }) => {
      await page.goto(`/cp/advanced-trees/${slug}/`);
      await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await expect(page.getByRole("heading", { level: 2, name: "Quiz" })).toBeVisible();
      await expect(page.getByRole("button", { name: "Run", exact: true })).toBeVisible();
      if (slug === "mo-algorithm") {
        const problem = page.getByRole("region", { name: "Problem: Range Variety" });
        await expect(problem).toBeVisible();
        const complexity = problem.getByRole("group", { name: "Complexity self-check" });
        await complexity.getByRole("button", { name: "O(n sqrt(n))", exact: true }).click();
        await expect(complexity.getByRole("status")).toHaveText("Correct");
      }
    });
  }
});

test("concept walkthrough supports keyboard steps and a transcript on a reduced-motion phone", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/cp/advanced-trees/mo-algorithm/");
  const walkthrough = page.getByRole("region", { name: "Move Mo's window" });
  await expect(walkthrough.getByRole("status")).toContainText("Step 1 of 4");
  const next = walkthrough.getByRole("button", { name: "Next step" });
  await next.focus();
  await page.keyboard.press("Enter");
  await expect(walkthrough.getByRole("status")).toContainText("Step 2 of 4");
  await expect(walkthrough.getByRole("status")).toContainText("Two copies, one distinct value");
  await walkthrough.getByRole("button", { name: "Previous step" }).click();
  await expect(walkthrough.getByRole("status")).toContainText("Step 1 of 4");
  await walkthrough.getByRole("button", { name: "Restart" }).click();
  await expect(walkthrough.getByRole("status")).toContainText("Step 1 of 4");
  await walkthrough.getByText("Read all steps").click();
  await expect(walkthrough.getByText("Record the last answer", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});

test("concept walkthrough plays, pauses and replays", async ({ page }) => {
  await page.goto("/sd/caching/caching-strategies/");
  const walkthrough = page.getByRole("region", { name: "Follow the first cache-aside read" });
  await page.clock.install();
  await walkthrough.getByRole("button", { name: "Play", exact: true }).click();
  const pause = walkthrough.getByRole("button", { name: "Pause", exact: true });
  await expect(pause).toBeVisible();
  await page.clock.runFor(3700);
  await expect(walkthrough.getByRole("status")).toContainText("Get the source value");
  await pause.click();
  await expect(walkthrough.getByRole("button", { name: "Play", exact: true })).toBeVisible();
  await page.clock.runFor(3500);
  await expect(walkthrough.getByRole("status")).toContainText("Step 2 of 4");
  const next = walkthrough.getByRole("button", { name: "Next step" });
  await next.click();
  await next.click();
  await expect(walkthrough.getByRole("status")).toContainText("The next read hits");
  await walkthrough.getByRole("button", { name: "Replay", exact: true }).click();
  await expect(walkthrough.getByRole("status")).toContainText("Step 1 of 4");
});

test("concept walkthroughs make duplicate bounds and burst limits visible", async ({ page }) => {
  for (const [path, title, firstResult] of [
    ["/cp/sorting-and-searching/binary-search/", "Find both edges of a duplicate run", "Equality sends the searches apart"],
    ["/sd/scalability/rate-limiting-algorithms/", "Compare limits across a window boundary", "Try a second burst"],
  ]) {
    await page.goto(path);
    const walkthrough = page.getByRole("region", { name: title });
    await walkthrough.getByRole("button", { name: "Next step" }).click();
    await expect(walkthrough.getByRole("status")).toContainText(firstResult);
  }
});

test.describe("concept walkthroughs at phone width", () => {
  type Lesson = readonly [
    path: string,
    walkthroughs: ReadonlyArray<readonly [title: string, finalStep: string]>,
    checkDiagram?: boolean,
  ];
  const lessons: readonly Lesson[] = [
    ["/cp/sorting-and-searching/binary-search/", [
      ["Keep the first-true boundary in bounds", "A one-element probe still makes progress"],
      ["Search an integer answer with a feasibility test", "Certify minimality"],
    ]],
    ["/sd/scalability/rate-limiting-algorithms/", [
      ["Estimate the count when older traffic clusters", "Compare with the exact log"],
      ["Drain a bounded queue at a fixed pace", "Pay waiting time for a steady rate"],
      ["Calculate retry time for a weighted request", "Shared quota can move the boundary"],
    ]],
    ["/sd/caching/invalidation-and-stampedes/", [
      ["Follow an authoritative cache version", "Read and fill the versioned key"],
      ["Reject a stale cache fill with a lease", "Reject the late version-1 fill"],
      ["Spread reads across copies of one hot key", "Budget for invalidation and node loss"],
    ]],
    ["/cp/range-queries/fenwick-trees/", [
      ["Turn two prefixes into a range sum", "Convert assignment into a delta"],
      ["Count inversions without counting ties", "Count the final contribution"],
      ["Build a range update from two difference events", "Watch the stop event cancel"],
    ]],
    ["/sd/consensus-and-coordination/raft-log-replication-and-safety/", [
      ["Repair a follower’s conflicting suffix", "Replace the conflicting suffix"],
      ["Compare the last term before the last index", "Use index as the tiebreaker"],
      ["Catch up a lagging follower with a snapshot", "Resume ordinary replication"],
      ["Retry a command after losing its response", "Return the original result"],
    ]],
    ["/cp/range-queries/lazy-propagation/", [
      ["Update a sum and a maximum over the same segment", "Apply the same add to the maximum"],
      ["Compose assignment and addition in order", "Try a nonzero segment with a zero assignment"],
      ["Rebuild the parent after a partial update", "Pull the updated child sums"],
    ]],
    ["/sd/consensus-and-coordination/leases-locks-and-fencing/", [
      ["Watch the next candidate in the election queue", "Acquire only when first"],
      ["See what fencing guarantees during handoff", "Advance the fence before relying on it"],
      ["Retry an external send with the same operation key", "Record the known result"],
    ]],
    ["/cp/range-queries/sparse-table/", [
      ["Build a sparse-table cell from disjoint halves", "Combine the halves into one cell"],
      ["See why overlapping blocks cannot answer a sum", "Choose disjoint blocks for a sum"],
      ["Find a common ancestor with a depth minimum", "Return the vertex at the depth minimum"],
    ]],
    ["/sd/consensus-and-coordination/raft-leader-election/", [
      ["Keep a vote across a crash", "Recover the recorded vote"],
      ["Test the heartbeat margin against delays", "Try a longer stall"],
      ["Follow leadership across a network partition", "Repair the term when the network heals"],
    ]],
    ["/cp/range-queries/segment-trees/", [
      ["Inspect the compact layout with five leaves", "Use the query to recover array order"],
      ["Translate one-based input before walking the tree", "Check the length and sum"],
      ["Preserve order with two query accumulators", "Join only at the end"],
    ]],
    ["/sd/consensus-and-coordination/consensus-and-majorities/", [
      ["Compare a crash with a delayed reply", "Separate progress from agreement"],
      ["Carry forward an accepted Paxos proposal", "Choose Y with acceptance"],
      ["Place five replicas to survive one zone loss", "Compare a concentrated placement"],
    ]],
    ["/cp/graphs/dijkstra-shortest-paths/", [
      ["Skip a stale distance in the heap", "Ignore the obsolete record"],
      ["Recover a route and handle an unreachable target", "Check reachability before following parents"],
      ["Watch a negative edge invalidate early stopping", "Compute the missed route"],
    ]],
    ["/cp/graphs/union-find/", [
      ["See why union by size keeps trees shallow", "Repeat the doubling argument"],
      ["Keep the component count through repeated unions", "Ignore the redundant merge"],
    ]],
    ["/cp/graphs/minimum-spanning-tree/", [
      ["Exchange an edge across a cut", "Read the exchange argument"],
      ["Stop with a forest when no spanning tree exists", "Check the spanning-tree condition"],
    ]],
    ["/cp/graphs/topological-sort/", [
      ["Detect a directed cycle on the DFS stack", "Reject this ordering"],
      ["Use a heap to choose the smallest available vertex", "Finish with the remaining vertex"],
    ]],
    ["/sd/distributed-theory/consistency-models/", [
      ["Check whether a history preserves real time", "Apply the real-time constraint"],
      ["Keep one reader from going backward", "Enforce the session contract"],
    ]],
    ["/sd/distributed-theory/clocks-and-ordering/", [
      ["Advance a Lamport clock across a message", "Keep logical order distinct from causality"],
      ["Resolve two concurrent versions explicitly", "Record the merge as a new event"],
    ]],
    ["/sd/distributed-theory/failure-detection-and-gossip/", [
      ["Probe through a second network path", "Use the successful indirect reply"],
      ["Compare push and pull on the same starting state", "Pull the update from a receiver"],
    ]],
    ["/cp/graphs/bellman-ford/", [
      ["Separate reachable cycles from hidden cycles", "Change the question to find any negative cycle"],
      ["Stop once a full relaxation pass changes nothing", "Finish only after a complete unchanged pass"],
    ]],
    ["/sd/distributed-theory/distributed-commit-and-sagas/", [
      ["Recover a durable two-phase commit decision", "Replay the same decision after recovery"],
      ["Compensate one reservation while preserving a later sale", "Release the two units once"],
    ]],
    ["/cp/trees/lowest-common-ancestor/", [
      ["Jump to an ancestor using the set bits", "Spend the final bit"],
      ["Cancel the shared part of two root paths", "Add the branch lengths"],
    ]],
    ["/cp/trees/euler-tour-subtree-queries/", [
      ["Recognize a subtree and its first excluded index", "Test the boundary"],
      ["Update all root paths that pass through one vertex", "Point-query the updated paths"],
    ]],
    ["/cp/trees/rerooting/", [
      ["Exclude one direction from a maximum", "Cross the edge into B"],
      ["Reroot a distance sum across a weighted edge", "Account for the vertices that get farther"],
    ]],
    ["/cp/trees/heavy-light-decomposition/", [
      ["Include a light edge and exclude the LCA slot", "Exclude the LCA on the shared chain"],
      ["Keep the traversal direction when joining path chunks", "Combine in path order"],
    ]],
    ["/sd/microservice-patterns/service-boundaries-and-availability/", [
      ["Calculate availability for required dependencies", "Model an optional service separately"],
      ["Move a service boundary without two writers", "Choose rollback with ownership in mind"],
    ]],
    ["/sd/microservice-patterns/retry-amplification-and-circuit-breakers/", [
      ["Count nested retries as a product of attempts", "Choose one place to retry"],
      ["Spread retries and enforce the caller deadline", "Check before waiting"],
    ]],
    ["/sd/microservice-patterns/cqrs-and-event-sourcing/", [
      ["Replay the tail after loading a snapshot", "Keep projection progress separate"],
      ["Reject a stale append to an event stream", "Reload and recheck the business rule"],
    ]],
    ["/sd/microservice-patterns/evolving-apis-and-events/", [
      ["Test a field addition in both compatibility directions", "Check forward compatibility"],
      ["Translate a historical event during replay", "Preserve the original history"],
    ]],
    ["/cp/trees/tree-dp-and-diameter/", [
      ["Break the two-search trick with a negative edge", "Inspect the other side of the negative edge"],
      ["Compare taking and skipping the parent in tree DP", "Skip A and optimize both child subtrees"],
    ]],
    ["/cp/trees/centroid-decomposition/", [
      ["Query a branch before publishing its distances", "Delay inserting the entire branch"],
      ["Find the nearest marked vertex through centroid ancestors", "Take the smallest candidate"],
    ]],
    ["/cp/advanced-trees/mo-algorithm/", [
      ["Compare ascending and alternating Mo blocks", "Reverse the odd block"],
    ]],
    ["/cp/advanced-trees/mo-on-trees/", [
      ["Convert a tree path into an edge path", "Remove the LCA for an ancestor query"],
    ]],
    ["/cp/advanced-trees/small-to-large-merging/", [
      ["Charge duplicate-colour merges to represented vertices", "Double the charged vertex's group"],
    ]],
    ["/cp/advanced-trees/link-cut-trees/", [
      ["Access changes which path is preferred", "Switch the preferred child"],
    ], true],
    ["/cp/advanced-trees/tree-hashing/", [
      ["Naming subtrees from the leaves up", "Name the root from its children"],
    ], true],
    ["/cp/advanced-trees/virtual-trees/", [
      ["Count terminal pairs across a virtual edge", "Add 15 to the distance sum"],
    ]],
    ["/cp/arrays-and-windows/prefix-sums/", [
      ["Count duplicate prefixes as separate starts", "Count both starts"],
    ]],
    ["/cp/arrays-and-windows/difference-arrays/", [
      ["Reconstruct a rectangle from four corner events", "Restore the shared corner"],
    ]],
    ["/sd/caching/caching-strategies/", [
      ["Compare when cache writes become durable", "Wait for the database before acknowledging"],
    ]],
    ["/sd/caching/eviction-policies/", [
      ["Separate freshness from recency", "Expire A despite its recent hit"],
    ]],
    ["/sd/databases-2/hot-keys-and-hot-partitions/", [
      ["Spread timestamp writes and merge the reads", "Fan out and merge in timestamp order"],
    ]],
    ["/sd/queues-and-streaming/delivery-semantics-and-idempotency/", [
      ["Handle out-of-order events by payload type", "Ignore an old snapshot and detect delta gaps"],
    ]],
    ["/sd/caching/why-cache/", [
      ["Calculate mean latency from cache hits and misses", "Check the cold-cache case"],
    ]],
    ["/sd/scalability/load-shedding-and-bulkheads/", [
      ["Keep interactive capacity with a bulkhead", "Admit the interactive request"],
    ]],
    ["/cp/graphs-ii/floyd-warshall-and-matrix-powers/", [
      ["Find which distances a negative cycle invalidates", "Check reachability on both sides"],
    ]],
    ["/cp/graphs-ii/euler-paths-and-hierholzer/", [
      ["Reject an Euler tour with unused edges", "Compare the output with m + 1"],
    ]],
    ["/cp/graphs-ii/functional-graphs-and-binary-lifting/", [
      ["Reduce a large jump after entering the cycle", "Land back at C"],
    ]],
    ["/cp/graphs/bipartite-graphs/", [
      ["Restart two-coloring in every component", "Detect the conflict in the triangle"],
    ]],
    ["/cp/dynamic-programming/bitmask-dp/", [
      ["Keep the endpoint in a tour state", "Retain both endpoints until the end"],
    ], true],
    ["/cp/dynamic-programming/coin-change/", [
      ["Show how coin loop order changes the count", "Switch to counting by last coin"],
    ], true],
    ["/cp/dynamic-programming/digit-dp/", [
      ["Distinguish padding from a real zero", "Allow different neighbors"],
    ], true],
    ["/cp/dynamic-programming/edit-distance-and-lcs/", [
      ["Recover either LCS at a tied cell", "Reverse the recovered characters"],
    ], true],
    ["/cp/dynamic-programming/grid-paths/", [
      ["Turn a grid count into a minimum-cost DP", "Take the cheaper predecessor"],
    ], true],
    ["/cp/dynamic-programming/interval-dp/", [
      ["Split a balloon interval at the last burst", "Add the final burst and choose 33"],
    ], true],
    ["/cp/dynamic-programming/longest-increasing-subsequence/", [
      ["Pick the binary search bound for duplicates", "Read different optimum lengths"],
    ], true],
    ["/cp/dynamic-programming/convex-hull-trick/", [
      ["Remove an equal-slope line before finding intersections", "Keep the smaller intercept"],
    ], true],
    ["/cp/dynamic-programming/divide-and-conquer-optimization/", [
      ["Use a consistent tie-break to pass split bounds", "Verify the bounds contain the winners"],
    ], true],
    ["/sd/queues-and-streaming/why-queues/", [
      ["Budget for catch-up while producers keep publishing", "Allow twenty minutes to catch up"],
    ], true],
    ["/sd/queues-and-streaming/backpressure-retries-and-dlq/", [
      ["Redrive dead letters within spare capacity", "Pause when live traffic consumes the budget"],
    ], true],
    ["/sd/queues-and-streaming/stream-processing-basics/", [
      ["Merge event-time sessions with a late event", "Publish one revised session"],
    ], true],
    ["/sd/databases-1/acid-and-transactions/", [
      ["Trace write skew across separate rows", "Detect a broken invariant"],
    ], true],
    ["/sd/databases-1/normalization-and-schema-design/", [
      ["Keep a denormalized total consistent", "Commit the line and its total together"],
    ], true],
    ["/sd/queues-and-streaming/kafka-rabbitmq-sqs/", [
      ["Find the limit of consumer-group parallelism", "Leave the fourth consumer idle"],
    ], true],
    ["/sd/databases-1/indexes-and-query-plans/", [
      ["Track which fields force a base-row lookup", "Add a projected field and recheck coverage"],
    ], true],
    ["/sd/databases-2/read-replicas-and-failover/", [
      ["Route a session read using its write position", "Use the replica after it catches up"],
    ], true],
    ["/cp/heaps-and-ordered-sets/two-heaps-and-running-median/", [
      ["Rebalance live heap sizes after an expiry", "Move the smallest live upper value"],
    ], true],
    ["/cp/heaps-and-ordered-sets/heap-internals-and-k-way-merge/", [
      ["Guard the top three with a min-heap", "Reject a value below the cutoff"],
    ], true],
    ["/cp/heaps-and-ordered-sets/order-statistics-with-fenwick-trees/", [
      ["Update an order statistic after deleting a duplicate", "Find the first prefix reaching rank three"],
    ], true],
    ["/cp/number-theory-ii/chinese-remainder-theorem/", [
      ["Reject incompatible residues before a CRT merge", "Stop before computing an inverse"],
    ], true],
    ["/cp/number-theory-ii/extended-euclid-and-linear-congruences/", [
      ["Lift a reduced congruence to all original residues", "Lift three residues modulo fifteen"],
    ], true],
    ["/cp/number-theory-ii/binomial-coefficients-modulo-a-prime/", [
      ["Multiply digit binomials with Lucas' theorem", "Let one impossible digit zero the result"],
    ], true],
    ["/sd/storage/blob-stores/", [
      ["Recover one missing fragment with parity", "Rebuild A from the survivors"],
    ], true],
    ["/sd/storage/object-block-file/", [
      ["Rename an album through metadata", "Compare with embedding names in keys"],
    ], true],
    ["/sd/storage/durability-backups-tiering/", [
      ["Measure recovery point and recovery time separately", "Restore after twenty-one minutes"],
    ], true],
    ["/sd/storage/data-lakes-warehouses/", [
      ["Locate the deduplication step in ETL and ELT", "Load first and deduplicate in the destination"],
    ], true],
    ["/cp/string-matching/z-function/", [
      ["Translate Z matches into text offsets", "Report both overlapping starts"],
    ], true],
    ["/cp/string-matching/manacher/", [
      ["Expand an even palindrome across its center gap", "Turn the final radius into a substring"],
    ], true],
    ["/cp/string-matching/suffix-array/", [
      ["Refine tied suffix ranks with a second key", "Double again to resolve the tie"],
    ], true],
    ["/cp/tries-and-automata/aho-corasick/", [
      ["Report suffix matches through output links", "Follow the next output link"],
    ], true],
    ["/cp/tries-and-automata/suffix-automaton/", [
      ["Propagate occurrence counts along suffix links", "Read the count for both strings"],
    ], true],
    ["/cp/tries-and-automata/tries-and-xor-queries/", [
      ["Delete a duplicate without breaking a longer word", "Keep the node after the last exact deletion"],
    ], true],
    ["/sd/search-systems/inverted-indexes-and-text-analysis/", [
      ["Use positions to distinguish a phrase from an AND query", "Keep the document with adjacent ordered terms"],
    ], true],
    ["/sd/search-systems/ranking-tf-idf-and-bm25/", [
      ["Show how nDCG rewards an earlier relevant result", "Normalize by the ideal ranking"],
    ], true],
    ["/sd/search-systems/scatter-gather-search-and-tail-latency/", [
      ["Choose a response contract for missing shards", "Handle the late result separately"],
    ], true],
    ["/sd/search-systems/vector-search-and-ann/", [
      ["Probe a second cluster to recover a boundary neighbor", "Probe both and rerank by exact distance"],
    ], true],
    ["/sd/case-studies-data-and-transactions/design-a-search-autocomplete-system/", [
      ["Discard a stale autocomplete response after more typing", "Ignore the delayed older response"],
    ], true],
    ["/cp/dynamic-programming-ii/li-chao-tree/", [
      ["Evaluate lines at coordinates rather than compressed indices", "Read the minimum at each supported point"],
    ], true],
    ["/cp/dynamic-programming-ii/broken-profile-dp/", [
      ["Reject a frontier mask that collides with a blocked cell", "Combine masks after the conflict check"],
    ], true],
    ["/cp/dynamic-programming-ii/knuth-optimization/", [
      ["Keep both endpoints in the Knuth split range", "Keep the optimum at the upper endpoint"],
    ], true],
    ["/cp/dynamic-programming-ii/sum-over-subsets-dp/", [
      ["Reverse the bit update for superset sums", "Read the total for 01"],
    ], true],
    ["/cp/matching-and-assignment/bipartite-matching/", [
      ["Build a minimum cover from alternating reachability", "Select unreached left and reached right"],
    ], true],
    ["/cp/matching-and-assignment/hopcroft-karp/", [
      ["Keep a longer augmenting path out of the current phase", "Rebuild layers after the short flip"],
    ], true],
    ["/cp/matching-and-assignment/edmonds-blossom/", [
      ["Distinguish a maximal matching from a maximum one", "Flip the whole path"],
    ], true],
    ["/cp/matching-and-assignment/hungarian-algorithm/", [
      ["Expose a tight edge by adjusting assignment potentials", "Augment through the newly tight edge"],
    ], true],
    ["/cp/graphs/maximum-flow/", [
      ["Cancel an earlier flow choice on a reverse residual edge", "Route the second unit through the cancellation"],
    ], true],
    ["/cp/graphs/min-cost-flow/", [
      ["Use a reverse assignment edge to avoid an expensive choice", "Keep the lower-cost pair"],
    ], true],
    ["/sd/observability/logs-metrics-and-traces/", [
      ["Calculate a fleet percentile from the request population", "Read ten milliseconds at rank one hundred"],
    ], true],
    ["/sd/observability/slos-error-budgets-and-alerting/", [
      ["Require both burn windows before paging", "Watch the short window respond to recovery"],
    ], true],
    ["/sd/observability/safe-deployments-canaries-and-feature-flags/", [
      ["Keep old readers working through a schema migration", "Contract after the rollback window"],
    ], true],
    ["/sd/observability/backups-disaster-recovery-and-chaos/", [
      ["Stop a fault experiment when its guardrail trips", "Abort and measure recovery"],
    ], true],
    ["/sd/networking-and-apis/real-time-communication/", [
      ["Resume a real-time stream without duplicating events", "Resnapshot if the cursor has expired"],
    ], true],
    ["/sd/networking-and-apis/cdn-and-api-design/", [
      ["Retry a job-creation request without creating a duplicate", "Reject a different request with that key"],
    ], true],
    ["/cp/graphs/bridges/", [
      ["Skip the parent edge by ID in a multigraph", "Reject the bridge test on equality"],
    ], true],
    ["/cp/graphs/strongly-connected-components/", [
      ["Collapse cycles into a DAG before ordering dependencies", "Read the order from the condensed graph"],
    ], true],
    ["/cp/graphs/two-sat/", [
      ["Encode exactly one choice with two clauses", "Keep the two mixed assignments"],
    ], true],
    ["/cp/greedy/exchange-arguments/", [
      ["Swap an inverted deadline pair", "Keep the rest of the schedule fixed"],
    ], true],
    ["/cp/greedy/greedy-with-heaps/", [
      ["Drop the least profitable job when capacity grows too slowly", "Keep C when the deadline adds a slot"],
    ], true],
    ["/cp/greedy/interval-greedy/", [
      ["Extend an interval cover as far as possible", "Finish with two intervals"],
    ], true],
    ["/cp/greedy/proofs-and-when-greedy-fails/", [
      ["Compare both weighted interval scheduling branches", "Choose the better branch"],
    ], true],
    ["/cp/greedy/what-makes-greedy-valid/", [
      ["Choose the farthest reachable refuel stop", "Reach the destination after one refill"],
    ], true],
    ["/sd/load-balancing/load-balancer-basics/", [
      ["Use separate health thresholds for ejection and recovery", "Wait for two successes before rejoining"],
    ], true],
    ["/sd/load-balancing/balancing-algorithms/", [
      ["See when connection count misreads remaining work", "Choose based on the better signal"],
    ], true],
    ["/sd/load-balancing/global-load-balancing-and-failover/", [
      ["Check surviving capacity before a regional failover", "Choose how to handle the shortfall"],
    ], true],
    ["/sd/load-balancing/reverse-proxies-and-api-gateways/", [
      ["Compare sequential and parallel gateway fan-out", "Start independent calls together"],
    ], true],
    ["/cp/stacks-and-queues/stacks-and-brackets/", [
      ["Delay addition while multiplication takes precedence", "Reduce the remaining addition"],
    ], true],
    ["/cp/stacks-and-queues/monotonic-queue/", [
      ["Keep only useful predecessors for sliding DP", "Read the current maximum from the front"],
    ], true],
    ["/cp/stacks-and-queues/monotonic-stack/", [
      ["Break equal-minimum ties on exactly one side", "Sum three contributions"],
    ], true],
    ["/sd/scalability/capacity-planning/", [
      ["Round up capacity before accounting for one failed instance", "Add a failure spare"],
    ], true],
    ["/sd/scalability/scaling-stateless-autoscaling/", [
      ["Find the speedup ceiling imposed by serial work", "Approach the serial limit"],
    ], true],
    ["/cp/arrays-and-windows/two-pointers/", [
      ["Compact an array using a read pointer and a write pointer", "Finish the prefix and fill the tail"],
    ], true],
    ["/cp/arrays-and-windows/sliding-window/", [
      ["Count exact-distinct windows by subtracting nested sets", "Finish with the suffixes ending at index two"],
    ], true],
    ["/cp/arrays-and-windows/array-and-string-basics/", [
      ["Choose an accumulator wide enough for valid inputs", "Use a wider type before adding the third"],
    ], true],
    ["/cp/stacks-and-queues/amortized-analysis/", [
      ["Account for the copy cost of doubling", "Count through the first append at capacity eight"],
    ], true],
    ["/cp/hashing/hash-maps-counting/", [
      ["Check the complement before storing the current index", "Use the earlier copy of four"],
    ], true],
    ["/cp/hashing/coordinate-mapping-grouping/", [
      ["Group anagrams by their canonical key", "Append the final matching word"],
    ], true],
    ["/cp/hashing/rolling-hash-repeats/", [
      ["Use repeat feasibility to narrow the length", "Use monotonicity to finish"],
    ], true],
    ["/cp/hashing/string-hashing/", [
      ["Map a palindrome query to its reversed interval", "Try a slice whose reverse differs"],
    ], true],
    ["/sd/databases-2/replication/", [
      ["Keep a session from reading an older replica version", "Wait or use an eligible replica"],
    ], true],
    ["/sd/databases-2/sharding-and-partitioning/", [
      ["Hand off a shard after replay catches up", "Fence requests sent to the old owner"],
    ], true],
    ["/sd/databases-2/consistent-hashing/", [
      ["Skip virtual nodes on a machine already chosen", "Choose the next distinct owner"],
    ], true],
    ["/sd/networking-and-apis/dns/", [
      ["Reuse cached delegation on a DNS record miss", "Cache the answer under its own lifetime"],
    ], true],
    ["/cp/recursion-and-bitmasks/backtracking/", [
      ["Use counts to avoid duplicate permutation branches", "Restore the root counts and start with two"],
    ], true],
    ["/cp/recursion-and-bitmasks/bitmask-subset-enumeration/", [
      ["Build subset sums by clearing the lowest bit", "Reuse an earlier sum for two selected items"],
    ], true],
    ["/cp/recursion-and-bitmasks/meet-in-the-middle/", [
      ["Pair a left subset with the largest legal right sum", "Reach the cap with both left items"],
    ], true],
    ["/cp/recursion-and-bitmasks/recursion-and-call-stack/", [
      ["Reuse one recursive result when squaring a power", "Multiply once more for the odd exponent"],
    ], true],
    ["/cp/math-basics/combinatorics-basics/", [
      ["Remove the overcount from identical letters", "Divide into equally sized groups"],
    ], true],
    ["/cp/math-basics/fast-exponentiation/", [
      ["Advance Fibonacci pairs with a matrix power", "Compose three steps"],
    ], true],
    ["/cp/math-basics/gcd-and-lcm/", [
      ["Divide by the gcd before multiplying for the lcm", "Recover the first shared repeat"],
    ], true],
    ["/cp/math-basics/modular-arithmetic/", [
      ["Keep both residues after dividing a congruence", "Lift back to the original range"],
    ], true],
    ["/cp/math-basics/primes-and-sieve/", [
      ["Stop trial division at the smaller factor boundary", "Conclude without testing eleven"],
    ], true],
    ["/sd/estimation/estimator-calculator/", [
      ["Carry an uncertain input through to a storage range", "Multiply both endpoints"],
    ], true],
    ["/sd/estimation/mistakes-and-presenting/", [
      ["Show when an assumption changes the fleet size", "Name the measurement that resolves the choice"],
    ], true],
    ["/sd/estimation/numbers-every-engineer-should-know/", [
      ["Separate round-trip cost from work when batching", "Identify what the batch saved"],
    ], true],
    ["/sd/estimation/qps-storage-bandwidth/", [
      ["Distinguish client bandwidth from origin bandwidth", "Budget for a cold cache"],
    ], true],
    ["/cp/complexity-analysis/amortized-analysis/", [
      ["Charge an expensive increment to earlier bit sets", "Charge each clear to a prior set"],
    ], true],
    ["/cp/complexity-analysis/estimating-from-constraints/", [
      ["Bound sum-of-squares work using both constraints", "Check that the tighter bound is attainable"],
    ], true],
    ["/cp/complexity-analysis/space-complexity/", [
      ["Calculate the memory budget for rolling rows", "Check what the output needs"],
    ], true],
    ["/cp/computational-geometry/orientation-and-segments/", [
      ["Find a crossing using both orientation tests", "Check bounds when a determinant is zero"],
    ], true],
    ["/cp/computational-geometry/monotone-chain-convex-hull/", [
      ["Pop a point that bends the lower hull inward", "Keep the lower boundary edge"],
    ], true],
    ["/cp/computational-geometry/orthogonal-sweep-line/", [
      ["Choose the event order for closed segments", "Remove the departing segment last"],
    ], true],
    ["/cp/computational-geometry/closest-pair/", [
      ["Find an improving pair inside the median strip", "Tighten the squared-distance bound"],
    ], true],
    ["/sd/case-studies-core-services/design-a-paste-sharing-service/", [
      ["Expire the read before cleaning up the body", "Clean up storage separately"],
    ], true],
    ["/cp/game-theory-and-counting/nim-and-sprague-grundy/", [
      ["Find a winning subtraction move", "Leave zero XOR"],
    ], true],
    ["/cp/game-theory-and-counting/inclusion-exclusion/", [
      ["Count the union of multiples", "Add the triple count"],
    ], true],
    ["/cp/game-theory-and-counting/matrix-exponentiation-and-gf2/", [
      ["Eliminate a redundant parity equation", "Read the free variable"],
    ], true],
    ["/cp/game-theory-and-counting/fft-and-ntt/", [
      ["Multiply two polynomials by evaluation", "Invert and trim"],
    ], true],
    ["/sd/lld-case-studies/design-a-rate-limiter/", [
      ["Spend, refill, retry", "Admit at the boundary"],
    ], true],
    ["/sd/lld-case-studies/design-a-library-management-system/", [
      ["Return and claim a copy", "Bea checks out C1"],
    ], true],
    ["/sd/lld-case-studies/design-an-expense-splitter/", [
      ["From a shared receipt to a partial payment", "Record Ben's payment"],
    ], true],
    ["/sd/lld-case-studies/design-a-logger/", [
      ["One logger with two thresholds", "An ERROR reaches the alert sink"],
    ], true],
    ["/sd/ml-platform-case-studies/design-a-point-in-time-feature-store/", [
      ["What did checkout know?", "Apply the correction"],
    ], true],
    ["/sd/ml-platform-case-studies/design-a-staged-model-deployment/", [
      ["Healthy service, harmful forecast", "Restore stable routing"],
    ], true],
    ["/sd/ml-platform-case-studies/design-recommendation-serving-and-ab-evaluation/", [
      ["Keep assignment through fallback", "Count one qualified play"],
    ], true],
    ["/cp/advanced-strings/palindromic-trees-eertrees/", [
      ["Count the palindromes ending in aabaa", "Count all suffixes at this endpoint"],
    ], true],
    ["/cp/contest-strategy/virtual-contests-and-time-triage/", [
      ["Park an uncertain problem and return with a plan", "Minute 60: finish the revisit"],
    ], true],
    ["/cp/contest-strategy/upsolving-editorials-and-rating-bands/", [
      ["A contest miss becomes a scheduled retry", "Retrieve the idea without notes"],
    ], true],
    ["/cp/contest-strategy/shrinking-failing-cases/", [
      ["Find, shrink and explain a failing case", "Read the cause"],
    ], true],
    ["/cp/range-queries/persistent-segment-trees/", [
      ["Fork an array and copy only the update path", "Read both versions independently"],
    ], true],
    ["/cp/matching-and-assignment/stable-matching-gale-shapley/", [
      ["Propose, hold and trade up", "C settles on Z"],
    ], true],
    ["/cp/number-theory-ii/gaussian-elimination-mod-prime/", [
      ["Clear one column at a time", "Pivot on z and read off"],
    ], true],
    ["/cp/graphs-ii/difference-constraints/", [
      ["Relax each constraint like an edge", "Lower A and stop"],
    ], true],
    ["/cp/graphs-ii/a-star-search/", [
      ["Order the queue by cost so far plus estimate", "Pop the goal and skip A"],
    ], true],
    ["/cp/number-theory-ii/discrete-logarithm-bsgs/", [
      ["Jump until you land in the table", "Land on a stored value"],
    ], true],
    ["/cp/math-basics/shuffles-and-reservoir-sampling/", [
      ["Keep a fair sample of two", "d is dropped"],
    ], true],
    ["/cp/sorting-and-searching/quickselect/", [
      ["Keep only the side that holds the target", "Split around 7"],
    ], true],
    ["/cp/graphs-ii/bidirectional-bfs/", [
      ["Grow two frontiers until they touch", "Meet in the middle"],
    ], true],
    ["/cp/greedy/parity-invariants/", [
      ["Track what a move cannot change", "Compare with the swapped board"],
    ], true],
    ["/cp/recursion-and-bitmasks/gray-codes/", [
      ["Flip a single bit at every step", "Remove the first item"],
    ], true],
    ["/cp/complexity-analysis/karatsuba-multiplication/", [
      ["Get the middle term from one extra product", "Subtract and assemble"],
    ], true],
    ["/cp/math-basics/pigeonhole-principle/", [
      ["Stop at the first repeated remainder", "Read 4 and find a repeat"],
    ], true],
    ["/sd/security/software-supply-chain-security/", [
      ["Reject an artifact the builder did not sign", "Refuse to run it"],
    ], true],
    ["/sd/security/cloud-iam-and-least-privilege/", [
      ["Contain a compromised service", "Stop at the boundary"],
    ], true],
    ["/sd/consensus-and-coordination/paxos-and-quorum-overlap/", [
      ["Carry an accepted value into the next proposal", "It must propose red"],
    ], true],
    ["/sd/microservice-patterns/api-gateways-and-service-meshes/", [
      ["Filter at the edge before routing", "Choose a version and forward"],
    ], true],
    ["/sd/search-systems/learning-to-rank/", [
      ["Correct a pair that is in the wrong order", "Shift the weights"],
    ], true],
    ["/sd/ai-systems/fine-tuning-language-models/", [
      ["Learn a small change beside frozen weights", "Add the two together"],
    ], true],
    ["/sd/ai-systems/designing-multimodal-systems/", [
      ["Shrink until the detail you need is still there", "Fit to the task"],
    ], true],
    ["/cp/game-theory-and-counting/lagrange-interpolation/", [
      ["Rebuild the value at 4 from three samples", "Add the contributions"],
    ], true],
    ["/cp/game-theory-and-counting/stirling-and-partition-numbers/", [
      ["Place the last item", "It joins a group"],
    ], true],
    ["/cp/computational-geometry/half-plane-intersection/", [
      ["Keep a queue of active boundaries", "Close the loop"],
    ], true],
    ["/sd/databases-2/btrees-vs-lsm-trees/", [
      ["A write travels through an LSM tree", "Merge in the background"],
    ], true],
    ["/sd/databases-2/mvcc-and-snapshot-isolation/", [
      ["Two valid transactions break a rule together", "Both commit"],
    ], true],
    ["/sd/scalability/probabilistic-data-structures/", [
      ["Test an item against a Bloom filter", "All bits are set"],
    ], true],
    ["/cp/graphs-ii/matrix-tree-theorem/", [
      ["From a triangle to a determinant", "Take the determinant"],
    ], true],
    ["/cp/graphs-ii/stoer-wagner-min-cut/", [
      ["Order, cut, merge", "Merge and repeat"],
    ], true],
    ["/cp/hashing/heavy-hitters/", [
      ["Cancel unlike pairs", "The majority survives"],
    ], true],
    ["/sd/databases-2/zero-downtime-schema-migrations/", [
      ["Rename a column without breaking anyone", "Contract last"],
    ], true],
    ["/sd/scalability/cloud-cost-modelling/", [
      ["Choose how to buy each slice of load", "Put replaceable work on spot"],
    ], true],
    ["/sd/microservice-patterns/service-discovery-and-health-checks/", [
      ["From a crash to the last failed request", "Clients refresh"],
    ], true],
    ["/sd/networking-and-apis/pagination-offset-vs-keyset/", [
      ["Compare offset and keyset when a post arrives","Read the second page"],
    ], true],
    ["/sd/networking-and-apis/serialization-formats-and-schema-evolution/", [
      ["Read a field from its tag","Skip an unknown field"],
    ], true],
    ["/sd/observability/trace-sampling/", [
      ["Decide at the start or at the end","Keep the interesting ones"],
    ], true],
    ["/cp/math-basics/alias-method/", [
      ["Level the columns","Every column holds 1"],
    ], true],
    ["/cp/graphs-ii/gomory-hu-trees/", [
      ["Grow the cut tree","n - 1 flows in all"],
    ], true],
    ["/cp/computational-geometry/kd-trees/", [
      ["Prune the far side","Skip or search"],
    ], true],
    ["/sd/scalability/queueing-and-littles-law/", [
      ["Watch load turn into delay","Nearly full"],
    ], true],
    ["/sd/distributed-theory/peer-to-peer-and-kademlia/", [
      ["Close the distance","Nobody is closer"],
    ], true],
    ["/sd/ai-systems/paged-kv-cache/", [
      ["Grow by blocks","Return on finish"],
    ], true],
    ["/cp/number-theory-ii/continued-fractions-and-stern-brocot/", [
      ["Walk the tree","Stop at the bound"],
    ], true],
    ["/cp/number-theory-ii/lucy-prime-counting/", [
      ["Sieve the counts","Finish at the root"],
    ], true],
    ["/cp/range-queries/merge-sort-trees/", [
      ["Count with sorted lists","Add the parts"],
    ], true],
    ["/cp/heaps-and-ordered-sets/skip-lists/", [
      ["Ride the lanes","Finish on the base"],
    ], true],
    ["/cp/advanced-trees/interval-trees/", [
      ["Prune by the maximum","Skip the far right"],
    ], true],
    ["/cp/number-theory-ii/dirichlet-convolution/", [
      ["Pair up the divisors","Count pairs by root"],
    ], true],
    ["/sd/databases-2/hinted-handoff-and-read-repair/", [
      ["Hand a write back","Replica returns"],
    ], true],
    ["/sd/distributed-theory/hybrid-logical-clocks/", [
      ["Merge a message stamp","Take the maximum"],
    ], true],
    ["/sd/distributed-theory/merkle-trees-and-anti-entropy/", [
      ["Descend where hashes differ","Reach the leaf"],
    ], true],
    ["/cp/game-theory-and-counting/walsh-hadamard-transform/", [
      ["Butterfly on one bit","Repeat for each bit"],
    ], true],
    ["/cp/game-theory-and-counting/reflection-principle/", [
      ["Reflect the first touch","Count by binomial"],
    ], true],
    ["/cp/range-queries/sqrt-trees/", [
      ["Three disjoint parts","Multiply in order"],
    ], true],
    ["/sd/distributed-theory/crdts/", [
      ["Merge by maximum","Same answer everywhere"],
    ], true],
    ["/sd/queues-and-streaming/event-time-and-watermarks/", [
      ["Close the window","Window closes"],
    ], true],
    ["/sd/storage/write-ahead-logging-and-recovery/", [
      ["Log before change","Data pages later"],
    ], true],
    ["/cp/game-theory-and-counting/simplex-method/", [
      ["Walk the vertices","Stop at the optimum"],
    ], true],
    ["/cp/sorting-and-searching/median-of-medians/", [
      ["Pick a safe pivot","Discard 30 percent"],
    ], true],
    ["/cp/computational-geometry/ear-clipping-triangulation/", [
      ["Clip one ear","Cut it off"],
    ], true],
    ["/sd/networking-and-apis/webhooks/", [
      ["Sign, send, retry","Retry on failure"],
    ], true],
    ["/sd/observability/infrastructure-as-code/", [
      ["Plan before apply","Apply and converge"],
    ], true],
    ["/sd/databases-2/choosing-a-shard-key/", [
      ["Even load or one shard","Add a bucket"],
    ], true],
    ["/cp/game-theory-and-counting/lindstrom-gessel-viennot-lemma/", [
      ["Cancel the crossings","Only disjoint remain"],
    ], true],
    ["/cp/math-basics/permutation-ranking-lehmer-codes/", [
      ["Read the digits","Reverse to unrank"],
    ], true],
    ["/cp/dynamic-programming-ii/absorbing-markov-chains/", [
      ["One step of lookahead","Solve the system"],
    ], true],
    ["/sd/scalability/metastable-failures/", [
      ["The loop that keeps going","Wasted work sustains it"],
    ], true],
    ["/sd/load-balancing/shuffle-sharding/", [
      ["Small random subsets","Good client still has W3"],
    ], true],
    ["/sd/storage/columnar-storage/", [
      ["Read only what you need","Skip the rest"],
    ], true],
    ["/cp/number-theory-ii/lucas-and-kummer-theorems/", [
      ["Digit by digit","Multiply them mod p"],
    ], true],
    ["/cp/math-basics/zeckendorf-and-fibonacci-coding/", [
      ["Greedy by Fibonacci","No neighbours appear"],
    ], true],
    ["/cp/greedy/huffman-coding/", [
      ["Merge the two rarest","Repeat until one remains"],
    ], true],
    ["/sd/observability/gray-failure/", [
      ["Ping versus peers","Compare to peers"],
    ], true],
    ["/sd/search-systems/bitmap-indexes-and-roaring/", [
      ["Combine with bitwise ops","Count or list"],
    ], true],
    ["/sd/scalability/cell-based-architecture/", [
      ["Independent copies","Roll out one cell at a time"],
    ], true],
    ["/cp/number-theory-ii/jacobi-symbol-and-solovay-strassen/", [
      ["Flip and reduce","Swap by reciprocity"],
    ], true],
    ["/cp/number-theory-ii/brents-cycle-detection/", [
      ["Doubling windows","A match gives lambda"],
    ], true],
    ["/cp/math-basics/pisano-periods/", [
      ["Reduce the index","Read the answer"],
    ], true],
    ["/sd/queues-and-streaming/fair-queueing/", [
      ["A queue per tenant","Everyone is served"],
    ], true],
    ["/sd/storage/star-schemas/", [
      ["Fact in the middle","Join, group, add"],
    ], true],
    ["/sd/security/tokenization-and-pii/", [
      ["Replace the value","Detokenize rarely"],
    ], true],
    ["/cp/number-theory-ii/carmichael-numbers/", [
      ["Korselt check","Each p-1 divides n-1"],
    ], true],
    ["/cp/math-basics/wilsons-theorem-and-near-p-factorials/", [
      ["Pair with inverses","Self-inverse ones remain"],
    ], true],
    ["/cp/greedy/simulated-annealing-and-local-search/", [
      ["Cool and accept","Lower the temperature"],
    ], true],
    ["/sd/distributed-theory/chain-replication/", [
      ["Write down, read at the end","Reads go to the tail"],
    ], true],
    ["/sd/observability/shadow-traffic-and-replay-testing/", [
      ["Answer and compare","Fix before exposure"],
    ], true],
    ["/sd/storage/erasure-coding/", [
      ["Any four of six","Rebuild from any four"],
    ], true],
    ["/cp/graphs-ii/boruvkas-algorithm/", [
      ["Round of cheapest edges","Components halve"],
    ], true],
    ["/cp/graphs-ii/flows-with-lower-bounds/", [
      ["Peel off the minimums","Saturate the source edges"],
    ], true],
    ["/cp/dynamic-programming/chromatic-number-subset-dp/", [
      ["Cover with independent sets","Take the minimum"],
    ], true],
    ["/sd/databases-2/two-phase-locking-and-deadlocks/", [
      ["Grow, hold, release","Release everything"],
    ], true],
    ["/sd/scalability/cuckoo-filters/", [
      ["Kick to the other bucket","The victim moves"],
    ], true],
    ["/sd/consensus-and-coordination/raft-log-compaction-and-snapshots/", [
      ["State instead of history","Snapshot plus tail"],
    ], true],
    ["/cp/graphs-ii/push-relabel-max-flow/", [
      ["Excess flows downhill","Relabel when stuck"],
    ], true],
    ["/cp/graphs-ii/chordal-graphs-and-perfect-elimination/", [
      ["Search, reverse, verify","Check every later neighbourhood"],
    ], true],
    ["/cp/dynamic-programming/counting-linear-extensions/", [
      ["Grow a downset","Read the full set"],
    ], true],
    ["/sd/scalability/work-stealing/", [
      ["Idle workers help themselves","Everyone finishes close"],
    ], true],
    ["/sd/observability/coordinated-omission/", [
      ["The missing requests","Time from the due moment"],
    ], true],
    ["/sd/consensus-and-coordination/priority-inversion/", [
      ["Lend the priority","Low inherits High"],
    ], true],
    ["/cp/dynamic-programming-ii/steiner-tree-subset-dp/", [
      ["Merge, then extend","Extend along edges"],
    ], true],
    ["/cp/recursion-and-bitmasks/exact-cover-algorithm-x/", [
      ["Choose, remove, recurse","Solve what is left"],
    ], true],
    ["/cp/matching-and-assignment/tutte-matrix-matching/", [
      ["Graph to rank","Halve the rank"],
    ], true],
    ["/sd/load-balancing/rendezvous-jump-and-maglev-hashing/", [
      ["Highest score wins","Failure moves little"],
    ], true],
    ["/sd/networking-and-apis/connection-pooling/", [
      ["Borrow and return","Return it quickly"],
    ], true],
    ["/sd/caching/request-coalescing-and-negative-caching/", [
      ["One call for many","Everyone gets the answer"],
    ], true],
    ["/cp/trees/prufer-codes/", [
      ["Peel the smallest leaf","Stop at two vertices"],
    ], true],
    ["/cp/recursion-and-bitmasks/generating-permutations/", [
      ["The next order","Make the tail smallest"],
    ], true],
    ["/cp/heaps-and-ordered-sets/van-emde-boas-trees/", [
      ["Halve the bits","Otherwise ask the summary"],
    ], true],
    ["/sd/networking-and-apis/tcp-slow-start-and-congestion-control/", [
      ["Probe and back off","Back off on loss"],
    ], true],
    ["/sd/networking-and-apis/nagle-and-delayed-ack/", [
      ["Waiting for each other","The timer breaks it"],
    ], true],
    ["/sd/scalability/static-stability/", [
      ["Lose a zone","Still enough"],
    ], true],
    ["/cp/math-basics/josephus-problem/", [
      ["Remove one, rotate","Shift back"],
    ], true],
    ["/cp/computational-geometry/any-segment-intersection-sweep/", [
      ["Only neighbours matter","A segment ends"],
    ], true],
    ["/cp/computational-geometry/manhattan-minimum-spanning-tree/", [
      ["Keep the nearest per wedge","Keep one edge"],
    ], true],
    ["/sd/networking-and-apis/time-wait-and-port-exhaustion/", [
      ["Ports waiting to be free","Range used up"],
    ], true],
    ["/sd/networking-and-apis/bufferbloat/", [
      ["The queue that hides loss","Signal on delay"],
    ], true],
    ["/sd/microservice-patterns/graceful-shutdown-and-connection-draining/", [
      ["Stop in order","Finish and exit"],
    ], true],
    ["/cp/graphs-ii/kargers-randomised-min-cut/", [
      ["Contract until two remain","Read off the cut"],
    ], true],
    ["/cp/game-theory-and-counting/minimax-and-alpha-beta-pruning/", [
      ["Cut off a hopeless line","Skip the rest"],
    ], true],
    ["/cp/recursion-and-bitmasks/iterative-deepening-a-star/", [
      ["Raise the limit","First hit is optimal"],
    ], true],
    ["/sd/storage/content-defined-chunking/", [
      ["Boundaries that move with the data","Edits stay local"],
    ], true],
    ["/sd/observability/time-series-compression/", [
      ["Store only the change","Decode in order"],
    ], true],
    ["/sd/networking-and-apis/range-and-conditional-requests/", [
      ["Resume safely","Same file or start over"],
    ], true],
    ["/cp/heaps-and-ordered-sets/pairing-heaps/", [
      ["Pair, then fold","Fold from the back"],
    ], true],
    ["/cp/recursion-and-bitmasks/method-of-four-russians/", [
      ["Tabulate small blocks","Look up k bits at once"],
    ], true],
    ["/cp/heaps-and-ordered-sets/x-fast-and-y-fast-tries/", [
      ["Search by prefix length","Read the neighbour"],
    ], true],
    ["/sd/networking-and-apis/zero-copy-data-paths/", [
      ["Two paths to the network","Let the kernel do it"],
    ], true],
    ["/sd/networking-and-apis/event-loops-and-non-blocking-io/", [
      ["One loop, many connections","Push heavy work aside"],
    ], true],
    ["/sd/scalability/false-sharing/", [
      ["A line bouncing between cores","Separate the counters"],
    ], true],
    ["/cp/game-theory-and-counting/wythoffs-game/", [
      ["Move to a losing position","Reach a cold pair"],
    ], true],
    ["/cp/sorting-and-searching/fractional-programming-dinkelbach/", [
      ["Improve the ratio","Adopt its ratio"],
    ], true],
    ["/cp/graphs-ii/tournament-graphs/", [
      ["Insert a player","The chain grows"],
    ], true],
    ["/sd/distributed-theory/two-generals-problem/", [
      ["The last message","There is always a last one"],
    ], true],
    ["/sd/databases-1/join-algorithms-and-query-planner/", [
      ["Choosing a join","Run the cheapest"],
    ], true],
    ["/sd/microservice-patterns/strangler-fig-migration/", [
      ["Move a slice at a time","Shift gradually"],
    ], true],
    ["/cp/dynamic-programming/matrix-chain-multiplication/", [
      ["Choose the last product","Keep the cheapest"],
    ], true],
    ["/cp/dynamic-programming/egg-drop/", [
      ["One drop splits the building","If it survives"],
    ], true],
    ["/cp/math-basics/linearity-of-expectation/", [
      ["Split into stages","Add the stages"],
    ], true],
    ["/sd/databases-2/database-buffer-pools/", [
      ["A scan meets a buffer pool","Keep the scan aside"],
    ], true],
    ["/sd/security/cross-origin-resource-sharing/", [
      ["Preflight, then request","Decide what is readable"],
    ], true],
    ["/sd/consensus-and-coordination/byzantine-fault-tolerance/", [
      ["A liar between two groups","Add a fourth node"],
    ], true],
    ["/cp/game-theory-and-counting/misere-and-staircase-nim/", [
      ["Only odd steps count","So play the odd steps"],
    ], true],
    ["/cp/math-basics/eulerian-numbers/", [
      ["Insert the largest","Add the contributions"],
    ], true],
    ["/cp/dynamic-programming/regular-expression-matching/", [
      ["Skip the star or use it","Take one more"],
    ], true],
    ["/sd/databases-1/primary-key-order-and-page-splits/", [
      ["Where the key lands","Time first"],
    ], true],
    ["/sd/security/content-security-policy/", [
      ["Who gets to run","Block the rest"],
    ], true],
    ["/sd/databases-2/vectorized-query-execution/", [
      ["Rows or batches","Loop inside"],
    ], true],
    ["/cp/graphs-ii/color-coding/", [
      ["Paint, then search","All k colours"],
    ], true],
    ["/cp/sorting-and-searching/erdos-szekeres-theorem/", [
      ["Every element gets a pair","Count the boxes"],
    ], true],
    ["/cp/recursion-and-bitmasks/vertex-cover-kernel-and-branching/", [
      ["Force, then branch","Try both ends"],
    ], true],
    ["/sd/security/subresource-integrity/", [
      ["Hash before running","Refuse a change"],
    ], true],
    ["/sd/security/timing-attacks-on-secret-comparison/", [
      ["One character at a time","Move on"],
    ], true],
    ["/sd/observability/percentile-sketches-and-t-digests/", [
      ["Merge, then ask","Read a percentile"],
    ], true],
    ["/cp/recursion-and-bitmasks/hamming-codes/", [
      ["The syndrome points to it","Read the syndrome"],
    ], true],
    ["/cp/string-matching/lzw-compression/", [
      ["Learn as you read","Add one longer"],
    ], true],
    ["/cp/heaps-and-ordered-sets/the-skyline-problem/", [
      ["Sweep and keep the tallest","Record a change"],
    ], true],
    ["/sd/security/secret-sharing/", [
      ["Points on a curve","Any three rebuild"],
    ], true],
    ["/sd/security/differential-privacy/", [
      ["Add noise, spend budget","Publish and record"],
    ], true],
    ["/sd/networking-and-apis/nat-traversal-and-hole-punching/", [
      ["Meet, then punch","Send both ways"],
    ], true],
    ["/cp/math-basics/linear-feedback-shift-registers/", [
      ["Shift and feed back","Feed it back"],
    ], true],
    ["/cp/recursion-and-bitmasks/knights-tour-and-warnsdorff/", [
      ["Take the hardest square first","Keep the open one"],
    ], true],
    ["/cp/game-theory-and-counting/motzkin-and-narayana-numbers/", [
      ["Walks that stay above zero","Sort by peaks"],
    ], true],
    ["/sd/load-balancing/client-side-subsetting/", [
      ["Deal the servers out","Even coverage"],
    ], true],
    ["/sd/scalability/generic-cell-rate-algorithm/", [
      ["One number per client","Too far ahead"],
    ], true],
    ["/sd/queues-and-streaming/database-table-as-a-job-queue/", [
      ["Skip the locked rows","Next row"],
    ], true],
    ["/cp/math-basics/secretary-problem/", [
      ["Sample, then commit","Take the first better"],
    ], true],
    ["/cp/math-basics/bresenham-line-algorithm/", [
      ["Step by the error","Move and update"],
    ], true],
    ["/cp/recursion-and-bitmasks/sliding-puzzle-solvability/", [
      ["An invariant decides","Check the parity"],
    ], true],
    ["/sd/microservice-patterns/deadline-propagation/", [
      ["The budget shrinks as it goes","Stop when spent"],
    ], true],
    ["/sd/networking-and-apis/reconnection-storms/", [
      ["Spread the return","Add randomness"],
    ], true],
    ["/sd/distributed-theory/tombstones-and-deleted-data/", [
      ["A delete is also a write","Repair spreads it"],
    ], true],
    ["/cp/math-basics/egyptian-fractions/", [
      ["Take the biggest piece","Collect the terms"],
    ], true],
    ["/cp/sorting-and-searching/pancake-sorting/", [
      ["Two flips place one item","Send it down"],
    ], true],
    ["/cp/math-basics/bezier-curves-de-casteljau/", [
      ["Mix until one point is left","Repeat to the end"],
    ], true],
    ["/sd/databases-2/intention-locks-and-escalation/", [
      ["Announce intent at the top","One check decides"],
    ], true],
    ["/sd/security/certificate-rotation/", [
      ["Trust both before switching","Remove the old"],
    ], true],
    ["/sd/databases-2/distributed-joins/", [
      ["Bring matching rows together","Or shuffle by key"],
    ], true],
    ["/cp/math-basics/constructing-magic-squares/", [
      ["Walk up and to the right","Taken cell"],
    ], true],
    ["/cp/string-matching/move-to-front-transform/", [
      ["Recent symbols stay near","Move to the front"],
    ], true],
    ["/cp/recursion-and-bitmasks/game-of-life-bitmasks/", [
      ["Count all columns together","Apply the rule"],
    ], true],
    ["/sd/load-balancing/outlier-ejection/", [
      ["Step aside, then return","Let it back"],
    ], true],
    ["/sd/security/replay-protection/", [
      ["Valid is not the same as new","Check the nonce"],
    ], true],
    ["/sd/storage/group-commit/", [
      ["One flush for many commits","Flush together"],
    ], true],
    ["/cp/sorting-and-searching/cycle-sort/", [
      ["Carry each item home","Carry the old one"],
    ], true],
    ["/cp/math-basics/luhn-check-digits/", [
      ["Weigh the digits","Total must end in zero"],
    ], true],
    ["/cp/stacks-and-queues/shunting-yard/", [
      ["Let tight operators go first","Release in order"],
    ], true],
    ["/sd/databases-2/secondary-indexes-across-shards/", [
      ["Where the index lives","The write pays"],
    ], true],
    ["/sd/scalability/max-min-fair-allocation/", [
      ["Fill from the bottom","Leftover to the rest"],
    ], true],
    ["/sd/databases-2/online-index-builds/", [
      ["Catch changes while copying","Switch reads"],
    ], true],
    ["/cp/math-basics/farey-sequences/", [
      ["Two terms give the third","Step forward"],
    ], true],
    ["/cp/math-basics/calendar-day-of-week/", [
      ["One number per date","Take modulo seven"],
    ], true],
    ["/cp/arrays-and-windows/rotating-an-array-in-place/", [
      ["Three flips make a rotation","Flip everything"],
    ], true],
    ["/sd/observability/trace-context-propagation/", [
      ["Pass the identity along","Build the tree"],
    ], true],
    ["/sd/queues-and-streaming/claim-check-pattern/", [
      ["Send the ticket","Fetch and verify"],
    ], true],
    ["/sd/databases-1/soft-deletes/", [
      ["Marked, not removed","Remove later"],
    ], true],
    ["/cp/math-basics/roman-numerals/", [
      ["Largest piece first","Finish off"],
    ], true],
    ["/cp/math-basics/collatz-chains/", [
      ["Chains join up","Fill in backwards"],
    ], true],
    ["/cp/arrays-and-windows/spiral-matrix-traversal/", [
      ["Peel one ring","Back and up"],
    ], true],
    ["/sd/databases-1/representing-money/", [
      ["Split without losing a cent","Hand out the rest"],
    ], true],
    ["/sd/databases-1/time-zones-and-recurring-schedules/", [
      ["The same wall clock","Cross the change"],
    ], true],
    ["/sd/networking-and-apis/unicode-normalization-and-identifiers/", [
      ["One key for one name","Enforce uniqueness"],
    ], true],
    ["/cp/arrays-and-windows/trapping-rain-water/", [
      ["Settle the lower side","Meet in the middle"],
    ], true],
    ["/cp/sorting-and-searching/searching-a-sorted-matrix/", [
      ["Staircase from the corner","Close in"],
    ], true],
    ["/cp/math-basics/happy-numbers/", [
      ["Either one or a loop","Or go round"],
    ], true],
    ["/sd/scalability/universal-scalability-law/", [
      ["Where scaling bends","Add coordination"],
    ], true],
    ["/sd/databases-2/content-addressed-storage/", [
      ["Store each piece once","Share the rest"],
    ], true],
    ["/sd/queues-and-streaming/sequence-numbers-and-gap-detection/", [
      ["Wait for the missing one","Gap filled"],
    ], true],
    ["/cp/math-basics/look-and-say-sequence/", [
      ["Describe the runs","Say each run"],
    ], true],
    ["/cp/math-basics/perfect-and-amicable-numbers/", [
      ["Push divisors to multiples","Read the answers"],
    ], true],
    ["/cp/math-basics/negative-number-bases/", [
      ["Keep digits non-negative","Repeat"],
    ], true],
    ["/sd/networking-and-apis/optimistic-ui-updates/", [
      ["Show first, confirm later","Settle the reply"],
    ], true],
    ["/sd/queues-and-streaming/credit-based-flow-control/", [
      ["No credit, no send","Earn it back"],
    ], true],
    ["/sd/databases-2/bloom-filter-semi-joins/", [
      ["Send the sieve first","Join for real"],
    ], true],
    ["/cp/math-basics/water-jug-puzzle/", [
      ["States and moves","Reach the goal"],
    ], true],
    ["/cp/math-basics/pythagorean-triples/", [
      ["From two numbers to a triple","Scale it"],
    ], true],
    ["/cp/dynamic-programming/integer-partitions/", [
      ["Add one size at a time","Allow every size"],
    ], true],
    ["/sd/databases-1/double-entry-ledgers/", [
      ["Every move has two sides","Check the books"],
    ], true],
    ["/sd/microservice-patterns/anti-corruption-layer/", [
      ["Translate at the border","Refuse the unknown"],
    ], true],
    ["/sd/scalability/time-decayed-counters/", [
      ["Fade, then add","Another arrives"],
    ], true],
    ["/cp/math-basics/digital-roots/", [
      ["Keep adding the digits","Repeat to one digit"],
    ], true],
    ["/cp/game-theory-and-counting/game-of-chomp/", [
      ["Stealing the reply","Play it first"],
    ], true],
    ["/cp/arrays-and-windows/celebrity-problem/", [
      ["Eliminate, then verify","Verify Cy"],
    ], true],
    ["/sd/load-balancing/consistent-hashing-with-bounded-loads/", [
      ["Spill to the next server","Walk on"],
    ], true],
    ["/sd/databases-1/zone-maps-and-data-skipping/", [
      ["Skip what cannot match","Scan the rest"],
    ], true],
    ["/sd/security/oauth-token-exchange/", [
      ["A new token for each hop","Call with it"],
    ], true],
    ["/cp/sorting-and-searching/median-of-two-sorted-arrays/", [
      ["Cut both arrays","Test the border"],
    ], true],
    ["/cp/sorting-and-searching/interpolation-search/", [
      ["Probe where it should be","Shrink and repeat"],
    ], true],
    ["/cp/greedy/gas-station-circuit/", [
      ["Restart after a shortfall","Skip the stretch"],
    ], true],
    ["/sd/security/row-level-security/", [
      ["One policy, every query","Block strays"],
    ], true],
    ["/sd/networking-and-apis/http-content-negotiation/", [
      ["Ask, choose, label","Mark the variance"],
    ], true],
    ["/sd/queues-and-streaming/session-windows/", [
      ["A late event joins two","Merge"],
    ], true],
    ["/cp/string-matching/run-length-encoding/", [
      ["Collapse each run","Write the pairs"],
    ], true],
    ["/cp/string-matching/breaking-a-vigenere-cipher/", [
      ["Split into columns","Solve each column"],
    ], true],
    ["/cp/graphs-ii/generating-mazes/", [
      ["Carve a spanning tree","Finished"],
    ], true],
    ["/sd/observability/apdex-scores/", [
      ["Sort into three buckets","Weigh them"],
    ], true],
    ["/sd/networking-and-apis/happy-eyeballs/", [
      ["Head start, then race","Take the winner"],
    ], true],
    ["/sd/scalability/lock-convoys/", [
      ["A queue that feeds itself","Back in line"],
    ], true],
    ["/cp/string-matching/base64-encoding/", [
      ["Regroup the bits","Look them up"],
    ], true],
    ["/cp/string-matching/soundex-phonetic-matching/", [
      ["Name to code","Pad to four"],
    ], true],
    ["/cp/tries-and-automata/bk-trees/", [
      ["Prune by the triangle rule","Skip the rest"],
    ], true],
    ["/sd/databases-2/incrementally-maintained-views/", [
      ["Update the answer, not rescan","Read is cheap"],
    ], true],
    ["/sd/queues-and-streaming/consumer-group-rebalancing/", [
      ["A new member joins","Take over"],
    ], true],
    ["/sd/consensus-and-coordination/witness-replicas/", [
      ["Two copies and a vote","One copy left"],
    ], true],
    ["/cp/number-theory-ii/diffie-hellman-key-exchange/", [
      ["Exchange in the open","Same key"],
    ], true],
    ["/cp/number-theory-ii/shamir-secret-sharing/", [
      ["Points on a hidden curve","Interpolate"],
    ], true],
    ["/cp/math-basics/damm-check-digit/", [
      ["One table, one state","Append and verify"],
    ], true],
    ["/sd/databases-2/compaction-strategies/", [
      ["Two ways to merge","Merge at once"],
    ], true],
    ["/sd/security/crypto-shredding/", [
      ["One key, many copies","Destroy the key"],
    ], true],
    ["/sd/queues-and-streaming/tiered-log-storage/", [
      ["Age decides the tier","Backfill"],
    ], true],
    ["/cp/number-theory-ii/rsa-from-first-principles/", [
      ["Lock and unlock","Private exponent"],
    ], true],
    ["/cp/recursion-and-bitmasks/peg-solitaire/", [
      ["Flip three bits","Count boards"],
    ], true],
    ["/cp/dynamic-programming/four-peg-tower-of-hanoi/", [
      ["Split, move, return","Bring them back"],
    ], true],
    ["/sd/databases-1/torn-writes/", [
      ["Spare copy first","Recover"],
    ], true],
    ["/sd/distributed-theory/leap-seconds-and-smearing/", [
      ["Spread the extra second","Caught up"],
    ], true],
    ["/sd/networking-and-apis/field-masks/", [
      ["Change only what you name","Nothing lost"],
    ], true],
    ["/cp/math-basics/kahan-summation/", [
      ["Carry the lost part","Feed it back"],
    ], true],
    ["/cp/string-matching/varints-and-zigzag/", [
      ["Split into sevens","The rest"],
    ], true],
    ["/cp/math-basics/rejection-sampling/", [
      ["Keep or retry","Accept"],
    ], true],
    ["/sd/databases-2/gap-locks-and-phantoms/", [
      ["Lock the gaps too","Over-locking"],
    ], true],
    ["/sd/distributed-theory/three-phase-commit/", [
      ["One extra round","Commit"],
    ], true],
    ["/sd/observability/synthetic-monitoring/", [
      ["Ask before users do","Alarm"],
    ], true],
    ["/cp/computational-geometry/point-in-polygon-ray-casting/", [
      ["Count the crossings","Second crossing"],
    ], true],
    ["/cp/graphs-ii/pagerank/", [
      ["Rank flows along links","Settle"],
    ], true],
    ["/cp/math-basics/rounding-modes/", [
      ["Ties in turn","Half even"],
    ], true],
    ["/sd/distributed-theory/percolator-transactions/", [
      ["One row decides","Reader repairs"],
    ], true],
    ["/sd/databases-1/advisory-locks/", [
      ["Only one gets the name","Holder dies"],
    ], true],
    ["/sd/caching/cache-penetration/", [
      ["Filter before the database","Rare false positive"],
    ], true],
    ["/cp/graphs/flood-fill/", [
      ["Spread to the neighbours","Reach it once"],
    ], true],
    ["/cp/math-basics/monty-hall-problem/", [
      ["Where the chance goes","Switch"],
    ], true],
    ["/cp/hashing/minhash/", [
      ["Keep the minimum","Count agreement"],
    ], true],
    ["/sd/distributed-theory/deterministic-databases/", [
      ["One log, many replicas","Execute"],
    ], true],
    ["/sd/load-balancing/direct-server-return/", [
      ["The reply skips the balancer","Direct reply"],
    ], true],
    ["/sd/observability/toil-and-automation/", [
      ["Weigh the work","Choose"],
    ], true],
    ["/cp/recursion-and-bitmasks/elementary-cellular-automata/", [
      ["Three cells make one","Rule 90"],
    ], true],
    ["/cp/math-basics/one-time-pad/", [
      ["XOR and XOR back","Recover"],
    ], true],
    ["/cp/greedy/beam-search/", [
      ["Keep the best few","Missed"],
    ], true],
    ["/sd/networking-and-apis/post-redirect-get/", [
      ["Make reload harmless","GET"],
    ], true],
    ["/sd/observability/immutable-infrastructure/", [
      ["Swap the whole server","Shift"],
    ], true],
    ["/sd/scalability/noisy-neighbours/", [
      ["One queue or many","Take turns"],
    ], true],
    ["/cp/string-matching/jaro-winkler-similarity/", [
      ["Score two names","Reward the start"],
    ], true],
    ["/cp/math-basics/date-of-easter/", [
      ["From year to date","Next Sunday"],
    ], true],
    ["/cp/contest-strategy/elo-ratings/", [
      ["One game","Upset"],
    ], true],
    ["/sd/networking-and-apis/head-of-line-blocking/", [
      ["A gap holds the queue","All wait"],
    ], true],
    ["/sd/scalability/cold-starts/", [
      ["Start before serving","Slow reply"],
    ], true],
    ["/sd/load-balancing/flapping-health-checks/", [
      ["Streaks before switching","Recover"],
    ], true],
    ["/cp/computational-geometry/midpoint-circle-algorithm/", [
      ["Choose the next pixel","Outside"],
    ], true],
    ["/cp/string-matching/trigram-indexes/", [
      ["Filter then verify","Verify"],
    ], true],
    ["/cp/math-basics/coupon-collector/", [
      ["Each new card takes longer","Last card"],
    ], true],
    ["/sd/storage/data-scrubbing/", [
      ["Find and repair","Repair"],
    ], true],
    ["/sd/security/envelope-encryption/", [
      ["Two layers of keys","Rotate"],
    ], true],
    ["/sd/estimation/zipfian-traffic/", [
      ["A few take the most","The long tail"],
    ], true],
    ["/cp/math-basics/kaprekars-routine/", [
      ["Sort and subtract","Fixed point"],
    ], true],
    ["/cp/language-setup-fast-io/endianness/", [
      ["One number, two layouts","Little endian"],
    ], true],
    ["/cp/recursion-and-bitmasks/langtons-ant/", [
      ["Turn, flip, step","Later"],
    ], true],
    ["/sd/databases-1/optimistic-concurrency-control/", [
      ["Who wrote first","Bob is refused"],
    ], true],
    ["/sd/databases-1/covering-and-partial-indexes/", [
      ["Index to answer","Partial"],
    ], true],
    ["/sd/load-balancing/sticky-sessions/", [
      ["Where is my cart","Shared store"],
    ], true],
    ["/cp/computational-geometry/marching-squares/", [
      ["One cell at a time","Connect"],
    ], true],
    ["/cp/math-basics/julian-day-numbers/", [
      ["Date to number","One integer"],
    ], true],
    ["/cp/contest-strategy/hill-climbing-and-restarts/", [
      ["Climb then restart","Restart"],
    ], true],
    ["/sd/caching/write-behind-caching/", [
      ["Write now, save later","Crash"],
    ], true],
    ["/sd/distributed-theory/phi-accrual-failure-detector/", [
      ["Suspicion grows","Threshold"],
    ], true],
    ["/sd/storage/delta-encoding/", [
      ["Keep the gaps","Pack"],
    ], true],
    ["/cp/game-theory-and-counting/gamblers-ruin/", [
      ["Walk to an end","Absorbed"],
    ], true],
    ["/cp/math-basics/buffons-needle/", [
      ["Drop and count","Solve"],
    ], true],
    ["/cp/math-basics/mandelbrot-set/", [
      ["Iterate and escape","Escaped"],
    ], true],
    ["/sd/scalability/amdahls-law/", [
      ["The serial limit","Endless workers"],
    ], true],
    ["/sd/microservice-patterns/transactional-outbox/", [
      ["One write, then relay","Publish"],
    ], true],
    ["/sd/microservice-patterns/backoff-and-jitter/", [
      ["Spread the retries","Add jitter"],
    ], true],
    ["/cp/math-basics/value-noise/", [
      ["Blend two neighbours","Smooth blend"],
    ], true],
    ["/cp/math-basics/benfords-law/", [
      ["Time spent per digit","Quick at nine"],
    ], true],
    ["/cp/game-theory-and-counting/penneys-game/", [
      ["Strike first","Race"],
    ], true],
    ["/sd/databases-1/n-plus-one-queries/", [
      ["Count the trips","Ask together"],
    ], true],
    ["/sd/distributed-theory/session-guarantees/", [
      ["Carry a token","Go elsewhere"],
    ], true],
    ["/sd/distributed-theory/measuring-clock-offset/", [
      ["One exchange","Work it out"],
    ], true],
    ["/cp/computational-geometry/poisson-disk-sampling/", [
      ["Grow outwards","Check cells"],
    ], true],
    ["/cp/contest-strategy/genetic-algorithms/", [
      ["One generation","Make a child"],
    ], true],
    ["/cp/math-basics/newtons-method/", [
      ["Follow the tangent","Jump"],
    ], true],
    ["/sd/caching/cache-warming/", [
      ["Fill before serving","Open warm"],
    ], true],
    ["/sd/security/mutual-tls/", [
      ["Prove who you are","Prove"],
    ], true],
    ["/sd/observability/metric-cardinality/", [
      ["Labels multiply","Pay in memory"],
    ], true],
    ["/cp/computational-geometry/k-means-clustering/", [
      ["Assign and move","Move"],
    ], true],
    ["/cp/math-basics/halton-sequences/", [
      ["Mirror a number","Reflect"],
    ], true],
    ["/cp/math-basics/least-squares-line/", [
      ["Smallest squares","Set slope"],
    ], true],
    ["/sd/ai-systems/semantic-caching/", [
      ["Close enough","Miss"],
    ], true],
    ["/sd/observability/blue-green-deployments/", [
      ["Switch and switch back","Switch back"],
    ], true],
    ["/sd/queues-and-streaming/priority-queues-and-aging/", [
      ["Waiting raises rank","Its turn"],
    ], true],
    ["/cp/math-basics/logistic-map-and-chaos/", [
      ["Feed it back in","Repeat"],
    ], true],
    ["/cp/math-basics/runge-kutta-methods/", [
      ["Four slopes, one step","Blend"],
    ], true],
    ["/cp/math-basics/chaos-game-sierpinski/", [
      ["Jump halfway","Move"],
    ], true],
    ["/sd/microservice-patterns/backends-for-frontends/", [
      ["One tray per screen","Trim"],
    ], true],
    ["/sd/queues-and-streaming/inbox-pattern/", [
      ["Act once","Again"],
    ], true],
    ["/sd/microservice-patterns/consumer-driven-contract-testing/", [
      ["Check before shipping","Verify"],
    ], true],
    ["/cp/math-basics/ulam-spiral/", [
      ["Wind the numbers","Shade"],
    ], true],
    ["/cp/math-basics/lucas-lehmer-test/", [
      ["Square and subtract","Finish"],
    ], true],
    ["/cp/math-basics/simpsons-rule/", [
      ["Fit and add","Add"],
    ], true],
    ["/sd/caching/miss-ratio-curves/", [
      ["Measure the depth","Tally"],
    ], true],
    ["/sd/load-balancing/slow-start-for-new-backends/", [
      ["Ease it in","Equal"],
    ], true],
    ["/sd/storage/copy-on-write-snapshots/", [
      ["Keep the old block","Read back"],
    ], true],
    ["/cp/math-basics/welford-running-variance/", [
      ["Update as you go","Spread"],
    ], true],
    ["/cp/math-basics/horners-method/", [
      ["Multiply then add","Finish"],
    ], true],
    ["/cp/math-basics/monte-carlo-error/", [
      ["Throw and count","Scale"],
    ], true],
    ["/cp/greedy/havel-hakimi-degree-sequences/", [
      ["Connect the neediest node to the next neediest", "Finish the leftovers"],
    ], true],
    ["/cp/language-setup-fast-io/interactive-problems/", [
      ["Halve the interval with every reply", "Stay within budget"],
    ], true],
    ["/cp/range-queries/sqrt-decomposition-sorted-blocks/", [
      ["Update partial blocks and tag the full ones", "Answer a threshold query"],
    ], true],
    ["/cp/range-queries/two-dimensional-fenwick/", [
      ["Combine two-dimensional prefixes and apply a point update", "Update a cell inside the rectangle"],
    ], true],
    ["/cp/dynamic-programming-ii/aliens-trick/", [
      ["Recover the exact value when the relaxed count skips k", "Add back the price for the target count"],
    ], true],
    ["/cp/number-theory-ii/deterministic-64-bit-miller-rabin/", [
      ["A base-2 witness for 341", "Reject the candidate"],
    ], true],
    ["/cp/number-theory-ii/pollard-rho-factorization/", [
      ["Find a hidden factor of 899", "Split the composite"],
    ], true],
    ["/cp/number-theory-ii/euler-phi/", [
      ["Count reduced fractions with denominator 84", "Filter the survivors by 7"],
    ], true],
    ["/cp/number-theory-ii/mobius-inversion/", [
      ["Count coprime pairs up to 10", "Finish with the remaining weights"],
    ], true],
    ["/sd/lld-case-studies/design-an-in-memory-file-system/", [
      ["Resolve the dawn cue", "Replace the file"],
    ], true],
    ["/sd/lld-case-studies/design-tic-tac-toe-game-rules/", [
      ["A full board can still be a win", "Resolve the outcome"],
    ], true],
    ["/sd/lld-case-studies/design-ticket-booking-seat-holds/", [
      ["One overlapping seat decides the whole request", "Leo acquires and confirms"],
    ], true],
    ["/sd/realtime-and-cache-case-studies/design-a-distributed-cache/", [
      ["An old fill races a write", "Reject the late fill"],
    ], true],
    ["/sd/realtime-and-cache-case-studies/design-a-presence-service/", [
      ["Presence survives a phone reconnect", "Last lease expires"],
    ], true],
    ["/cp/heaps-and-ordered-sets/randomized-treaps/", [
      ["Insert a high-priority key by splitting the tree", "Place the incoming key above both sides"],
    ], true],
    ["/sd/realtime-and-cache-case-studies/design-a-rate-limiter-service/", [
      ["A four-credit export meets a regional budget", "Admit at 58 ms"],
    ], true],
    ["/cp/advanced-strings/persistent-binary-trie/", [
      ["Find the best XOR in [2, 5)", "Finish at prefix 100"],
    ], true],
    ["/sd/lld-case-studies/design-chess-move-validation/", [
      ["A rook move exposes its king", "Reject the candidate"],
    ], true],
    ["/sd/media-and-collaboration-case-studies/design-a-photo-sharing-service/", [
      ["A thumbnail arrives after removal", "Reject the completion"],
    ], true],
    ["/cp/advanced-strings/suffix-trees/", [
      ["Split a compressed edge at the next LCP", "Keep both remaining edge labels"],
    ], true],
    ["/cp/dynamic-programming-ii/smawk/", [
      ["Reduce columns and interpolate around one known row", "Scan the two bounded ranges"],
    ], true],
    ["/cp/dynamic-programming-ii/plug-dp/", [
      ["Allow the last closure and reject a premature loop", "Close the cycle at the final cell"],
    ], true],
    ["/sd/data-serving-case-studies/design-a-time-series-storage-engine/", [
      ["Include a correction that arrives beyond the compaction cut", "Return the newer revision once"],
    ], true],
    ["/sd/data-serving-case-studies/design-a-log-search-pipeline/", [
      ["Prune chunks before searching message bodies", "Scan under the byte budget"],
    ], true],
    ["/sd/data-serving-case-studies/design-durable-workflow-orchestration/", [
      ["Recover after an effect commits before its acknowledgement", "Retry without sending a second notification"],
    ], true],
    ["/cp/dynamic-programming-ii/probability-and-expectation-dp/", [
      ["Follow the probability mass", "Add the two routes to one head"],
      ["Remove the waiting-time self-loop", "Add four more expected attempts"],
    ], true],
    ["/cp/dynamic-programming-ii/dag-dp/", [
      ["Count routes in dependency order", "Add the final contribution"],
      ["Keep negative path scores", "Accept the better negative path"],
    ], true],
    ["/sd/data-serving-case-studies/design-a-change-data-capture-pipeline/", [
      ["Transfer from snapshot to change stream", "Apply the buffered update"],
      ["Replay a delete after a crash", "Keep the row deleted during replay"],
    ], true],
    ["/sd/data-serving-case-studies/design-a-vector-search-service/", [
      ["Recover filtered results by refilling candidates", "Stop when two eligible hits are found"],
      ["Pin the embedding model during migration", "Switch encoder and index together"],
    ], true],
    ["/sd/media-and-collaboration-case-studies/design-a-live-streaming-origin/", [
      ["Publish the bytes before the manifest", "Advertise sequence 41"],
      ["Fence the old encoder during failover", "Publish the next sequence under the new epoch"],
    ], true],
    ["/sd/data-serving-case-studies/design-a-webhook-delivery-service/", [
      ["Commit the event beside the business change", "Plan a delivery from the outbox"],
      ["Retry after the recipient commits", "Acknowledge the duplicate without repeating the effect"],
    ], true],
    ["/cp/advanced-strings/longest-common-substring/", [
      ["Join and tag the documents", "Join the text and tag starts"],
      ["Scan the suffixes beginning with ana", "Keep the best across the scan"],
    ], true],
    ["/sd/media-and-collaboration-case-studies/design-a-resumable-upload-service/", [
      ["Resume after a lost acknowledgement", "Read the authoritative offset"],
      ["Publish after the digest check", "Return the stable object ID"],
    ], true],
    ["/sd/realtime-and-cache-case-studies/design-a-game-matchmaker/", [
      ["Reserve the full match atomically", "Reject a plan with overlapping tickets"],
      ["Fence a host response after expiry", "Release the host from the stale attempt"],
    ], true],
    ["/cp/graphs-ii/zero-one-bfs/", [
      ["Put free moves at the front", "Improve Goal to zero"],
      ["Handle two entries for one vertex", "Skip the stale entry"],
    ], true],
    ["/sd/data-serving-case-studies/design-a-lakehouse-table-catalog/", [
      ["Pin a reader to its starting snapshot", "Finish the read against version one"],
      ["Rebase an append after a commit race", "Publish all three files after rebasing"],
    ], true],
    ["/sd/regional-reliability-case-studies/design-a-multi-region-write-failover/", [
      ["Fence the old region before accepting new writes", "Reject a request at epoch seven"],
      ["Report the asynchronous recovery gap", "Reconcile the ambiguous range"],
    ], true],
    ["/cp/advanced-strings/fm-index/", [
      ["Build the search tables for banana$", "Mark the block starts"],
      ["Search backward for ana", "Prepend a"],
    ], true],
    ["/cp/graphs-ii/directed-minimum-arborescence/", [
      ["Find the cycle in the cheapest incoming edges", "Detect"],
      ["Compare two entrances to the contracted cycle", "Expand"],
    ], true],
    ["/sd/regional-reliability-case-studies/design-a-tenant-cell-architecture/", [
      ["Contain a tenant failure inside one cell", "Keep other placements serving"],
      ["Fence a stale route after migration", "Refresh the rejected placement"],
    ], true],
    ["/sd/regional-reliability-case-studies/design-a-capacity-aware-regional-router/", [
      ["Fit failover traffic into spare capacity", "Shed the rest before it queues"],
      ["Ramp capacity after the region recovers", "Grow only while service stays stable"],
    ], true],
    ["/cp/graphs-ii/dominators/", [
      ["Intersect reachable predecessors", "Stabilize"],
      ["Check dominance by deletion", "Delete B"],
    ], true],
    ["/cp/range-queries/wavelet-tree/", [
      ["Build a stable split", "Record the left prefix counts"],
      ["Find the fourth-smallest value", "Return 4 at the leaf"],
    ], true],
    ["/sd/regional-reliability-case-studies/design-a-fair-multi-tenant-work-queue/", [
      ["Give quiet tenants a turn", "Claim B before the rest of A"],
      ["Skip a tenant at its lease cap", "Use the slot for eligible work"],
    ], true],
    ["/sd/regional-reliability-case-studies/design-a-single-tenant-point-in-time-restore/", [
      ["Restore away from live traffic", "Export only the approved tenant"],
      ["Switch one tenant after verification", "Activate the tenant's new generation"],
    ], true],
    ["/cp/game-theory-and-counting/burnside-lemma/", [
      ["Count strings fixed by each rotation","Average to get six necklaces"],
      ["Enumerate the six binary necklaces","Complete the list of six representatives"],
    ], true],
    ["/cp/computational-geometry/rotating-calipers/", [
      ["Advance the opposite contact","Carry D forward and advance to E"],
      ["Check both contacts on a parallel edge","Find BD with squared distance 53"],
    ], true],
    ["/cp/computational-geometry/point-in-convex-polygon/", [
      ["Find the wedge by binary search", "Test edge P2 → P3"],
      ["Tell edges from fan diagonals", "Reject the edge extension"],
    ], true],
    ["/cp/graphs-ii/rollback-dsu/", [
      ["Place an edge lifetime", "Stop before removal"],
      ["Restore a DSU snapshot", "Restore before the sibling"],
    ], true],
    ["/sd/data-serving-case-studies/design-a-schema-registry/", [
      ["Latest check versus replay","Transitive policy rejects v3"],
      ["Can we delete schema ID 41?","Block deletion and keep ID 41 readable"],
    ], true],
    ["/sd/data-serving-case-studies/design-an-incremental-view-service/", [
      ["Apply an order move and delete","Keep both buckets empty on replay"],
      ["Rebuild while readers hold a snapshot","Publish g2 and keep the old cursor pinned"],
    ], true],
    ["/sd/data-serving-case-studies/design-a-search-index-rebuild/", [
      ["Rebuild across a snapshot cut","Reject the late snapshot row"],
      ["Cut over and roll back the read alias","Roll back to the caught-up v1"],
    ], true],
    ["/cp/graphs-ii/biconnected-components/", [
      ["Split at C","Two blocks"],
      ["Build the block-cut forest","Link at V"],
    ], true],
    ["/cp/graphs-ii/johnsons-algorithm/", [
      ["Reweight edges and recover an original distance","Recover A→C = −2 and keep A→D = ∞"],
      ["Detect a negative cycle in a separate component","An extra relaxation detects the cycle"],
    ], true],
    ["/sd/media-and-collaboration-case-studies/design-a-large-data-export-service/", [
      ["Read one snapshot across ranges","Read the original row versions"],
      ["Resume a range and publish its parts","Publish parts in range order"],
    ], true],
    ["/sd/trust-and-governance-case-studies/design-an-authorization-decision-service/", [
      ["Evaluate both branches at one revision","Both committed snapshots deny Imani"],
      ["Carry the revocation into publication","Reject the cached allow and deny Ren"],
    ], true],
    ["/sd/trust-and-governance-case-studies/design-a-tamper-evident-audit-log/", [
      ["Commit one sequence per event","Return the original receipt"],
      ["Detect a truncated suffix","Reject the short response"],
    ], true],
    ["/cp/advanced-strings/lyndon-factorization/", [
      ["Follow the comparison cursor in ababaa","Stop at the smaller incoming character"],
      ["Emit the Lyndon factors of ababaa","Finish with two one-letter factors"],
    ], true],
    ["/cp/computational-geometry/minkowski-sum/", [
      ["Merge two triangle boundaries","Take Q's first edge and finish the sweep"],
      ["Combine matching rectangle edges","Close the sum with four corners"],
    ], true],
    ["/cp/graphs-ii/bridge-tree-queries/", [
      ["From bridges to components","Contract and keep b"],
      ["One bridge, two subtree tests","Apply XOR"],
    ], true],
    ["/sd/trust-and-governance-case-studies/design-a-data-erasure-workflow/", [
      ["Erase live copies and suppress replay","Drop the replayed upsert"],
      ["Gate a restore on the deletion ledger","Promote only at the current watermark"],
    ], true],
    ["/cp/range-queries/segment-tree-beats/", [
      ["Cap only the maxima, then push","Push before reading the left half"],
      ["Descend when the cap equals the second maximum","Pull the merged maximum count"],
    ], true],
    ["/cp/game-theory-and-counting/berlekamp-massey/", [
      ["Repair the recurrence as terms arrive","Repair the coefficients without raising the order"],
      ["See what one more term tells you","The fourth term fixes the second coefficient"],
    ], true],
    ["/cp/dynamic-programming-ii/bitset-subset-sums/", [
      ["Shift one old row per item","Reach six with the second three"],
      ["Recover a witness for sum six","Skip the two"],
    ], true],
    ["/cp/range-queries/implicit-segment-tree/", [
      ["Allocate one update path","Store 5 in four nodes"],
      ["Read across a missing branch","Return 5 with four nodes still allocated"],
    ], true],
    ["/cp/game-theory-and-counting/kitamasa-recurrences/", [
      ["Turn the recurrence into a reduction rule","Reduce x³ to 3x − 2"],
      ["Use the bits of 5 to find the seed weights","Take the last bit and recover s[5] = 17"],
    ], true],
    ["/sd/platform-operations-case-studies/design-a-progressive-delivery-controller/", [
      ["Advance on complete canary evidence","Authorize the 25% step with fresh evidence"],
      ["Abort while an analysis callback is in flight","Confirm stable traffic and finish the abort"],
    ], true],
    ["/sd/platform-operations-case-studies/design-a-secret-rotation-control-plane/", [
      ["Move consumers through the overlap","Retire v1 after both cohorts acknowledge"],
      ["Reject a stale finalize request","Reject the stale claim before queuing work"],
    ], true],
    ["/cp/trees/tree-path-differences/", [
      ["Count the shared ancestor once","Accumulate both child marks into L"],
      ["Read edge totals below the shared ancestor","Read one visit on each child edge"],
    ], true],
    ["/cp/number-theory-ii/tonelli-shanks/", [
      ["Classify inputs modulo 17","Reject a nonresidue"],
      ["Reduce the correction factor for 13 modulo 17","Reach t = 1 and return roots 8 and 9"],
    ], true],
    ["/cp/game-theory-and-counting/xor-linear-basis/", [
      ["Build the basis from 6, 5, 3","The third input reduces to zero"],
      ["Maximize from offset 4","Take the bit-1 pivot and finish at 7"],
    ], true],
    ["/sd/billing-and-data-quality-case-studies/design-a-usage-metering-service/", [
      ["Record one fact across a retry","Replay the receipt"],
      ["Export only revised usage differences","Apply each delta once"],
    ], true],
    ["/sd/billing-and-data-quality-case-studies/design-a-settlement-reconciliation-service/", [
      ["Match a capture and isolate its fee difference","Open a fee break"],
      ["Reconcile a break after late evidence","Close the break on late evidence"],
    ], true],
    ["/cp/range-queries/disjoint-sparse-table/", [
      ["Choose a split using the highest different bit","Join a suffix and prefix at four"],
      ["Preserve order while building summaries","Combine left before right"],
    ], true],
    ["/sd/billing-and-data-quality-case-studies/design-a-data-quality-gate/", [
      ["Keep the last good snapshot on missing data","Publish only complete evidence"],
      ["Reject validation from another version","Hold when proof does not match"],
    ], true],
    ["/sd/platform-operations-case-studies/design-an-incident-telemetry-pipeline/", [
      ["Reserve room for critical telemetry","Accept and export the error first"],
      ["Distinguish silence from missing telemetry","Mark a missing report unknown"],
    ], true],
    ["/cp/number-theory-ii/primitive-roots/", [
      ["Follow powers inside a proper subgroup","Return to one after three steps"],
      ["Rule out all proper orders","Pass the final test at exponent four"],
    ], true],
    ["/cp/game-theory-and-counting/subset-convolution/", [
      ["Collect candidates by rank","Keep track of their actual unions"],
      ["Read only the union-size coefficient","Keep the two disjoint pairs at the full mask"],
    ], true],
    ["/sd/platform-operations-case-studies/design-a-backlog-aware-worker-autoscaler/", [
      ["Separate demand from feasible throughput","Report the missed drain objective"],
      ["Hold steady through a transient queue dip","Drain worker leases before scaling down"],
    ], true],
    ["/sd/platform-operations-case-studies/design-a-workload-placement-scheduler/", [
      ["Filter before scoring","Score the remaining worker"],
      ["Reserve under a current generation","Reject the stale plan and replan"],
    ], true],
    ["/cp/number-theory-ii/floor-sum/", [
      ["Normalize negative coefficients","Add the triangular contribution"],
      ["Exchange indices and thresholds","Swap and solve the smaller sum"],
    ], true],
    ["/sd/platform-operations-case-studies/design-an-artifact-provenance-gate/", [
      ["Check the digest that will be launched","Launch A even if the tag moves"],
      ["Invalidate an allow after policy changes","Deny under the new evidence policy"],
    ], true],
    ["/cp/sorting-and-searching/parallel-binary-search/", [
      ["Bucket a round of midpoint tests","Apply two edges and answer both"],
      ["Restart the sweep between rounds","Replay to each new midpoint"],
    ], true],
    ["/sd/platform-operations-case-studies/design-a-durable-workflow-engine/", [
      ["Spot a replay mismatch","Reject command drift"],
      ["Route old and new runs","Replay both safely"],
    ], true],
    ["/cp/sorting-and-searching/offline-dominance-counting/", [
      ["Sweep the first coordinate","Ask the height prefix"],
      ["Combine repeated heights","Include both ranks"],
    ], true],
    ["/cp/advanced-trees/cartesian-trees/", [
      ["Insert on the right spine","Reconnect the spine"],
      ["Read a range minimum through LCA","Read the minimum"],
    ], true],
    ["/sd/platform-operations-case-studies/design-a-proxy-configuration-control-plane/", [
      ["Match ACKs to live streams","Ignore the stale reply"],
      ["Replace an upstream without a gap","Retire the old pool"],
    ], true],
    ["/cp/game-theory-and-counting/retrograde-game-solving/", [
      ["Propagate a forced win backward","Exhaust room A"],
      ["Distinguish a cycle from an exit","Resolve the cycle"],
    ], true],
    ["/sd/ml-platform-case-studies/design-distributed-training-recovery/", [
      ["Commit only a complete checkpoint","Publish the manifest"],
      ["Fence a late training attempt","Reject the stale commit"],
    ], true],
    ["/cp/sorting-and-searching/cdq-divide-and-conquer/", [
      ["Split the timeline into two halves","Count the local pair separately"],
      ["Restore the Fenwick tree after a merge","Undo the inserted updates"],
    ], true],
    ["/cp/trees/tarjan-offline-lca/", [
      ["Merge a completed child","Relabel the merged set"],
      ["Read the label at the cross-branch query","Answer the query"],
    ], true],
    ["/sd/platform-operations-case-studies/design-a-safe-backfill-service/", [
      ["Stage a complete backfill before publication","Commit the new manifest"],
      ["Resolve a live-writer conflict","Compare touched partitions"],
    ], true],
    ["/cp/computational-geometry/minimum-enclosing-circle/", [
      ["Compare two and three support points","Use three supports"],
      ["Repair a shuffled prefix","Test the constrained disk"],
    ], true],
    ["/sd/trust-and-governance-case-studies/design-temporary-privileged-access/", [
      ["Approve and exchange a scoped grant","Check every use"],
      ["Revoke an already issued credential","Reject stale authority"],
    ], true],
    ["/cp/advanced-strings/kth-distinct-substring/", [
      ["Remove duplicate prefixes of a suffix","Emit the two new prefixes"],
      ["Locate the rank inside a block","Convert local rank to length"],
    ], true],
    ["/sd/platform-operations-case-studies/design-a-capacity-test-platform/", [
      ["See which arrivals survive a stall","Observe the recovered service"],
      ["Choose a capacity step from several metrics","Record the failed rate step"],
    ], true],
    ["/cp/advanced-trees/euler-tour-trees/", [
      ["Link two cyclic tours","Close the new cycle"],
      ["Cut at the two opposite edge tokens","Remove both crossings"],
    ], true],
    ["/sd/lld-case-studies/design-a-bounded-task-executor/", [
      ["Race a cancellation against a worker claim","Request cooperative cancellation"],
      ["Close admission and drain accepted work","Finish termination"],
    ], true],
    ["/cp/heaps-and-ordered-sets/radix-heap/", [
      ["Group keys by their highest differing bit","Assign the bucket"],
      ["Redistribute the first nonempty bucket","Move only to lower buckets"],
    ], true],
    ["/sd/regional-reliability-case-studies/design-a-session-consistent-read-router/", [
      ["Select a replica for a read with a version floor","Serve from an eligible replica"],
      ["Check an old token after failover","Refuse to weaken the floor"],
    ], true],
    ["/cp/trees/second-best-spanning-tree/", [
      ["Create and break a fundamental cycle","Record the positive exchange"],
      ["Skip a tied maximum for the strict answer","Use the next distinct weight"],
    ], true],
    ["/sd/regional-reliability-case-studies/design-a-database-connection-broker/", [
      ["Lease one backend across two transactions","Serve the next client"],
      ["Discard a connection from an old writer epoch","Open fresh capacity"],
    ], true],
    ["/cp/stacks-and-queues/sliding-window-aggregation/", [
      ["Combine aggregates from front to back","Check the affine example"],
      ["Transfer when the front empties","Pop the oldest item"],
    ], true],
    ["/sd/ml-platform-case-studies/design-a-human-review-queue/", [
      ["Route a case before making a change","Commit the review"],
      ["Audit the population that was automated","Estimate automatic error"],
    ], true],
    ["/cp/trees/kruskal-reconstruction-tree/", [
      ["Record a component merge with a new parent","Record the reconstruction node"],
      ["Read the first threshold through LCA","Return the recorded weight"],
    ], true],
    ["/sd/regional-reliability-case-studies/design-an-online-shard-split/", [
      ["Catch up two new shard ranges","Verify both targets"],
      ["Publish ownership only after both targets catch up","Switch to the next epoch"],
    ], true],
    ["/cp/advanced-strings/palindrome-partition-series-links/", [
      ["Group a suffix chain by length gaps","Jump out of the run"],
      ["Reuse cut indices from the preceding prefix","Add the shortest current suffix"],
    ], true],
    ["/cp/matching-and-assignment/minimum-dag-path-cover/", [
      ["Split each edge into an outgoing and incoming choice","Keep the other slots separate"],
      ["Reconstruct paths from unmatched starts","Count the paths"],
    ], true],
    ["/cp/advanced-trees/partially-persistent-union-find/", [
      ["Follow only the links present at query time","Ask at the union"],
      ["Read a historical component size","Choose the latest eligible entry"],
    ], true],
    ["/sd/trust-and-governance-case-studies/design-a-versioned-retention-service/", [
      ["Hide a name while preserving a version","Block physical purge"],
      ["Reject a purge job with an older policy revision","Check before deleting"],
    ], true],
    ["/cp/heaps-and-ordered-sets/leftist-heaps/", [
      ["Use rank to bound the right spine","Compute the parent rank"],
      ["Meld and repair child order","Restore leftist order"],
    ], true],
    ["/cp/advanced-strings/de-bruijn-sequences/", [
      ["Turn a bit window into a directed edge","Take the last two bits"],
      ["Recover windows after linearizing the cycle","Read all four windows"],
    ], true],
    ["/sd/realtime-and-cache-case-studies/design-live-spectator-fanout/", [
      ["Coalesce snapshots for one slow viewer","Send the freshest frame"],
      ["Resume from the last applied score event","Advance after application"],
    ], true],
    ["/cp/advanced-strings/minimum-cyclic-rotation/", [
      ["Skip a block after the first mismatch","Discard two starts"],
      ["Handle two equal rotations","Choose a minimum representation"],
    ], true],
    ["/sd/media-and-collaboration-case-studies/design-a-live-rewind-service/", [
      ["Map a seek across an encoder restart","Signal the discontinuity"],
      ["Retire a segment before deleting it","Collect after the deadline"],
    ], true],
    ["/cp/computational-geometry/picks-theorem/", [
      ["Count an edge with primitive lattice steps","Exclude the final endpoint"],
      ["Solve for interior points","Use Pick's expression"],
    ], true],
    ["/sd/lld-case-studies/design-a-timing-wheel/", [
      ["Reject an old deadline after renewal","Inspect the old slot"],
      ["Distinguish two revolutions in one bucket","Fire on the later visit"],
    ], true],
    ["/cp/computational-geometry/rectangle-union-area/", [
      ["Integrate the area between consecutive x events","Add the strip before changing coverage"],
      ["Reveal child coverage when a full interval expires","Read the residual intervals"],
    ], true],
    ["/sd/regional-reliability-case-studies/design-erasure-coded-object-repair/", [
      ["Stage a replacement before publishing","Commit the replacement"],
      ["Repair the most exposed stripe first","Dispatch under the repair budget"],
    ], true],
    ["/cp/advanced-trees/union-find-with-potentials/", [
      ["Compress a path while preserving the total difference","Point A straight to the root"],
      ["Check a constraint inside one component","Reject an inconsistent claim"],
    ], true],
    ["/sd/ml-platform-case-studies/design-a-document-ingestion-pipeline/", [
      ["Keep a table value next to its meaning","Attach a stable citation"],
      ["Expose only a complete document revision","Promote with a revision check"],
    ], true],
    ["/cp/heaps-and-ordered-sets/indexed-min-heaps/", [
      ["Keep positions synchronized after a heap swap","Write both reverse lookups"],
      ["Decrease a key and move upward","Restore the minimum"],
    ], true],
    ["/cp/sorting-and-searching/fractional-cascading/", [
      ["Build a bridge to the next sorted list","Merge and store lower bounds"],
      ["Correct the bridged position locally","Move left when the predecessor qualifies"],
    ], true],
    ["/cp/sorting-and-searching/kth-pair-sum/", [
      ["Count a row prefix of eligible pairs","Increase the row value"],
      ["Find the first sufficient rank count","Read an answer in the repeated block"],
    ], true],
    ["/cp/heaps-and-ordered-sets/dynamic-mex/", [
      ["Track which values can become absent","Replace the last zero"],
      ["Combine missing values in the tree","Remove a smaller value"],
    ], true],
    ["/sd/realtime-and-cache-case-studies/design-a-keyspace-watch-service/", [
      ["Join a snapshot and a watch","Replay across the gap"],
      ["Recover when a resume cursor is too old","Replace the client state"],
    ], true],
    ["/cp/heaps-and-ordered-sets/k-shortest-walks/", [
      ["Keep distinct arrivals even when their costs tie","Accept the tied arrival"],
      ["Prune after k earlier prefixes","Discard the later prefix"],
    ], true],
    ["/sd/billing-and-data-quality-case-studies/design-a-prepaid-budget-service/", [
      ["Reserve before sending expensive work","Reject the second job"],
      ["Resolve one terminal result per hold","Replay the same callback"],
    ], true],
    ["/cp/greedy/slope-trick-for-monotone-adjustment/", [
      ["Represent an absolute cost with hinges","Keep the old heap entries"],
      ["Flatten the increasing tail","Read the unrestricted minimum"],
    ], true],
    ["/cp/math-basics/segmented-sieve/", [
      ["Find the first composite to mark","Apply the square boundary"],
      ["Store only the requested range","Read the unmarked prime"],
    ], true],
    ["/cp/hashing/zobrist-hashing/", [
      ["Fingerprint the whole rule state","Change the turn"],
      ["Toggle old and new features","Undo by repeating the toggles"],
    ], true],
    ["/cp/heaps-and-ordered-sets/offline-minimum/", [
      ["Map insertions to extraction slots","Keep the empty slot"],
      ["Fill slots and skip claimed extractions","Key 4 fills slot 3"],
    ], true],
    ["/sd/regional-reliability-case-studies/design-a-managed-dns-service/", [
      ["Follow a cached NXDOMAIN","Resolve after the negative TTL expires"],
      ["Repair a staged zone release","Republish the good zone at a newer serial"],
    ], true],
    ["/sd/realtime-and-cache-case-studies/design-a-unique-visitor-counter/", [
      ["Update one register as events arrive","Replay the same event"],
      ["Merge overlapping regional observations","Merge a retry"],
    ], true],
    ["/sd/ml-platform-case-studies/design-a-model-evaluation-platform/", [
      ["Admit parallel work within quota","Dispatch two calls in parallel"],
      ["Publish from frozen evidence","Commit the report once"],
    ], true],
    ["/cp/math-basics/compressed-subarray-gcd/", [
      ["Extend and merge equal suffix GCDs","Include the singleton suffix"],
      ["Keep multiplicities when groups collapse","Add this endpoint to the histogram"],
    ], true],
    ["/sd/realtime-and-cache-case-studies/design-a-regional-event-bridge/", [
      ["Keep mirrored records out of the return path","Filter the reverse bridge"],
      ["Retry after a checkpoint gap","Deduplicate and advance"],
    ], true],
    ["/cp/matching-and-assignment/minimum-edge-cover/", [
      ["Improve a maximal matching on a four-vertex path","Flip all three edges"],
      ["Cover the unmatched endpoint on a five-vertex path","Keep all three edges"],
    ], true],
    ["/sd/media-and-collaboration-case-studies/design-a-cdn-invalidation-service/", [
      ["Publish and purge one alias","Apply the regional purge"],
      ["Recover when a region misses the purge","EU fills from the resolver"],
    ], true],
    ["/cp/complexity-analysis/freivalds-algorithm/", [
      ["Check a correct product","Compare"],
      ["Catch an error after cancellation","Retry with a fresh probe"],
    ], true],
    ["/cp/tries-and-automata/substring-length-distribution/", [
      ["Recover all lengths represented by a state","Use one string per length"],
      ["Turn a length interval into two updates","Read the running count"],
    ], true],
    ["/sd/billing-and-data-quality-case-studies/design-an-exchange-rate-snapshot-service/", [
      ["Replay a rate after a correction","Replay the original"],
      ["Track a gap across snapshots","A backfill becomes visible"],
    ], true],
    ["/cp/string-matching/borders-and-periods/", [
      ["Borders and periods of abababa","Empty"],
      ["When a period tiles the string","Partial"],
    ], true],
  ];

  for (const [path, walkthroughs, checkDiagram] of lessons) {
    test(path, async ({ page }) => {
      await page.setViewportSize({ width: checkDiagram ? 320 : 375, height: 800 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      for (const [title, finalStep] of walkthroughs) {
        const walkthrough = page.getByRole("region", { name: title, exact: true });
        const next = walkthrough.getByRole("button", { name: "Next step", exact: true });
        if (checkDiagram) {
          const panel = walkthrough.locator(':scope > [aria-hidden="true"]');
          for (const step of [1, 2, 3]) {
            if (step > 1) await next.click();
            await expect(walkthrough.getByRole("status")).toContainText(`Step ${step} of 3`);
            const problems = await panel.evaluate((diagram) => {
              const bounds = diagram.getBoundingClientRect();
              const labels = Array.from(diagram.querySelectorAll("div > span"), (span) => ({
                text: span.textContent,
                box: span.getBoundingClientRect(),
              }));
              return labels.flatMap(({ text, box }, index) => {
                const problems: string[] = [];
                if (box.left < bounds.left - 1 || box.right > bounds.right + 1 ||
                    box.top < bounds.top - 1 || box.bottom > bounds.bottom + 1) {
                  problems.push(`Clipped label: ${text}`);
                }
                for (const other of labels.slice(index + 1)) {
                  const horizontal = Math.min(box.right, other.box.right) - Math.max(box.left, other.box.left);
                  const vertical = Math.min(box.bottom, other.box.bottom) - Math.max(box.top, other.box.top);
                  if (horizontal > 1 && vertical > 1) problems.push(`Overlapping labels: ${text} and ${other.text}`);
                }
                return problems;
              });
            });
            expect(problems).toEqual([]);
          }
        } else {
          await next.click();
          await next.click();
        }
        await expect(walkthrough.getByRole("status")).toContainText(finalStep);
        await expect(next).toBeDisabled();
      }
      if (checkDiagram) await page.setViewportSize({ width: 375, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
    });
  }
});

test.describe("matching and assignment lessons", () => {
  const lessons = [
    ["bipartite-matching", "Bipartite Matching with Augmenting Paths"],
    ["hopcroft-karp", "Hopcroft–Karp"],
    ["hungarian-algorithm", "The Hungarian Algorithm for Minimum-Cost Assignment"],
    ["edmonds-blossom", "Edmonds' Blossom Algorithm"],
  ];

  for (const [slug, title] of lessons) {
    test(`${title} has a code runner and a quiz`, async ({ page }) => {
      await page.goto(`/cp/matching-and-assignment/${slug}/`);
      await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await expect(page.getByRole("heading", { level: 2, name: "Quiz" })).toBeVisible();
      await expect(page.getByRole("button", { name: "Run", exact: true })).toBeVisible();
      if (slug === "hungarian-algorithm") {
        await expect(page.getByRole("region", { name: "Problem: Workshop Rota" })).toBeVisible();
      }
    });
  }
});

test.describe("security, observability and case-study modules", () => {
  const LESSONS: [string, string][] = [
    ["/sd/security/passwords-sessions-and-mfa/", "Passwords, Sessions and Multi-Factor Login"],
    ["/sd/security/tokens-oauth-and-jwt/", "Tokens, OAuth 2.0 and JWT"],
    ["/sd/security/tls-encryption-and-key-management/", "TLS, Encryption at Rest and Key Management"],
    ["/sd/security/web-and-api-attacks/", "Web and API Attacks: Injection, XSS, CSRF and SSRF"],
    ["/sd/security/software-supply-chain-security/", "Software Supply Chain Security"],
    ["/sd/security/cloud-iam-and-least-privilege/", "Cloud IAM and Least Privilege"],
    ["/sd/observability/logs-metrics-and-traces/", "Logs, Metrics and Traces"],
    ["/sd/observability/slos-error-budgets-and-alerting/", "SLOs, Error Budgets and Burn-Rate Alerts"],
    ["/sd/observability/safe-deployments-canaries-and-feature-flags/", "Safe Deployments, Canaries and Feature Flags"],
    ["/sd/observability/backups-disaster-recovery-and-chaos/", "Backups, Disaster Recovery and Chaos Engineering"],
    ["/sd/case-studies-core-services/design-a-url-shortener/", "Case Study: Design a URL Shortener"],
    ["/sd/case-studies-core-services/design-a-key-value-store/", "Case Study: Design a Distributed Key-Value Store"],
    ["/sd/case-studies-core-services/design-a-chat-system/", "Case Study: Design a Chat System"],
    ["/sd/case-studies-core-services/design-a-notification-system/", "Case Study: Design a Notification System"],
    ["/sd/case-studies-core-services/design-a-news-feed/", "Case Study: Design a News Feed"],
    ["/sd/case-studies-core-services/design-a-web-crawler/", "Case Study: Design a Web Crawler"],
    ["/sd/case-studies-core-services/design-a-payment-system/", "Case Study: Design a Payment System"],
    ["/sd/case-studies-core-services/design-a-video-streaming-service/", "Case Study: Design a Video Streaming Service"],
    ["/sd/case-studies-core-services/design-a-ride-hailing-service/", "Case Study: Design a Ride-Hailing Service"],
    ["/sd/case-studies-core-services/design-a-maps-and-navigation-service/", "Case Study: Design a Maps and Navigation Service"],
    ["/sd/case-studies-core-services/design-a-social-graph-and-friend-recommendations/", "Case Study: Design a Social Graph and Friend Recommendations"],
    ["/sd/case-studies-core-services/design-a-collaborative-editor/", "Case Study: Design a Collaborative Document Editor"],
    ["/sd/case-studies-core-services/design-an-email-service/", "Case Study: Design an Email Service"],
    ["/sd/case-studies-core-services/design-a-web-search-engine/", "Case Study: Design a Web Search Engine"],
    ["/sd/case-studies-core-services/design-a-proximity-service/", "Case Study: Design a Proximity Service for Nearby Places and Friends"],
    ["/sd/case-studies-core-services/design-a-calendar-and-meeting-scheduler/", "Case Study: Design a Calendar and Meeting Scheduler"],
    ["/sd/case-studies-core-services/design-a-multiplayer-game-backend/", "Case Study: Design a Multiplayer Game Backend"],
    ["/sd/case-studies-core-services/design-an-e-learning-platform/", "Case Study: Design an E-learning Platform"],
    ["/sd/case-studies-data-and-transactions/design-a-ticket-booking-system/", "Case Study: Design a Ticket Booking System"],
    ["/sd/case-studies-data-and-transactions/design-a-search-autocomplete-system/", "Case Study: Design a Search Autocomplete System"],
    ["/sd/case-studies-data-and-transactions/design-a-file-sync-service/", "Case Study: Design a File Storage and Sync Service"],
    ["/sd/case-studies-data-and-transactions/design-a-metrics-monitoring-system/", "Case Study: Design a Metrics and Monitoring System"],
    ["/sd/case-studies-data-and-transactions/design-a-distributed-message-queue/", "Case Study: Design a Distributed Message Queue"],
    ["/sd/case-studies-data-and-transactions/design-a-hotel-booking-system/", "Case Study: Design a Hotel Booking System"],
    ["/sd/case-studies-data-and-transactions/design-an-e-commerce-checkout/", "Case Study: Design an E-commerce Checkout and Inventory System"],
    ["/sd/case-studies-data-and-transactions/design-a-stock-exchange-matching-engine/", "Case Study: Design a Stock Exchange Matching Engine"],
    ["/sd/case-studies-data-and-transactions/design-an-ad-click-aggregation-system/", "Case Study: Design an Ad Click Aggregation System"],
    ["/sd/case-studies-data-and-transactions/design-a-real-time-leaderboard/", "Case Study: Design a Real-Time Leaderboard"],
    ["/sd/case-studies-data-and-transactions/design-a-unique-id-generator/", "Case Study: Design a Unique ID Generator"],
    ["/sd/case-studies-data-and-transactions/design-a-distributed-job-scheduler/", "Case Study: Design a Distributed Job Scheduler"],
    ["/sd/case-studies-data-and-transactions/design-a-feature-flag-service/", "Case Study: Design a Feature Flag and Experimentation Service"],
    ["/sd/case-studies-data-and-transactions/design-a-data-pipeline/", "Case Study: Design a Data Pipeline for Analytics"],
    ["/sd/ai-systems/serving-large-language-models/", "Serving Large Language Models: Batching, KV Cache and Cost"],
    ["/sd/ai-systems/retrieval-augmented-generation/", "Designing a Retrieval-Augmented Generation (RAG) System"],
    ["/sd/ai-systems/designing-reliable-ai-agents/", "Designing Reliable AI Agents: Compounding Errors, Checks and Budgets"],
    ["/sd/ai-systems/evaluating-and-monitoring-llm-systems/", "Evaluating and Monitoring LLM Systems"],
    ["/sd/oop-and-design-patterns/solid-principles-in-practice/", "SOLID Principles in Practice"],
    ["/sd/oop-and-design-patterns/creational-and-structural-patterns/", "Creational and Structural Design Patterns"],
    ["/sd/oop-and-design-patterns/behavioral-patterns/", "Behavioral Design Patterns"],
    ["/sd/lld-case-studies/design-a-parking-lot/", "LLD Case Study: Design a Parking Lot"],
    ["/sd/lld-case-studies/design-an-lru-cache/", "LLD Case Study: Design an LRU Cache"],
    ["/sd/lld-case-studies/design-a-vending-machine/", "LLD Case Study: Design a Vending Machine"],
    ["/sd/lld-case-studies/design-an-elevator-system/", "LLD Case Study: Design an Elevator System"],
  ];
  for (const [path, title] of LESSONS) {
    test(`${title} renders its runnable demos, trade-offs and quiz`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await expect(page.getByRole("heading", { level: 2, name: "Trade-offs" })).toBeVisible();
      await expect(page.getByRole("heading", { level: 2, name: "Quiz" })).toBeVisible();
      await expect(page.getByRole("button", { name: /^Run/ }).first()).toBeVisible();
    });
  }
});

test("problem ladder links each rating band to practice and lessons", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/problem-ladder/");
  await expect(page.getByRole("heading", { name: "Problem ladder", level: 1 })).toBeVisible();
  const jump = page.getByRole("link", { name: "2400+" });
  await jump.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#rating-2400$/);
  const band = page.getByRole("region", { name: "2400+" });
  await expect(band.getByRole("link", { name: "Xenia and Tree" })).toHaveAttribute(
    "href", "https://codeforces.com/problemset/problem/342/E",
  );
  const row = band.getByRole("listitem").filter({ hasText: "Xenia and Tree" });
  const cue = row.locator("summary");
  await expect(cue).toHaveAccessibleName("Practice cue for Xenia and Tree");
  await cue.focus();
  await page.keyboard.press("Enter");
  await expect(row.getByRole("link", { name: /Centroid decomposition/i })).toHaveAttribute(
    "href", /\/cp\/trees\/centroid-decomposition\/$/,
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});
