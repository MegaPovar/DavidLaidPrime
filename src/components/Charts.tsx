import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const tooltip = { backgroundColor: "#071426", border: "1px solid rgba(255,255,255,.12)", borderRadius: 14, color: "#fff" };

export function MiniAreaChart({ data, dataKey, color = "#34d399" }: { data: unknown[]; dataKey: string; color?: string }) {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={data}>
        <defs><linearGradient id={`${dataKey}Gradient`} x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={color} stopOpacity={0.35}/><stop offset="95%" stopColor={color} stopOpacity={0}/></linearGradient></defs>
        <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
        <XAxis dataKey="name" stroke="rgba(255,255,255,.45)" tickLine={false} axisLine={false} />
        <YAxis stroke="rgba(255,255,255,.45)" tickLine={false} axisLine={false} width={34} />
        <Tooltip contentStyle={tooltip} />
        <Area type="monotone" dataKey={dataKey} stroke={color} fill={`url(#${dataKey}Gradient)`} strokeWidth={3} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function MiniBarChart({ data, dataKey, color = "#34d399" }: { data: unknown[]; dataKey: string; color?: string }) {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data}>
        <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
        <XAxis dataKey="name" stroke="rgba(255,255,255,.45)" tickLine={false} axisLine={false} />
        <YAxis stroke="rgba(255,255,255,.45)" tickLine={false} axisLine={false} width={42} />
        <Tooltip contentStyle={tooltip} />
        <Bar dataKey={dataKey} fill={color} radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
