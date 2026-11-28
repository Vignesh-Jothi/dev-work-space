import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Pill, PageTitle } from "./Pill";

const FEED = [
  { id: 1, type: "learn", tag: "AI", title: "Treat LLM output as a draft, not an answer", blurb: "Review generated code the way you'd review a junior dev's PR — check assumptions, edge cases, and dependencies before merging." },
  { id: 2, type: "unlearn", tag: "Backend", title: "Premature microservices", blurb: "Splitting a young codebase into a dozen services buys you network latency and deploy pain long before it buys you scale." },
  { id: 3, type: "learn", tag: "System Design", title: "Design for read/write ratio first", blurb: "Most systems are read-heavy. Caching and read-replicas usually beat a rewrite — profile before you re-architect." },
  { id: 4, type: "unlearn", tag: "JS", title: "Reaching for Redux by default", blurb: "Most apps never need a global store. Local state, context, or a query cache (React Query/SWR) covers 90% of cases." },
  { id: 5, type: "learn", tag: "Career", title: "Write the design doc before the code", blurb: "A one-page doc that states the problem, options, and tradeoffs catches bad architecture while it's still cheap to change." },
  { id: 6, type: "unlearn", tag: "DB", title: "Normalizing everything to 3NF", blurb: "Strict normalization can turn simple reads into five-table joins. Denormalize deliberately where reads dominate writes." },
  { id: 7, type: "learn", tag: "Testing", title: "Test behavior, not implementation", blurb: "Tests that assert on internal function calls break on every refactor. Assert on inputs and outputs instead." },
  { id: 8, type: "unlearn", tag: "Career", title: "'Full rewrite' as the fix for legacy code", blurb: "Rewrites underestimate hidden business logic almost every time. Strangler-fig migrations ship value continuously instead." },
  { id: 9, type: "learn", tag: "AI", title: "Small, focused prompts beat mega-prompts", blurb: "Breaking a task into steps you can verify individually gives better results than one prompt trying to do everything." },
  { id: 10, type: "unlearn", tag: "System Design", title: "Chasing 100% uptime SLAs by default", blurb: "Every extra nine costs real engineering effort. Match the SLA to what the business actually needs, not to vanity." },
  { id: 11, type: "learn", tag: "DB", title: "Index for your actual query patterns", blurb: "Indexing every column 'just in case' slows writes and bloats storage. Index what EXPLAIN tells you is slow." },
  { id: 12, type: "unlearn", tag: "JS", title: "Deeply nested class hierarchies", blurb: "Composition over inheritance still holds — small, combinable functions age better than a tall 'is-a' tree." },
];
const TAGS = ["All", ...Array.from(new Set(FEED.map((f) => f.tag)))];

export function LearnTab() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");
  const [kind, setKind] = useState("all");

  const filtered = useMemo(() => {
    return FEED.filter((f) => {
      if (tag !== "All" && f.tag !== tag) return false;
      if (kind !== "all" && f.type !== kind) return false;
      if (query && !(f.title + f.blurb).toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [query, tag, kind]);

  return (
    <div>
      <PageTitle>What to pick up, and what to put down</PageTitle>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <label className="flex items-center gap-2 flex-1 px-3 h-10 rounded border border-border bg-panel focus-within:border-ink transition-colors cursor-text">
          <Search size={16} className="text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes"
            aria-label="Search notes"
            className="font-sans bg-transparent outline-none focus-visible:!outline-none text-sm flex-1 self-stretch text-textMain placeholder:text-muted"
          />
        </label>
        <div className="flex gap-1">
          <Pill active={kind === "all"} onClick={() => setKind("all")}>All</Pill>
          <Pill active={kind === "learn"} onClick={() => setKind("learn")}>Pick up</Pill>
          <Pill active={kind === "unlearn"} onClick={() => setKind("unlearn")}>Put down</Pill>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-6">
        {TAGS.map((t) => (
          <Pill key={t} active={tag === t} onClick={() => setTag(t)}>{t}</Pill>
        ))}
      </div>

      {/* ruled like lined paper: + to pick up, struck through in red pencil to put down */}
      <ul className="border-t border-border">
        {filtered.map((f) => {
          const learn = f.type === "learn";
          return (
            <li key={f.id} className="grid grid-cols-[28px_1fr] sm:grid-cols-[28px_1fr_auto] gap-x-3 py-5 border-b border-border">
              <span aria-hidden="true" className={`font-mono text-lg leading-6 font-medium ${learn ? "text-textMain" : "text-accent"}`}>
                {learn ? "+" : "−"}
              </span>
              <div className="max-w-[68ch]">
                <h3 className={`font-medium leading-6 text-textMain ${learn ? "" : "line-through decoration-accent decoration-[1.5px]"}`}>
                  <span className="sr-only">{learn ? "Pick up: " : "Put down: "}</span>
                  {f.title}
                </h3>
                <p className="text-sm leading-6 mt-1 text-muted">{f.blurb}</p>
              </div>
              <span className="col-start-2 sm:col-start-auto mt-2 sm:mt-0 text-sm leading-6 text-muted">{f.tag}</span>
            </li>
          );
        })}
      </ul>
      {filtered.length === 0 && (
        <p className="text-sm text-muted py-10">
          No notes match. Clear the search or pick another tag.
        </p>
      )}
    </div>
  );
}
