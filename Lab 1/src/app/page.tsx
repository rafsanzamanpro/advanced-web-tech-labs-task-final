import { products } from "@/data/products";

export default function Home() {
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock: number = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <>
      <h1 className="text-2xl font-bold">Product Inventory</h1>
      <p>Track your products in one place.</p>
      <p>Total products: {products.length}</p>
      <p>Active products: {activeProducts}</p>
      <p>Total stock: {totalStock}</p>
    </>
  );
}
