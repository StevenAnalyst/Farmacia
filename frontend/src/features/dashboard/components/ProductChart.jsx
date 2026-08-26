import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

const COLORS = ['#00e5ff', '#38bdf8', '#a78bfa', '#e879f9', '#ff2ec4'];

const ProductChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-slate-500 text-center py-8">
        No hay datos disponibles
      </div>
    );
  }

  const chartData = data.map((item, index) => ({
    name: item.nombre?.length > 15 ? item.nombre.substring(0, 15) + '...' : item.nombre,
    ventas: parseInt(item.total_vendido),
    fullName: item.nombre,
  }));

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
          <defs>
            <linearGradient id="barGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00e5ff" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#b026ff" stopOpacity={0.7} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: '#94a3b8' }}
            interval={0}
            angle={-45}
            textAnchor="end"
            height={60}
            axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
            tickLine={{ stroke: 'rgba(148,163,184,0.2)' }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#94a3b8' }}
            axisLine={{ stroke: 'rgba(148,163,184,0.2)' }}
            tickLine={{ stroke: 'rgba(148,163,184,0.2)' }}
          />
          <Tooltip
            formatter={(value, name) => [`${value} unidades`, 'Ventas']}
            labelFormatter={(label, payload) => {
              if (payload && payload[0]) {
                return payload[0].payload.fullName || label;
              }
              return label;
            }}
            contentStyle={{
              background: 'rgba(7, 10, 18, 0.95)',
              border: '1px solid rgba(0, 229, 255, 0.3)',
              borderRadius: '12px',
              color: '#e2f8ff',
              boxShadow: '0 20px 60px -15px rgba(0, 229, 255, 0.35)',
            }}
            labelStyle={{ color: '#22d3ee', fontWeight: 600 }}
            cursor={{ fill: 'rgba(0, 229, 255, 0.06)' }}
          />
          <Bar dataKey="ventas" radius={[6, 6, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductChart;