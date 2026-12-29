import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";

export default function Products() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Products</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
