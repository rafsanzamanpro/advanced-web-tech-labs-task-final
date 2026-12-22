import Link from "next/link";
import products from "@/data/products";

export default function Home() {
  const totalProducts = products.length;
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  return (
    <main className="pageShell">
      <h1 className="pageTitle">Product Inventory Dashboard</h1>
      <p className="pageIntro">A clear overview of your products and stock.</p>
      <Link className="backLink" href="/products">Browse all products →</Link>
      <section className="statsGrid" aria-label="Inventory summary">
        <article className="statBox"><span className="statLabel">Total products</span><strong className="statValue">{totalProducts}</strong></article>
        <article className="statBox"><span className="statLabel">Active products</span><strong className="statValue">{activeProducts}</strong></article>
        <article className="statBox"><span className="statLabel">Total stock</span><strong className="statValue">{totalStock}</strong></article>
      </section>
    </main>
  );
}
