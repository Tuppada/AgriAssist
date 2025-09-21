import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const supabase = await createClient()

    const { data: scheme, error } = await supabase
      .from("government_schemes")
      .select("*")
      .eq("id", id)
      .eq("is_active", true)
      .single()

    if (error) {
      console.error("Error fetching scheme:", error)
      return NextResponse.json({ error: "Scheme not found" }, { status: 404 })
    }

    return NextResponse.json({ scheme })
  } catch (error) {
    console.error("Government scheme GET API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const updateData = await request.json()

    const { data: scheme, error } = await supabase
      .from("government_schemes")
      .update(updateData)
      .eq("id", id)
      .select()
      .single()

    if (error) {
      console.error("Error updating scheme:", error)
      return NextResponse.json({ error: "Failed to update scheme" }, { status: 500 })
    }

    return NextResponse.json({ scheme })
  } catch (error) {
    console.error("Government scheme PUT API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
