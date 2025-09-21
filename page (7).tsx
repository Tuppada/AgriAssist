import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sprout, Camera, Users, MessageSquare, TrendingUp, Building2 } from "lucide-react"
import Link from "next/link"

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-green-800 mb-2">Welcome to Your Farm Dashboard</h2>
          <p className="text-green-700">
            Hello {profile?.full_name || user.email}! Manage your farming operations with AI-powered tools and insights
          </p>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="border-green-200 hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <Sprout className="h-12 w-12 text-green-600 mb-4" />
              <CardTitle className="text-green-800">Crop Recommendations</CardTitle>
              <CardDescription>Get AI-powered crop suggestions for your farm</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                <Link href="/recommendations">Get Recommendations</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-green-200 hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <Camera className="h-12 w-12 text-green-600 mb-4" />
              <CardTitle className="text-green-800">Plant Health Check</CardTitle>
              <CardDescription>Analyze plant health using AI image recognition</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                <Link href="/plant-health">Analyze Plants</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-green-200 hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <Users className="h-12 w-12 text-green-600 mb-4" />
              <CardTitle className="text-green-800">Marketplace</CardTitle>
              <CardDescription>Buy and sell agricultural products</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                <Link href="/marketplace">Visit Marketplace</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-green-200 hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <MessageSquare className="h-12 w-12 text-green-600 mb-4" />
              <CardTitle className="text-green-800">AI Assistant</CardTitle>
              <CardDescription>Chat with AI for farming advice and support</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                <Link href="/ai-assistant">Start Chat</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-green-200 hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <Building2 className="h-12 w-12 text-green-600 mb-4" />
              <CardTitle className="text-green-800">Government Support</CardTitle>
              <CardDescription>Access schemes, subsidies, and training programs</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                <Link href="/government-support">View Support</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-green-200 hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <TrendingUp className="h-12 w-12 text-green-600 mb-4" />
              <CardTitle className="text-green-800">Farm Analytics</CardTitle>
              <CardDescription>Track your farm performance and insights</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                <Link href="/analytics">View Analytics</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="text-green-800">Recent Activity</CardTitle>
            <CardDescription>Your latest farming activities and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <p>No recent activity yet. Start by getting crop recommendations or analyzing plant health!</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
