"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ErrorBox from "@/custom_components/ErrorBox";
import ProductForm, { FormValues } from "@/custom_components/ProductForm";
import { API_URL, getErrors, ProductInput } from "@/lib/api";

const emptyValues: FormValues = { name: "", description: "", price: "", stock: "", category: "", isActive: true };

export default function NewProduct() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);

  async function createProduct(values: FormValues) {
    const data: ProductInput = { name: values.name, category: values.category, isActive: values.isActive };
    if (values.description) data.description = values.description;
    if (values.price !== "") data.price = Number(values.price);
    if (values.stock !== "") data.stock = Number(values.stock);

    try {
      await axios.post(`${API_URL}/products`, data);
      router.push("/products");
    } catch (error) {
      setErrors(getErrors(error));
    }
  }

  return (
    <>
      <h1 className="mb-2 text-2xl font-bold">Add Product</h1>
      <ErrorBox errors={errors} />
      <ProductForm errors={errors} initialValues={emptyValues} onSubmit={createProduct} />
    </>
  );
}
