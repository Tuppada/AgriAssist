import { createClient } from "@/lib/supabase/server"
import { redirect, notFound } from "next/navigation"
import { ProductDetails } from "@/components/product-details"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  const { id } = await params

  // Get product details
  const { data: product, error: productError } = await supabase
    .from("marketplace_products")
    .select(`
      *,
      profiles:seller_id (
        id,
        full_name,
        location,
        phone
      )
    `)
    .eq("id", id)
    .single()

  if (productError || !product) {
    notFound()
  }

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
            <h1 className="text-2xl font-bold text-green-800">Product Details</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <ProductDetails product={product} currentUserId={user.id} />
      </div>
    </div>
  )
}
