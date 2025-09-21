"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Smartphone, Building, Loader2, Shield } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface Order {
  id: string
  quantity: number
  total_amount: number
  commission_amount: number
  delivery_address: string
  product: {
    title: string
    images: string[]
    unit: string
  }
  seller: {
    full_name: string
  }
}

interface PaymentInterfaceProps {
  order: Order
}

export function PaymentInterface({ order }: PaymentInterfaceProps) {
  const [paymentMethod, setPaymentMethod] = useState("")
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    upiId: "",
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleInputChange = (field: string, value: string) => {
    setPaymentData((prev) => ({ ...prev, [field]: value }))
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setError(null)

    try {
      if (!paymentMethod) {
        throw new Error("Please select a payment method")
      }

      // Validate payment data based on method
      if (paymentMethod === "card") {
        if (!paymentData.cardNumber || !paymentData.expiryDate || !paymentData.cvv || !paymentData.cardholderName) {
          throw new Error("Please fill in all card details")
        }
      } else if (paymentMethod === "upi") {
        if (!paymentData.upiId) {
          throw new Error("Please enter your UPI ID")
        }
      }

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 3000))

      const response = await fetch(`/api/marketplace/payment/${order.id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          payment_method: paymentMethod,
          payment_data: paymentData,
        }),
      })

      if (!response.ok) {
        throw new Error("Payment failed. Please try again.")
      }

      const result = await response.json()

      // Redirect to success page
      router.push(`/marketplace/orders/${order.id}?payment=success`)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Payment failed")
    } finally {
      setIsProcessing(false)
    }
  }

  const subtotal = order.total_amount - order.commission_amount

  return (
    <div className="space-y-6">
      {/* Order Summary */}
      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Order Summary</CardTitle>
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
              <p className="text-sm text-muted-foreground">Seller: {order.seller.full_name}</p>
              <p className="text-sm text-muted-foreground">
                Quantity: {order.quantity} {order.product.unit}
              </p>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Platform fee</span>
              <span>₹{order.commission_amount.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total Amount</span>
              <span>₹{order.total_amount.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Select Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {/* Payment Method Selection */}
            <div className="grid grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-colors ${
                  paymentMethod === "card" ? "border-green-600 bg-green-50" : "border-gray-200 hover:border-green-300"
                }`}
              >
                <CreditCard className="h-6 w-6 text-green-600" />
                <span className="text-sm font-medium">Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("upi")}
                className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-colors ${
                  paymentMethod === "upi" ? "border-green-600 bg-green-50" : "border-gray-200 hover:border-green-300"
                }`}
              >
                <Smartphone className="h-6 w-6 text-green-600" />
                <span className="text-sm font-medium">UPI</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("netbanking")}
                className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-colors ${
                  paymentMethod === "netbanking"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
              >
                <Building className="h-6 w-6 text-green-600" />
                <span className="text-sm font-medium">Net Banking</span>
              </button>
            </div>

            {/* Payment Form */}
            <form onSubmit={handlePayment} className="space-y-4">
              {paymentMethod === "card" && (
                <div className="space-y-4 p-4 border border-green-200 rounded-lg">
                  <div className="grid gap-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={paymentData.cardNumber}
                      onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="expiryDate">Expiry Date</Label>
                      <Input
                        id="expiryDate"
                        placeholder="MM/YY"
                        value={paymentData.expiryDate}
                        onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        value={paymentData.cvv}
                        onChange={(e) => handleInputChange("cvv", e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="cardholderName">Cardholder Name</Label>
                    <Input
                      id="cardholderName"
                      placeholder="John Doe"
                      value={paymentData.cardholderName}
                      onChange={(e) => handleInputChange("cardholderName", e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              {paymentMethod === "upi" && (
                <div className="space-y-4 p-4 border border-green-200 rounded-lg">
                  <div className="grid gap-2">
                    <Label htmlFor="upiId">UPI ID</Label>
                    <Input
                      id="upiId"
                      placeholder="yourname@paytm"
                      value={paymentData.upiId}
                      onChange={(e) => handleInputChange("upiId", e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              {paymentMethod === "netbanking" && (
                <div className="space-y-4 p-4 border border-green-200 rounded-lg">
                  <div className="grid gap-2">
                    <Label htmlFor="bank">Select Bank</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your bank" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sbi">State Bank of India</SelectItem>
                        <SelectItem value="hdfc">HDFC Bank</SelectItem>
                        <SelectItem value="icici">ICICI Bank</SelectItem>
                        <SelectItem value="axis">Axis Bank</SelectItem>
                        <SelectItem value="pnb">Punjab National Bank</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Security Notice */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground p-3 bg-blue-50 rounded-lg">
                <Shield className="h-4 w-4 text-blue-600" />
                <span>Your payment information is encrypted and secure</span>
              </div>

              {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</div>}

              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={!paymentMethod || isProcessing}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Pay ₹{order.total_amount.toFixed(2)}
                  </>
                )}
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
