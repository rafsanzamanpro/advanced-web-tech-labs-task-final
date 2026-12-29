import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

type RouteContext = { params: Promise<{ path: string[] }> };

async function forwardRequest(request: NextRequest, context: RouteContext) {
  const { path } = await context.params;
  const url = `http://localhost:4000/${path.map(encodeURIComponent).join("/")}`;

  try {
    const data = request.method === "POST" || request.method === "PUT" || request.method === "PATCH"
      ? await request.json().catch(() => undefined)
      : undefined;
    const response = await axios.request({
      url,
      method: request.method,
      params: Object.fromEntries(request.nextUrl.searchParams),
      data,
    });
    return NextResponse.json(response.data, { status: response.status });
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(error.response.data, { status: error.response.status });
    }
    return NextResponse.json({ message: "Product API is unavailable" }, { status: 502 });
  }
}

export const GET = forwardRequest;
export const POST = forwardRequest;
export const PATCH = forwardRequest;
export const PUT = forwardRequest;
export const DELETE = forwardRequest;
