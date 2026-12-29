"use client";

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ErrorBox from "@/custom_components/ErrorBox";
import ProductForm, { FormValues } from "@/custom_components/ProductForm";
import { API_URL, getErrors, unwrap } from "@/lib/api";
import { Product } from "@/types/product";

export default function EditProduct() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [values, setValues] = useState<FormValues | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProduct() {
      setValues(null);
      setErrors([]);
      try {
        const res = await axios.get(`${API_URL}/products/${id}`);
        const p = unwrap<Product>(res.data);
        setValues({ name: p.name, description: p.description ?? "", price: String(Number(p.price)), stock: String(p.stock), category: p.category, isActive: p.isActive });
      } catch (error) {
        setErrors(getErrors(error));
      }
    }
    loadProduct();
  }, [id]);

  async function replaceProduct(form: FormValues) {
    try {
      // PUT sends every editable field
      await axios.put(`${API_URL}/products/${id}`, {
        name: form.name,
        description: form.description,
        price: form.price === "" ? undefined : Number(form.price),
        stock: form.stock === "" ? undefined : Number(form.stock),
        category: form.category,
        isActive: form.isActive,
      });
      router.push(`/products/${id}`);
    } catch (error) {
      setErrors(getErrors(error));
    }
  }

  return (
    <>
      <h1 className="mb-2 text-2xl font-bold">Edit Product</h1>
      <ErrorBox errors={errors} />
      {values ? <ProductForm initialValues={values} onSubmit={replaceProduct} /> : errors.length === 0 && <p>Loading...</p>}
    </>
  );
}
