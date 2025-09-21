import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { ProductGrid } from "@/components/product-grid"
import { MarketplaceFilters } from "@/components/marketplace-filters"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, ArrowLeft, Plus, TrendingUp, Shield, MessageSquare } from "lucide-react"
import Link from "next/link"

export default async function MarketplacePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; location?: string; search?: string }>
}) {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  const params = await searchParams
  const { category, location, search } = params

  // Build query for products
  let query = supabase
    .from("marketplace_products")
    .select(`
      *,
      profiles:seller_id (
        full_name,
        location
      )
    `)
    .eq("status", "active")
    .order("created_at", { ascending: false })

  // Apply filters
  if (category && category !== "all") {
    query = query.eq("category", category)
  }

  if (location) {
    query = query.ilike("location", `%${location}%`)
  }

  if (search) {
    query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`)
  }

  const { data: products } = await query.limit(20)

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
              <Users className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-green-800">Marketplace</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/marketplace/my-products">My Products</Link>
            </Button>
            <Button asChild className="bg-green-600 hover:bg-green-700">
              <Link href="/marketplace/sell">
                <Plus className="h-4 w-4 mr-2" />
                Sell Product
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="border-green-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <CardTitle className="text-sm text-green-800">Direct Trading</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Buy and sell directly with farmers, eliminating middlemen</p>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-green-600" />
                <CardTitle className="text-sm text-green-800">Chat with Sellers</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Communicate directly with buyers and sellers for better deals
              </p>
            </CardContent>
          </Card>

          <Card className="border-green-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-600" />
                <CardTitle className="text-sm text-green-800">Secure Transactions</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Safe and secure payment processing with buyer protection</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <MarketplaceFilters />
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-green-800">
                {search ? `Search results for "${search}"` : "Available Products"}
              </h2>
              <p className="text-sm text-muted-foreground">{products?.length || 0} products found</p>
            </div>

            <ProductGrid products={products || []} />
          </div>
        </div>
      </div>
    </div>
  )
}
