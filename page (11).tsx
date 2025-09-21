import { createClient } from "@/lib/supabase/server"
import { redirect, notFound } from "next/navigation"
import { PaymentInterface } from "@/components/payment-interface"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CreditCard } from "lucide-react"
import Link from "next/link"

export default async function PaymentPage({ params }: { params: Promise<{ orderId: string }> }) {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  const { orderId } = await params

  // Get order details
  const { data: order, error: orderError } = await supabase
    .from("marketplace_orders")
    .select(`
      *,
      product:product_id (
        title,
        images,
        unit
      ),
      seller:seller_id (
        full_name
      )
    `)
    .eq("id", orderId)
    .eq("buyer_id", user.id)
    .single()

  if (orderError || !order) {
    notFound()
  }

  // Redirect if already paid
  if (order.payment_status === "completed") {
    redirect(`/marketplace/orders/${orderId}`)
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
            <div className="flex items-center gap-2">
              <CreditCard className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-green-800">Complete Payment</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <PaymentInterface order={order} />
      </div>
    </div>
  )
}
