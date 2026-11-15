import { NextRequest, NextResponse } from "next/server";

export async function GET(
    request: NextRequest,
) {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get('category')

const response = await fetch(`${process.env.DUMMY_BASE_URL}/products/category/${category}`);

const product = await response.json();

return NextResponse.json(product.products);

}