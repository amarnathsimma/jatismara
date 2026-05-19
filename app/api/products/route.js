import { NextResponse } from "next/server";

import dbConnect from "@/lib/mongodb";

import Product from "@/models/Product";


// GET PRODUCTS
export async function GET() {
  try {
    await dbConnect();

    const products = await Product.find();

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// ADD PRODUCT
export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();

    const product = await Product.create(body);

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}