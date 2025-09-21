import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { SellProductForm } from "@/components/sell-product-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function SellProductPage() {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/marketplace">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Marketplace
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Plus className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-green-800">Sell Your Product</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="text-green-800">List Your Product</CardTitle>
            <CardDescription>Fill in the details to list your agricultural product for sale</CardDescription>
          </CardHeader>
          <CardContent>
            <SellProductForm profile={profile} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
