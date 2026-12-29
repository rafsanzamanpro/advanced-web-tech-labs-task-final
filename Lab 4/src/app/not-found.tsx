import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link href="/products" className="link">Back to products</Link>
    </>
  );
}
