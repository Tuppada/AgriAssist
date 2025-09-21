"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, MessageSquare, ShoppingCart, User } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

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
    full_name: string
    location: string
  }
}

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <ShoppingCart className="h-16 w-16 text-green-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-green-800 mb-2">No products found</h3>
        <p className="text-muted-foreground mb-4">Try adjusting your filters or search terms</p>
        <Button asChild className="bg-green-600 hover:bg-green-700">
          <Link href="/marketplace/sell">Sell Your First Product</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Card key={product.id} className="border-green-200 hover:shadow-lg transition-shadow">
          <CardHeader className="p-0">
            <div className="relative h-48 w-full">
              <Image
                src={product.images[0] || "/placeholder.svg?height=200&width=300&query=agricultural-product"}
                alt={product.title}
                fill
                className="object-cover rounded-t-lg"
              />
              <Badge className="absolute top-2 left-2 bg-green-600 text-white">{product.category}</Badge>
            </div>
          </CardHeader>

          <CardContent className="p-4">
            <h3 className="font-semibold text-green-800 mb-2 line-clamp-2">{product.title}</h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-green-600">₹{product.price}</span>
                <span className="text-sm text-muted-foreground">per {product.unit}</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Available: {product.quantity} {product.unit}
              </div>
            </div>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{product.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                <span>{product.profiles.full_name}</span>
              </div>
            </div>
          </CardContent>

          <CardFooter className="p-4 pt-0 space-y-2">
            <div className="flex gap-2 w-full">
              <Button asChild variant="outline" className="flex-1 bg-transparent">
                <Link href={`/marketplace/chat?seller=${product.seller_id}&product=${product.id}`}>
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Chat
                </Link>
              </Button>
              <Button asChild className="flex-1 bg-green-600 hover:bg-green-700">
                <Link href={`/marketplace/product/${product.id}`}>
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Buy Now
                </Link>
              </Button>
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
