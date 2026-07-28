import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, XCircle, Lightbulb, Play, RotateCcw, Copy, Check, ChevronRight, Sparkles } from "lucide-react";
import { useTheme, panelStyle } from "./ThemeContext";
import { Pill, Eyebrow } from "./Pill";

const LANGS = [
  { id: "javascript", label: "JavaScript", ext: "js" },
  { id: "python", label: "Python", ext: "py" },
  { id: "java", label: "Java", ext: "java" },
  { id: "cpp", label: "C++", ext: "cpp" },
  { id: "go", label: "Go", ext: "go" },
];

const QUESTIONS = [
  {
    id: "two-sum", title: "Two Sum", topic: "Arrays", difficulty: "Easy",
    description: "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.",
    examples: [{ in: "nums = [2,7,11,15], target = 9", out: "[0,1]" }],
    hints: ["A brute-force double loop works but is O(n²).", "Store each value's index in a hash map as you scan.", "For each num, check if (target - num) already exists in the map."],
    sig: {
      javascript: "function solve(nums, target) {\n  \n}",
      python: "def solve(nums, target):\n    pass",
      java: "class Solution {\n    public int[] solve(int[] nums, int target) {\n        \n    }\n}",
      cpp: "vector<int> solve(vector<int>& nums, int target) {\n    \n}",
      go: "func solve(nums []int, target int) []int {\n\t\n}",
    },
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] },
    ],
  },
  {
    id: "valid-palindrome", title: "Valid Palindrome", topic: "Strings", difficulty: "Easy",
    description: "Given a string s, return true if it is a palindrome after removing non-alphanumeric characters and ignoring case.",
    examples: [{ in: 's = "A man, a plan, a canal: Panama"', out: "true" }],
    hints: ["Filter out non-alphanumeric characters first.", "Lowercase everything before comparing.", "A two-pointer scan from both ends avoids building a reversed copy."],
    sig: {
      javascript: "function solve(s) {\n  \n}",
      python: "def solve(s):\n    pass",
      java: "class Solution {\n    public boolean solve(String s) {\n        \n    }\n}",
      cpp: "bool solve(string s) {\n    \n}",
      go: "func solve(s string) bool {\n\t\n}",
    },
    tests: [
      { args: ["A man, a plan, a canal: Panama"], expected: true },
      { args: ["race a car"], expected: false },
      { args: [" "], expected: true },
    ],
  },
  {
    id: "max-subarray", title: "Maximum Subarray", topic: "Arrays", difficulty: "Medium",
    description: "Given an integer array nums, find the contiguous subarray with the largest sum and return that sum (Kadane's algorithm).",
    examples: [{ in: "nums = [-2,1,-3,4,-1,2,1,-5,4]", out: "6" }],
    hints: ["Track the best sum ending at the current index.", "At each step decide: extend the previous subarray, or start fresh here.", "currentSum = max(num, currentSum + num); best = max(best, currentSum)."],
    sig: {
      javascript: "function solve(nums) {\n  \n}",
      python: "def solve(nums):\n    pass",
      java: "class Solution {\n    public int solve(int[] nums) {\n        \n    }\n}",
      cpp: "int solve(vector<int>& nums) {\n    \n}",
      go: "func solve(nums []int) int {\n\t\n}",
    },
    tests: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { args: [[1]], expected: 1 },
      { args: [[5, 4, -1, 7, 8]], expected: 23 },
    ],
  },
  {
    id: "climbing-stairs", title: "Climbing Stairs", topic: "Dynamic Programming", difficulty: "Easy",
    description: "You climb a staircase of n steps, taking either 1 or 2 steps at a time. Return the number of distinct ways to reach the top.",
    examples: [{ in: "n = 3", out: "3" }],
    hints: ["This is the Fibonacci sequence in disguise.", "ways(n) = ways(n-1) + ways(n-2).", "Use two rolling variables instead of full recursion to keep it O(n)/O(1)."],
    sig: {
      javascript: "function solve(n) {\n  \n}",
      python: "def solve(n):\n    pass",
      java: "class Solution {\n    public int solve(int n) {\n        \n    }\n}",
      cpp: "int solve(int n) {\n    \n}",
      go: "func solve(n int) int {\n\t\n}",
    },
    tests: [
      { args: [2], expected: 2 },
      { args: [3], expected: 3 },
      { args: [5], expected: 8 },
    ],
  },
  {
    id: "anagram-check", title: "Valid Anagram", topic: "Strings", difficulty: "Easy",
    description: "Given two strings s and t, return true if t is an anagram of s (uses exactly the same letters, same counts).",
    examples: [{ in: 's = "anagram", t = "nagaram"', out: "true" }],
    hints: ["Different lengths can never be anagrams — check that first.", "Count letter frequency in both strings and compare.", "A single frequency map (increment for s, decrement for t) works in one pass."],
    sig: {
      javascript: "function solve(s, t) {\n  \n}",
      python: "def solve(s, t):\n    pass",
      java: "class Solution {\n    public boolean solve(String s, String t) {\n        \n    }\n}",
      cpp: "bool solve(string s, string t) {\n    \n}",
      go: "func solve(s string, t string) bool {\n\t\n}",
    },
    tests: [
      { args: ["anagram", "nagaram"], expected: true },
      { args: ["rat", "car"], expected: false },
    ],
  },
  {
    id: "is-prime", title: "Is Prime", topic: "Math", difficulty: "Easy",
    description: "Given an integer n, return true if it is a prime number.",
    examples: [{ in: "n = 17", out: "true" }],
    hints: ["Numbers less than 2 are never prime.", "You only need to check divisors up to √n.", "Skip even numbers after checking 2 to roughly halve the work."],
    sig: {
      javascript: "function solve(n) {\n  \n}",
      python: "def solve(n):\n    pass",
      java: "class Solution {\n    public boolean solve(int n) {\n        \n    }\n}",
      cpp: "bool solve(int n) {\n    \n}",
      go: "func solve(n int) bool {\n\t\n}",
    },
    tests: [
      { args: [17], expected: true },
      { args: [1], expected: false },
      { args: [18], expected: false },
      { args: [2], expected: true },
    ],
  },
  {
    id: "reverse-integer", title: "Reverse Integer", topic: "Math", difficulty: "Medium",
    description: "Given a signed 32-bit integer x, return x with its digits reversed. Preserve the sign.",
    examples: [{ in: "x = -123", out: "-321" }],
    hints: ["Work with the absolute value, then reapply the sign at the end.", "Peel off digits with % 10 and // 10 (or Math.trunc for JS).", "Build the result digit by digit: result = result * 10 + digit."],
    sig: {
      javascript: "function solve(x) {\n  \n}",
      python: "def solve(x):\n    pass",
      java: "class Solution {\n    public int solve(int x) {\n        \n    }\n}",
      cpp: "int solve(int x) {\n    \n}",
      go: "func solve(x int) int {\n\t\n}",
    },
    tests: [
      { args: [-123], expected: -321 },
      { args: [120], expected: 21 },
      { args: [0], expected: 0 },
    ],
  },
  {
    id: "merge-intervals", title: "Merge Intervals", topic: "Arrays", difficulty: "Medium",
    description: "Given an array of intervals [start,end], merge all overlapping intervals and return the merged array, sorted by start.",
    examples: [{ in: "intervals = [[1,3],[2,6],[8,10],[15,18]]", out: "[[1,6],[8,10],[15,18]]" }],
    hints: ["Sort intervals by start time first.", "Walk through and merge whenever the current start ≤ previous end.", "Push a new interval only when it doesn't overlap the last one kept."],
    sig: {
      javascript: "function solve(intervals) {\n  \n}",
      python: "def solve(intervals):\n    pass",
      java: "class Solution {\n    public int[][] solve(int[][] intervals) {\n        \n    }\n}",
      cpp: "vector<vector<int>> solve(vector<vector<int>>& intervals) {\n    \n}",
      go: "func solve(intervals [][]int) [][]int {\n\t\n}",
    },
    tests: [
      { args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
      { args: [[[1, 4], [4, 5]]], expected: [[1, 5]] },
    ],
  },
];
const TOPICS = ["All", ...Array.from(new Set(QUESTIONS.map((q) => q.topic)))];
const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"];

function runJsTests(code, tests) {
  const results = [];
  let fn;
  try {
    // eslint-disable-next-line no-new-func
    const factory = new Function(`${code}\nreturn solve;`);
    fn = factory();
  } catch (e) {
    return { compileError: e.message, results: [] };
  }
  for (const t of tests) {
    try {
      const actual = fn(...t.args.map((a) => (Array.isArray(a) ? [...a] : a)));
      const pass = JSON.stringify(actual) === JSON.stringify(t.expected);
      results.push({ pass, actual, expected: t.expected, args: t.args });
    } catch (e) {
      results.push({ pass: false, error: e.message, expected: t.expected, args: t.args });
    }
  }
  return { compileError: null, results };
}

export function DsaTab({ solved, setSolved }) {
  const c = useTheme();
  const diffColor = { Easy: c.green, Medium: c.amber, Hard: c.red };
  const [lang, setLang] = useState("javascript");
  const [topic, setTopic] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [currentId, setCurrentId] = useState(QUESTIONS[0].id);
  const [code, setCode] = useState({});
  const [hintsShown, setHintsShown] = useState(0);
  const [runResult, setRunResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const pool = useMemo(
    () => QUESTIONS.filter((q) => (topic === "All" || q.topic === topic) && (difficulty === "All" || q.difficulty === difficulty)),
    [topic, difficulty]
  );
  const q = QUESTIONS.find((qq) => qq.id === currentId) || pool[0] || QUESTIONS[0];
  const codeKey = `${q.id}:${lang}`;
  const editorValue = code[codeKey] ?? q.sig[lang];

  useEffect(() => { setHintsShown(0); setRunResult(null); }, [currentId, lang]);

  const pickRandom = () => {
    const options = pool.length ? pool : QUESTIONS;
    const next = options[Math.floor(Math.random() * options.length)];
    setCurrentId(next.id);
  };

  const handleRun = () => {
    const res = runJsTests(editorValue, q.tests);
    setRunResult(res);
    if (!res.compileError && res.results.every((r) => r.pass)) {
      const next = new Set(solved);
      next.add(q.id);
      setSolved(next);
      window.storage?.set("dsa-solved", JSON.stringify([...next])).catch(() => {});
    }
  };

  const copyCode = () => {
    navigator.clipboard?.writeText(editorValue).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      <Eyebrow colorKey="green">dsa.{LANGS.find((l) => l.id === lang).ext} — practice, in your language</Eyebrow>
      <h2 className="devlab-font-sans text-2xl font-bold mb-4" style={{ color: c.text }}>
        DSA practice, {solved.size}/{QUESTIONS.length} solved
      </h2>

      <div className="flex flex-wrap gap-2 mb-3">
        {LANGS.map((l) => (
          <Pill key={l.id} active={lang === l.id} onClick={() => setLang(l.id)} colorKey="green">{l.label}</Pill>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        {TOPICS.map((t) => (
          <Pill key={t} active={topic === t} onClick={() => setTopic(t)} colorKey="blue">{t}</Pill>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {DIFFICULTIES.map((d) => (
          <Pill key={d} active={difficulty === d} onClick={() => setDifficulty(d)} colorKey={d === "Easy" ? "green" : d === "Medium" ? "amber" : d === "Hard" ? "red" : "muted"}>{d}</Pill>
        ))}
        <button
          onClick={pickRandom}
          className="devlab-font-mono text-xs px-3 py-1.5 rounded-full border ml-auto flex items-center gap-1.5"
          style={{ borderColor: c.border, color: c.text, background: c.raised }}
        >
          <Sparkles size={13} /> New question
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* question panel */}
        <div className="p-4 rounded-lg border" style={panelStyle(c)}>
          <div className="flex items-center justify-between mb-2">
            <h3 className="devlab-font-sans font-bold text-lg" style={{ color: c.text }}>{q.title}</h3>
            {solved.has(q.id) && <CheckCircle2 size={18} color={c.green} />}
          </div>
          <div className="flex gap-2 mb-3">
            <span className="devlab-font-mono text-[11px] px-2 py-0.5 rounded" style={{ color: diffColor[q.difficulty], background: diffColor[q.difficulty] + "1A" }}>{q.difficulty}</span>
            <span className="devlab-font-mono text-[11px] px-2 py-0.5 rounded" style={{ color: c.muted, background: c.border + "55" }}>{q.topic}</span>
          </div>
          <p className="devlab-font-sans text-sm leading-relaxed mb-3" style={{ color: c.text }}>{q.description}</p>
          {q.examples.map((ex, i) => (
            <div key={i} className="devlab-font-mono text-xs mb-2 p-2 rounded" style={{ background: c.bg, color: c.muted }}>
              <div>in: <span style={{ color: c.text }}>{ex.in}</span></div>
              <div>out: <span style={{ color: c.text }}>{ex.out}</span></div>
            </div>
          ))}

          <div className="mt-4">
            <div className="flex items-center gap-1.5 mb-2">
              <Lightbulb size={14} color={c.amber} />
              <span className="devlab-font-mono text-xs" style={{ color: c.amber }}>hints</span>
            </div>
            {q.hints.slice(0, hintsShown).map((h, i) => (
              <p key={i} className="devlab-font-sans text-sm mb-1.5" style={{ color: c.muted }}>{i + 1}. {h}</p>
            ))}
            {hintsShown < q.hints.length && (
              <button onClick={() => setHintsShown(hintsShown + 1)} className="devlab-font-mono text-xs flex items-center gap-1" style={{ color: c.blue }}>
                reveal hint {hintsShown + 1}/{q.hints.length} <ChevronRight size={13} />
              </button>
            )}
          </div>
        </div>

        {/* editor panel */}
        <div className="p-4 rounded-lg border flex flex-col" style={panelStyle(c)}>
          <div className="flex items-center justify-between mb-2">
            <span className="devlab-font-mono text-xs" style={{ color: c.muted }}>solve.{LANGS.find((l) => l.id === lang).ext}</span>
            <div className="flex gap-2">
              <button onClick={copyCode} className="devlab-font-mono text-[11px] flex items-center gap-1 px-2 py-1 rounded border" style={{ borderColor: c.border, color: c.muted }}>
                {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? "copied" : "copy"}
              </button>
              <button
                onClick={() => setCode({ ...code, [codeKey]: q.sig[lang] })}
                className="devlab-font-mono text-[11px] flex items-center gap-1 px-2 py-1 rounded border"
                style={{ borderColor: c.border, color: c.muted }}
              >
                <RotateCcw size={12} /> reset
              </button>
            </div>
          </div>
          <textarea
            spellCheck={false}
            value={editorValue}
            onChange={(e) => setCode({ ...code, [codeKey]: e.target.value })}
            className="devlab-font-mono devlab-input text-sm rounded-lg p-3 outline-none resize-none flex-1 min-h-[220px]"
            style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}
          />
          {lang === "javascript" ? (
            <button
              onClick={handleRun}
              className="devlab-font-mono text-sm mt-3 flex items-center justify-center gap-2 py-2 rounded-lg font-semibold"
              style={{ background: c.green, color: c.bg }}
            >
              <Play size={14} /> Run tests
            </button>
          ) : (
            <p className="devlab-font-mono text-[11px] mt-3" style={{ color: c.muted }}>
              In-browser execution only runs JavaScript here — copy this starter into your local {LANGS.find((l) => l.id === lang).label} environment to run it, or switch the language tab to JavaScript to test live.
            </p>
          )}

          {runResult && (
            <div className="mt-3 devlab-font-mono text-xs space-y-1.5 max-h-40 overflow-auto">
              {runResult.compileError && <p style={{ color: c.red }}>✗ {runResult.compileError}</p>}
              {runResult.results.map((r, i) => (
                <div key={i} className="flex items-start gap-1.5" style={{ color: r.pass ? c.green : c.red }}>
                  {r.pass ? <CheckCircle2 size={13} className="mt-0.5 shrink-0" /> : <XCircle size={13} className="mt-0.5 shrink-0" />}
                  <span>
                    args {JSON.stringify(r.args)} → {r.error ? `error: ${r.error}` : JSON.stringify(r.actual)}
                    {!r.pass && !r.error && ` (expected ${JSON.stringify(r.expected)})`}
                  </span>
                </div>
              ))}
              {!runResult.compileError && runResult.results.every((r) => r.pass) && (
                <p style={{ color: c.green }} className="font-bold">All tests passed ✓ marked as solved.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
