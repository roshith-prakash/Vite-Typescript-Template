import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  AreaChart,
  Area,
  Legend,
} from "recharts";

const SAMPLE_SCORES = {
  selfAwareness: 78,
  selfRegulation: 72,
  motivation: 82,
  empathy: 70,
  socialSkills: 68,
  overall: 74,
};

const moodOptions = [
  { key: "very_happy", label: "Very happy", val: 5 },
  { key: "happy", label: "Happy", val: 4 },
  { key: "neutral", label: "Neutral", val: 3 },
  { key: "sad", label: "Sad", val: 2 },
  { key: "very_sad", label: "Very sad", val: 1 },
];

// static sample mood entries (last 14 days)
const SAMPLE_MOODS = [
  { date: "2025-08-30", mood: "happy" },
  { date: "2025-08-31", mood: "happy" },
  { date: "2025-09-01", mood: "neutral" },
  { date: "2025-09-02", mood: "very_happy" },
  { date: "2025-09-03", mood: "happy" },
  { date: "2025-09-04", mood: "sad" },
  { date: "2025-09-05", mood: "neutral" },
  { date: "2025-09-06", mood: "happy" },
  { date: "2025-09-07", mood: "very_happy" },
  { date: "2025-09-08", mood: "neutral" },
  { date: "2025-09-09", mood: "happy" },
  { date: "2025-09-10", mood: "very_happy" },
  { date: "2025-09-11", mood: "happy" },
  { date: "2025-09-12", mood: "neutral" },
];

const domainData = [
  { domain: "Self-awareness", value: SAMPLE_SCORES.selfAwareness },
  { domain: "Self-regulation", value: SAMPLE_SCORES.selfRegulation },
  { domain: "Motivation", value: SAMPLE_SCORES.motivation },
  { domain: "Empathy", value: SAMPLE_SCORES.empathy },
  { domain: "Social skills", value: SAMPLE_SCORES.socialSkills },
];

const pieData = domainData.map((d) => ({ name: d.domain, value: d.value }));

const moodSeries = SAMPLE_MOODS.map((m) => ({
  date: m.date,
  mood: moodOptions.find((o) => o.key === m.mood)!.val,
}));

const moodDist = moodOptions.map((o) => ({
  name: o.label,
  key: o.key,
  count: SAMPLE_MOODS.filter((m) => m.mood === o.key).length,
}));

export default function Dashboard() {
  return (
    <div className="space-y-10 pb-10">
      <h1 className="text-3xl font-bold mt-5 ml-5">Your Dashboard</h1>

      <section className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border bg-card text-card-foreground">
          <h2 className="font-semibold">EQ Scores</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  innerRadius={35}
                >
                  {pieData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={
                        ["#0ea5e9", "#22c55e", "#a78bfa", "#f97316", "#ef4444"][
                          i % 5
                        ]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 text-sm text-muted-foreground">
              Overall: {SAMPLE_SCORES.overall}
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl border bg-card text-card-foreground">
          <h2 className="font-semibold">Mood Tracking</h2>
          <div className="mt-4 text-sm text-muted-foreground">
            This is a static preview of mood entries collected over the past two
            weeks.
          </div>

          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={moodSeries}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis
                  domain={[0, 6]}
                  tickFormatter={(v) =>
                    v === 5
                      ? "VH"
                      : v === 4
                      ? "H"
                      : v === 3
                      ? "N"
                      : v === 2
                      ? "S"
                      : v === 1
                      ? "VS"
                      : String(v)
                  }
                />
                <Tooltip
                  formatter={(value: any) =>
                    moodOptions.find((o) => o.val === value)?.label || value
                  }
                />
                <Line
                  type="monotone"
                  dataKey="mood"
                  stroke="#22c55e"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border bg-card text-card-foreground">
          <h3 className="font-semibold">EQ Profile (Radar)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={domainData} outerRadius={80}>
                <PolarGrid />
                <PolarAngleAxis dataKey="domain" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar
                  name="Score"
                  dataKey="value"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 rounded-2xl border bg-card text-card-foreground">
          <h3 className="font-semibold">Domain Comparison (Bar)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={domainData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="domain" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#60a5fa" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 rounded-2xl border bg-card text-card-foreground">
          <h3 className="font-semibold">Mood Over 14 Days (Area)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={moodSeries}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" />
                <YAxis domain={[0, 5]} />
                <Tooltip
                  formatter={(v: any) =>
                    v === null
                      ? "No data"
                      : moodOptions.find((o) => o.val === v)?.label || v
                  }
                />
                <Area
                  type="monotone"
                  dataKey="mood"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorMood)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border bg-card text-card-foreground">
          <h3 className="font-semibold">Mood Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={moodDist}
                  dataKey="count"
                  nameKey="name"
                  outerRadius={80}
                  label
                >
                  {moodDist.map((_, i) => (
                    <Cell
                      key={i}
                      fill={
                        ["#f97316", "#fbbf24", "#94a3b8", "#60a5fa", "#34d399"][
                          i % 5
                        ]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 rounded-2xl border bg-card text-card-foreground">
          <h3 className="font-semibold">Quick Insights</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>• Overall EQ: {SAMPLE_SCORES.overall}</li>
            <li>• Recent mood entries: {SAMPLE_MOODS.length}</li>
            <li>
              • Most common mood:{" "}
              {moodDist.reduce(
                (a, b) => (b.count > a.count ? b : a),
                moodDist[0]
              )?.name || "—"}
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
