"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import SkeletonCards from "@/custom_components/SkeletonCards";
import ErrorBox from "@/custom_components/ErrorBox";
import ProductList from "@/custom_components/ProductList";
import { API_URL, getErrors, newestFirst, unwrap } from "@/lib/api";
import { Product } from "@/types/product";

export default function CategoryPage() {
  const params = useParams<{ category: string }>();
  const category: string = decodeURIComponent(params.category);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await axios.get(`${API_URL}/products/category/${encodeURIComponent(category)}`);
        setProducts(newestFirst(unwrap<Product[]>(res.data)));
      } catch (error) {
        setErrors(getErrors(error));
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [category]);

  return (
    <>
      <h1 className="mb-2 text-2xl font-bold">Category: {category}</h1>
      <Link href="/products" className="link">Back to products</Link>
      <ErrorBox errors={errors} />
      {loading ? <SkeletonCards /> : errors.length === 0 && <ProductList products={products} setProducts={setProducts} />}
    </>
  );
}
