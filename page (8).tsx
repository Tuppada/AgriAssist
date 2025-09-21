"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Navigation } from "@/components/navigation"
import { useI18n } from "@/lib/i18n/context"
import {
  Building2,
  DollarSign,
  CreditCard,
  Shield,
  GraduationCap,
  Search,
  Calendar,
  FileText,
  Phone,
  MapPin,
  ExternalLink,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

interface GovernmentScheme {
  id: string
  title: string
  description: string
  category: string
  benefits: string[]
  eligibility_criteria: string[]
  documents_required: string[]
  deadline: string
  state: string
  contact_info: {
    phone?: string
    email?: string
    website?: string
  }
  is_active: boolean
  created_at: string
}

interface ApplicationForm {
  applicant_name: string
  phone: string
  email: string
  address: string
  documents: string[]
  additional_info: string
}

export default function GovernmentSupportPage() {
  const { t } = useI18n()
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [categories, setCategories] = useState<string[]>([])
  const [selectedScheme, setSelectedScheme] = useState<GovernmentScheme | null>(null)
  const [applicationForm, setApplicationForm] = useState<ApplicationForm>({
    applicant_name: "",
    phone: "",
    email: "",
    address: "",
    documents: [],
    additional_info: "",
  })
  const [submitting, setSubmitting] = useState(false)
  const [applicationStatus, setApplicationStatus] = useState<{
    type: "success" | "error" | null
    message: string
  }>({ type: null, message: "" })

  useEffect(() => {
    fetchSchemes()
    fetchCategories()
  }, [selectedCategory, searchTerm])

  const fetchSchemes = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (selectedCategory !== "all") params.append("category", selectedCategory)
      if (searchTerm) params.append("search", searchTerm)

      const response = await fetch(`/api/government-schemes?${params}`)
      if (response.ok) {
        const data = await response.json()
        setSchemes(data.schemes)
      }
    } catch (error) {
      console.error("Error fetching schemes:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/government-schemes/categories")
      if (response.ok) {
        const data = await response.json()
        setCategories(data.categories)
      }
    } catch (error) {
      console.error("Error fetching categories:", error)
    }
  }

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedScheme) return

    setSubmitting(true)
    try {
      const response = await fetch("/api/government-schemes/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          scheme_id: selectedScheme.id,
          ...applicationForm,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setApplicationStatus({
          type: "success",
          message: "Application submitted successfully! You will receive a confirmation shortly.",
        })
        setApplicationForm({
          applicant_name: "",
          phone: "",
          email: "",
          address: "",
          documents: [],
          additional_info: "",
        })
      } else {
        const error = await response.json()
        setApplicationStatus({
          type: "error",
          message: error.message || "Failed to submit application. Please try again.",
        })
      }
    } catch (error) {
      setApplicationStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const getTypeIcon = (category: string) => {
    const lowerCategory = category.toLowerCase()
    if (lowerCategory.includes("income") || lowerCategory.includes("subsidy")) {
      return <DollarSign className="h-5 w-5" />
    }
    if (lowerCategory.includes("loan") || lowerCategory.includes("credit")) {
      return <CreditCard className="h-5 w-5" />
    }
    if (lowerCategory.includes("insurance")) {
      return <Shield className="h-5 w-5" />
    }
    if (lowerCategory.includes("training") || lowerCategory.includes("skill")) {
      return <GraduationCap className="h-5 w-5" />
    }
    return <Building2 className="h-5 w-5" />
  }

  const getTypeBadgeColor = (category: string) => {
    const lowerCategory = category.toLowerCase()
    if (lowerCategory.includes("income") || lowerCategory.includes("subsidy")) {
      return "bg-green-100 text-green-800"
    }
    if (lowerCategory.includes("loan") || lowerCategory.includes("credit")) {
      return "bg-blue-100 text-blue-800"
    }
    if (lowerCategory.includes("insurance")) {
      return "bg-purple-100 text-purple-800"
    }
    if (lowerCategory.includes("training") || lowerCategory.includes("skill")) {
      return "bg-orange-100 text-orange-800"
    }
    return "bg-gray-100 text-gray-800"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <Navigation />

      <div className="container mx-auto p-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
            <Building2 className="h-8 w-8 text-green-600" />
            {t("governmentSupport")}
          </h1>
          <p className="text-gray-600">
            Discover government schemes, subsidies, loans, and training programs available for farmers
          </p>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search schemes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full md:w-auto">
                <TabsList className="grid w-full grid-cols-3 md:grid-cols-6">
                  <TabsTrigger value="all">All</TabsTrigger>
                  {categories.slice(0, 5).map((category) => (
                    <TabsTrigger key={category} value={category}>
                      {category.split(" ")[0]}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            <span className="ml-2 text-green-700">Loading schemes...</span>
          </div>
        )}

        {/* Schemes Grid */}
        {!loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {schemes.map((scheme) => (
              <Card key={scheme.id} className="h-full flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(scheme.category)}
                      <CardTitle className="text-lg">{scheme.title}</CardTitle>
                    </div>
                    <Badge className={getTypeBadgeColor(scheme.category)}>{scheme.category}</Badge>
                  </div>
                  <p className="text-sm text-gray-600">{scheme.description}</p>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col">
                  <div className="space-y-4 flex-1">
                    {/* Key Information */}
                    <div className="grid grid-cols-1 gap-2 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-orange-600" />
                        <span className="text-xs">
                          Deadline: {scheme.deadline ? new Date(scheme.deadline).toLocaleDateString() : "Open"}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-blue-600" />
                        <span className="text-xs">{scheme.state}</span>
                      </div>
                    </div>

                    {/* Benefits */}
                    <div>
                      <h4 className="font-medium text-sm mb-2">{t("benefits")}:</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {scheme.benefits.slice(0, 2).map((benefit, index) => (
                          <li key={index} className="flex items-start gap-1">
                            <span className="text-green-600 mt-0.5">•</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Contact Info */}
                    {scheme.contact_info && (
                      <div className="text-xs text-gray-500 space-y-1">
                        {scheme.contact_info.phone && (
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {scheme.contact_info.phone}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" className="flex-1" onClick={() => setSelectedScheme(scheme)}>
                          <ExternalLink className="h-3 w-3 mr-1" />
                          {t("applyNow")}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Apply for {scheme.title}</DialogTitle>
                          <DialogDescription>
                            Fill out the application form below to apply for this government scheme.
                          </DialogDescription>
                        </DialogHeader>

                        {applicationStatus.type && (
                          <div
                            className={`p-4 rounded-lg flex items-center gap-2 ${
                              applicationStatus.type === "success"
                                ? "bg-green-50 text-green-800"
                                : "bg-red-50 text-red-800"
                            }`}
                          >
                            {applicationStatus.type === "success" ? (
                              <CheckCircle className="h-5 w-5" />
                            ) : (
                              <AlertCircle className="h-5 w-5" />
                            )}
                            {applicationStatus.message}
                          </div>
                        )}

                        <form onSubmit={handleApplicationSubmit} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="applicant_name">Full Name *</Label>
                              <Input
                                id="applicant_name"
                                value={applicationForm.applicant_name}
                                onChange={(e) =>
                                  setApplicationForm((prev) => ({
                                    ...prev,
                                    applicant_name: e.target.value,
                                  }))
                                }
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="phone">Phone Number *</Label>
                              <Input
                                id="phone"
                                type="tel"
                                value={applicationForm.phone}
                                onChange={(e) =>
                                  setApplicationForm((prev) => ({
                                    ...prev,
                                    phone: e.target.value,
                                  }))
                                }
                                required
                              />
                            </div>
                          </div>

                          <div>
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                              id="email"
                              type="email"
                              value={applicationForm.email}
                              onChange={(e) =>
                                setApplicationForm((prev) => ({
                                  ...prev,
                                  email: e.target.value,
                                }))
                              }
                            />
                          </div>

                          <div>
                            <Label htmlFor="address">Address</Label>
                            <Textarea
                              id="address"
                              value={applicationForm.address}
                              onChange={(e) =>
                                setApplicationForm((prev) => ({
                                  ...prev,
                                  address: e.target.value,
                                }))
                              }
                              rows={3}
                            />
                          </div>

                          <div>
                            <Label htmlFor="additional_info">Additional Information</Label>
                            <Textarea
                              id="additional_info"
                              value={applicationForm.additional_info}
                              onChange={(e) =>
                                setApplicationForm((prev) => ({
                                  ...prev,
                                  additional_info: e.target.value,
                                }))
                              }
                              placeholder="Any additional information or special circumstances..."
                              rows={3}
                            />
                          </div>

                          <div className="bg-blue-50 p-4 rounded-lg">
                            <h4 className="font-medium text-blue-900 mb-2">Required Documents:</h4>
                            <ul className="text-sm text-blue-800 space-y-1">
                              {scheme.documents_required.map((doc, index) => (
                                <li key={index} className="flex items-center gap-2">
                                  <FileText className="h-3 w-3" />
                                  {doc}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex gap-2 pt-4">
                            <Button type="submit" disabled={submitting} className="flex-1">
                              {submitting ? (
                                <>
                                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                  Submitting...
                                </>
                              ) : (
                                "Submit Application"
                              )}
                            </Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>

                    <Button variant="outline" size="sm">
                      <FileText className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!loading && schemes.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No schemes found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
