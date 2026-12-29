"use client";

import { useState } from "react";
import Button from "./Button";

interface PriceStockFormProps {
  price: number;
  stock: number;
  onUpdate: (price: number, stock: number) => void;
  errors: string[];
}

export default function PriceStockForm({ price, stock, onUpdate, errors }: PriceStockFormProps) {
  const [newPrice, setNewPrice] = useState<string>(String(price));
  const [newStock, setNewStock] = useState<string>(String(stock));

  return (
    <div className="my-3 flex flex-wrap items-end gap-2">
      <label className="flex flex-col">
        Price
        <input className={`input ${errors.some((e) => e.includes("price")) ? "border-red-500 dark:border-red-500" : ""}`} type="number" step="0.01" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} />
      </label>
      <label className="flex flex-col">
        Stock
        <input className={`input ${errors.some((e) => e.includes("stock")) ? "border-red-500 dark:border-red-500" : ""}`} type="number" value={newStock} onChange={(e) => setNewStock(e.target.value)} />
      </label>
      <Button onClick={() => onUpdate(Number(newPrice), Number(newStock))}>Update</Button>
    </div>
  );
}
