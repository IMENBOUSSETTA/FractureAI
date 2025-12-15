"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Activity, ArrowLeft, Upload, AlertCircle, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface PredictionResult {
  prediction: string
  confidence: number
  imagePath: string
}

export default function PredictPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      setResult(null)
      setError(null)

      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handlePredict = async () => {
    if (!selectedFile) {
      setError("Please select an image first")
      return
    }

    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append("image", selectedFile)

    try {
      const response = await fetch("http://localhost:5000/api/predict", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Prediction failed")
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError("Failed to make prediction. Please ensure the server is running.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setSelectedFile(null)
    setPreview(null)
    setResult(null)
    setError(null)
  }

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
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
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
          <h2 className="text-3xl font-bold text-foreground mb-2">Make Predictions</h2>
          <p className="text-muted-foreground leading-relaxed">
            Upload an X-ray image to detect bone fractures with AI-powered analysis
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Upload X-Ray Image</CardTitle>
              <CardDescription>Select a bone X-ray image for fracture detection</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {!preview ? (
                <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-border rounded-lg cursor-pointer bg-muted/20 hover:bg-muted/40 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="mb-2 text-sm text-muted-foreground">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">PNG, JPG or JPEG (MAX. 10MB)</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileSelect} />
                </label>
              ) : (
                <div className="space-y-4">
                  <div className="relative w-full h-64 bg-muted rounded-lg overflow-hidden">
                    <img src={preview || "/placeholder.svg"} alt="Preview" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handlePredict} disabled={loading} className="flex-1">
                      {loading ? "Analyzing..." : "Analyze Image"}
                    </Button>
                    <Button onClick={handleReset} variant="outline" disabled={loading}>
                      Reset
                    </Button>
                  </div>
                </div>
              )}

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {selectedFile && !result && (
                <div className="text-sm text-muted-foreground">
                  <p>
                    <strong className="text-foreground">Selected:</strong> {selectedFile.name}
                  </p>
                  <p>
                    <strong className="text-foreground">Size:</strong> {(selectedFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-foreground">Prediction Results</CardTitle>
              <CardDescription>AI model analysis and confidence score</CardDescription>
            </CardHeader>
            <CardContent>
              {result ? (
                <div className="space-y-6">
                  <Alert
                    className={
                      result.prediction === "Fractured"
                        ? "border-destructive bg-destructive/10"
                        : "border-chart-4 bg-chart-4/10"
                    }
                  >
                    <div className="flex items-start gap-3">
                      {result.prediction === "Fractured" ? (
                        <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                      ) : (
                        <CheckCircle2 className="h-5 w-5 text-chart-4 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1 text-foreground">{result.prediction}</h3>
                        <p className="text-sm text-muted-foreground">
                          {result.prediction === "Fractured"
                            ? "A bone fracture has been detected in this X-ray image."
                            : "No bone fracture detected. The bone appears to be intact."}
                        </p>
                      </div>
                    </div>
                  </Alert>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Confidence Score</span>
                        <span className="text-2xl font-bold text-foreground">
                          {(result.confidence * 100).toFixed(2)}%
                        </span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent transition-all duration-500"
                          style={{ width: `${result.confidence * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Classification</span>
                        <span className="font-medium text-foreground">{result.prediction}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Model</span>
                        <span className="font-medium text-foreground">Random Forest</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Timestamp</span>
                        <span className="font-medium text-foreground">{new Date().toLocaleTimeString()}</span>
                      </div>
                    </div>

                    {result.confidence < 0.7 && (
                      <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription className="text-sm">
                          Low confidence score detected. Consider consulting a medical professional for confirmation.
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                    <Activity className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">Upload an image to see prediction results</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Guidelines */}
        <Card className="mt-6 bg-muted/30">
          <CardHeader>
            <CardTitle className="text-foreground">Usage Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
              <li>Upload clear, high-quality X-ray images for best results</li>
              <li>Ensure the bone area is clearly visible in the image</li>
              <li>The model has been trained on standard bone X-ray images</li>
              <li>This is an AI-assisted tool and should not replace professional medical diagnosis</li>
              <li>Always consult with a qualified healthcare professional for medical decisions</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
