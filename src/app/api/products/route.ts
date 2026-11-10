import { ArrowUpWideNarrow } from "lucide-react";
import { NextRequest, NextResponse } from "next/server";


export async function GET() {

const response = await fetch(`${process.env.DUMMY_BASE_URL}/products`);

const product = await response.json();

return NextResponse.json(product);


}