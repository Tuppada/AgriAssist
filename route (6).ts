import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { product_id, seller_id, quantity, total_amount, commission_amount, delivery_address, notes } =
      await request.json()

    // Validate required fields
    if (!product_id || !seller_id || !quantity || !total_amount || !delivery_address) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Verify product exists and has enough quantity
    const { data: product, error: productError } = await supabase
      .from("marketplace_products")
      .select("quantity, price, seller_id")
      .eq("id", product_id)
      .single()

    if (productError || !product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    if (product.quantity < quantity) {
      return NextResponse.json({ error: "Insufficient quantity available" }, { status: 400 })
    }

    if (product.seller_id !== seller_id) {
      return NextResponse.json({ error: "Invalid seller" }, { status: 400 })
    }

    // Prevent self-purchase
    if (seller_id === user.id) {
      return NextResponse.json({ error: "Cannot purchase your own product" }, { status: 400 })
    }

    // Create order
    const { data: order, error: orderError } = await supabase
      .from("marketplace_orders")
      .insert({
        buyer_id: user.id,
        seller_id,
        product_id,
        quantity,
        total_amount,
        commission_amount,
        delivery_address,
        status: "pending",
        payment_status: "pending",
      })
      .select()
      .single()

    if (orderError) {
      throw orderError
    }

    return NextResponse.json({
      success: true,
      order,
    })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}
