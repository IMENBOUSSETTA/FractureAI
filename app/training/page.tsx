"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Activity, ArrowLeft, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrainingCurves } from "@/components/training-curves"
import { RecentPredictions } from "@/components/recent-predictions"

interface TrainingHistory {
  epochs: number[]
  trainLoss: number[]
  valLoss: number[]
  trainAccuracy: number[]
  valAccuracy: number[]
}

export default function TrainingPage() {
  const [history, setHistory] = useState<TrainingHistory | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("http://localhost:5000/api/training-history")
      .then((res) => res.json())
      .then((data) => setHistory(data))
      .catch((error) => console.error("Error fetching training history:", error))
      .finally(() => setLoading(false))
  }, [])

  const getLatestMetrics = () => {
    if (!history) return null
    const lastIndex = history.epochs.length - 1
    return {
      finalTrainLoss: history.trainLoss[lastIndex],
      finalValLoss: history.valLoss[lastIndex],
      finalTrainAcc: history.trainAccuracy[lastIndex],
      finalValAcc: history.valAccuracy[lastIndex],
      totalEpochs: history.epochs.length,
    }
  }

  const metrics = getLatestMetrics()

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
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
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
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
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
          <h2 className="text-3xl font-bold text-foreground mb-2">Training Metrics</h2>
          <p className="text-muted-foreground leading-relaxed">
            Training history, validation curves, and epoch-by-epoch performance analysis
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading training history...</p>
          </div>
        ) : (
          <>
            {/* Summary Cards */}
            {metrics && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Training Loss</CardTitle>
                    <TrendingDown className="h-4 w-4 text-chart-4" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{metrics.finalTrainLoss.toFixed(4)}</div>
                    <p className="text-xs text-muted-foreground mt-1">Final epoch</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Validation Loss</CardTitle>
                    <TrendingDown className="h-4 w-4 text-chart-5" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{metrics.finalValLoss.toFixed(4)}</div>
                    <p className="text-xs text-muted-foreground mt-1">Final epoch</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Training Accuracy</CardTitle>
                    <TrendingUp className="h-4 w-4 text-accent" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">
                      {(metrics.finalTrainAcc * 100).toFixed(2)}%
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Final epoch</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Validation Accuracy</CardTitle>
                    <TrendingUp className="h-4 w-4 text-chart-1" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{(metrics.finalValAcc * 100).toFixed(2)}%</div>
                    <p className="text-xs text-muted-foreground mt-1">Final epoch</p>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Training Curves */}
            {history && <TrainingCurves history={history} />}

            {/* Recent Predictions */}
            <RecentPredictions />

            {/* Training Configuration */}
            <Card className="mt-6 bg-muted/30">
              <CardHeader>
                <CardTitle className="text-foreground">Training Configuration</CardTitle>
                <CardDescription>Model architecture and hyperparameters</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-1">Model Architecture</p>
                    <p className="font-medium text-foreground">Random Forest</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Number of Estimators</p>
                    <p className="font-medium text-foreground">100 trees</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Max Depth</p>
                    <p className="font-medium text-foreground">20 levels</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Training Epochs</p>
                    <p className="font-medium text-foreground">{metrics?.totalEpochs || 20}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Batch Size</p>
                    <p className="font-medium text-foreground">32</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-1">Learning Rate</p>
                    <p className="font-medium text-foreground">0.001</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  )
}
