"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Activity, ArrowLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ConfusionMatrixChart } from "@/components/confusion-matrix-chart"
import { ClassDistributionChart } from "@/components/class-distribution-chart"
import { MetricsCards } from "@/components/metrics-cards"

interface Metrics {
  accuracy: number
  precision: number
  recall: number
  f1Score: number
  confusionMatrix: {
    truePositive: number
    falsePositive: number
    trueNegative: number
    falseNegative: number
  }
}

interface ClassDistribution {
  fractured: number
  nonFractured: number
}

export default function PerformancePage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [distribution, setDistribution] = useState<ClassDistribution | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:5000/api/metrics").then((res) => res.json()),
      fetch("http://localhost:5000/api/class-distribution").then((res) => res.json()),
    ])
      .then(([metricsData, distData]) => {
        setMetrics(metricsData)
        setDistribution(distData)
      })
      .catch((error) => console.error("Error fetching data:", error))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Activity className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-semibold text-xl text-foreground">FractureAI</h1>
                <p className="text-xs text-muted-foreground">Bone Fracture Detection System</p>
              </div>
            </div>
            <nav className="flex gap-6">
              <Link
                href="/"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Overview
              </Link>
              <Link
                href="/performance"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Performance
              </Link>
              <Link
                href="/predict"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Predict
              </Link>
              <Link
                href="/training"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Training
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Overview
          </Link>
          <h2 className="text-3xl font-bold text-foreground mb-2">Model Performance</h2>
          <p className="text-muted-foreground leading-relaxed">
            Comprehensive evaluation metrics and visualization of model performance
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading metrics...</p>
          </div>
        ) : (
          <>
            {/* Metrics Cards */}
            {metrics && <MetricsCards metrics={metrics} />}

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              {/* Confusion Matrix */}
              {metrics && <ConfusionMatrixChart confusionMatrix={metrics.confusionMatrix} />}

              {/* Class Distribution */}
              {distribution && <ClassDistributionChart distribution={distribution} />}
            </div>

            {/* Detailed Metrics Table */}
            {metrics && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="text-foreground">Classification Report</CardTitle>
                  <CardDescription>Detailed per-class performance metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b border-border">
                        <tr>
                          <th className="text-left py-3 px-4 font-medium text-muted-foreground">Class</th>
                          <th className="text-right py-3 px-4 font-medium text-muted-foreground">Precision</th>
                          <th className="text-right py-3 px-4 font-medium text-muted-foreground">Recall</th>
                          <th className="text-right py-3 px-4 font-medium text-muted-foreground">F1-Score</th>
                          <th className="text-right py-3 px-4 font-medium text-muted-foreground">Support</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-border">
                          <td className="py-3 px-4 font-medium text-foreground">Fractured</td>
                          <td className="text-right py-3 px-4 text-foreground">0.95</td>
                          <td className="text-right py-3 px-4 text-foreground">0.94</td>
                          <td className="text-right py-3 px-4 text-foreground">0.94</td>
                          <td className="text-right py-3 px-4 text-foreground">484</td>
                        </tr>
                        <tr className="border-b border-border">
                          <td className="py-3 px-4 font-medium text-foreground">Non-Fractured</td>
                          <td className="text-right py-3 px-4 text-foreground">0.95</td>
                          <td className="text-right py-3 px-4 text-foreground">0.95</td>
                          <td className="text-right py-3 px-4 text-foreground">0.95</td>
                          <td className="text-right py-3 px-4 text-foreground">501</td>
                        </tr>
                        <tr className="bg-muted/30">
                          <td className="py-3 px-4 font-bold text-foreground">Weighted Avg</td>
                          <td className="text-right py-3 px-4 font-bold text-foreground">0.95</td>
                          <td className="text-right py-3 px-4 font-bold text-foreground">0.94</td>
                          <td className="text-right py-3 px-4 font-bold text-foreground">0.94</td>
                          <td className="text-right py-3 px-4 font-bold text-foreground">985</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </main>
    </div>
  )
}
