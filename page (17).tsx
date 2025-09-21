import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { RecommendationForm } from "@/components/recommendation-form"
import { RecommendationHistory } from "@/components/recommendation-history"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sprout, ArrowLeft, Brain, MapPin, Thermometer } from "lucide-react"
import Link from "next/link"

export default async function RecommendationsPage() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get user profile for default values
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  // Get recent recommendations
  const { data: recommendations } = await supabase
    .from("crop_recommendations")
    .select(`
      *,
      crops (
        name,
        scientific_name,
        category,
        season,
        growth_duration,
        water_requirement,
        soil_type,
        climate_requirement,
        market_price
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Sprout className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-green-800">Crop Recommendations</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-green-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-green-600" />
                <CardTitle className="text-sm text-green-800">AI-Powered</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Get intelligent crop suggestions based on advanced algorithms and local data
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-green-600" />
                <CardTitle className="text-sm text-green-800">Location-Based</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Recommendations tailored to your specific location and soil conditions
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Thermometer className="h-5 w-5 text-green-600" />
                <CardTitle className="text-sm text-green-800">Weather-Aware</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Considers current weather patterns and seasonal forecasts</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recommendation Form */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-green-800">Get New Recommendations</CardTitle>
              <CardDescription>Fill in your farm details to get personalized crop suggestions</CardDescription>
            </CardHeader>
            <CardContent>
              <RecommendationForm profile={profile} />
            </CardContent>
          </Card>

          {/* Recommendation History */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-green-800">Your Recent Recommendations</CardTitle>
              <CardDescription>View your previous crop recommendations and their details</CardDescription>
            </CardHeader>
            <CardContent>
              <RecommendationHistory recommendations={recommendations || []} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
