import { Product } from "@/types/product";

const date: string = "2026-01-01T00:00:00.000Z";

function make(id: number, name: string, category: string, price: number, stock: number, description: string | null, isActive: boolean = true): Product {
  return { id, name, category, price, stock, description, isActive, createdAt: date, updatedAt: date };
}

export const products: Product[] = [
  make(1, "iPhone 15", "Electronics", 999.99, 25, "Apple smartphone"),
  make(2, "Laptop", "Electronics", 850, 8, "14 inch laptop"),
  make(3, "Office Chair", "Furniture", 120, 15, "Comfortable chair"),
  make(4, "Study Table", "Furniture", 95, 5, null),
  make(5, "Notebook", "Stationery", 2.5, 200, "200 pages"),
  make(6, "Gel Pen", "Stationery", 0.5, 500, "Blue ink", false),
];
