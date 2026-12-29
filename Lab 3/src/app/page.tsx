"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import ErrorBox from "@/custom_components/ErrorBox";
import { API_URL, getErrors, unwrap } from "@/lib/api";
import { Product } from "@/types/product";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await axios.get(`${API_URL}/products`);
        setProducts(unwrap<Product[]>(res.data));
      } catch (error) {
        setErrors(getErrors(error));
      }
    }
    loadProducts();
  }, []);

  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock: number = products.reduce((sum, p) => sum + Number(p.stock), 0);

  return (
    <>
      <h1 className="text-3xl font-bold text-blue-600 sm:text-4xl dark:text-blue-400">Product Inventory</h1>
      <p>Track your products in one place.</p>
      <ErrorBox errors={errors} />
      <p>Total products: {products.length}</p>
      <p>Active products: {activeProducts}</p>
      <p>Total stock: {totalStock}</p>
    </>
  );
}
