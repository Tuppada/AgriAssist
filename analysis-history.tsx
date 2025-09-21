"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Camera, AlertTriangle, CheckCircle, XCircle } from "lucide-react"
import Image from "next/image"

interface Analysis {
  id: string
  image_url: string
  crop_type: string | null
  analysis_result: {
    health_status: string
    confidence_score: number
    detected_issues: string[]
    recommendations: string[]
    severity: string
  }
  health_status: string
  confidence_score: number
  created_at: string
}

interface AnalysisHistoryProps {
  analyses: Analysis[]
}

export function AnalysisHistory({ analyses }: AnalysisHistoryProps) {
  if (analyses.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Camera className="h-12 w-12 mx-auto mb-4 text-green-300" />
        <p>No analyses yet. Upload your first plant image above!</p>
      </div>
    )
  }

  const getHealthStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "healthy":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "diseased":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "stressed":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-600" />
    }
  }

  const getHealthStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "healthy":
        return "bg-green-100 text-green-700"
      case "diseased":
        return "bg-red-100 text-red-700"
      case "stressed":
        return "bg-yellow-100 text-yellow-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {analyses.map((analysis) => (
        <Card key={analysis.id} className="border-green-100">
          <CardContent className="p-4">
            <div className="flex gap-4">
              {/* Image Thumbnail */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-green-50">
                  {analysis.image_url ? (
                    <Image
                      src={analysis.image_url || "/placeholder.svg"}
                      alt="Plant analysis"
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Camera className="h-6 w-6 text-green-400" />
                    </div>
                  )}
                </div>
              </div>

              {/* Analysis Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {getHealthStatusIcon(analysis.health_status)}
                      <span className="font-medium text-green-800">
                        {analysis.crop_type ? `${analysis.crop_type} Analysis` : "Plant Analysis"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getHealthStatusColor(analysis.health_status)} variant="secondary">
                        {analysis.health_status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {Math.round(analysis.confidence_score * 100)}% confidence
                      </span>
                    </div>
                  </div>
                </div>

                {/* Issues Summary */}
                {analysis.analysis_result?.detected_issues?.length > 0 && (
                  <div className="mb-2">
                    <p className="text-xs text-muted-foreground mb-1">Issues detected:</p>
                    <p className="text-sm text-red-600 truncate">
                      {analysis.analysis_result.detected_issues.slice(0, 2).join(", ")}
                      {analysis.analysis_result.detected_issues.length > 2 && "..."}
                    </p>
                  </div>
                )}

                {/* Date */}
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {new Date(analysis.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
