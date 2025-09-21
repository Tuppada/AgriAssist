import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: Promise<{ orderId: string }> }) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { orderId } = await params
    const { payment_method, payment_data } = await request.json()

    // Verify order belongs to user
    const { data: order, error: orderError } = await supabase
      .from("marketplace_orders")
      .select("*, product:product_id(quantity)")
      .eq("id", orderId)
      .eq("buyer_id", user.id)
      .single()

    if (orderError || !order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    if (order.payment_status === "completed") {
      return NextResponse.json({ error: "Order already paid" }, { status: 400 })
    }

    // Simulate payment processing
    // In real implementation, integrate with payment gateways like Razorpay, Stripe, etc.
    const paymentSuccess = Math.random() > 0.1 // 90% success rate for demo

    if (!paymentSuccess) {
      // Update payment status to failed
      await supabase
        .from("marketplace_orders")
        .update({
          payment_status: "failed",
          updated_at: new Date().toISOString(),
        })
        .eq("id", orderId)

      return NextResponse.json({ error: "Payment failed. Please try again." }, { status: 400 })
    }

    // Update order status and payment status
    const { error: updateError } = await supabase
      .from("marketplace_orders")
      .update({
        status: "confirmed",
        payment_status: "completed",
        updated_at: new Date().toISOString(),
      })
      .eq("id", orderId)

    if (updateError) {
      throw updateError
    }

    // Update product quantity
    const { error: productUpdateError } = await supabase
      .from("marketplace_products")
      .update({
        quantity: order.product.quantity - order.quantity,
        updated_at: new Date().toISOString(),
      })
      .eq("id", order.product_id)

    if (productUpdateError) {
      console.error("Error updating product quantity:", productUpdateError)
      // Don't fail the payment, just log the error
    }

    return NextResponse.json({
      success: true,
      payment_id: `pay_${Date.now()}`, // Mock payment ID
      order_id: orderId,
    })
  } catch (error) {
    console.error("Error processing payment:", error)
    return NextResponse.json({ error: "Payment processing failed" }, { status: 500 })
  }
}
