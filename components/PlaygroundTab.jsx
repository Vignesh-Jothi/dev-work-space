import { useMemo, useState } from "react";

import { Pill, PageTitle, SectionTitle } from "./Pill";
import { compileExpr } from "./utils";

// Plotted on the pad grid in blue ink; `marks` (roots, vertex) are circled in red pencil.
function GraphSVG({ points, xMin, xMax, yMin, yMax, marks = [] }) {
  const w = 560, h = 280, pad = 30;
  const sx = (x) => pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad);
  const sy = (y) => h - pad - ((y - yMin) / (yMax - yMin)) * (h - 2 * pad);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(" ");
  const zeroX = sx(0), zeroY = sy(0);
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} className="pad-grid rounded border border-border" role="img" aria-label="Plot of the function">
      {zeroX >= pad && zeroX <= w - pad && <line x1={zeroX} y1={pad} x2={zeroX} y2={h - pad} stroke="rgb(var(--text-muted))" strokeOpacity="0.5" strokeWidth="1" />}
      {zeroY >= pad && zeroY <= h - pad && <line x1={pad} y1={zeroY} x2={w - pad} y2={zeroY} stroke="rgb(var(--text-muted))" strokeOpacity="0.5" strokeWidth="1" />}
      <path d={path} fill="none" stroke="rgb(var(--ink))" strokeWidth="2.25" strokeLinejoin="round" />
      {marks.filter((m) => Number.isFinite(m.x) && Number.isFinite(m.y) && m.x >= xMin && m.x <= xMax).map((m, i) => (
        <circle key={i} cx={sx(m.x)} cy={sy(m.y)} r="6" fill="none" stroke="rgb(var(--accent))" strokeWidth="1.75" />
      ))}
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
    <div className="p-5 rounded-md sheet">
      <SectionTitle>Function grapher</SectionTitle>
      <div className="flex flex-col sm:flex-row gap-2 mb-3">
        <input
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          className="font-mono  text-sm flex-1 px-3 py-2 rounded border outline-none border-border bg-main text-textMain"
          placeholder="e.g. sin(x)*x, x^2-3*x+2, sqrt(abs(x))"
          aria-label="f(x)"
        />
        <label className="flex items-center gap-2 text-sm text-muted">
          <span>Range ±</span>
          <input type="range" min="2" max="30" value={range} onChange={(e) => setRange(Number(e.target.value))} className="h-6" />
          <span className="w-6 tabular-nums text-textMain">{range}</span>
        </label>
      </div>
      {error ? (
        <p className="text-sm mb-2 text-red">{error}</p>
      ) : (
        <GraphSVG points={points} xMin={-range} xMax={range} yMin={yMin - pad} yMax={yMax + pad}/>
      )}
      <p className="text-sm mt-3 text-muted">
        Use <code className="font-mono text-textMain">+ - * / ^ ( )</code> and <code className="font-mono text-textMain">sin cos tan sqrt abs log exp pow pi e</code>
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
  const marks = a === 0 ? [] : [{ x: vertexX, y: vertexY }];
  if (a !== 0 && disc >= 0) {
    const r1 = (-b + Math.sqrt(disc)) / (2 * a), r2 = (-b - Math.sqrt(disc)) / (2 * a);
    marks.push({ x: r1, y: 0 }); if (disc > 0) marks.push({ x: r2, y: 0 });
  }

  const slider = (label, val, set, min = -5, max = 5, step = 0.1) => (
    <label className="flex items-center gap-2 text-sm text-muted">
      <span className="w-3 font-mono text-textMain">{label}</span>
      <input type="range" min={min} max={max} step={step} value={val} onChange={(e) => set(Number(e.target.value))} className="flex-1 h-6" />
      <span className="w-10 text-right tabular-nums text-textMain">{val}</span>
    </label>
  );

  return (
    <div className="p-5 rounded-md sheet">
      <SectionTitle>Quadratic explorer: ax² + bx + c</SectionTitle>
      <div className="grid sm:grid-cols-3 gap-x-8 gap-y-2 mb-3">
        {slider("a", a, setA)}
        {slider("b", b, setB)}
        {slider("c", cc, setCc, -10, 10)}
      </div>
      <GraphSVG points={points} xMin={-10} xMax={10} yMin={yMin - pad} yMax={yMax + pad} marks={marks} />
      <div className="text-sm mt-3 space-y-1 text-muted tabular-nums">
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
    <label className="flex items-center gap-2">
      <span className="font-mono text-sm w-12 text-muted">{label}</span>
      <input
        value={val}
        onChange={(e) => set(e.target.value.replace(/[^0-9-]/g, ""))}
        className="font-mono  text-sm px-2 py-1 rounded border outline-none w-24 border-border bg-main text-textMain"
      />
    </label>
  );

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="p-5 rounded-md sheet">
        <SectionTitle>Prime &amp; factors</SectionTitle>
        {field("n =", primeInput, setPrimeInput)}
        <div className="text-sm mt-3 space-y-1 tabular-nums">
          <p className={isPrime(pNum) ? "text-green" : "text-red"}>{pNum} is {isPrime(pNum) ? "prime" : "not prime"}</p>
          <p className="text-muted">factors: <span className="text-textMain">{factorize(pNum).join(" × ") || "—"}</span></p>
        </div>
      </div>

      <div className="p-5 rounded-md sheet">
        <SectionTitle>GCD / LCM</SectionTitle>
        <div className="flex gap-4">{field("a =", gcdA, setGcdA)}{field("b =", gcdB, setGcdB)}</div>
        <div className="text-sm mt-3 space-y-1 text-muted tabular-nums">
          <p>gcd: <span className="text-textMain">{g}</span></p>
          <p>lcm: <span className="text-textMain">{lcm}</span></p>
        </div>
      </div>

      <div className="p-5 rounded-md sm:col-span-2 sheet">
        <SectionTitle>Base converter (from decimal)</SectionTitle>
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
      <PageTitle>Play with the math</PageTitle>
      <div className="flex flex-wrap gap-1 mb-5">
        <Pill active={tool === "grapher"} onClick={() => setTool("grapher")}>Function grapher</Pill>
        <Pill active={tool === "quadratic"} onClick={() => setTool("quadratic")}>Quadratic explorer</Pill>
        <Pill active={tool === "numbers"} onClick={() => setTool("numbers")}>Number theory</Pill>
      </div>
      {tool === "grapher" && <FunctionGrapher />}
      {tool === "quadratic" && <QuadraticExplorer />}
      {tool === "numbers" && <NumberTheoryTools />}
    </div>
  );
}
