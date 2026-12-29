import Link from "next/link";

export default function Rendering() {
  return (
    <>
      <h1 className="text-2xl font-bold">Rendering</h1>
      <div className="mt-3 flex gap-4">
        <Link href="/rendering/csr" className="link">CSR</Link>
        <Link href="/rendering/ssr" className="link">SSR</Link>
        <Link href="/rendering/ssg" className="link">SSG</Link>
      </div>
    </>
  );
}
