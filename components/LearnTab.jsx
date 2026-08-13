import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Pill, Eyebrow } from "./Pill";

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
      <Eyebrow colorKey="amber">learn.md — curated signal from the web</Eyebrow>
      <h2 className="font-sans text-3xl font-bold mb-6 text-textMain tracking-tight">
        What to pick up.<br/>What to put down.
      </h2>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex items-center gap-2 flex-1 px-4 py-2.5 rounded-xl border border-border bg-panel shadow-sm focus-within:ring-2 focus-within:ring-blue/30 focus-within:border-blue/50 transition-all">
          <Search size={16} className="text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics..."
            className="font-sans bg-transparent outline-none text-sm flex-1 text-textMain placeholder:text-muted/60"
          />
        </div>
        <div className="flex gap-2">
          <Pill active={kind === "all"} onClick={() => setKind("all")} colorKey="muted">All</Pill>
          <Pill active={kind === "learn"} onClick={() => setKind("learn")} colorKey="green">Learn</Pill>
          <Pill active={kind === "unlearn"} onClick={() => setKind("unlearn")} colorKey="red">Unlearn</Pill>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {TAGS.map((t) => (
          <Pill key={t} active={tag === t} onClick={() => setTag(t)} colorKey="blue">{t}</Pill>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {filtered.map((f) => {
          const learn = f.type === "learn";
          const badgeClass = learn ? "bg-green/10 text-green border-green/20" : "bg-red/10 text-red border-red/20";
          
          return (
            <div key={f.id} className="p-5 rounded-2xl border border-border bg-panel shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 group">
              <div className="flex items-center justify-between mb-3">
                <span className={`font-mono text-[10px] font-semibold px-2 py-1 rounded-md border ${badgeClass}`}>
                  {learn ? "LEARN" : "UNLEARN"}
                </span>
                <span className="font-mono text-[11px] text-muted">{f.tag}</span>
              </div>
              <h3 className="font-sans font-semibold mb-2 text-textMain group-hover:text-blue transition-colors">
                {f.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-muted">
                {f.blurb}
              </p>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="font-sans text-sm col-span-2 text-muted text-center py-10 bg-raised rounded-xl border border-border border-dashed">
            Nothing matches that filter yet — try a different tag or search term.
          </p>
        )}
      </div>
    </div>
  );
}
