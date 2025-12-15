"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

interface ClassDistributionChartProps {
  distribution: {
    fractured: number
    nonFractured: number
  }
}

export function ClassDistributionChart({ distribution }: ClassDistributionChartProps) {
  const data = [
    { name: "Fractured", value: distribution.fractured },
    { name: "Non-Fractured", value: distribution.nonFractured },
  ]

  const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-4))"]

  const total = distribution.fractured + distribution.nonFractured

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-foreground">Class Distribution</CardTitle>
        <CardDescription>Training dataset composition</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value">
              {data.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>

        <div className="mt-6 pt-6 border-t border-border space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[0] }} />
              <span className="text-sm text-muted-foreground">Fractured</span>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-foreground">{distribution.fractured}</p>
              <p className="text-xs text-muted-foreground">{((distribution.fractured / total) * 100).toFixed(1)}%</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[1] }} />
              <span className="text-sm text-muted-foreground">Non-Fractured</span>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-foreground">{distribution.nonFractured}</p>
              <p className="text-xs text-muted-foreground">{((distribution.nonFractured / total) * 100).toFixed(1)}%</p>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Total Samples</span>
              <span className="text-lg font-bold text-foreground">{total}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
