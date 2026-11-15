'use client'

import { use } from "react"
import { ProductResponse } from "../ProductCardComponent"
import { ProductCardDetailComponent } from "./ProductCardDetailComponent"

export default function ProductDetailDisplayComponent({
  product,
}: {
  product: Promise<ProductResponse>
}) {
  const { id, images, category, title, description, price } = use(product)

  return (
    <ProductCardDetailComponent
      num={id}
      images={images}
      category={category}
      title={title}
      description={description}
      price={price}
    />
  )
}