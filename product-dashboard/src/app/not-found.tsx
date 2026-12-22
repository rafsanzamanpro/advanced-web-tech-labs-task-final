import Link from "next/link";

export default function NotFound() {
  return (
    <main className="pageShell">
      <h1 className="pageTitle">Product not found</h1>
      <p className="pageIntro">We couldn’t find a product with that ID.</p>
      <Link className="backLink" href="/products">← Back to products</Link>
    </main>
  );
}
