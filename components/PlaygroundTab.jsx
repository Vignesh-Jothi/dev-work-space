import { useMemo, useState } from "react";
import { Sigma, TrendingUp, Hash, GitBranch, Binary } from "lucide-react";
import { useTheme, panelStyle } from "./ThemeContext";
import { Pill, Eyebrow } from "./Pill";
import { compileExpr } from "./utils";

function GraphSVG({ points, xMin, xMax, yMin, yMax, color }) {
  const c = useTheme();
  const strokeColor = color || c.blue;
  const w = 560, h = 280, pad = 30;
  const sx = (x) => pad + ((x - xMin) / (xMax - xMin)) * (w - 2 * pad);
  const sy = (y) => h - pad - ((y - yMin) / (yMax - yMin)) * (h - 2 * pad);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${sx(p.x).toFixed(1)} ${sy(p.y).toFixed(1)}`).join(" ");
  const zeroX = sx(0), zeroY = sy(0);
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} className="rounded-lg" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
      {zeroX >= pad && zeroX <= w - pad && <line x1={zeroX} y1={pad} x2={zeroX} y2={h - pad} stroke={c.border} strokeWidth="1" />}
      {zeroY >= pad && zeroY <= h - pad && <line x1={pad} y1={zeroY} x2={w - pad} y2={zeroY} stroke={c.border} strokeWidth="1" />}
      <path d={path} fill="none" stroke={strokeColor} strokeWidth="2" />
    </svg>
  );
}

function FunctionGrapher() {
  const c = useTheme();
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
    <div className="p-4 rounded-lg border" style={panelStyle(c)}>
      <div className="flex items-center gap-2 mb-3">
        <Sigma size={16} color={c.blue} />
        <h3 className="devlab-font-sans font-semibold" style={{ color: c.text }}>Function grapher</h3>
      </div>
      <div className="flex flex-col sm:flex-row gap-2 mb-3">
        <input
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          className="devlab-font-mono devlab-input text-sm flex-1 px-3 py-2 rounded-lg border outline-none"
          style={{ borderColor: c.border, background: c.bg, color: c.text }}
          placeholder="e.g. sin(x)*x, x^2-3*x+2, sqrt(abs(x))"
        />
        <div className="flex items-center gap-2 devlab-font-mono text-xs" style={{ color: c.muted }}>
          <span>range ±</span>
          <input type="range" min="2" max="30" value={range} onChange={(e) => setRange(Number(e.target.value))} />
          <span>{range}</span>
        </div>
      </div>
      {error ? (
        <p className="devlab-font-mono text-xs mb-2" style={{ color: c.red }}>{error}</p>
      ) : (
        <GraphSVG points={points} xMin={-range} xMax={range} yMin={yMin - pad} yMax={yMax + pad} color={c.blue} />
      )}
      <p className="devlab-font-mono text-[11px] mt-2" style={{ color: c.muted }}>
        supports: + - * / ^ ( ) sin cos tan sqrt abs log exp pow pi e
      </p>
    </div>
  );
}

function QuadraticExplorer() {
  const c = useTheme();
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
    <div className="flex items-center gap-2 devlab-font-mono text-xs" style={{ color: c.muted }}>
      <span className="w-3" style={{ color: c.amber }}>{label}</span>
      <input type="range" min={min} max={max} step={step} value={val} onChange={(e) => set(Number(e.target.value))} className="flex-1" />
      <span className="w-10 text-right" style={{ color: c.text }}>{val}</span>
    </div>
  );

  return (
    <div className="p-4 rounded-lg border" style={panelStyle(c)}>
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp size={16} color={c.blue} />
        <h3 className="devlab-font-sans font-semibold" style={{ color: c.text }}>Quadratic explorer — ax² + bx + c</h3>
      </div>
      <div className="grid sm:grid-cols-3 gap-3 mb-3">
        {slider("a", a, setA)}
        {slider("b", b, setB)}
        {slider("c", cc, setCc, -10, 10)}
      </div>
      <GraphSVG points={points} xMin={-10} xMax={10} yMin={yMin - pad} yMax={yMax + pad} color={c.amber} />
      <div className="devlab-font-mono text-xs mt-2 space-y-1" style={{ color: c.muted }}>
        <p>discriminant: <span style={{ color: c.text }}>{disc.toFixed(2)}</span></p>
        <p>roots: <span style={{ color: c.text }}>{roots}</span></p>
        <p>vertex: <span style={{ color: c.text }}>({vertexX.toFixed(2)}, {vertexY.toFixed(2)})</span></p>
      </div>
    </div>
  );
}

function NumberTheoryTools() {
  const c = useTheme();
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
      <span className="devlab-font-mono text-xs w-16" style={{ color: c.muted }}>{label}</span>
      <input
        value={val}
        onChange={(e) => set(e.target.value.replace(/[^0-9-]/g, ""))}
        className="devlab-font-mono devlab-input text-sm px-2 py-1 rounded border outline-none w-24"
        style={{ borderColor: c.border, background: c.bg, color: c.text }}
      />
    </div>
  );

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="p-4 rounded-lg border" style={panelStyle(c)}>
        <div className="flex items-center gap-2 mb-3">
          <Hash size={16} color={c.green} />
          <h3 className="devlab-font-sans font-semibold" style={{ color: c.text }}>Prime &amp; factors</h3>
        </div>
        {field("n =", primeInput, setPrimeInput)}
        <div className="devlab-font-mono text-sm mt-3 space-y-1">
          <p style={{ color: isPrime(pNum) ? c.green : c.red }}>{pNum} is {isPrime(pNum) ? "prime" : "not prime"}</p>
          <p style={{ color: c.muted }}>factors: <span style={{ color: c.text }}>{factorize(pNum).join(" × ") || "—"}</span></p>
        </div>
      </div>

      <div className="p-4 rounded-lg border" style={panelStyle(c)}>
        <div className="flex items-center gap-2 mb-3">
          <GitBranch size={16} color={c.amber} />
          <h3 className="devlab-font-sans font-semibold" style={{ color: c.text }}>GCD / LCM</h3>
        </div>
        <div className="flex gap-4">{field("a =", gcdA, setGcdA)}{field("b =", gcdB, setGcdB)}</div>
        <div className="devlab-font-mono text-sm mt-3 space-y-1" style={{ color: c.muted }}>
          <p>gcd: <span style={{ color: c.text }}>{g}</span></p>
          <p>lcm: <span style={{ color: c.text }}>{lcm}</span></p>
        </div>
      </div>

      <div className="p-4 rounded-lg border sm:col-span-2" style={panelStyle(c)}>
        <div className="flex items-center gap-2 mb-3">
          <Binary size={16} color={c.blue} />
          <h3 className="devlab-font-sans font-semibold" style={{ color: c.text }}>Base converter (from decimal)</h3>
        </div>
        {field("dec =", baseInput, setBaseInput)}
        <div className="grid grid-cols-3 gap-3 mt-3 devlab-font-mono text-sm">
          <p style={{ color: c.muted }}>bin: <span style={{ color: c.text }}>{bNum.toString(2) || "0"}</span></p>
          <p style={{ color: c.muted }}>oct: <span style={{ color: c.text }}>{bNum.toString(8) || "0"}</span></p>
          <p style={{ color: c.muted }}>hex: <span style={{ color: c.text }}>{bNum.toString(16) || "0"}</span></p>
        </div>
      </div>
    </div>
  );
}

export function PlaygroundTab() {
  const c = useTheme();
  const [tool, setTool] = useState("grapher");
  return (
    <div>
      <Eyebrow colorKey="blue">playground.js — numbers you can push on</Eyebrow>
      <h2 className="devlab-font-sans text-2xl font-bold mb-4" style={{ color: c.text }}>Play with the math.</h2>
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
