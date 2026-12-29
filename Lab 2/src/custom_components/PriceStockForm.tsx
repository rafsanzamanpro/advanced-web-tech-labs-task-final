"use client";

import { useState } from "react";

interface PriceStockFormProps {
  price: number;
  stock: number;
  onUpdate: (price: number, stock: number) => void;
}

export default function PriceStockForm({ price, stock, onUpdate }: PriceStockFormProps) {
  const [newPrice, setNewPrice] = useState<string>(String(price));
  const [newStock, setNewStock] = useState<string>(String(stock));

  return (
    <div className="my-3 flex flex-wrap items-end gap-2">
      <label className="flex flex-col">
        Price
        <input className="border p-1" type="number" step="0.01" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} />
      </label>
      <label className="flex flex-col">
        Stock
        <input className="border p-1" type="number" value={newStock} onChange={(e) => setNewStock(e.target.value)} />
      </label>
      <button className="border px-3 py-1" onClick={() => onUpdate(Number(newPrice), Number(newStock))}>Update</button>
    </div>
  );
}
