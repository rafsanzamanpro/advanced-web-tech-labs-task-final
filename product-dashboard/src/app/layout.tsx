import type { Metadata } from "next";
import Navbar from "@/custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Dashboard | Inventory",
  description: "A simple product inventory dashboard built with Next.js.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar />{children}</body></html>;
}
