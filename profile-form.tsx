"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { User } from "@supabase/supabase-js"

interface Profile {
  id: string
  full_name: string | null
  phone: string | null
  location: string | null
  farm_size: number | null
  farm_type: string | null
  experience_years: number | null
  preferred_language: string | null
}

interface ProfileFormProps {
  user: User
  profile: Profile | null
}

export function ProfileForm({ user, profile }: ProfileFormProps) {
  const [formData, setFormData] = useState({
    fullName: profile?.full_name || "",
    phone: profile?.phone || "",
    location: profile?.location || "",
    farmSize: profile?.farm_size?.toString() || "",
    farmType: profile?.farm_type || "",
    experienceYears: profile?.experience_years?.toString() || "",
    preferredLanguage: profile?.preferred_language || "en",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const router = useRouter()

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setMessage(null)

    try {
      const profileData = {
        id: user.id,
        full_name: formData.fullName,
        phone: formData.phone,
        location: formData.location,
        farm_size: Number.parseFloat(formData.farmSize) || null,
        farm_type: formData.farmType,
        experience_years: Number.parseInt(formData.experienceYears) || null,
        preferred_language: formData.preferredLanguage,
        updated_at: new Date().toISOString(),
      }

      const { error } = await supabase.from("profiles").upsert(profileData)

      if (error) throw error

      setMessage({ type: "success", text: "Profile updated successfully!" })
      router.refresh()
    } catch (error: unknown) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "An error occurred",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Account Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-green-800">Account Information</h3>

        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={user.email || ""} disabled className="bg-muted" />
          <p className="text-xs text-muted-foreground">Email cannot be changed</p>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            type="text"
            value={formData.fullName}
            onChange={(e) => handleInputChange("fullName", e.target.value)}
            placeholder="Your full name"
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            placeholder="+91 9876543210"
          />
        </div>
      </div>

      {/* Farm Information */}
      <div className="space-y-4 border-t pt-6">
        <h3 className="text-lg font-semibold text-green-800">Farm Information</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              type="text"
              value={formData.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
              placeholder="City, State"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="farmSize">Farm Size (acres)</Label>
            <Input
              id="farmSize"
              type="number"
              step="0.1"
              value={formData.farmSize}
              onChange={(e) => handleInputChange("farmSize", e.target.value)}
              placeholder="5.5"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="farmType">Farm Type</Label>
            <Select value={formData.farmType} onValueChange={(value) => handleInputChange("farmType", value)}>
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
          <div className="grid gap-2">
            <Label htmlFor="experienceYears">Experience (years)</Label>
            <Input
              id="experienceYears"
              type="number"
              value={formData.experienceYears}
              onChange={(e) => handleInputChange("experienceYears", e.target.value)}
              placeholder="10"
            />
          </div>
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

      {message && (
        <div
          className={`p-3 rounded-md text-sm ${
            message.type === "success"
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="flex gap-4 pt-6 border-t">
        <Button type="submit" className="bg-green-600 hover:bg-green-700" disabled={isLoading}>
          {isLoading ? "Saving..." : "Save Changes"}
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={handleSignOut}
          className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
        >
          Sign Out
        </Button>
      </div>
    </form>
  )
}
