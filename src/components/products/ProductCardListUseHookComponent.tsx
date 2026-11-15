"use client";

import React, { use } from "react";
import Link from "next/link"; // កែពី 'lucide-react' មក 'next/link'
import { ProductCardComponent, ProductResponse } from "./ProductCardComponent";

export default function ProductCardListUseHookComponent({
  product,
}: {
  product: Promise<ProductResponse[]>;
}) {
  const products = use(product);


  return (
    <section className="container mx-auto grid grid-cols-1 gap-8 p-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((item) => (
        <Link 
        key={item.id} 
        href={`/products/${item.id}`}>
          <ProductCardComponent
            images={item.thumbnail || item.images?.[0]}
            title={item.title}
            description={item.description}
            price={item.price}
          />
        </Link>   
      ))}
    </section>
  );
}