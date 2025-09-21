import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

// Mock weather API function (in real implementation, use actual weather API)
async function getWeatherData(location: string) {
  // This would integrate with actual weather APIs like OpenWeatherMap, etc.
  return {
    temperature: 28,
    humidity: 65,
    rainfall: 120,
    season: "monsoon",
  }
}

// AI-powered crop recommendation algorithm
function calculateCropRecommendations(formData: any, crops: any[], weatherData: any) {
  const recommendations = crops
    .map((crop) => {
      let score = 0.5 // Base score

      // Season matching
      if (crop.season.toLowerCase() === formData.season.toLowerCase() || crop.season === "All seasons") {
        score += 0.3
      }

      // Soil type matching
      if (crop.soil_type.toLowerCase().includes(formData.soilType.toLowerCase())) {
        score += 0.2
      }

      // Water requirement matching
      const waterMap = { high: 3, medium: 2, low: 1 }
      const cropWater = crop.water_requirement.toLowerCase()
      const availableWater = formData.waterAvailability

      if (
        (cropWater === "high" && availableWater === "high") ||
        (cropWater === "medium" && ["high", "medium"].includes(availableWater)) ||
        (cropWater === "low" && ["high", "medium", "low"].includes(availableWater))
      ) {
        score += 0.15
      }

      // Budget consideration
      const budgetMap = { low: 1, medium: 2, high: 3 }
      const cropCostCategory = crop.market_price > 4000 ? "high" : crop.market_price > 2000 ? "medium" : "low"

      if (
        formData.budget &&
        budgetMap[formData.budget as keyof typeof budgetMap] >= budgetMap[cropCostCategory as keyof typeof budgetMap]
      ) {
        score += 0.1
      }

      // Market preference
      if (formData.marketPreference === "export" && ["Cotton", "Rice", "Wheat"].includes(crop.name)) {
        score += 0.1
      } else if (formData.marketPreference === "local" && crop.category === "Vegetable") {
        score += 0.1
      }

      // Weather suitability
      if (weatherData.temperature >= 20 && weatherData.temperature <= 35) {
        score += 0.05
      }

      // Ensure score doesn't exceed 1
      score = Math.min(score, 0.95)

      return {
        ...crop,
        confidence_score: score,
        reason: generateRecommendationReason(crop, formData, score),
      }
    })
    .filter((crop) => crop.confidence_score > 0.4) // Only show crops with reasonable confidence
    .sort((a, b) => b.confidence_score - a.confidence_score)
    .slice(0, 5) // Top 5 recommendations

  return recommendations
}

function generateRecommendationReason(crop: any, formData: any, score: number) {
  const reasons = []

  if (crop.season.toLowerCase() === formData.season.toLowerCase()) {
    reasons.push(`perfect for ${formData.season} season`)
  }

  if (crop.soil_type.toLowerCase().includes(formData.soilType.toLowerCase())) {
    reasons.push(`well-suited for ${formData.soilType} soil`)
  }

  if (score > 0.8) {
    reasons.push("excellent market demand")
  } else if (score > 0.6) {
    reasons.push("good profitability potential")
  }

  if (crop.water_requirement.toLowerCase() === "low") {
    reasons.push("water-efficient crop")
  }

  return `Recommended because it's ${reasons.join(", ")}.`
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.json()

    // Validate required fields
    if (!formData.location || !formData.soilType || !formData.season) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Get weather data for the location
    const weatherData = await getWeatherData(formData.location)

    // Get all crops from database
    const { data: crops, error: cropsError } = await supabase.from("crops").select("*")

    if (cropsError) {
      throw cropsError
    }

    // Calculate recommendations using AI algorithm
    const recommendations = calculateCropRecommendations(formData, crops || [], weatherData)

    // Save recommendations to database
    const recommendationsToSave = recommendations.map((rec) => ({
      user_id: user.id,
      crop_id: rec.id,
      location: formData.location,
      soil_type: formData.soilType,
      season: formData.season,
      confidence_score: rec.confidence_score,
      weather_data: weatherData,
      recommendation_reason: rec.reason,
    }))

    const { error: saveError } = await supabase.from("crop_recommendations").insert(recommendationsToSave)

    if (saveError) {
      console.error("Error saving recommendations:", saveError)
      // Don't fail the request if saving fails, just log it
    }

    // Format response
    const formattedRecommendations = recommendations.map((rec) => ({
      crop_name: rec.name,
      scientific_name: rec.scientific_name,
      category: rec.category,
      season: rec.season,
      growth_duration: rec.growth_duration,
      water_requirement: rec.water_requirement,
      market_price: rec.market_price,
      confidence_score: rec.confidence_score,
      reason: rec.reason,
    }))

    return NextResponse.json({
      success: true,
      recommendations: formattedRecommendations,
      weather_data: weatherData,
    })
  } catch (error) {
    console.error("Error generating recommendations:", error)
    return NextResponse.json({ error: "Failed to generate recommendations" }, { status: 500 })
  }
}
