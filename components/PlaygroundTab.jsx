import { useMemo, useState } from "react";
import { Sigma, TrendingUp, Hash, GitBranch, Binary } from "lucide-react";

import { Pill, Eyebrow } from "./Pill";
import { compileExpr } from "./utils";

function GraphSVG({ points, xMin, xMax, yMin, yMax, color }) {
    const strokeColor = color || "rgb(var(--accent-blue))";
  const w = 560, h = 280, pad = 30;
  const sx = (x) => pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad);
  const sy = (y) => h - pad - ((y - yMin) / (yMax - yMin)) * (h - 2 * pad);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(" ");
  const zeroX = sx(0), zeroY = sy(0);
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} className="rounded-lg bg-main border border-border">
      {zeroX >= pad && zeroX <= w - pad && <line x1={zeroX} y1={pad} x2={zeroX} y2={h - pad} stroke="rgb(var(--color-border))" strokeWidth="1" />}
      {zeroY >= pad && zeroY <= h - pad && <line x1={pad} y1={zeroY} x2={w - pad} y2={zeroY} stroke="rgb(var(--color-border))" strokeWidth="1" />}
      <path d={path} fill="none" stroke={strokeColor} strokeWidth="2" />
    </svg>
  );
}

function FunctionGrapher() {
    const [expr, setExpr] = useState("sin(x) * x");
  const [range, setRange] = useState(10);
  const [error, setError] = useState("");

  const points = useMemo(() => {
    try {
      const fn = compileExpr(expr);
      const pts = [];
      const N = 240;
      for (let i = 0; i <= N; i++) {
        const x = -range + (2 * range * i) / N;
        const y = fn(x);
        if (Number.isFinite(y)) pts.push({ x, y });
      }
      setError("");
      return pts;
    } catch (e) {
      setError(e.message);
      return [];
    }
  }, [expr, range]);

  const yVals = points.map((p) => p.y);
  const yMin = yVals.length ? Math.min(...yVals) : -1;
  const yMax = yVals.length ? Math.max(...yVals) : 1;
  const pad = (yMax - yMin) * 0.1 || 1;

  return (
    <div className="p-4 rounded-lg border glass-panel">
      <div className="flex items-center gap-2 mb-3">
        <Sigma size={16} className="text-blue" />
        <h3 className="font-sans font-semibold text-textMain">Function grapher</h3>
      </div>
      <div className="flex flex-col sm:flex-row gap-2 mb-3">
        <input
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          className="font-mono  text-sm flex-1 px-3 py-2 rounded-lg border outline-none border-border bg-main text-textMain"
          placeholder="e.g. sin(x)*x, x^2-3*x+2, sqrt(abs(x))"
        />
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <span>range ±</span>
          <input type="range" min="2" max="30" value={range} onChange={(e) => setRange(Number(e.target.value))} />
          <span>{range}</span>
        </div>
      </div>
      {error ? (
        <p className="font-mono text-xs mb-2 text-red">{error}</p>
      ) : (
        <GraphSVG points={points} xMin={-range} xMax={range} yMin={yMin - pad} yMax={yMax + pad} className="text-blue" />
      )}
      <p className="font-mono text-[11px] mt-2 text-muted">
        supports: + - * / ^ ( ) sin cos tan sqrt abs log exp pow pi e
      </p>
    </div>
  );
}

function QuadraticExplorer() {
    const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [cc, setCc] = useState(-4);

  const points = useMemo(() => {
    const pts = [];
    for (let x = -10; x <= 10; x += 0.1) pts.push({ x, y: a * x * x + b * x + cc });
    return pts;
  }, [a, b, cc]);

  const disc = b * b - 4 * a * cc;
  let roots = "no real roots";
  if (a !== 0) {
    if (disc > 0) {
      const r1 = (-b + Math.sqrt(disc)) / (2 * a);
      const r2 = (-b - Math.sqrt(disc)) / (2 * a);
      roots = `x = ${r1.toFixed(2)}, x = ${r2.toFixed(2)}`;
    } else if (disc === 0) {
      roots = `x = ${(-b / (2 * a)).toFixed(2)} (double root)`;
    }
  }
  const vertexX = a !== 0 ? -b / (2 * a) : 0;
  const vertexY = a * vertexX * vertexX + b * vertexX + cc;

  const yVals = points.map((p) => p.y);
  const yMin = Math.min(...yVals, -1), yMax = Math.max(...yVals, 1);
  const pad = (yMax - yMin) * 0.1 || 1;

  const slider = (label, val, set, min = -5, max = 5, step = 0.1) => (
    <div className="flex items-center gap-2 font-mono text-xs text-muted">
      <span className="w-3 text-amber">{label}</span>
      <input type="range" min={min} max={max} step={step} value={val} onChange={(e) => set(Number(e.target.value))} className="flex-1" />
      <span className="w-10 text-right text-textMain">{val}</span>
    </div>
  );

  return (
    <div className="p-4 rounded-lg border glass-panel">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp size={16} className="text-blue" />
        <h3 className="font-sans font-semibold text-textMain">Quadratic explorer — ax² + bx + c</h3>
      </div>
      <div className="grid sm:grid-cols-3 gap-3 mb-3">
        {slider("a", a, setA)}
        {slider("b", b, setB)}
        {slider("c", cc, setCc, -10, 10)}
      </div>
      <GraphSVG points={points} xMin={-10} xMax={10} yMin={yMin - pad} yMax={yMax + pad} className="text-amber" />
      <div className="font-mono text-xs mt-2 space-y-1 text-muted">
        <p>discriminant: <span className="text-textMain">{disc.toFixed(2)}</span></p>
        <p>roots: <span className="text-textMain">{roots}</span></p>
        <p>vertex: <span className="text-textMain">({vertexX.toFixed(2)}, {vertexY.toFixed(2)})</span></p>
      </div>
    </div>
  );
}

function NumberTheoryTools() {
    const [primeInput, setPrimeInput] = useState("17");
  const [gcdA, setGcdA] = useState("48");
  const [gcdB, setGcdB] = useState("18");
  const [baseInput, setBaseInput] = useState("42");

  const isPrime = (n) => {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
    return true;
  };
  const factorize = (n) => {
    const out = [];
    let x = n;
    for (let i = 2; i * i <= x; i++) while (x % i === 0) { out.push(i); x /= i; }
    if (x > 1) out.push(x);
    return out;
  };
  const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));

  const pNum = parseInt(primeInput, 10) || 0;
  const gA = parseInt(gcdA, 10) || 0;
  const gB = parseInt(gcdB, 10) || 0;
  const g = gA && gB ? gcd(Math.abs(gA), Math.abs(gB)) : 0;
  const lcm = g ? Math.abs(gA * gB) / g : 0;
  const bNum = parseInt(baseInput, 10) || 0;

  const field = (label, val, set) => (
    <div className="flex items-center gap-2">
      <span className="font-mono text-xs w-16 text-muted">{label}</span>
      <input
        value={val}
        onChange={(e) => set(e.target.value.replace(/[^0-9-]/g, ""))}
        className="font-mono  text-sm px-2 py-1 rounded border outline-none w-24 border-border bg-main text-textMain"
      />
    </div>
  );

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="p-4 rounded-lg border glass-panel">
        <div className="flex items-center gap-2 mb-3">
          <Hash size={16} className="text-green" />
          <h3 className="font-sans font-semibold text-textMain">Prime &amp; factors</h3>
        </div>
        {field("n =", primeInput, setPrimeInput)}
        <div className="font-mono text-sm mt-3 space-y-1">
          <p className={isPrime(pNum) ? "text-green" : "text-red"}>{pNum} is {isPrime(pNum) ? "prime" : "not prime"}</p>
          <p className="text-muted">factors: <span className="text-textMain">{factorize(pNum).join(" × ") || "—"}</span></p>
        </div>
      </div>

      <div className="p-4 rounded-lg border glass-panel">
        <div className="flex items-center gap-2 mb-3">
          <GitBranch size={16} className="text-amber" />
          <h3 className="font-sans font-semibold text-textMain">GCD / LCM</h3>
        </div>
        <div className="flex gap-4">{field("a =", gcdA, setGcdA)}{field("b =", gcdB, setGcdB)}</div>
        <div className="font-mono text-sm mt-3 space-y-1 text-muted">
          <p>gcd: <span className="text-textMain">{g}</span></p>
          <p>lcm: <span className="text-textMain">{lcm}</span></p>
        </div>
      </div>

      <div className="p-4 rounded-lg border sm:col-span-2 glass-panel">
        <div className="flex items-center gap-2 mb-3">
          <Binary size={16} className="text-blue" />
          <h3 className="font-sans font-semibold text-textMain">Base converter (from decimal)</h3>
        </div>
        {field("dec =", baseInput, setBaseInput)}
        <div className="grid grid-cols-3 gap-3 mt-3 font-mono text-sm">
          <p className="text-muted">bin: <span className="text-textMain">{bNum.toString(2) || "0"}</span></p>
          <p className="text-muted">oct: <span className="text-textMain">{bNum.toString(8) || "0"}</span></p>
          <p className="text-muted">hex: <span className="text-textMain">{bNum.toString(16) || "0"}</span></p>
        </div>
      </div>
    </div>
  );
}

export function PlaygroundTab() {
    const [tool, setTool] = useState("grapher");
  return (
    <div>
      <Eyebrow colorKey="blue">playground.js — numbers you can push on</Eyebrow>
      <h2 className="font-sans text-2xl font-bold mb-4 text-textMain">Play with the math.</h2>
      <div className="flex flex-wrap gap-2 mb-5">
        <Pill active={tool === "grapher"} onClick={() => setTool("grapher")} colorKey="blue">Function grapher</Pill>
        <Pill active={tool === "quadratic"} onClick={() => setTool("quadratic")} colorKey="amber">Quadratic explorer</Pill>
        <Pill active={tool === "numbers"} onClick={() => setTool("numbers")} colorKey="green">Number theory</Pill>
      </div>
      {tool === "grapher" && <FunctionGrapher />}
      {tool === "quadratic" && <QuadraticExplorer />}
      {tool === "numbers" && <NumberTheoryTools />}
    </div>
  );
}
