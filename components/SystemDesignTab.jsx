import { useState } from "react";
import { BookOpen, Network, Server, Zap, Database, Layers, Shield, GitBranch, Gauge, Binary, CheckCircle2, ExternalLink } from "lucide-react";
import { useTheme, panelStyle } from "./ThemeContext";
import { Eyebrow } from "./Pill";

const SD_CONCEPTS = [
  { title: "Load balancing", icon: "Server", desc: "Spread requests across servers (round robin, least connections, consistent hashing) so no single node is overwhelmed." },
  { title: "Caching", icon: "Zap", desc: "Cache-aside, write-through, and write-behind trade freshness for speed. TTL and eviction policy decide what gets kept." },
  { title: "CDN", icon: "Network", desc: "Serve static assets from edge locations near the user to cut latency and offload origin servers." },
  { title: "Database replication", icon: "Database", desc: "Leader-follower replicas scale reads and add durability, at the cost of eventual (not immediate) consistency." },
  { title: "Sharding", icon: "Layers", desc: "Split a dataset across nodes by a shard key so no single database has to hold or serve everything." },
  { title: "CAP theorem", icon: "Shield", desc: "During a network partition you get to keep only two of Consistency, Availability, and Partition tolerance." },
  { title: "Message queues", icon: "GitBranch", desc: "Decouple producers from consumers and absorb spikes with async processing (Kafka, RabbitMQ, SQS)." },
  { title: "Rate limiting", icon: "Gauge", desc: "Token bucket or leaky bucket algorithms protect services from being overwhelmed by a single client." },
  { title: "Consistent hashing", icon: "Binary", desc: "Minimizes how much data moves around when nodes are added or removed from a distributed cache or store." },
  { title: "Idempotency", icon: "CheckCircle2", desc: "Design writes so retrying a request (after a timeout or at-least-once delivery) never double-applies it." },
];
const SD_ICONS = { Server, Zap, Network, Database, Layers, Shield, GitBranch, Gauge, Binary, CheckCircle2 };

const SD_RESOURCES = [
  { title: "The System Design Primer", blurb: "The most-starred open-source collection of system design write-ups, sample interview solutions, and trade-off summaries.", url: "https://github.com/donnemartin/system-design-primer" },
  { title: "ByteByteGo", blurb: "Visual, diagram-heavy breakdowns of real-world architectures, from Alex Xu's popular system design books and newsletter.", url: "https://bytebytego.com" },
  { title: "High Scalability", blurb: "A long-running blog of real architecture case studies from engineering teams at scale.", url: "https://highscalability.com" },
  { title: "AWS Architecture Center", blurb: "Reference architectures and well-architected framework guidance for building on cloud infrastructure.", url: "https://aws.amazon.com/architecture/" },
  { title: "Google SRE Books", blurb: "Google's free books on site reliability engineering — how large systems are actually kept running.", url: "https://sre.google/books/" },
  { title: "Designing Data-Intensive Applications", blurb: "Martin Kleppmann's book on the storage, replication, and consistency ideas underneath most modern systems.", url: "https://dataintensive.net" },
];

function estimateCapacity({ dau, reqPerUserPerDay, peakFactor, payloadKb, replication }) {
  const totalReqPerDay = dau * reqPerUserPerDay;
  const avgQps = totalReqPerDay / 86400;
  const peakQps = avgQps * peakFactor;
  const dailyStorageGb = (totalReqPerDay * payloadKb) / (1024 * 1024) * replication;
  const yearlyStorageTb = (dailyStorageGb * 365) / 1024;
  const avgBandwidthMbps = (avgQps * payloadKb * 8) / 1024;
  return { totalReqPerDay, avgQps, peakQps, dailyStorageGb, yearlyStorageTb, avgBandwidthMbps };
}

function CapacityEstimator() {
  const c = useTheme();
  const [dau, setDau] = useState("1000000");
  const [reqPerUser, setReqPerUser] = useState("20");
  const [peakFactor, setPeakFactor] = useState("3");
  const [payloadKb, setPayloadKb] = useState("2");
  const [replication, setReplication] = useState("3");

  const nums = {
    dau: parseFloat(dau) || 0,
    reqPerUserPerDay: parseFloat(reqPerUser) || 0,
    peakFactor: parseFloat(peakFactor) || 1,
    payloadKb: parseFloat(payloadKb) || 0,
    replication: parseFloat(replication) || 1,
  };
  const r = estimateCapacity(nums);
  const fmt = (n, d = 1) => (Number.isFinite(n) ? n.toLocaleString(undefined, { maximumFractionDigits: d }) : "—");

  const field = (label, val, set, hint) => (
    <div>
      <label className="devlab-font-mono text-xs block mb-1" style={{ color: c.muted }}>{label}</label>
      <input
        value={val}
        onChange={(e) => set(e.target.value.replace(/[^0-9.]/g, ""))}
        className="devlab-font-mono devlab-input text-sm px-3 py-2 rounded-lg border outline-none w-full"
        style={{ borderColor: c.border, background: c.bg, color: c.text }}
      />
      {hint && <p className="devlab-font-mono text-[10px] mt-1" style={{ color: c.muted }}>{hint}</p>}
    </div>
  );

  const stat = (label, value) => (
    <div className="p-3 rounded-lg border" style={{ borderColor: c.border, background: c.bg }}>
      <div className="devlab-font-mono text-[10px]" style={{ color: c.muted }}>{label}</div>
      <div className="devlab-font-mono font-bold text-base" style={{ color: c.cyan }}>{value}</div>
    </div>
  );

  return (
    <div className="p-4 rounded-lg border devlab-card-hover" style={panelStyle(c)}>
      <div className="flex items-center gap-2 mb-3">
        <Gauge size={16} color={c.cyan} />
        <h3 className="devlab-font-sans font-semibold" style={{ color: c.text }}>Back-of-the-envelope estimator</h3>
      </div>
      <div className="grid sm:grid-cols-3 gap-3 mb-4">
        {field("daily active users", dau, setDau)}
        {field("requests / user / day", reqPerUser, setReqPerUser)}
        {field("peak factor (× avg)", peakFactor, setPeakFactor, "how much busier than average, at peak")}
        {field("avg payload (KB)", payloadKb, setPayloadKb)}
        {field("replication factor", replication, setReplication, "copies stored per write")}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {stat("avg QPS", fmt(r.avgQps))}
        {stat("peak QPS", fmt(r.peakQps))}
        {stat("requests / day", fmt(r.totalReqPerDay, 0))}
        {stat("storage / day", `${fmt(r.dailyStorageGb)} GB`)}
        {stat("storage / year", `${fmt(r.yearlyStorageTb)} TB`)}
        {stat("avg bandwidth", `${fmt(r.avgBandwidthMbps)} Mbps`)}
      </div>
    </div>
  );
}

export function SystemDesignTab() {
  const c = useTheme();
  return (
    <div>
      <Eyebrow colorKey="cyan">system-design.md — how the pieces fit together</Eyebrow>
      <h2 className="devlab-font-sans text-2xl font-bold mb-4" style={{ color: c.text }}>Building blocks of systems at scale.</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        {SD_CONCEPTS.map((s) => {
          const Icon = SD_ICONS[s.icon];
          return (
            <div key={s.title} className="p-4 rounded-lg border devlab-card-hover" style={panelStyle(c)}>
              <div className="flex items-center gap-2 mb-1.5">
                <Icon size={15} color={c.cyan} />
                <h3 className="devlab-font-sans font-semibold text-sm" style={{ color: c.text }}>{s.title}</h3>
              </div>
              <p className="devlab-font-sans text-xs leading-relaxed" style={{ color: c.muted }}>{s.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="mb-6">
        <CapacityEstimator />
      </div>

      <div>
        <div className="flex items-center gap-1.5 mb-2">
          <BookOpen size={15} color={c.cyan} />
          <h3 className="devlab-font-sans font-semibold text-sm" style={{ color: c.text }}>Further reading</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {SD_RESOURCES.map((r) => (
            <a
              key={r.url}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border block hover:opacity-90 devlab-card-hover transition-opacity"
              style={panelStyle(c)}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="devlab-font-sans text-sm font-semibold" style={{ color: c.text }}>{r.title}</span>
                <ExternalLink size={13} color={c.muted} />
              </div>
              <p className="devlab-font-sans text-xs leading-relaxed" style={{ color: c.muted }}>{r.blurb}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
