"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface TrainingCurvesProps {
  history: {
    epochs: number[]
    trainLoss: number[]
    valLoss: number[]
    trainAccuracy: number[]
    valAccuracy: number[]
  }
}

export function TrainingCurves({ history }: TrainingCurvesProps) {
  const lossData = history.epochs.map((epoch, index) => ({
    epoch,
    trainLoss: history.trainLoss[index],
    valLoss: history.valLoss[index],
  }))

  const accuracyData = history.epochs.map((epoch, index) => ({
    epoch,
    trainAccuracy: history.trainAccuracy[index] * 100,
    valAccuracy: history.valAccuracy[index] * 100,
  }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Loss Curves */}
      <Card>
        <CardHeader>
          <CardTitle className="text-foreground">Training & Validation Loss</CardTitle>
          <CardDescription>Loss curves across training epochs</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lossData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="epoch" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="trainLoss"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                name="Training Loss"
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="valLoss"
                stroke="hsl(var(--chart-5))"
                strokeWidth={2}
                name="Validation Loss"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 flex items-center justify-between text-sm border-t border-border pt-4">
            <div>
              <p className="text-muted-foreground">Initial Loss</p>
              <p className="font-bold text-foreground">{history.trainLoss[0].toFixed(4)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Final Loss</p>
              <p className="font-bold text-foreground">{history.trainLoss[history.trainLoss.length - 1].toFixed(4)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Accuracy Curves */}
      <Card>
        <CardHeader>
          <CardTitle className="text-foreground">Training & Validation Accuracy</CardTitle>
          <CardDescription>Accuracy curves across training epochs</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={accuracyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="epoch" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[70, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="trainAccuracy"
                stroke="hsl(var(--accent))"
                strokeWidth={2}
                name="Training Accuracy"
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="valAccuracy"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                name="Validation Accuracy"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 flex items-center justify-between text-sm border-t border-border pt-4">
            <div>
              <p className="text-muted-foreground">Initial Accuracy</p>
              <p className="font-bold text-foreground">{(history.trainAccuracy[0] * 100).toFixed(2)}%</p>
            </div>
            <div>
              <p className="text-muted-foreground">Final Accuracy</p>
              <p className="font-bold text-foreground">
                {(history.trainAccuracy[history.trainAccuracy.length - 1] * 100).toFixed(2)}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
