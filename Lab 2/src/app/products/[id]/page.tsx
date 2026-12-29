"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import ErrorBox from "@/custom_components/ErrorBox";
import PriceStockForm from "@/custom_components/PriceStockForm";
import { API_URL, getErrors, unwrap } from "@/lib/api";
import { Product } from "@/types/product";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errors, setErrors] = useState<string[]>([]);

  const loadProduct = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/products/${id}`);
      setProduct(unwrap<Product>(res.data));
      setErrors([]);
    } catch (error) {
      setProduct(null);
      const messages = getErrors(error);
      const missing = axios.isAxiosError(error) && error.response?.status === 404;
      setErrors(missing ? ["Product not found", ...messages] : messages);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    async function start() {
      setLoading(true);
      setProduct(null);
      setErrors([]);
      await loadProduct();
    }
    start();
  }, [loadProduct]);

  async function updatePriceStock(price: number, stock: number) {
    try {
      await axios.patch(`${API_URL}/products/${id}`, { price, stock });
      setErrors([]);
      await loadProduct();
    } catch (error) {
      setErrors(getErrors(error));
    }
  }

  async function toggleProduct() {
    try {
      await axios.patch(`${API_URL}/products/${id}/toggle`);
      setErrors([]);
      await loadProduct();
    } catch (error) {
      setErrors(getErrors(error));
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <ErrorBox errors={errors} />
      {product && (
        <>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p>ID: {product.id}</p>
          <p>Description: {product.description ?? "No description"}</p>
          <p>Price: {Number(product.price).toFixed(2)} Taka</p>
          <p>Stock: {product.stock}</p>
          <p>Category: {product.category}</p>
          <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
          <p>Created: {product.createdAt}</p>
          <p>Updated: {product.updatedAt}</p>
          <PriceStockForm key={product.updatedAt} price={Number(product.price)} stock={product.stock} onUpdate={updatePriceStock} />
          <button className="mr-3 border px-2" onClick={toggleProduct}>Toggle Active</button>
          <Link href={`/products/${id}/edit`} className="mr-3 underline">Edit</Link>
        </>
      )}
      <Link href="/products" className="underline">Back to products</Link>
    </>
  );
}
