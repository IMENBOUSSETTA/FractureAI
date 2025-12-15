"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ConfusionMatrixChartProps {
  confusionMatrix: {
    truePositive: number
    falsePositive: number
    trueNegative: number
    falseNegative: number
  }
}

export function ConfusionMatrixChart({ confusionMatrix }: ConfusionMatrixChartProps) {
  const { truePositive, falsePositive, trueNegative, falseNegative } = confusionMatrix
  const total = truePositive + falsePositive + trueNegative + falseNegative

  const getIntensity = (value: number) => {
    const percentage = (value / total) * 100
    if (percentage > 40) return "bg-chart-1"
    if (percentage > 20) return "bg-chart-2"
    if (percentage > 5) return "bg-chart-5"
    return "bg-destructive"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-foreground">Confusion Matrix</CardTitle>
        <CardDescription>Model prediction vs actual labels</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Labels */}
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div></div>
            <div className="text-center font-medium text-muted-foreground">Predicted: Negative</div>
            <div className="text-center font-medium text-muted-foreground">Predicted: Positive</div>
          </div>

          {/* Matrix Rows */}
          <div className="grid grid-cols-3 gap-2">
            <div className="flex items-center justify-end pr-4 text-sm font-medium text-muted-foreground">
              Actual: Negative
            </div>
            <div
              className={`${getIntensity(trueNegative)} flex flex-col items-center justify-center rounded-lg p-6 text-white`}
            >
              <div className="text-3xl font-bold">{trueNegative}</div>
              <div className="text-xs mt-1 opacity-90">True Negative</div>
            </div>
            <div
              className={`${getIntensity(falsePositive)} flex flex-col items-center justify-center rounded-lg p-6 text-white`}
            >
              <div className="text-3xl font-bold">{falsePositive}</div>
              <div className="text-xs mt-1 opacity-90">False Positive</div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="flex items-center justify-end pr-4 text-sm font-medium text-muted-foreground">
              Actual: Positive
            </div>
            <div
              className={`${getIntensity(falseNegative)} flex flex-col items-center justify-center rounded-lg p-6 text-white`}
            >
              <div className="text-3xl font-bold">{falseNegative}</div>
              <div className="text-xs mt-1 opacity-90">False Negative</div>
            </div>
            <div
              className={`${getIntensity(truePositive)} flex flex-col items-center justify-center rounded-lg p-6 text-white`}
            >
              <div className="text-3xl font-bold">{truePositive}</div>
              <div className="text-xs mt-1 opacity-90">True Positive</div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-6 pt-6 border-t border-border grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Total Predictions</p>
            <p className="text-2xl font-bold text-foreground">{total}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Correct Classifications</p>
            <p className="text-2xl font-bold text-foreground">{truePositive + trueNegative}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
