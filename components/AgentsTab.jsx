import { useMemo, useState } from "react";
import { BookOpen, CheckCircle2, XCircle, FileText, ListChecks, Bot, ExternalLink, Copy, Check } from "lucide-react";

import { Eyebrow } from "./Pill";

const AGENT_STATS = [
  { label: "repos using it", value: "60,000+" },
  { label: "tools that read it", value: "30+" },
  { label: "hard size cap", value: "32 KiB" },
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
  const fieldLabel = (t) => <label className="font-mono text-xs block mb-1 text-muted">{t}</label>;

  return (
    <div>
      <Eyebrow colorKey="purple">agents.md — briefing your AI agent</Eyebrow>
      <h2 className="font-sans text-2xl font-bold mb-4 text-textMain">Write context files agents actually use.</h2>

      {/* stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {AGENT_STATS.map((s) => (
          <div key={s.label} className="p-3 rounded-lg border text-center glass-panel">
            <div className="font-mono font-bold text-lg text-purple">{s.value}</div>
            <div className="font-mono text-[10px] mt-0.5 text-muted">{s.label}</div>
          </div>
        ))}
      </div>

      {/* do / don't */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-lg border glass-panel">
          <div className="flex items-center gap-1.5 mb-2">
            <CheckCircle2 size={15} className="text-green" />
            <h3 className="font-sans font-semibold text-sm text-green">Do</h3>
          </div>
          <ul className="space-y-2">
            {AGENT_DOS.map((d, i) => (
              <li key={i} className="font-sans text-sm leading-relaxed text-muted">· {d}</li>
            ))}
          </ul>
        </div>
        <div className="p-4 rounded-lg border glass-panel">
          <div className="flex items-center gap-1.5 mb-2">
            <XCircle size={15} className="text-red" />
            <h3 className="font-sans font-semibold text-sm text-red">Don't</h3>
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
          <ListChecks size={15} className="text-purple" />
          <h3 className="font-sans font-semibold text-sm text-textMain">What goes in each section</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-2">
          {AGENT_SECTIONS.map((s) => (
            <div key={s.name} className="p-3 rounded-lg border glass-panel">
              <div className="font-mono text-xs font-semibold mb-1 text-purple">{s.name}</div>
              <div className="font-sans text-xs leading-relaxed text-muted">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* builder */}
      <div className="mb-6">
        <div className="flex items-center gap-1.5 mb-2">
          <FileText size={15} className="text-purple" />
          <h3 className="font-sans font-semibold text-sm text-textMain">Build your own</h3>
        </div>
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border space-y-3 glass-panel">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>{fieldLabel("project name")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.projectName} onChange={set("projectName")} /></div>
              <div>{fieldLabel("stack")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.stack} onChange={set("stack")} /></div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>{fieldLabel("install")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.install} onChange={set("install")} /></div>
              <div>{fieldLabel("dev")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.dev} onChange={set("dev")} /></div>
              <div>{fieldLabel("build")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.build} onChange={set("build")} /></div>
              <div>{fieldLabel("test")}<input className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.test} onChange={set("test")} /></div>
            </div>
            <div>{fieldLabel("always do (one per line)")}<textarea rows={3} className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.always} onChange={set("always")} /></div>
            <div>{fieldLabel("ask first (one per line)")}<textarea rows={3} className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.askFirst} onChange={set("askFirst")} /></div>
            <div>{fieldLabel("never do (one per line)")}<textarea rows={3} className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.never} onChange={set("never")} /></div>
            <div>{fieldLabel("code style")}<textarea rows={2} className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.codeStyle} onChange={set("codeStyle")} /></div>
            <div>{fieldLabel("testing")}<textarea rows={2} className={`font-mono text-sm px-3 py-2 rounded-lg border outline-none w-full ${inputStyle} ${inputCls}`} value={form.testing} onChange={set("testing")} /></div>
          </div>

          <div className="p-4 rounded-lg border flex flex-col glass-panel">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs text-muted">AGENTS.md preview</span>
              <button onClick={copyMd} className="font-mono text-[11px] flex items-center gap-1 px-2 py-1 rounded border border-border text-muted">
                {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? "copied" : "copy"}
              </button>
            </div>
            <pre className="font-mono text-xs rounded-lg p-3 overflow-auto flex-1 whitespace-pre-wrap bg-main text-textMain border border-border">
              {md}
            </pre>
            <p className={`font-mono text-[11px] mt-2 ${lineCount > 150 ? "text-red" : "text-muted"}`}>
              {lineCount} lines · {byteSize} bytes {lineCount > 150 ? "— trim toward 150 lines" : "· within the recommended range"}
            </p>
          </div>
        </div>
      </div>

      {/* resources */}
      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <Bot size={15} className="text-purple" />
          <h3 className="font-sans font-semibold text-sm text-textMain">Further reading</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {AGENT_RESOURCES.map((r) => (
            <a
              key={r.url}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border block hover:opacity-90 devlab-card-hover transition-opacity glass-panel"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-sans text-sm font-semibold text-textMain">{r.title}</span>
                <ExternalLink size={13} className="text-muted" />
              </div>
              <p className="font-sans text-xs leading-relaxed text-muted">{r.blurb}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
