import React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

const COLORS = [
  '#4F46E5', 
  '#22C55E', 
  '#F59E0B', 
  '#EF4444', 
  '#06B6D4', 
  '#A855F7'  
]

export default function StatsChart({ title, type, data }) {
return (
  <div className="w-full bg-white rounded-xl shadow-md p-4 mb-6">
    <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <div className="w-full h-64">
        <ResponsiveContainer>
          {type === 'pie' && (
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="label"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {data.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          )}

          {type === 'bar' && (
            <BarChart data={data}>
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  )
}
