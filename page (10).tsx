import { createClient } from "@/lib/supabase/server"
import { redirect, notFound } from "next/navigation"
import { OrderDetails } from "@/components/order-details"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Package } from "lucide-react"
import Link from "next/link"

export default async function OrderDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderId: string }>
  searchParams: Promise<{ payment?: string }>
}) {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  const { orderId } = await params
  const { payment } = await searchParams

  // Get order details
  const { data: order, error: orderError } = await supabase
    .from("marketplace_orders")
    .select(`
      *,
      product:product_id (
        title,
        images,
        unit,
        price
      ),
      seller:seller_id (
        full_name,
        phone,
        location
      ),
      buyer:buyer_id (
        full_name,
        phone
      )
    `)
    .eq("id", orderId)
    .or(`buyer_id.eq.${user.id},seller_id.eq.${user.id}`)
    .single()

  if (orderError || !order) {
    notFound()
  }

  const isPaymentSuccess = payment === "success"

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
              <Package className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-green-800">Order Details</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <OrderDetails order={order} currentUserId={user.id} isPaymentSuccess={isPaymentSuccess} />
      </div>
    </div>
  )
}
