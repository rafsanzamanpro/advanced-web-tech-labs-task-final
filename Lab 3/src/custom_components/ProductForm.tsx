"use client";

import { useState } from "react";
import Button from "./Button";

export type FormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};

interface ProductFormProps {
  initialValues: FormValues;
  onSubmit: (values: FormValues) => void;
  errors: string[];
}

const fields = ["name", "description", "price", "stock", "category"] as const;

export default function ProductForm({ initialValues, onSubmit, errors }: ProductFormProps) {
  const [values, setValues] = useState<FormValues>(initialValues);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(values);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-md flex-col gap-2">
      {fields.map((field) => (
        <label key={field} className="flex flex-col capitalize">
          {field}
          <input
            className={`input ${errors.some((e) => e.toLowerCase().includes(field)) ? "border-red-500 dark:border-red-500" : ""}`}
            type={field === "price" || field === "stock" ? "number" : "text"}
            step={field === "price" ? "0.01" : field === "stock" ? "1" : undefined}
            value={values[field]}
            onChange={(e) => setValues({ ...values, [field]: e.target.value })}
          />
        </label>
      ))}
      <label>
        <input type="checkbox" checked={values.isActive} onChange={(e) => setValues({ ...values, isActive: e.target.checked })} /> Active
      </label>
      <Button type="submit">Save</Button>
    </form>
  );
}
