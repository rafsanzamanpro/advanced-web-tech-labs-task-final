import axios from "axios";
import { Product } from "@/types/product";

export const API_URL: string = typeof window === "undefined"
  ? "http://localhost:4000"
  : "/api/inventory";

export type ProductInput = {
  name: string;
  description?: string;
  price?: number;
  stock?: number;
  category: string;
  isActive: boolean;
};

// backend may return the data directly or inside { data: ... }
export function unwrap<T>(body: unknown): T {
  const wrapped = body as { data?: T };
  return wrapped?.data !== undefined ? wrapped.data : (body as T);
}

export function getErrors(error: unknown): string[] {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) return message;
    if (message) return [message];
    return [error.message];
  }
  return ["Something went wrong"];
}

export function newestFirst(list: Product[]): Product[] {
  return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id);
}
