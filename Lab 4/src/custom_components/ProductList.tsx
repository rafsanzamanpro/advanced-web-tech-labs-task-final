"use client";

import axios from "axios";
import { useState } from "react";
import { API_URL, getErrors } from "@/lib/api";
import { Product } from "@/types/product";
import ErrorBox from "./ErrorBox";
import ProductCard from "./ProductCard";

interface ProductListProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

export default function ProductList({ products, setProducts }: ProductListProps) {
  const [errors, setErrors] = useState<string[]>([]);

  async function toggleProduct(id: number) {
    try {
      await axios.patch(`${API_URL}/products/${id}/toggle`);
      setProducts((list) => list.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p)));
      setErrors([]);
    } catch (error) {
      setErrors(getErrors(error));
    }
  }

  async function deleteProduct(id: number) {
    if (!window.confirm("Delete this product?")) return;

    try {
      await axios.delete(`${API_URL}/products/${id}`);
      setProducts((list) => list.filter((p) => p.id !== id));
      setErrors([]);
    } catch (error) {
      setErrors(getErrors(error));
    }
  }

  return (
    <>
      <ErrorBox errors={errors} />
      {products.length === 0 ? (
        <p>No products yet</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onToggle={toggleProduct} onDelete={deleteProduct} />
          ))}
        </div>
      )}
    </>
  );
}
