import Link from "next/link";
import { Product } from "@/types/product";
import Button from "./Button";
import StatusPills from "./StatusPills";

interface ProductCardProps {
  product: Product;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
  return (
    <div className={`rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 ${product.isActive ? "" : "opacity-60"}`}>
      <h2 className="text-lg font-bold text-brand dark:text-teal-300">{product.name}</h2>
      <StatusPills isActive={product.isActive} stock={product.stock} />
      <p>Category: {product.category}</p>
      <p>Price: {Number(product.price).toFixed(2)} Taka</p>
      <p>Stock: {product.stock}</p>
      <p className="text-gray-600 dark:text-gray-300">{product.description ?? "No description"}</p>
      <Link href={`/products/${product.id}`} className="link">View details</Link>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => onToggle(product.id)}>Toggle Active</Button>
        <Button variant="danger" onClick={() => onDelete(product.id)}>Delete</Button>
      </div>
    </div>
  );
}
