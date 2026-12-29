import Link from "next/link";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Price: {Number(product.price).toFixed(2)} Taka</p>
      <p>Stock: {product.stock}</p>
      <p>{product.description ?? "No description"}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      <Link href={`/products/${product.id}`} className="underline">View details</Link>
      <div className="mt-2 flex gap-2">
        <button className="border px-2" onClick={() => onToggle(product.id)}>Toggle Active</button>
        <button className="border px-2 text-red-600" onClick={() => onDelete(product.id)}>Delete</button>
      </div>
    </div>
  );
}
