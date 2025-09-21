"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Upload, Camera, Loader2, AlertTriangle, CheckCircle, XCircle } from "lucide-react"
import { useState, useRef } from "react"
import Image from "next/image"

interface AnalysisResult {
  health_status: string
  confidence_score: number
  detected_issues: string[]
  recommendations: string[]
  severity: string
}

export function PlantHealthAnalyzer() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [cropType, setCropType] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        // 10MB limit
        setError("Image size should be less than 10MB")
        return
      }

      if (!file.type.startsWith("image/")) {
        setError("Please select a valid image file")
        return
      }

      setSelectedImage(file)
      setError(null)
      setAnalysisResult(null)

      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAnalyze = async () => {
    if (!selectedImage) {
      setError("Please select an image first")
      return
    }

    setIsAnalyzing(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append("image", selectedImage)
      formData.append("cropType", cropType)

      const response = await fetch("/api/plant-health", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Failed to analyze image")
      }

      const result = await response.json()
      setAnalysisResult(result.analysis)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred during analysis")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getHealthStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "healthy":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "diseased":
        return <XCircle className="h-5 w-5 text-red-600" />
      case "stressed":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-600" />
    }
  }

  const getHealthStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "healthy":
        return "bg-green-100 text-green-700 border-green-200"
      case "diseased":
        return "bg-red-100 text-red-700 border-red-200"
      case "stressed":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Image Upload Section */}
      <div className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="cropType">Crop Type (Optional)</Label>
          <Select value={cropType} onValueChange={setCropType}>
            <SelectTrigger>
              <SelectValue placeholder="Select crop type for better analysis" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rice">Rice</SelectItem>
              <SelectItem value="wheat">Wheat</SelectItem>
              <SelectItem value="maize">Maize</SelectItem>
              <SelectItem value="cotton">Cotton</SelectItem>
              <SelectItem value="tomato">Tomato</SelectItem>
              <SelectItem value="potato">Potato</SelectItem>
              <SelectItem value="onion">Onion</SelectItem>
              <SelectItem value="soybean">Soybean</SelectItem>
              <SelectItem value="groundnut">Groundnut</SelectItem>
              <SelectItem value="sugarcane">Sugarcane</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label>Plant Image</Label>
          <div className="border-2 border-dashed border-green-200 rounded-lg p-6 text-center">
            {imagePreview ? (
              <div className="space-y-4">
                <div className="relative w-full max-w-md mx-auto">
                  <Image
                    src={imagePreview || "/placeholder.svg"}
                    alt="Selected plant"
                    width={400}
                    height={300}
                    className="rounded-lg object-cover w-full h-64"
                  />
                </div>
                <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="bg-transparent">
                  <Upload className="mr-2 h-4 w-4" />
                  Change Image
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <Camera className="h-12 w-12 text-green-400 mx-auto" />
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Upload a photo of your plant</p>
                  <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="bg-transparent">
                    <Upload className="mr-2 h-4 w-4" />
                    Select Image
                  </Button>
                </div>
              </div>
            )}
          </div>
          <Input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageSelect} className="hidden" />
        </div>

        {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</div>}

        <Button
          onClick={handleAnalyze}
          disabled={!selectedImage || isAnalyzing}
          className="w-full bg-green-600 hover:bg-green-700"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing Plant Health...
            </>
          ) : (
            <>
              <Camera className="mr-2 h-4 w-4" />
              Analyze Plant Health
            </>
          )}
        </Button>
      </div>

      {/* Analysis Results */}
      {analysisResult && (
        <Card className="border-green-200">
          <CardContent className="p-6">
            <div className="space-y-4">
              {/* Health Status */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getHealthStatusIcon(analysisResult.health_status)}
                  <h3 className="text-lg font-semibold text-green-800">Analysis Results</h3>
                </div>
                <Badge className={getHealthStatusColor(analysisResult.health_status)}>
                  {analysisResult.health_status}
                </Badge>
              </div>

              {/* Confidence Score */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Confidence Score</span>
                <span className="font-medium">{Math.round(analysisResult.confidence_score * 100)}%</span>
              </div>

              {/* Detected Issues */}
              {analysisResult.detected_issues.length > 0 && (
                <div>
                  <h4 className="font-semibold text-green-700 mb-2">Detected Issues</h4>
                  <div className="space-y-1">
                    {analysisResult.detected_issues.map((issue, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        <span>{issue}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              {analysisResult.recommendations.length > 0 && (
                <div>
                  <h4 className="font-semibold text-green-700 mb-2">Treatment Recommendations</h4>
                  <div className="space-y-2">
                    {analysisResult.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Severity */}
              {analysisResult.severity && (
                <div className="flex items-center justify-between text-sm border-t pt-4">
                  <span className="text-muted-foreground">Severity Level</span>
                  <Badge
                    variant={
                      analysisResult.severity === "High"
                        ? "destructive"
                        : analysisResult.severity === "Medium"
                          ? "secondary"
                          : "default"
                    }
                  >
                    {analysisResult.severity}
                  </Badge>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
