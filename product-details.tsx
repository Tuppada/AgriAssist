"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, User, Phone, MessageSquare, ShoppingCart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { OrderDialog } from "./order-dialog"

interface Product {
  id: string
  title: string
  description: string
  category: string
  price: number
  quantity: number
  unit: string
  location: string
  images: string[]
  seller_id: string
  created_at: string
  profiles: {
    id: string
    full_name: string
    location: string
    phone: string
  }
}

interface ProductDetailsProps {
  product: Product
  currentUserId: string
}

export function ProductDetails({ product, currentUserId }: ProductDetailsProps) {
  const [showOrderDialog, setShowOrderDialog] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  const isOwnProduct = product.seller_id === currentUserId

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Product Images */}
      <div className="space-y-4">
        <div className="relative h-96 w-full rounded-lg overflow-hidden bg-white">
          <Image
            src={product.images[selectedImage] || "/placeholder.svg?height=400&width=600&query=agricultural-product"}
            alt={product.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Image Thumbnails */}
        {product.images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative h-20 w-20 rounded-lg overflow-hidden flex-shrink-0 border-2 ${
                  selectedImage === index ? "border-green-600" : "border-transparent"
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${product.title} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="space-y-6">
        <div>
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-3xl font-bold text-green-800">{product.title}</h1>
            <Badge className="bg-green-100 text-green-700">{product.category}</Badge>
          </div>
          <p className="text-muted-foreground">{product.description}</p>
        </div>

        {/* Price and Quantity */}
        <Card className="border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-3xl font-bold text-green-600">₹{product.price}</span>
                <span className="text-lg text-muted-foreground ml-2">per {product.unit}</span>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Available</div>
                <div className="text-lg font-semibold">
                  {product.quantity} {product.unit}
                </div>
              </div>
            </div>

            {!isOwnProduct && (
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 bg-transparent" asChild>
                  <Link href={`/marketplace/chat?seller=${product.seller_id}&product=${product.id}`}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Chat with Seller
                  </Link>
                </Button>
                <Button onClick={() => setShowOrderDialog(true)} className="flex-1 bg-green-600 hover:bg-green-700">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Buy Now
                </Button>
              </div>
            )}

            {isOwnProduct && (
              <div className="text-center py-4 text-muted-foreground">
                <p>This is your product listing</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Seller Information */}
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="text-green-800">Seller Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-green-600" />
              <span>{product.profiles.full_name}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-green-600" />
              <span>{product.profiles.location}</span>
            </div>
            {product.profiles.phone && (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-green-600" />
                <span>{product.profiles.phone}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Product Details */}
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="text-green-800">Product Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Category</span>
              <span>{product.category}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Location</span>
              <span>{product.location}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Listed on</span>
              <span>{new Date(product.created_at).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Order Dialog */}
      <OrderDialog product={product} open={showOrderDialog} onOpenChange={setShowOrderDialog} />
    </div>
  )
}
