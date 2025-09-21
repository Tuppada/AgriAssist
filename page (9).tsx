import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { ChatInterface } from "@/components/chat-interface"
import { Button } from "@/components/ui/button"
import { MessageSquare, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ seller?: string; product?: string; conversation?: string }>
}) {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  const params = await searchParams
  const { seller, product, conversation } = params

  // Get or create conversation
  let conversationData = null
  if (conversation) {
    const { data } = await supabase
      .from("chat_conversations")
      .select(`
        *,
        buyer:buyer_id (full_name),
        seller:seller_id (full_name),
        product:product_id (title, price, unit)
      `)
      .eq("id", conversation)
      .single()
    conversationData = data
  } else if (seller && product) {
    // Check if conversation already exists
    const { data: existing } = await supabase
      .from("chat_conversations")
      .select("*")
      .eq("buyer_id", user.id)
      .eq("seller_id", seller)
      .eq("product_id", product)
      .single()

    if (existing) {
      redirect(`/marketplace/chat?conversation=${existing.id}`)
    }

    // Create new conversation
    const { data: newConversation } = await supabase
      .from("chat_conversations")
      .insert({
        buyer_id: user.id,
        seller_id: seller,
        product_id: product,
      })
      .select(`
        *,
        buyer:buyer_id (full_name),
        seller:seller_id (full_name),
        product:product_id (title, price, unit)
      `)
      .single()

    conversationData = newConversation
  }

  if (!conversationData) {
    redirect("/marketplace")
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
              <MessageSquare className="h-8 w-8 text-green-600" />
              <div>
                <h1 className="text-xl font-bold text-green-800">
                  Chat with{" "}
                  {user.id === conversationData.buyer_id
                    ? conversationData.seller.full_name
                    : conversationData.buyer.full_name}
                </h1>
                {conversationData.product && (
                  <p className="text-sm text-green-600">
                    About: {conversationData.product.title} - ₹{conversationData.product.price}/
                    {conversationData.product.unit}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <ChatInterface conversation={conversationData} currentUserId={user.id} />
      </div>
    </div>
  )
}
