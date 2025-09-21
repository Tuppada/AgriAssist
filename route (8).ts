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

    const formData = await request.formData()

    // Extract form fields
    const title = formData.get("title") as string
    const description = formData.get("description") as string
    const category = formData.get("category") as string
    const price = Number.parseFloat(formData.get("price") as string)
    const quantity = Number.parseInt(formData.get("quantity") as string)
    const unit = formData.get("unit") as string
    const location = formData.get("location") as string

    // Validate required fields
    if (!title || !category || !price || !quantity || !unit || !location) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Handle images (in real implementation, upload to storage)
    const images: string[] = []
    let imageIndex = 0
    while (formData.get(`image_${imageIndex}`)) {
      // In real implementation, upload to Supabase Storage or similar
      images.push(`/placeholder.svg?height=300&width=400&query=${category}-product-${imageIndex}`)
      imageIndex++
    }

    // If no images provided, add a default one
    if (images.length === 0) {
      images.push(`/placeholder.svg?height=300&width=400&query=${category}-product`)
    }

    // Create product listing
    const { data: product, error: insertError } = await supabase
      .from("marketplace_products")
      .insert({
        seller_id: user.id,
        title,
        description,
        category,
        price,
        quantity,
        unit,
        location,
        images,
        status: "active",
      })
      .select()
      .single()

    if (insertError) {
      throw insertError
    }

    return NextResponse.json({
      success: true,
      product,
    })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json({ error: "Failed to create product listing" }, { status: 500 })
  }
}
