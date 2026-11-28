// Filter chip. The chosen one is circled in red pencil, the way you'd circle an answer on the pad.
export function Pill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`font-sans text-sm px-3 h-8 rounded-full border-[1.5px] transition-colors duration-150 active:scale-[0.98] ${
        active
          ? "border-accent text-textMain"
          : "border-transparent text-muted hover:text-textMain hover:bg-raised"
      }`}
    >
      {children}
    </button>
  );
}

// Page title. One per tab.
export function PageTitle({ children }) {
  return (
    <h1 className="text-[32px] sm:text-[40px] leading-[1.1] font-semibold tracking-[-0.025em] text-textMain mb-8 max-w-[22ch] [text-wrap:balance]">
      {children}
    </h1>
  );
}

// Section title.
export function SectionTitle({ children, className = "" }) {
  return <h2 className={`text-lg font-semibold tracking-[-0.01em] text-textMain mb-3 ${className}`}>{children}</h2>;
}

// Ruled reading list: link titles in blue ink, one line of context under each.
export function ReadingList({ items }) {
  return (
    <ul className="border-t border-border">
      {items.map((r) => (
        <li key={r.url} className="py-3 border-b border-border">
          <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-medium text-ink underline-offset-4 decoration-[1.5px] hover:underline">
            {r.title}
          </a>
          <p className="text-sm leading-6 mt-1 text-muted max-w-[68ch]">{r.blurb}</p>
        </li>
      ))}
    </ul>
  );
}

// Ruled glossary in two columns: term on the left, meaning on the right. `mono` for terms that are code.
export function TermList({ items, mono = false }) {
  return (
    <dl className="border-t border-border">
      {items.map((t) => (
        <div key={t.term} className="grid sm:grid-cols-[200px_1fr] gap-x-6 gap-y-1 py-3 border-b border-border">
          <dt className={`${mono ? "font-mono text-sm" : "font-medium"} leading-6 text-textMain`}>{t.term}</dt>
          <dd className="text-sm leading-6 text-muted max-w-[68ch]">{t.desc}</dd>
        </div>
      ))}
    </dl>
  );
}
