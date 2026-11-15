import ProductDetailDisplayComponent from "@/components/products/detail/ProductDetailDisplayComponent";
import RecommendationCategories from "@/components/products/RecommendationCategory";



const getSingleProduct = (proId: number) =>
  fetch(`${process.env.DUMMY_BASE_URL}/products/${proId}`)
  .then(data => data.json())
  .then(product => product)
  .catch(error => error)

export default async function ProductDetailPage({
  params,
  searchParams
}:{
  params: Promise<{ productId: number }>,
  searchParams: Promise<{ [key: string]: string | string[] | undefined}>
}) {

const {productId} = await params

const singleProduct = getSingleProduct(productId);

const {category} = await searchParams;

  return (
<section>
<ProductDetailDisplayComponent product={singleProduct}/>

<h1>Recommendation Products</h1>
<RecommendationCategories/>

</section>    
  )
}
