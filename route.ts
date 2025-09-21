import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

interface Message {
  role: "user" | "assistant"
  content: string
}

// Enhanced AI responses with more comprehensive farming knowledge
const farmingKnowledgeBase = {
  crops: {
    rice: {
      seasons: ["Kharif (June-November)", "Rabi (December-May)"],
      soilTypes: ["Clay", "Loamy", "Alluvial"],
      waterRequirement: "High - 1200-1500mm annually",
      commonDiseases: ["Blast", "Brown spot", "Bacterial blight"],
      fertilizers: ["Urea", "DAP", "Potash"],
      marketPrice: "₹2000-2500 per quintal",
    },
    wheat: {
      seasons: ["Rabi (November-April)"],
      soilTypes: ["Loamy", "Clay loam", "Well-drained"],
      waterRequirement: "Medium - 450-650mm",
      commonDiseases: ["Rust", "Smut", "Bunt"],
      fertilizers: ["NPK", "Urea", "DAP"],
      marketPrice: "₹2100-2300 per quintal",
    },
    corn: {
      seasons: ["Kharif (June-September)", "Rabi (December-March)"],
      soilTypes: ["Well-drained loamy", "Sandy loam"],
      waterRequirement: "Medium - 500-800mm",
      commonDiseases: ["Borer", "Leaf blight", "Rust"],
      fertilizers: ["Nitrogen-rich", "Phosphorus", "Potassium"],
      marketPrice: "₹1800-2000 per quintal",
    },
  },
  pests: {
    aphids: {
      symptoms: ["Curled leaves", "Sticky honeydew", "Yellowing"],
      treatment: ["Neem oil spray", "Ladybird beetles", "Insecticidal soap"],
      prevention: ["Companion planting", "Regular inspection", "Proper spacing"],
    },
    bollworm: {
      symptoms: ["Holes in leaves", "Damaged fruits", "Caterpillar presence"],
      treatment: ["Bt spray", "Pheromone traps", "Manual removal"],
      prevention: ["Crop rotation", "Early planting", "Resistant varieties"],
    },
  },
  weather: {
    monsoon: {
      preparation: ["Drainage systems", "Seed treatment", "Soil preparation"],
      crops: ["Rice", "Cotton", "Sugarcane", "Pulses"],
      challenges: ["Flooding", "Fungal diseases", "Pest outbreaks"],
    },
    drought: {
      management: ["Drip irrigation", "Mulching", "Drought-resistant varieties"],
      crops: ["Millets", "Sorghum", "Groundnut"],
      techniques: ["Water harvesting", "Soil moisture conservation"],
    },
  },
  government: {
    schemes: ["PM-KISAN", "KCC", "PMFBY", "Soil Health Card"],
    subsidies: ["Fertilizer subsidy", "Seed subsidy", "Equipment subsidy"],
    support: ["MSP", "Crop insurance", "Agricultural loans"],
  },
}

function getEnhancedAIResponse(message: string, history: Message[]): string {
  const lowerMessage = message.toLowerCase()

  // Analyze conversation context
  const recentMessages = history
    .slice(-3)
    .map((m) => m.content.toLowerCase())
    .join(" ")

  // Crop-specific queries
  if (lowerMessage.includes("rice") || lowerMessage.includes("धान")) {
    const rice = farmingKnowledgeBase.crops.rice
    if (lowerMessage.includes("season") || lowerMessage.includes("when")) {
      return `Rice can be grown in two main seasons: ${rice.seasons.join(" and ")}. For best results, plant during the appropriate season based on your region's climate and water availability.`
    }
    if (lowerMessage.includes("disease") || lowerMessage.includes("problem")) {
      return `Common rice diseases include ${rice.commonDiseases.join(", ")}. For prevention, use certified seeds, maintain proper water levels, and apply fungicides when necessary. Would you like specific treatment recommendations?`
    }
    if (lowerMessage.includes("price") || lowerMessage.includes("market")) {
      return `Current rice market price ranges from ${rice.marketPrice}. Prices vary by quality, region, and season. Consider direct selling or joining farmer cooperatives for better prices.`
    }
    return `Rice requires ${rice.waterRequirement} and grows best in ${rice.soilTypes.join(", ")} soils. Use fertilizers like ${rice.fertilizers.join(", ")} for optimal yield.`
  }

  if (lowerMessage.includes("wheat") || lowerMessage.includes("गेहूं")) {
    const wheat = farmingKnowledgeBase.crops.wheat
    if (lowerMessage.includes("season")) {
      return `Wheat is primarily a ${wheat.seasons[0]} crop. Plant between November-December for harvest in April-May.`
    }
    return `Wheat grows best in ${wheat.soilTypes.join(", ")} soils with ${wheat.waterRequirement} water requirement. Current market price: ${wheat.marketPrice}.`
  }

  // Pest management
  if (lowerMessage.includes("pest") || lowerMessage.includes("insect") || lowerMessage.includes("कीट")) {
    if (lowerMessage.includes("aphid") || lowerMessage.includes("माहू")) {
      const aphids = farmingKnowledgeBase.pests.aphids
      return `Aphid symptoms: ${aphids.symptoms.join(", ")}. Treatment options: ${aphids.treatment.join(", ")}. Prevention: ${aphids.prevention.join(", ")}.`
    }
    return "For effective pest management, follow Integrated Pest Management (IPM): 1) Regular field monitoring, 2) Use beneficial insects, 3) Apply neem-based pesticides, 4) Maintain field hygiene. Can you describe the specific pest problem you're facing?"
  }

  // Weather-related queries
  if (lowerMessage.includes("weather") || lowerMessage.includes("rain") || lowerMessage.includes("मौसम")) {
    if (lowerMessage.includes("monsoon") || lowerMessage.includes("बारिश")) {
      const monsoon = farmingKnowledgeBase.weather.monsoon
      return `Monsoon preparation: ${monsoon.preparation.join(", ")}. Best crops: ${monsoon.crops.join(", ")}. Watch out for: ${monsoon.challenges.join(", ")}.`
    }
    if (lowerMessage.includes("drought") || lowerMessage.includes("सूखा")) {
      const drought = farmingKnowledgeBase.weather.drought
      return `Drought management: ${drought.management.join(", ")}. Suitable crops: ${drought.crops.join(", ")}. Key techniques: ${drought.techniques.join(", ")}.`
    }
    return "Weather planning is crucial for farming success. Monitor forecasts regularly, prepare for seasonal changes, and choose climate-appropriate crops. What specific weather concern do you have?"
  }

  // Government schemes
  if (lowerMessage.includes("government") || lowerMessage.includes("scheme") || lowerMessage.includes("सरकार")) {
    const gov = farmingKnowledgeBase.government
    return `Available government support: Schemes - ${gov.schemes.join(", ")}; Subsidies - ${gov.subsidies.join(", ")}; Support programs - ${gov.support.join(", ")}. Visit your nearest agriculture office or check online portals for applications.`
  }

  // Soil and fertilizer queries
  if (lowerMessage.includes("soil") || lowerMessage.includes("fertilizer") || lowerMessage.includes("मिट्टी")) {
    return "Soil health is fundamental to farming success. Get your soil tested every 2-3 years to check pH, nutrients, and organic matter. Use organic fertilizers like compost and vermicompost along with chemical fertilizers. Maintain soil pH between 6.0-7.5 for most crops."
  }

  // Market and pricing
  if (
    lowerMessage.includes("market") ||
    lowerMessage.includes("price") ||
    lowerMessage.includes("sell") ||
    lowerMessage.includes("बाजार")
  ) {
    return "For better market prices: 1) Check daily market rates, 2) Consider direct selling to consumers, 3) Join farmer producer organizations (FPOs), 4) Use digital platforms for wider reach, 5) Store produce properly to extend shelf life. Would you like information about specific crop prices?"
  }

  // Technology and modern farming
  if (lowerMessage.includes("technology") || lowerMessage.includes("modern") || lowerMessage.includes("digital")) {
    return "Modern farming technologies can boost productivity: 1) Precision agriculture using GPS and sensors, 2) Drone monitoring for crop health, 3) Mobile apps for weather and market information, 4) Automated irrigation systems, 5) Soil testing kits. Start with basic tools and gradually adopt advanced technologies."
  }

  // Organic farming
  if (lowerMessage.includes("organic") || lowerMessage.includes("natural") || lowerMessage.includes("जैविक")) {
    return "Organic farming benefits: Better soil health, premium prices, environmental sustainability. Key practices: 1) Use organic fertilizers (compost, vermicompost), 2) Natural pest control (neem, beneficial insects), 3) Crop rotation and intercropping, 4) Avoid synthetic chemicals, 5) Get organic certification for better market access."
  }

  // Water management
  if (lowerMessage.includes("water") || lowerMessage.includes("irrigation") || lowerMessage.includes("पानी")) {
    return "Efficient water management: 1) Drip irrigation for water conservation, 2) Mulching to retain soil moisture, 3) Rainwater harvesting, 4) Proper drainage to prevent waterlogging, 5) Choose water-efficient crops during dry seasons. Water is precious - use it wisely!"
  }

  // General farming advice
  const generalAdvice = [
    "Successful farming requires planning, patience, and continuous learning. Focus on soil health, choose appropriate crops for your region, and maintain detailed records of your farming activities.",
    "Diversification is key to reducing risks in farming. Grow multiple crops, integrate livestock if possible, and explore value-addition opportunities like processing and direct marketing.",
    "Stay updated with latest agricultural research, government schemes, and market trends. Join farmer groups and attend training programs to enhance your knowledge and skills.",
    "Climate-smart agriculture is the future. Adopt practices that are resilient to climate change, conserve natural resources, and maintain productivity sustainably.",
  ]

  return generalAdvice[Math.floor(Math.random() * generalAdvice.length)]
}

export async function POST(request: NextRequest) {
  try {
    const { message, history, sessionId } = await request.json()

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Get user from Supabase
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Create or update chat session
    let currentSessionId = sessionId
    if (!currentSessionId) {
      const { data: newSession } = await supabase
        .from("ai_chat_sessions")
        .insert({
          user_id: user.id,
          session_title: message.substring(0, 50) + "...",
          total_messages: 1,
        })
        .select()
        .single()

      currentSessionId = newSession?.id
    } else {
      // Update session
      await supabase
        .from("ai_chat_sessions")
        .update({
          total_messages: (history?.length || 0) + 1,
          last_activity: new Date().toISOString(),
        })
        .eq("id", currentSessionId)
    }

    // Save user message
    if (currentSessionId) {
      await supabase.from("ai_chat_messages").insert({
        session_id: currentSessionId,
        user_id: user.id,
        role: "user",
        content: message,
      })
    }

    // Generate AI response
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000))
    const response = getEnhancedAIResponse(message, history || [])

    // Save AI response
    if (currentSessionId) {
      await supabase.from("ai_chat_messages").insert({
        session_id: currentSessionId,
        user_id: user.id,
        role: "assistant",
        content: response,
      })
    }

    return NextResponse.json({
      response,
      sessionId: currentSessionId,
    })
  } catch (error) {
    console.error("AI Assistant API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
