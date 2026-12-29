import Link from "next/link";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Price: {product.price} Taka</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description ?? "No description"}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      <Link href={`/products/${product.id}`} className="underline">View details</Link>
    </div>
  );
}
