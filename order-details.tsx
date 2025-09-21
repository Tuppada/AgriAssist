"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, User, Phone, MapPin, Calendar, CreditCard, MessageSquare } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Order {
  id: string
  quantity: number
  total_amount: number
  commission_amount: number
  delivery_address: string
  status: string
  payment_status: string
  created_at: string
  buyer_id: string
  seller_id: string
  product: {
    title: string
    images: string[]
    unit: string
    price: number
  }
  seller: {
    full_name: string
    phone: string
    location: string
  }
  buyer: {
    full_name: string
    phone: string
  }
}

interface OrderDetailsProps {
  order: Order
  currentUserId: string
  isPaymentSuccess?: boolean
}

export function OrderDetails({ order, currentUserId, isPaymentSuccess }: OrderDetailsProps) {
  const isBuyer = order.buyer_id === currentUserId
  const subtotal = order.total_amount - order.commission_amount

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-700"
      case "confirmed":
        return "bg-blue-100 text-blue-700"
      case "shipped":
        return "bg-purple-100 text-purple-700"
      case "delivered":
        return "bg-green-100 text-green-700"
      case "cancelled":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-700"
      case "completed":
        return "bg-green-100 text-green-700"
      case "failed":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="space-y-6">
      {/* Success Message */}
      {isPaymentSuccess && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <h3 className="text-lg font-semibold text-green-800">Payment Successful!</h3>
                <p className="text-green-700">Your order has been placed successfully. The seller will be notified.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Order Status */}
      <Card className="border-green-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-green-800">Order #{order.id.slice(0, 8)}</CardTitle>
            <div className="flex gap-2">
              <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
              <Badge className={getPaymentStatusColor(order.payment_status)}>{order.payment_status}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Ordered on {new Date(order.created_at).toLocaleDateString()}</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Product Details */}
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="text-green-800">Product Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="w-20 h-20 rounded-lg overflow-hidden bg-green-50">
                <Image
                  src={order.product.images[0] || "/placeholder.svg?height=80&width=80&query=product"}
                  alt={order.product.title}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-green-800">{order.product.title}</h3>
                <p className="text-sm text-muted-foreground">
                  Quantity: {order.quantity} {order.product.unit}
                </p>
                <p className="text-sm text-muted-foreground">
                  Unit Price: ₹{order.product.price}/{order.product.unit}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="text-green-800">{isBuyer ? "Seller Information" : "Buyer Information"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-green-600" />
              <span>{isBuyer ? order.seller.full_name : order.buyer.full_name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-green-600" />
              <span>{isBuyer ? order.seller.phone : order.buyer.phone}</span>
            </div>
            {isBuyer && order.seller.location && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-green-600" />
                <span>{order.seller.location}</span>
              </div>
            )}
            <Button variant="outline" className="w-full bg-transparent" asChild>
              <Link
                href={`/marketplace/chat?${isBuyer ? "seller" : "buyer"}=${isBuyer ? order.seller_id : order.buyer_id}&product=${order.product}`}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Chat with {isBuyer ? "Seller" : "Buyer"}
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Delivery Address */}
      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Delivery Address</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-green-600 mt-1" />
            <p className="text-sm">{order.delivery_address}</p>
          </div>
        </CardContent>
      </Card>

      {/* Payment Summary */}
      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800 flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>
                Subtotal ({order.quantity} {order.product.unit})
              </span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Platform fee</span>
              <span>₹{order.commission_amount.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total Paid</span>
              <span>₹{order.total_amount.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
