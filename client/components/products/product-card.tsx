"use client"

import { useCartStore } from "@/app/store/cart-store"
import { motion } from "motion/react";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"


export function ProductCard({ product }: { product: Product }) {

  const { addToCart} = useCartStore()
   const formattedPrice = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(product.price)


  return (
    <motion.div initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}>
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src={product.imageUrl}
        alt={product.name}
        className="relative z-20 aspect-video w-full object-cover"
      />
      <CardHeader>
         <CardAction>
          <Badge variant="secondary" className="capitalize">{product.categoryTitle}</Badge>
        </CardAction>
        <CardTitle>{product.name}</CardTitle>
       
          <span>{formattedPrice}</span>
   
      </CardHeader>
      <CardFooter>
        <Button className="w-full" onClick={() => addToCart({ ...product, quantity: 1 })}>
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
    </motion.div>
  )
}
