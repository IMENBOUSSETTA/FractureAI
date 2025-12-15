import { Activity, Target, TrendingUp, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface MetricsCardsProps {
  metrics: {
    accuracy: number
    precision: number
    recall: number
    f1Score: number
  }
}

export function MetricsCards({ metrics }: MetricsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Accuracy</CardTitle>
          <Activity className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-foreground">{(metrics.accuracy * 100).toFixed(2)}%</div>
          <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-accent" style={{ width: `${metrics.accuracy * 100}%` }} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Precision</CardTitle>
          <Target className="h-4 w-4 text-chart-2" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-foreground">{(metrics.precision * 100).toFixed(2)}%</div>
          <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-chart-2" style={{ width: `${metrics.precision * 100}%` }} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Recall</CardTitle>
          <TrendingUp className="h-4 w-4 text-chart-4" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-foreground">{(metrics.recall * 100).toFixed(2)}%</div>
          <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-chart-4" style={{ width: `${metrics.recall * 100}%` }} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">F1 Score</CardTitle>
          <Zap className="h-4 w-4 text-chart-5" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-foreground">{(metrics.f1Score * 100).toFixed(2)}%</div>
          <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-chart-5" style={{ width: `${metrics.f1Score * 100}%` }} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
