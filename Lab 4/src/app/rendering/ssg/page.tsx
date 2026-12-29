import axios from "axios";
import ErrorBox from "@/custom_components/ErrorBox";
import RenderInfo from "@/custom_components/RenderInfo";
import { API_URL, getErrors, unwrap } from "@/lib/api";
import { Product } from "@/types/product";

export const dynamic = "force-static";

export default async function SsgPage() {
  let products: Product[] = [];
  let errors: string[] = [];

  try {
    const res = await axios.get(`${API_URL}/products`);
    products = unwrap<Product[]>(res.data);
  } catch (error) {
    errors = getErrors(error);
  }

  return (
    <>
      <h1 className="text-2xl font-bold">SSG</h1>
      <RenderInfo label="Page rendered at" />
      <ErrorBox errors={errors} />
      <ul className="list-disc pl-5">
        {products.map((p) => (
          <li key={p.id}>{p.name}</li>
        ))}
      </ul>
    </>
  );
}
