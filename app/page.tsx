import Link from "next/link"
import { Activity, BarChart3, Upload, LineChart } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function HomePage() {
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
              <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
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
        {/* Hero Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-balance mb-4 text-foreground">AI-Powered Bone Fracture Detection</h2>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Advanced machine learning model for rapid and accurate detection of bone fractures from X-ray images.
            Monitor performance, analyze predictions, and track training metrics.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Model Accuracy</CardTitle>
              <Activity className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">94.32%</div>
              <p className="text-xs text-muted-foreground mt-1">Overall classification accuracy</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Precision</CardTitle>
              <BarChart3 className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">95.21%</div>
              <p className="text-xs text-muted-foreground mt-1">True positive rate</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Recall</CardTitle>
              <LineChart className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">93.45%</div>
              <p className="text-xs text-muted-foreground mt-1">Sensitivity score</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">F1 Score</CardTitle>
              <Activity className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">94.32%</div>
              <p className="text-xs text-muted-foreground mt-1">Harmonic mean</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-foreground">Model Performance</CardTitle>
              <CardDescription className="leading-relaxed">
                View detailed metrics including confusion matrix, precision-recall curves, and classification reports.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/performance">
                <Button className="w-full">View Metrics</Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 mb-4">
                <Upload className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-foreground">Make Predictions</CardTitle>
              <CardDescription className="leading-relaxed">
                Upload X-ray images to detect fractures with confidence scores and real-time analysis.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/predict">
                <Button variant="outline" className="w-full bg-transparent">
                  Upload X-Ray
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                <LineChart className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-foreground">Training History</CardTitle>
              <CardDescription className="leading-relaxed">
                Analyze training curves, validation metrics, and epoch-by-epoch performance data.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/training">
                <Button variant="outline" className="w-full bg-transparent">
                  View Training
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* System Info */}
        <Card className="mt-12 bg-muted/30">
          <CardHeader>
            <CardTitle className="text-foreground">System Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Model Type</p>
                <p className="font-medium text-foreground">Random Forest Classifier</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Training Dataset</p>
                <p className="font-medium text-foreground">985 X-ray images</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Last Updated</p>
                <p className="font-medium text-foreground">December 15, 2025</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
