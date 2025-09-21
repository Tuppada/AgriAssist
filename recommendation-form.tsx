"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Sparkles } from "lucide-react"
import { useState } from "react"

interface Profile {
  location: string | null
  farm_size: number | null
  farm_type: string | null
  experience_years: number | null
}

interface RecommendationFormProps {
  profile: Profile | null
}

export function RecommendationForm({ profile }: RecommendationFormProps) {
  const [formData, setFormData] = useState({
    location: profile?.location || "",
    soilType: "",
    season: "",
    farmSize: profile?.farm_size?.toString() || "",
    budget: "",
    waterAvailability: "",
    previousCrops: "",
    marketPreference: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setRecommendations([])

    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to get recommendations")
      }

      const data = await response.json()
      setRecommendations(data.recommendations)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="location">Location *</Label>
            <Input
              id="location"
              type="text"
              placeholder="City, State"
              required
              value={formData.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="soilType">Soil Type *</Label>
            <Select value={formData.soilType} onValueChange={(value) => handleInputChange("soilType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select soil type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="clay">Clay</SelectItem>
                <SelectItem value="loam">Loam</SelectItem>
                <SelectItem value="sandy">Sandy</SelectItem>
                <SelectItem value="clay-loam">Clay Loam</SelectItem>
                <SelectItem value="sandy-loam">Sandy Loam</SelectItem>
                <SelectItem value="silt">Silt</SelectItem>
                <SelectItem value="black-cotton">Black Cotton Soil</SelectItem>
                <SelectItem value="red">Red Soil</SelectItem>
                <SelectItem value="alluvial">Alluvial</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="season">Season *</Label>
            <Select value={formData.season} onValueChange={(value) => handleInputChange("season", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select season" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="kharif">Kharif (Monsoon)</SelectItem>
                <SelectItem value="rabi">Rabi (Winter)</SelectItem>
                <SelectItem value="zaid">Zaid (Summer)</SelectItem>
                <SelectItem value="all-season">All Season</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="farmSize">Farm Size (acres)</Label>
            <Input
              id="farmSize"
              type="number"
              step="0.1"
              placeholder="5.5"
              value={formData.farmSize}
              onChange={(e) => handleInputChange("farmSize", e.target.value)}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="budget">Budget Range</Label>
            <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select budget range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low (₹10,000 - ₹50,000)</SelectItem>
                <SelectItem value="medium">Medium (₹50,000 - ₹2,00,000)</SelectItem>
                <SelectItem value="high">High (₹2,00,000+)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="waterAvailability">Water Availability</Label>
            <Select
              value={formData.waterAvailability}
              onValueChange={(value) => handleInputChange("waterAvailability", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select water availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">High (Irrigation available)</SelectItem>
                <SelectItem value="medium">Medium (Seasonal irrigation)</SelectItem>
                <SelectItem value="low">Low (Rain-fed only)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="marketPreference">Market Preference</Label>
          <Select
            value={formData.marketPreference}
            onValueChange={(value) => handleInputChange("marketPreference", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select market preference" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="local">Local Market</SelectItem>
              <SelectItem value="regional">Regional Market</SelectItem>
              <SelectItem value="export">Export Market</SelectItem>
              <SelectItem value="processing">Processing Industry</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="previousCrops">Previous Crops (Optional)</Label>
          <Textarea
            id="previousCrops"
            placeholder="List crops grown in previous seasons..."
            value={formData.previousCrops}
            onChange={(e) => handleInputChange("previousCrops", e.target.value)}
            rows={3}
          />
        </div>

        {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</div>}

        <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Getting Recommendations...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Get AI Recommendations
            </>
          )}
        </Button>
      </form>

      {/* Display Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-4 border-t pt-6">
          <h3 className="text-lg font-semibold text-green-800">Recommended Crops</h3>
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <div key={index} className="p-4 border border-green-200 rounded-lg bg-green-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-green-800">{rec.crop_name}</h4>
                    <p className="text-sm text-green-700 italic">{rec.scientific_name}</p>
                    <p className="text-sm text-muted-foreground mt-1">{rec.reason}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-green-600">
                      {Math.round(rec.confidence_score * 100)}% Match
                    </div>
                    <div className="text-sm text-muted-foreground">₹{rec.market_price}/quintal</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3 text-xs text-muted-foreground">
                  <div>Duration: {rec.growth_duration} days</div>
                  <div>Water: {rec.water_requirement}</div>
                  <div>Season: {rec.season}</div>
                  <div>Category: {rec.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
