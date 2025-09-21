import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { PlantHealthAnalyzer } from "@/components/plant-health-analyzer"
import { AnalysisHistory } from "@/components/analysis-history"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera, ArrowLeft, Zap, Shield, TrendingUp } from "lucide-react"
import Link from "next/link"

export default async function PlantHealthPage() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get recent plant health analyses
  const { data: analyses } = await supabase
    .from("plant_health_analysis")
    .select("*")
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
              <Camera className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-green-800">Plant Health Analysis</h1>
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
                <Zap className="h-5 w-5 text-green-600" />
                <CardTitle className="text-sm text-green-800">Instant Analysis</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Get immediate plant health diagnosis using advanced AI image recognition
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-600" />
                <CardTitle className="text-sm text-green-800">Disease Detection</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Identify diseases, pests, and nutrient deficiencies with high accuracy
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <CardTitle className="text-sm text-green-800">Treatment Advice</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Receive actionable treatment recommendations and prevention tips
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Plant Health Analyzer */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-green-800">Analyze Plant Health</CardTitle>
              <CardDescription>Upload a photo of your plant to get instant health diagnosis</CardDescription>
            </CardHeader>
            <CardContent>
              <PlantHealthAnalyzer />
            </CardContent>
          </Card>

          {/* Analysis History */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-green-800">Recent Analyses</CardTitle>
              <CardDescription>View your previous plant health analyses and results</CardDescription>
            </CardHeader>
            <CardContent>
              <AnalysisHistory analyses={analyses || []} />
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="border-green-200 mt-8">
          <CardHeader>
            <CardTitle className="text-green-800">Tips for Better Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-green-700 mb-2">Photo Guidelines</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Take photos in good natural lighting</li>
                  <li>• Focus on affected areas of the plant</li>
                  <li>• Include leaves, stems, or fruits showing symptoms</li>
                  <li>• Avoid blurry or dark images</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-green-700 mb-2">What We Can Detect</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Fungal and bacterial diseases</li>
                  <li>• Pest infestations</li>
                  <li>• Nutrient deficiencies</li>
                  <li>• Environmental stress symptoms</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
