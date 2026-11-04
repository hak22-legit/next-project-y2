import { ProductCardComponent } from "@/components/products/ProductCardComponent";
import ProductCardListComponent from "@/components/products/ProductCardListComponent";
import ProductCardListUseHookComponent from "@/components/products/ProductCardListUseHookComponent";
import { Suspense } from "react";

const getAllProducts = () =>
  fetch(`${process.env.DUMMY_BASE_URL}/products`)
.then(data => data.json())
.then(products => products.products)
.catch(error => error)

export default function ProductPage() {

const productList = getAllProducts();

  return (
    <Suspense fallback={<h1 className="text-5xl text-center font-semibold text-primary animate-pulse">Loading ...</h1>}>
      <ProductCardListUseHookComponent product={productList}/>
    </Suspense>
  );
}
