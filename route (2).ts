import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

interface ApplicationData {
  scheme_id: string
  applicant_name: string
  phone: string
  email: string
  address: string
  documents: string[]
  additional_info?: string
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

    const applicationData: ApplicationData = await request.json()

    // Validate required fields
    if (!applicationData.scheme_id || !applicationData.applicant_name || !applicationData.phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if scheme exists
    const { data: scheme, error: schemeError } = await supabase
      .from("government_schemes")
      .select("id, title")
      .eq("id", applicationData.scheme_id)
      .eq("is_active", true)
      .single()

    if (schemeError || !scheme) {
      return NextResponse.json({ error: "Invalid scheme ID" }, { status: 400 })
    }

    // Create application record (you might want to create a separate applications table)
    const applicationRecord = {
      user_id: user.id,
      scheme_id: applicationData.scheme_id,
      scheme_title: scheme.title,
      applicant_name: applicationData.applicant_name,
      phone: applicationData.phone,
      email: applicationData.email,
      address: applicationData.address,
      documents_submitted: applicationData.documents,
      additional_info: applicationData.additional_info,
      status: "submitted",
      application_date: new Date().toISOString(),
    }

    // For now, we'll store this in a simple way
    // In production, you'd want a proper applications table
    const { data: application, error } = await supabase
      .from("farmer_customer_interactions")
      .insert({
        farmer_id: user.id,
        customer_id: user.id,
        interaction_type: "inquiry",
        subject: `Government Scheme Application: ${scheme.title}`,
        message: `Application submitted for ${scheme.title}. Contact: ${applicationData.phone}, Email: ${applicationData.email}`,
        status: "pending",
        priority: "medium",
      })
      .select()
      .single()

    if (error) {
      console.error("Error creating application:", error)
      return NextResponse.json({ error: "Failed to submit application" }, { status: 500 })
    }

    return NextResponse.json({
      message: "Application submitted successfully",
      application_id: application.id,
      status: "submitted",
    })
  } catch (error) {
    console.error("Application API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
