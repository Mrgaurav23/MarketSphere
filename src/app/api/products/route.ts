import { NextResponse } from "next/server";

let products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 2499, old: 3999, rating: 4.8, seller: "TechZone", image: "🎧", stock: 25 },
  { id: 2, name: "Smart Watch Pro", category: "Electronics", price: 3299, old: 4999, rating: 4.6, seller: "Gadget Hub", image: "⌚", stock: 18 },
  { id: 3, name: "Running Shoes", category: "Fashion", price: 1899, old: 2999, rating: 4.5, seller: "Urban Wear", image: "👟", stock: 30 },
  { id: 4, name: "Premium Backpack", category: "Fashion", price: 1299, old: 1999, rating: 4.7, seller: "Style Store", image: "🎒", stock: 15 },
];

export async function GET() {
  return NextResponse.json({ success: true, products });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const price = Number(body.price);
    const stock = Number(body.stock);

    if (!body.name?.trim() || !body.category?.trim() ||
        !Number.isFinite(price) || price <= 0 ||
        !Number.isInteger(stock) || stock < 0) {
      return NextResponse.json(
        { success: false, message: "Enter valid product details." },
        { status: 400 }
      );
    }

    const product = {
      id: Date.now(),
      name: body.name.trim(),
      category: body.category,
      price,
      old: price,
      rating: 5,
      seller: body.seller?.trim() || "MarketSphere Seller",
      image: body.image || "📦",
      stock,
    };

    products.push(product);

    return NextResponse.json(
      { success: true, message: "Product created.", product },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request." },
      { status: 400 }
    );
  }
}
