"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navigation } from "@/components/navigation"
import { useI18n } from "@/lib/i18n/context"
import { VoiceInput } from "@/components/voice-input"
import {
  MessageSquare,
  Phone,
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  Framer as Farmer,
  Send,
  Search,
} from "lucide-react"

interface CustomerInteraction {
  id: string
  type: "inquiry" | "order" | "consultation" | "feedback"
  subject: string
  message: string
  status: "pending" | "in_progress" | "resolved" | "closed"
  priority: "low" | "medium" | "high" | "urgent"
  customer_name: string
  farmer_name: string
  created_at: string
  response?: string
  responded_at?: string
}

const mockInteractions: CustomerInteraction[] = [
  {
    id: "1",
    type: "inquiry",
    subject: "Organic Rice Availability",
    message: "I'm looking for organic basmati rice for my restaurant. Do you have 50kg available?",
    status: "pending",
    priority: "medium",
    customer_name: "Rajesh Kumar",
    farmer_name: "Priya Sharma",
    created_at: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    type: "consultation",
    subject: "Crop Disease Consultation",
    message: "My tomato plants are showing yellow spots on leaves. Can you help identify the issue?",
    status: "in_progress",
    priority: "high",
    customer_name: "Amit Patel",
    farmer_name: "Dr. Suresh Reddy",
    created_at: "2024-01-14T14:20:00Z",
    response: "Based on your description, it sounds like early blight. I recommend applying copper-based fungicide...",
    responded_at: "2024-01-14T16:45:00Z",
  },
  {
    id: "3",
    type: "feedback",
    subject: "Excellent Service",
    message: "Thank you for the quick delivery of fresh vegetables. Quality was outstanding!",
    status: "resolved",
    priority: "low",
    customer_name: "Meera Singh",
    farmer_name: "Ravi Krishnan",
    created_at: "2024-01-13T09:15:00Z",
    response: "Thank you for your kind words! We're glad you're satisfied with our produce.",
    responded_at: "2024-01-13T11:30:00Z",
  },
]

export default function CustomerSupportPage() {
  const { t } = useI18n()
  const [interactions, setInteractions] = useState<CustomerInteraction[]>(mockInteractions)
  const [selectedTab, setSelectedTab] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [newInteraction, setNewInteraction] = useState({
    type: "inquiry" as const,
    subject: "",
    message: "",
    priority: "medium" as const,
  })

  const filteredInteractions = interactions.filter((interaction) => {
    const matchesSearch =
      interaction.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      interaction.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      interaction.customer_name.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesTab = selectedTab === "all" || interaction.status === selectedTab

    return matchesSearch && matchesTab
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "in_progress":
        return "bg-blue-100 text-blue-800"
      case "resolved":
        return "bg-green-100 text-green-800"
      case "closed":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "medium":
        return "bg-blue-100 text-blue-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "inquiry":
        return <MessageSquare className="h-4 w-4" />
      case "order":
        return <CheckCircle className="h-4 w-4" />
      case "consultation":
        return <User className="h-4 w-4" />
      case "feedback":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <MessageSquare className="h-4 w-4" />
    }
  }

  const handleSubmitInteraction = async (e: React.FormEvent) => {
    e.preventDefault()

    const interaction: CustomerInteraction = {
      id: Date.now().toString(),
      ...newInteraction,
      status: "pending",
      customer_name: "Current User", // This would come from auth
      farmer_name: "Available Farmer",
      created_at: new Date().toISOString(),
    }

    setInteractions([interaction, ...interactions])
    setNewInteraction({
      type: "inquiry",
      subject: "",
      message: "",
      priority: "medium",
    })
  }

  const handleVoiceInput = (transcript: string) => {
    setNewInteraction((prev) => ({
      ...prev,
      message: prev.message + " " + transcript,
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-green-800 mb-2 flex items-center gap-2">
            <MessageSquare className="h-8 w-8" />
            Customer-Farmer Support Platform
          </h1>
          <p className="text-green-700">Connect customers with farmers for inquiries, consultations, and support</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* New Interaction Form */}
          <div className="lg:col-span-1">
            <Card className="border-green-200 sticky top-4">
              <CardHeader>
                <CardTitle className="text-green-800">New Interaction</CardTitle>
                <CardDescription>Submit a new inquiry, consultation request, or feedback</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitInteraction} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-green-800">Type</label>
                    <select
                      value={newInteraction.type}
                      onChange={(e) =>
                        setNewInteraction((prev) => ({
                          ...prev,
                          type: e.target.value as any,
                        }))
                      }
                      className="w-full mt-1 p-2 border border-green-200 rounded-md focus:ring-2 focus:ring-green-500"
                    >
                      <option value="inquiry">Product Inquiry</option>
                      <option value="consultation">Expert Consultation</option>
                      <option value="order">Order Support</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-green-800">Priority</label>
                    <select
                      value={newInteraction.priority}
                      onChange={(e) =>
                        setNewInteraction((prev) => ({
                          ...prev,
                          priority: e.target.value as any,
                        }))
                      }
                      className="w-full mt-1 p-2 border border-green-200 rounded-md focus:ring-2 focus:ring-green-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-green-800">Subject</label>
                    <Input
                      value={newInteraction.subject}
                      onChange={(e) =>
                        setNewInteraction((prev) => ({
                          ...prev,
                          subject: e.target.value,
                        }))
                      }
                      placeholder="Brief description of your request"
                      className="mt-1"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-green-800">Message</label>
                    <div className="relative">
                      <Textarea
                        value={newInteraction.message}
                        onChange={(e) =>
                          setNewInteraction((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        placeholder="Detailed description of your request or question"
                        className="mt-1 pr-12"
                        rows={4}
                        required
                      />
                      <div className="absolute right-2 top-3">
                        <VoiceInput onTranscript={handleVoiceInput} size="sm" />
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                    <Send className="h-4 w-4 mr-2" />
                    Submit Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Interactions List */}
          <div className="lg:col-span-2">
            {/* Search and Filter */}
            <Card className="border-green-200 mb-6">
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search interactions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full md:w-auto">
                    <TabsList className="grid w-full grid-cols-5">
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="pending">Pending</TabsTrigger>
                      <TabsTrigger value="in_progress">In Progress</TabsTrigger>
                      <TabsTrigger value="resolved">Resolved</TabsTrigger>
                      <TabsTrigger value="closed">Closed</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </CardContent>
            </Card>

            {/* Interactions */}
            <div className="space-y-4">
              {filteredInteractions.map((interaction) => (
                <Card key={interaction.id} className="border-green-200">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(interaction.type)}
                        <CardTitle className="text-lg text-green-800">{interaction.subject}</CardTitle>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={getPriorityColor(interaction.priority)}>{interaction.priority}</Badge>
                        <Badge className={getStatusColor(interaction.status)}>
                          {interaction.status.replace("_", " ")}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {interaction.customer_name}
                      </div>
                      <div className="flex items-center gap-1">
                        <Farmer className="h-3 w-3" />
                        {interaction.farmer_name}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(interaction.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-green-800 mb-2">Customer Message:</h4>
                        <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{interaction.message}</p>
                      </div>

                      {interaction.response && (
                        <div>
                          <h4 className="font-medium text-green-800 mb-2">Farmer Response:</h4>
                          <p className="text-gray-700 bg-green-50 p-3 rounded-lg">{interaction.response}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            Responded on {new Date(interaction.responded_at!).toLocaleString()}
                          </p>
                        </div>
                      )}

                      {interaction.status === "pending" && (
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Respond
                          </Button>
                          <Button size="sm" variant="outline">
                            <Phone className="h-3 w-3 mr-1" />
                            Call Customer
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredInteractions.length === 0 && (
                <Card className="border-green-200 text-center py-12">
                  <CardContent>
                    <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No interactions found</h3>
                    <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
