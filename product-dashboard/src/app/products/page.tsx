import ProductCard from "@/custom_components/ProductCard";
import products from "@/data/products";

export default function ProductsPage() {
  return (
    <main className="pageShell">
      <h1 className="pageTitle">Products</h1>
      <p className="pageIntro">Browse the products currently in your inventory.</p>
      <section className="productGrid" aria-label="Products">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </section>
    </main>
  );
}
