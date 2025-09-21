"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, TrendingUp, Droplets, Clock } from "lucide-react"

interface Recommendation {
  id: string
  location: string
  soil_type: string
  season: string
  confidence_score: number
  recommendation_reason: string
  created_at: string
  crops: {
    name: string
    scientific_name: string
    category: string
    season: string
    growth_duration: number
    water_requirement: string
    soil_type: string
    climate_requirement: string
    market_price: number
  }
}

interface RecommendationHistoryProps {
  recommendations: Recommendation[]
}

export function RecommendationHistory({ recommendations }: RecommendationHistoryProps) {
  if (recommendations.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No recommendations yet. Get your first recommendation above!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {recommendations.map((rec) => (
        <Card key={rec.id} className="border-green-100">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-green-800">{rec.crops.name}</h4>
                <p className="text-sm text-green-700 italic">{rec.crops.scientific_name}</p>
              </div>
              <div className="text-right">
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  {Math.round(rec.confidence_score * 100)}% Match
                </Badge>
                <div className="text-xs text-muted-foreground mt-1">₹{rec.crops.market_price}/quintal</div>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-3">{rec.recommendation_reason}</p>

            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-3">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {rec.crops.growth_duration} days
              </div>
              <div className="flex items-center gap-1">
                <Droplets className="h-3 w-3" />
                {rec.crops.water_requirement}
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                {rec.crops.category}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {rec.season}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground border-t pt-2">
              <span>{rec.location}</span>
              <span>{new Date(rec.created_at).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
