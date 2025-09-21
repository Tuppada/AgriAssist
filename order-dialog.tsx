"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Loader2, CreditCard, Shield } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface Product {
  id: string
  title: string
  price: number
  quantity: number
  unit: string
  seller_id: string
}

interface OrderDialogProps {
  product: Product
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function OrderDialog({ product, open, onOpenChange }: OrderDialogProps) {
  const [orderData, setOrderData] = useState({
    quantity: 1,
    deliveryAddress: "",
    notes: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleInputChange = (field: string, value: string | number) => {
    setOrderData((prev) => ({ ...prev, [field]: value }))
  }

  const calculateTotal = () => {
    const subtotal = product.price * orderData.quantity
    const commission = subtotal * 0.05 // 5% commission
    const total = subtotal + commission
    return { subtotal, commission, total }
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      if (orderData.quantity <= 0 || orderData.quantity > product.quantity) {
        throw new Error("Invalid quantity")
      }

      if (!orderData.deliveryAddress.trim()) {
        throw new Error("Delivery address is required")
      }

      const { total, commission } = calculateTotal()

      const response = await fetch("/api/marketplace/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_id: product.id,
          seller_id: product.seller_id,
          quantity: orderData.quantity,
          total_amount: total,
          commission_amount: commission,
          delivery_address: orderData.deliveryAddress,
          notes: orderData.notes,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to place order")
      }

      const result = await response.json()

      // Redirect to payment page
      router.push(`/marketplace/payment/${result.order.id}`)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const { subtotal, commission, total } = calculateTotal()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-green-800">Place Order</DialogTitle>
          <DialogDescription>Complete your order for {product.title}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handlePlaceOrder} className="space-y-4">
          {/* Quantity */}
          <div className="grid gap-2">
            <Label htmlFor="quantity">Quantity ({product.unit})</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              max={product.quantity}
              value={orderData.quantity}
              onChange={(e) => handleInputChange("quantity", Number.parseInt(e.target.value))}
              required
            />
            <p className="text-xs text-muted-foreground">
              Available: {product.quantity} {product.unit}
            </p>
          </div>

          {/* Delivery Address */}
          <div className="grid gap-2">
            <Label htmlFor="address">Delivery Address</Label>
            <Textarea
              id="address"
              placeholder="Enter your complete delivery address..."
              value={orderData.deliveryAddress}
              onChange={(e) => handleInputChange("deliveryAddress", e.target.value)}
              required
              rows={3}
            />
          </div>

          {/* Notes */}
          <div className="grid gap-2">
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any special instructions or requirements..."
              value={orderData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              rows={2}
            />
          </div>

          {/* Order Summary */}
          <div className="space-y-2 p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-800">Order Summary</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>
                  Subtotal ({orderData.quantity} {product.unit})
                </span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Platform fee (5%)</span>
                <span>₹{commission.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground p-3 bg-blue-50 rounded-lg">
            <Shield className="h-4 w-4 text-blue-600" />
            <span>Your payment is secured and protected by our platform</span>
          </div>

          {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</div>}

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="mr-2 h-4 w-4" />
                  Proceed to Payment
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
