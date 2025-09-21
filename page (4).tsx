"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sprout } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
    location: "",
    farmSize: "",
    farmType: "",
    experienceYears: "",
    preferredLanguage: "en",
  })
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      setIsLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long")
      setIsLoading(false)
      return
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/dashboard`,
          data: {
            full_name: formData.fullName,
            phone: formData.phone,
            location: formData.location,
            farm_size: Number.parseFloat(formData.farmSize) || 0,
            farm_type: formData.farmType,
            experience_years: Number.parseInt(formData.experienceYears) || 0,
            preferred_language: formData.preferredLanguage,
          },
        },
      })

      if (error) throw error

      if (data.user) {
        router.push("/auth/verify-email")
      }
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="flex flex-col gap-6">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sprout className="h-8 w-8 text-green-600" />
            <h1 className="text-2xl font-bold text-green-800">FarmAssist</h1>
          </div>

          <Card className="border-green-200">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-green-800">Join FarmAssist</CardTitle>
              <CardDescription>Create your farming account to get started</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignUp}>
                <div className="grid gap-4">
                  {/* Account Information */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="farmer@example.com"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        type="text"
                        placeholder="Your full name"
                        required
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="password">Password *</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="At least 6 characters"
                        required
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="confirmPassword">Confirm Password *</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm your password"
                        required
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Farm Information */}
                  <div className="border-t pt-4 mt-4">
                    <h3 className="text-lg font-semibold text-green-800 mb-4">Farm Information</h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 9876543210"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          type="text"
                          placeholder="City, State"
                          value={formData.location}
                          onChange={(e) => handleInputChange("location", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="grid gap-2">
                        <Label htmlFor="farmSize">Farm Size (acres)</Label>
                        <Input
                          id="farmSize"
                          type="number"
                          placeholder="5.5"
                          step="0.1"
                          value={formData.farmSize}
                          onChange={(e) => handleInputChange("farmSize", e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="farmType">Farm Type</Label>
                        <Select
                          value={formData.farmType}
                          onValueChange={(value) => handleInputChange("farmType", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select farm type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="crop">Crop Farming</SelectItem>
                            <SelectItem value="dairy">Dairy Farming</SelectItem>
                            <SelectItem value="poultry">Poultry Farming</SelectItem>
                            <SelectItem value="mixed">Mixed Farming</SelectItem>
                            <SelectItem value="organic">Organic Farming</SelectItem>
                            <SelectItem value="horticulture">Horticulture</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      <div className="grid gap-2">
                        <Label htmlFor="experienceYears">Experience (years)</Label>
                        <Input
                          id="experienceYears"
                          type="number"
                          placeholder="10"
                          value={formData.experienceYears}
                          onChange={(e) => handleInputChange("experienceYears", e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="preferredLanguage">Preferred Language</Label>
                        <Select
                          value={formData.preferredLanguage}
                          onValueChange={(value) => handleInputChange("preferredLanguage", value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="hi">Hindi</SelectItem>
                            <SelectItem value="te">Telugu</SelectItem>
                            <SelectItem value="ta">Tamil</SelectItem>
                            <SelectItem value="kn">Kannada</SelectItem>
                            <SelectItem value="ml">Malayalam</SelectItem>
                            <SelectItem value="gu">Gujarati</SelectItem>
                            <SelectItem value="mr">Marathi</SelectItem>
                            <SelectItem value="bn">Bengali</SelectItem>
                            <SelectItem value="pa">Punjabi</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</div>}

                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isLoading}>
                    {isLoading ? "Creating Account..." : "Create Account"}
                  </Button>
                </div>

                <div className="mt-6 text-center text-sm">
                  Already have an account?{" "}
                  <Link href="/auth/login" className="text-green-600 hover:text-green-700 underline underline-offset-4">
                    Sign in here
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="text-center">
            <Link href="/" className="text-sm text-green-600 hover:text-green-700 underline underline-offset-4">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
