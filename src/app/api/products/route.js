import { getCollection } from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const collection = await getCollection("products");
    const products = await collection.find({}).toArray();
    return NextResponse.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { name, description, price, image } = await req.json();

    if (!name || !description || !price || !image) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const collection = await getCollection("products");

    const newProduct = {
      name,
      description,
      price: Number(price),
      image,
      createdAt: new Date(),
    };

    const result = await collection.insertOne(newProduct);

    return NextResponse.json({ success: true, productId: result.insertedId });
  } catch (error) {
    console.error("Error adding product:", error);
    return NextResponse.json({ error: "Failed to add product" }, { status: 500 });
  }
}
