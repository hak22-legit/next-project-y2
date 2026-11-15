"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProductCardComponent } from "./ProductCardComponent";

export default function ProductCardListComponent() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(`/api/products`);
      const data = await response.json();
      setProducts(data.products);
    }
    fetchData();
  }, []);

  return (
    <section className="container mx-auto grid grid-cols-1 gap-8 p-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products?.map(({ id, images, title, description, price, category }) => (
        <Link key={id} href={`/products/${id}?category=${category}`}>
          <ProductCardComponent
            images={images}
            title={title}
            description={description}
            price={price}
          />
        </Link>
      ))}
    </section>
  );
} 