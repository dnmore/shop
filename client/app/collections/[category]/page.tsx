import type { Metadata } from "next"
import { ProductCard } from "@/components/products/product-card"
import { getProductsPerCategory } from "@/lib/data"
import { FilterDrawer } from "@/components/filter/filter-drawer"


export const metadata: Metadata = {
  title: "Category",
}

export default async function Page(props: {
  params: Promise<{ category: string }>
}) {
  const { category } = await props.params
  const data = await getProductsPerCategory(category)

  return (
    <div className="flex flex-col gap-5 px-5 py-10 lg:px-10">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl capitalize sm:text-3xl">{category}</h2>
        <FilterDrawer />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {data.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
