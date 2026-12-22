import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = { product: Product };

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <span className={styles.category}>{product.category}</span>
        <span className={product.isActive ? styles.active : styles.inactive}>
          {product.isActive ? "Active" : "Inactive"}
        </span>
      </div>
      <h2 className={styles.name}>{product.name}</h2>
      <p className={styles.description}>{product.description ?? "No description"}</p>
      <dl className={styles.details}>
        <div><dt>Price</dt><dd>{product.price.toFixed(2)} taka</dd></div>
        <div><dt>Stock</dt><dd>{product.stock}</dd></div>
      </dl>
      <Link className={styles.link} href={`/products/${product.id}`}>View details →</Link>
    </article>
  );
}
