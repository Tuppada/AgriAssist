import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sprout, Users, MessageSquare, Camera, Mic, Globe } from "lucide-react"
import Link from "next/link"

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sprout className="h-8 w-8 text-green-600" />
            <h1 className="text-2xl font-bold text-green-800">FarmAssist</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl font-bold text-green-800 mb-6 text-balance">
            Smart Farming Solutions for Modern Agriculture
          </h2>
          <p className="text-xl text-green-700 mb-8 max-w-3xl mx-auto text-pretty">
            Get AI-powered crop recommendations, analyze plant health, connect with buyers, and access government
            support - all in one comprehensive farming platform.
          </p>
          <Button size="lg" className="bg-green-600 hover:bg-green-700" asChild>
            <Link href="/auth/sign-up">Start Your Farming Journey</Link>
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-green-800 mb-12">Everything You Need for Smart Farming</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Sprout className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="text-green-800">Crop Recommendations</CardTitle>
                <CardDescription>
                  AI-powered suggestions based on your location, soil type, and weather conditions
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Camera className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="text-green-800">Plant Health Analysis</CardTitle>
                <CardDescription>
                  Upload photos to get instant diagnosis and treatment recommendations for your crops
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="text-green-800">Marketplace</CardTitle>
                <CardDescription>
                  Buy and sell agricultural products directly with other farmers and buyers
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <MessageSquare className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="text-green-800">Chat & Support</CardTitle>
                <CardDescription>
                  Connect with buyers, get AI assistance, and access expert farming advice
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Mic className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="text-green-800">Voice Commands</CardTitle>
                <CardDescription>
                  Use voice input for easy navigation and hands-free operation in the field
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Globe className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle className="text-green-800">Government Support</CardTitle>
                <CardDescription>Access information about schemes, subsidies, and support programs</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-green-600 text-white">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Farming?</h3>
          <p className="text-xl mb-8 text-green-100">
            Join thousands of farmers already using FarmAssist to improve their yields and income
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/auth/sign-up">Get Started Today</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sprout className="h-6 w-6" />
            <span className="text-lg font-semibold">FarmAssist</span>
          </div>
          <p className="text-green-200">Empowering farmers with technology for sustainable agriculture</p>
        </div>
      </footer>
    </div>
  )
}
