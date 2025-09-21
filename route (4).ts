import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    const category = searchParams.get("category")
    const state = searchParams.get("state")
    const search = searchParams.get("search")
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    let query = supabase
      .from("government_schemes")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1)

    // Apply filters
    if (category && category !== "all") {
      query = query.ilike("category", `%${category}%`)
    }

    if (state && state !== "All India") {
      query = query.or(`state.eq.${state},state.eq.All India`)
    }

    if (search) {
      query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`)
    }

    const { data: schemes, error } = await query

    if (error) {
      console.error("Error fetching schemes:", error)
      return NextResponse.json({ error: "Failed to fetch schemes" }, { status: 500 })
    }

    // Get total count for pagination
    let countQuery = supabase
      .from("government_schemes")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true)

    if (category && category !== "all") {
      countQuery = countQuery.ilike("category", `%${category}%`)
    }

    if (state && state !== "All India") {
      countQuery = countQuery.or(`state.eq.${state},state.eq.All India`)
    }

    if (search) {
      countQuery = countQuery.or(`title.ilike.%${search}%,description.ilike.%${search}%`)
    }

    const { count } = await countQuery

    return NextResponse.json({
      schemes: schemes || [],
      total: count || 0,
      hasMore: offset + limit < (count || 0),
    })
  } catch (error) {
    console.error("Government schemes API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const schemeData = await request.json()

    const { data: scheme, error } = await supabase
      .from("government_schemes")
      .insert({
        title: schemeData.title,
        description: schemeData.description,
        eligibility_criteria: schemeData.eligibility_criteria,
        benefits: schemeData.benefits,
        application_process: schemeData.application_process,
        documents_required: schemeData.documents_required,
        deadline: schemeData.deadline,
        state: schemeData.state,
        category: schemeData.category,
        contact_info: schemeData.contact_info,
        is_active: true,
      })
      .select()
      .single()

    if (error) {
      console.error("Error creating scheme:", error)
      return NextResponse.json({ error: "Failed to create scheme" }, { status: 500 })
    }

    return NextResponse.json({ scheme })
  } catch (error) {
    console.error("Government schemes POST API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
