import Link from "next/link";
import { notFound } from "next/navigation";
import products from "@/data/products";

type ProductDetailsProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductDetailsPage({ params }: ProductDetailsProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();

  const fields = [
    ["ID", product.id], ["Name", product.name], ["Description", product.description ?? "No description"],
    ["Price", `${product.price.toFixed(2)} taka`], ["Stock", String(product.stock)], ["Category", product.category],
    ["Status", product.isActive ? "Active" : "Inactive"], ["Created", product.createdAt], ["Updated", product.updatedAt],
  ];

  return (
    <main className="pageShell">
      <Link className="backLink" href="/products">← Back to products</Link>
      <h1 className="pageTitle">{product.name}</h1>
      <p className="pageIntro">Product details</p>
      <dl className="fieldList">{fields.map(([label, value]) => <div className="fieldItem" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </main>
  );
}
