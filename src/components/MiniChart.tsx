import { Area, AreaChart, Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell, Pie, PieChart } from "recharts";

const tt = {
  contentStyle: { background: "oklch(0.18 0.025 210)", border: "1px solid oklch(0.85 0.17 190 / 0.3)", borderRadius: 8, fontSize: 12 },
  labelStyle: { color: "oklch(0.92 0.18 190)" },
};

export function AreaChartC({ data, dataKey, x = "t", color = "var(--cyan)", height = 220 }: any) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`g-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.55} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey={x} stroke="oklch(0.7 0.03 200 / 0.4)" fontSize={10} tickLine={false} axisLine={false} />
        <YAxis stroke="oklch(0.7 0.03 200 / 0.4)" fontSize={10} tickLine={false} axisLine={false} width={36} />
        <Tooltip {...tt} />
        <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} fill={`url(#g-${dataKey})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function LineChartC({ data, lines, x = "t", height = 220 }: any) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <XAxis dataKey={x} stroke="oklch(0.7 0.03 200 / 0.4)" fontSize={10} tickLine={false} axisLine={false} />
        <YAxis stroke="oklch(0.7 0.03 200 / 0.4)" fontSize={10} tickLine={false} axisLine={false} width={36} />
        <Tooltip {...tt} />
        {lines.map((l: any) => (
          <Line key={l.key} type="monotone" dataKey={l.key} stroke={l.color} strokeWidth={2} dot={false} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export function BarChartC({ data, dataKey, x, color = "var(--magenta)", height = 220 }: any) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data}>
        <XAxis dataKey={x} stroke="oklch(0.7 0.03 200 / 0.4)" fontSize={10} tickLine={false} axisLine={false} />
        <YAxis stroke="oklch(0.7 0.03 200 / 0.4)" fontSize={10} tickLine={false} axisLine={false} width={36} />
        <Tooltip {...tt} />
        <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DonutC({ data, height = 220 }: any) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Tooltip {...tt} />
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3} stroke="none">
          {data.map((d: any, i: number) => <Cell key={i} fill={d.color} />)}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}