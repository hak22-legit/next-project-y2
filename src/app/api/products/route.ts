import { NextResponse } from "next/server";

export async function GET() {
  try {
    const baseUrl = process.env.DUMMY_BASE_URL;

    if (!baseUrl) {
      console.error("DUMMY_BASE_URL is not configured");
      return NextResponse.json(
        { error: "Product service is not configured" },
        { status: 500 },
      );
    }

    const response = await fetch(`${baseUrl}/products`);

    if (!response.ok) {
      console.error(`Product service returned ${response.status}`);
      return NextResponse.json(
        { error: "Failed to fetch products" },
        { status: 502 },
      );
    }

    return NextResponse.json(await response.json());
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 502 },
    );
  }
}
