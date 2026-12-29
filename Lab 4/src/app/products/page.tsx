"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/custom_components/Button";
import SkeletonCards from "@/custom_components/SkeletonCards";
import ErrorBox from "@/custom_components/ErrorBox";
import ProductList from "@/custom_components/ProductList";
import { API_URL, getErrors, newestFirst, unwrap } from "@/lib/api";
import { Product } from "@/types/product";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [keyword, setKeyword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await axios.get(`${API_URL}/products`);
        const list = unwrap<Product[]>(res.data);
        setProducts(newestFirst(list));
        setCategories([...new Set(list.map((p) => p.category))]);
      } catch (error) {
        setErrors(getErrors(error));
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  async function searchProducts() {
    setLoading(true);
    setErrors([]);
    try {
      const text = keyword.trim();
      const url = text ? `${API_URL}/products/search` : `${API_URL}/products`;
      const res = await axios.get(url, { params: text ? { keyword: text } : {} });
      setProducts(newestFirst(unwrap<Product[]>(res.data)));
    } catch (error) {
      setErrors(getErrors(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h1 className="mb-2 text-2xl font-bold">Products</h1>
      <Link href="/products/new" className="link">Add Product</Link>
      <div className="my-3 flex gap-2">
        <input className="input" aria-label="Search products" placeholder="Search products" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        <Button onClick={searchProducts} disabled={loading}>Search</Button>
      </div>
      <div className="mb-3 flex flex-wrap gap-3">
        {categories.map((category) => (
          <Link key={category} href={`/products/category/${encodeURIComponent(category)}`} className="link">
            {category}
          </Link>
        ))}
      </div>
      <ErrorBox errors={errors} />
      {loading ? <SkeletonCards /> : errors.length === 0 && <ProductList products={products} setProducts={setProducts} />}
    </>
  );
}
