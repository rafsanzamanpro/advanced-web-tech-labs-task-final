"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import ErrorBox from "@/custom_components/ErrorBox";
import { API_URL, getErrors, unwrap } from "@/lib/api";
import { Product } from "@/types/product";

export default function CsrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [time, setTime] = useState<string>("");
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await axios.get(`${API_URL}/products`);
        setProducts(unwrap<Product[]>(res.data));
        setTime(new Date().toLocaleTimeString());
      } catch (error) {
        setErrors(getErrors(error));
      }
    }
    loadProducts();
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold">CSR</h1>
      <ErrorBox errors={errors} />
      {!time && errors.length === 0 && <p>Loading...</p>}
      {time && <p>Browser got the data at: {time}</p>}
      <ul className="list-disc pl-5">
        {products.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </>
  );
}
