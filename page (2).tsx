"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navigation } from "@/components/navigation"
import { useI18n } from "@/lib/i18n/context"
import {
  TrendingUp,
  DollarSign,
  Thermometer,
  BarChart3,
  LucidePieChart as RechartsPieChart,
  Bell as Cell,
} from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

interface AnalyticsData {
  cropYield: Array<{ month: string; yield: number; target: number }>
  revenue: Array<{ month: string; revenue: number; expenses: number }>
  weatherImpact: Array<{ date: string; temperature: number; rainfall: number; humidity: number }>
  cropDistribution: Array<{ name: string; value: number; color: string }>
  farmMetrics: {
    totalRevenue: number
    totalExpenses: number
    profitMargin: number
    cropYieldAvg: number
    weatherScore: number
  }
}

const mockAnalyticsData: AnalyticsData = {
  cropYield: [
    { month: "Jan", yield: 85, target: 90 },
    { month: "Feb", yield: 92, target: 90 },
    { month: "Mar", yield: 78, target: 85 },
    { month: "Apr", yield: 88, target: 85 },
    { month: "May", yield: 95, target: 90 },
    { month: "Jun", yield: 87, target: 90 },
  ],
  revenue: [
    { month: "Jan", revenue: 45000, expenses: 32000 },
    { month: "Feb", revenue: 52000, expenses: 35000 },
    { month: "Mar", revenue: 48000, expenses: 33000 },
    { month: "Apr", revenue: 58000, expenses: 38000 },
    { month: "May", revenue: 62000, expenses: 40000 },
    { month: "Jun", revenue: 55000, expenses: 37000 },
  ],
  weatherImpact: [
    { date: "Week 1", temperature: 28, rainfall: 45, humidity: 65 },
    { date: "Week 2", temperature: 32, rainfall: 12, humidity: 58 },
    { date: "Week 3", temperature: 29, rainfall: 78, humidity: 72 },
    { date: "Week 4", temperature: 31, rainfall: 23, humidity: 61 },
  ],
  cropDistribution: [
    { name: "Rice", value: 35, color: "#10B981" },
    { name: "Wheat", value: 25, color: "#F59E0B" },
    { name: "Corn", value: 20, color: "#3B82F6" },
    { name: "Vegetables", value: 20, color: "#8B5CF6" },
  ],
  farmMetrics: {
    totalRevenue: 320000,
    totalExpenses: 215000,
    profitMargin: 32.8,
    cropYieldAvg: 87.5,
    weatherScore: 78,
  },
}

export default function AnalyticsPage() {
  const { t } = useI18n()
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>(mockAnalyticsData)
  const [selectedPeriod, setSelectedPeriod] = useState("6months")

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(value)
  }

  const getMetricIcon = (metric: string) => {
    switch (metric) {
      case "revenue":
        return <DollarSign className="h-5 w-5" />
      case "yield":
        return <DollarSign className="h-5 w-5" />
      case "weather":
        return <Thermometer className="h-5 w-5" />
      default:
        return <BarChart3 className="h-5 w-5" />
    }
  }

  const getStatusColor = (value: number, threshold: number) => {
    if (value >= threshold) return "text-green-600"
    if (value >= threshold * 0.8) return "text-yellow-600"
    return "text-red-600"
  }

  const getStatusIcon = (value: number, threshold: number) => {
    if (value >= threshold) return <DollarSign className="h-4 w-4 text-green-600" />
    if (value >= threshold * 0.8) return <DollarSign className="h-4 w-4 text-yellow-600" />
    return <DollarSign className="h-4 w-4 text-red-600" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-green-800 mb-2 flex items-center gap-2">
            <BarChart3 className="h-8 w-8" />
            Farm Analytics Dashboard
          </h1>
          <p className="text-green-700">Track your farm performance, analyze trends, and make data-driven decisions</p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900">
                {formatCurrency(analyticsData.farmMetrics.totalRevenue)}
              </div>
              <div className="flex items-center text-xs text-green-600 mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12.5% from last period
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Profit Margin</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900">{analyticsData.farmMetrics.profitMargin}%</div>
              <div className="flex items-center text-xs text-green-600 mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +2.3% from last period
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Avg Crop Yield</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900">{analyticsData.farmMetrics.cropYieldAvg}%</div>
              <div className="flex items-center text-xs mt-1">
                {getStatusIcon(analyticsData.farmMetrics.cropYieldAvg, 85)}
                <span className={getStatusColor(analyticsData.farmMetrics.cropYieldAvg, 85)}>Target: 85%</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Weather Score</CardTitle>
              <Thermometer className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-900">{analyticsData.farmMetrics.weatherScore}/100</div>
              <div className="flex items-center text-xs mt-1">
                {getStatusIcon(analyticsData.farmMetrics.weatherScore, 75)}
                <span className={getStatusColor(analyticsData.farmMetrics.weatherScore, 75)}>Favorable conditions</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Tabs */}
        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
            <TabsTrigger value="weather">Weather Impact</TabsTrigger>
            <TabsTrigger value="crops">Crop Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-6">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">Crop Yield Performance</CardTitle>
                <CardDescription>Track your crop yield against targets over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={analyticsData.cropYield}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="yield" stroke="#10B981" strokeWidth={2} name="Actual Yield %" />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="#F59E0B"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Target %"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="financial" className="space-y-6">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">Revenue vs Expenses</CardTitle>
                <CardDescription>Monitor your financial performance and profitability</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={analyticsData.revenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Bar dataKey="revenue" fill="#10B981" name="Revenue" />
                    <Bar dataKey="expenses" fill="#EF4444" name="Expenses" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="weather" className="space-y-6">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">Weather Impact Analysis</CardTitle>
                <CardDescription>Understand how weather conditions affect your farm</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={analyticsData.weatherImpact}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="temperature" stroke="#EF4444" name="Temperature (°C)" />
                    <Line type="monotone" dataKey="rainfall" stroke="#3B82F6" name="Rainfall (mm)" />
                    <Line type="monotone" dataKey="humidity" stroke="#8B5CF6" name="Humidity (%)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="crops" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-800">Crop Distribution</CardTitle>
                  <CardDescription>Current allocation of your farmland by crop type</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <RechartsPieChart>
                      <RechartsPieChart.Pie
                        data={analyticsData.cropDistribution}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {analyticsData.cropDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </RechartsPieChart.Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-800">Crop Performance Summary</CardTitle>
                  <CardDescription>Individual crop performance metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {analyticsData.cropDistribution.map((crop, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: crop.color }} />
                        <span className="font-medium text-green-800">{crop.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-green-900">{crop.value}% of farm</div>
                        <div className="text-xs text-green-600">Yield: {85 + Math.floor(Math.random() * 15)}%</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Recommendations */}
        <Card className="border-green-200 mt-8">
          <CardHeader>
            <CardTitle className="text-green-800">AI-Powered Recommendations</CardTitle>
            <CardDescription>
              Based on your analytics data, here are some suggestions to improve your farm performance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
              <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900">Increase Rice Production</h4>
                <p className="text-sm text-blue-700">
                  Your rice yield is 15% above target. Consider allocating more land to rice cultivation next season.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-lg">
              <TrendingUp className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-900">Weather Monitoring</h4>
                <p className="text-sm text-yellow-700">
                  Irregular rainfall patterns detected. Consider installing drip irrigation for better water management.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
              <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-900">Cost Optimization</h4>
                <p className="text-sm text-green-700">
                  Your profit margin is healthy at 32.8%. Maintain current cost management practices.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
