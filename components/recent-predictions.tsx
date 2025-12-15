"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Prediction {
  id: number
  imageName: string
  prediction: string
  confidence: number
  timestamp: string
}

export function RecentPredictions() {
  const [predictions, setPredictions] = useState<Prediction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("http://localhost:5000/api/predictions")
      .then((res) => res.json())
      .then((data) => setPredictions(data))
      .catch((error) => console.error("Error fetching predictions:", error))
      .finally(() => setLoading(false))
  }, [])

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="text-foreground">Recent Predictions</CardTitle>
        <CardDescription>Latest model predictions and confidence scores</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-muted-foreground text-center py-4">Loading predictions...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Image</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Prediction</th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">Confidence</th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {predictions.map((prediction) => (
                  <tr key={prediction.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 font-medium text-foreground">{prediction.imageName}</td>
                    <td className="py-3 px-4">
                      <Badge variant={prediction.prediction === "Fractured" ? "destructive" : "secondary"}>
                        {prediction.prediction}
                      </Badge>
                    </td>
                    <td className="text-right py-3 px-4 text-foreground">
                      <span className="font-medium">{(prediction.confidence * 100).toFixed(2)}%</span>
                    </td>
                    <td className="text-right py-3 px-4 text-muted-foreground">
                      {new Date(prediction.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
