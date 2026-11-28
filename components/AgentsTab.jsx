import { useMemo, useState } from "react";
import { BookOpen, CheckCircle2, XCircle, FileText, ListChecks, Bot, ExternalLink, Copy, Check } from "lucide-react";

import { Eyebrow } from "./Pill";

const AGENT_STATS = [
  { label: "open-source repos using it", value: "60k+", url: "https://agents.md/" },
  { label: "tools listed on agents.md", value: "20+", url: "https://agents.md/" },
  // shortcut: from Codex's project_doc_max_bytes default, not re-verified; link a source when confirmed
  { label: "Codex default size cap", value: "32 KiB" },
  { label: "recommended length", value: "<150 lines" },
];

const AGENT_DOS = [
  "Put executable commands near the top, with real flags — `pytest -v`, not just \"run tests\".",
  "Use a three-tier Boundaries section: Always do / Ask first / Never do.",
  "Write it by hand. Research shows hand-written files modestly help; LLM-generated ones tend to hurt.",
  "Use a decision table when there are 2-3 valid approaches, so the agent doesn't guess.",
  "Point at file:line locations instead of pasting code snippets that will drift out of date.",
  "Split large monorepos into nested AGENTS.md files per package or directory.",
];
const AGENT_DONTS = [
  "Don't duplicate what's already in the README — every redundant line eats context budget.",
  "Don't write vague rules like \"write clean code\" — say exactly what that means here.",
  "Don't list directory structure the agent can discover in a couple of tool calls anyway.",
  "Don't let two sections quietly contradict each other.",
  "Don't assume every tool reads the same file — Claude Code looks for CLAUDE.md, not AGENTS.md.",
  "Don't treat it as a one-time scratchpad — treat it as infrastructure and revisit it as the project changes.",
];

const AGENT_SECTIONS = [
  { name: "Overview", desc: "One or two lines: what this project is and does. The \"why\", not the file tree." },
  { name: "Commands", desc: "Exact, copy-pasteable commands for install, dev, build, test, and lint." },
  { name: "Boundaries", desc: "Always do / Ask first / Never do — the single highest-leverage section." },
  { name: "Code style", desc: "A short real snippet from the codebase beats three paragraphs of description." },
  { name: "Testing", desc: "Framework, how to run a single test, mocking conventions, coverage bar." },
  { name: "Git workflow", desc: "Branch naming, commit format, what a \"ready\" PR checklist looks like." },
];

const AGENT_RESOURCES = [
  { title: "agents.md — the official spec", blurb: "The canonical explainer and format reference, maintained as an open standard across the agent ecosystem.", url: "https://agents.md/" },
  { title: "agentsmd/agents.md on GitHub", blurb: "Source repository for the spec, plus the reference site and examples.", url: "https://github.com/agentsmd/agents.md" },
  { title: "GitHub Blog — lessons from 2,500+ files", blurb: "A study of what the best-performing AGENTS.md files do differently, and the most common mistakes.", url: "https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/" },
  { title: "OpenAI Codex — AGENTS.md guide", blurb: "How Codex discovers and layers global vs. project-level AGENTS.md files.", url: "https://developers.openai.com/codex/guides/agents-md" },
  { title: "Claude Docs", blurb: "Official documentation for Claude Code, CLAUDE.md, skills, and the Claude API.", url: "https://docs.claude.com" },
  { title: "Model Context Protocol", blurb: "The open standard for connecting agents to tools and data sources — pairs naturally with an AGENTS.md.", url: "https://modelcontextprotocol.io" },
];

function defaultAgentForm() {
  return {
    projectName: "my-app",
    stack: "Next.js 15, TypeScript, pnpm",
    install: "pnpm install",
    dev: "pnpm dev",
    build: "pnpm build",
    test: "pnpm test -- --run",
    lint: "pnpm lint",
    always: "Run the test suite before opening a PR\nFix lint errors surfaced by the linter\nStage only the files explicitly touched (never `git add -A`)",
    askFirst: "Any change to database migration files\nAdding a new dependency\nAny change to CI/CD config",
    never: "Push directly to main\nCommit secrets or .env files\nRun destructive database commands",
    codeStyle: "Functional components with hooks, no class components. Colocate a component's styles and tests next to it.",
    testing: "Vitest + Testing Library. Run a single file with `pnpm test path/to/file.test.ts`.",
  };
}

function buildAgentsMd(f) {
  const bullets = (s) => s.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => `- ${l}`).join("\n");
  return `# AGENTS.md

## Overview
${f.projectName} — stack: ${f.stack}

## Commands
- Install: \`${f.install}\`
- Dev server: \`${f.dev}\`
- Build: \`${f.build}\`
- Test: \`${f.test}\`
- Lint: \`${f.lint}\`

## Boundaries

### Always do
${bullets(f.always)}

### Ask first
${bullets(f.askFirst)}

### Never do
${bullets(f.never)}

## Code style
${f.codeStyle}

## Testing
${f.testing}
`;
}

export function AgentsTab() {
    const [form, setForm] = useState(defaultAgentForm());
  const [copied, setCopied] = useState(false);
  const md = useMemo(() => buildAgentsMd(form), [form]);
  const lineCount = md.split("\n").length;
  const byteSize = new Blob([md]).size;

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const copyMd = () => {
    navigator.clipboard?.writeText(md).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const inputCls = "font-mono  text-sm px-3 py-2 rounded-lg border outline-none w-full";
  const inputStyle = "border-border bg-main text-textMain";
  const fieldLabel = (t) => <span className="font-mono text-xs block mb-1 text-muted">{t}</span>;

  return (
    <div>
      <Eyebrow>agents.md — briefing your AI agent</Eyebrow>
      <h1 className="font-sans text-3xl font-medium mb-6 text-textMain tracking-tight">Write context files agents actually use</h1>

      {/* stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {AGENT_STATS.map((s) => (
          <div key={s.label} className="p-4 rounded-xl border glass-panel">
            <div className="font-mono text-xs text-muted">{s.label}</div>
            <div className="font-mono font-medium text-xl mt-1 text-textMain tabular-nums">{s.value}</div>
            {s.url && (
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 font-mono text-[11px] text-muted underline underline-offset-2 hover:text-textMain transition-colors">
                source
              </a>
            )}
          </div>
        ))}
      </div>

      {/* do / don't */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-xl border glass-panel">
          <div className="flex items-center gap-1.5 mb-2">
            <CheckCircle2 size={16} className="text-muted" />
            <h3 className="font-sans font-medium text-sm text-green">Do</h3>
          </div>
          <ul className="space-y-2">
            {AGENT_DOS.map((d, i) => (
              <li key={i} className="font-sans text-sm leading-relaxed text-muted">· {d}</li>
            ))}
          </ul>
        </div>
        <div className="p-4 rounded-xl border glass-panel">
          <div className="flex items-center gap-1.5 mb-2">
            <XCircle size={15} className="text-red" />
            <h3 className="font-sans font-medium text-sm text-red">Don't</h3>
          </div>
          <ul className="space-y-2">
            {AGENT_DONTS.map((d, i) => (
              <li key={i} className="font-sans text-sm leading-relaxed text-muted">· {d}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* section reference */}
      <div className="mb-6">
        <div className="flex items-center gap-1.5 mb-2">
          <ListChecks size={16} className="text-muted" />
          <h3 className="font-sans font-medium text-sm text-textMain">What goes in each section</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          {AGENT_SECTIONS.map((s) => (
            <div key={s.name} className="p-3 rounded-xl border glass-panel">
              <div className="font-mono text-xs font-medium mb-1 text-textMain">{s.name}</div>
              <div className="font-sans text-xs leading-relaxed text-muted">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* builder */}
      <div className="mb-6">
        <div className="flex items-center gap-1.5 mb-2">
          <FileText size={16} className="text-muted" />
          <h3 className="font-sans font-medium text-sm text-textMain">Build your own</h3>
        </div>
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border space-y-3 glass-panel">
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block">{fieldLabel("project name")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.projectName} onChange={set("projectName")} /></label>
              <label className="block">{fieldLabel("stack")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.stack} onChange={set("stack")} /></label>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block">{fieldLabel("install")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.install} onChange={set("install")} /></label>
              <label className="block">{fieldLabel("dev")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.dev} onChange={set("dev")} /></label>
              <label className="block">{fieldLabel("build")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.build} onChange={set("build")} /></label>
              <label className="block">{fieldLabel("test")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.test} onChange={set("test")} /></label>
              <label className="block">{fieldLabel("lint")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.lint} onChange={set("lint")} /></label>
            </div>
            <label className="block">{fieldLabel("always do (one per line)")}<textarea rows={3} className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.always} onChange={set("always")} /></label>
            <label className="block">{fieldLabel("ask first (one per line)")}<textarea rows={3} className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.askFirst} onChange={set("askFirst")} /></label>
            <label className="block">{fieldLabel("never do (one per line)")}<textarea rows={3} className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.never} onChange={set("never")} /></label>
            <label className="block">{fieldLabel("code style")}<textarea rows={2} className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.codeStyle} onChange={set("codeStyle")} /></label>
            <label className="block">{fieldLabel("testing")}<textarea rows={2} className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.testing} onChange={set("testing")} /></label>
          </div>

          <div className="p-4 rounded-xl border flex flex-col glass-panel">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs text-muted">AGENTS.md preview</span>
              <button onClick={copyMd} className="font-mono text-[11px] flex items-center gap-1 px-2 py-1 rounded border border-border text-muted">
                {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "copied" : "copy"}
              </button>
            </div>
            <pre className="font-mono text-xs rounded-lg p-3 overflow-auto flex-1 whitespace-pre-wrap bg-main text-textMain border border-border">
              {md}
            </pre>
            <p className={`font-mono text-[11px] mt-2 ${lineCount > 150 || byteSize > 32768 ? "text-red" : "text-muted"}`}>
              {lineCount} lines · {byteSize} bytes {byteSize > 32768 ? "— over Codex's 32 KiB default, it will be truncated" : lineCount > 150 ? "— trim toward 150 lines" : "· within the recommended range"}
            </p>
          </div>
        </div>
      </div>

      {/* resources */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <Bot size={16} className="text-muted" />
          <h3 className="font-sans font-medium text-sm text-textMain">Further reading</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {AGENT_RESOURCES.map((r) => (
            <a
              key={r.url}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border block devlab-card-hover glass-panel"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-sans text-sm font-medium text-textMain">{r.title}</span>
                <ExternalLink size={14} className="text-muted" />
              </div>
              <p className="font-sans text-xs leading-relaxed text-muted">{r.blurb}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
