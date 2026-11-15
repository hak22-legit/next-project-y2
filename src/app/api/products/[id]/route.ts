import { NextRequest, NextResponse } from "next/server";

export async function GET(
    request: NextRequest,
{
    params,
}:{
    params: Promise<{id:string}>
}) {
    const {id} = await params;

const response = await fetch(`${process.env.DUMMY_BASE_URL}/products/${id}`);

const product = await response.json();

return NextResponse.json(product);

}