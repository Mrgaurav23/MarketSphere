import { NextResponse } from "next/server";

const orders: {
  id: string;
  customer: string;
  items: unknown[];
  total: number;
  status: string;
  createdAt: string;
}[] = [];

export async function GET() {
  return NextResponse.json({
    success: true,
    count: orders.length,
    orders,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { success: false, message: "Order items are required." },
        { status: 400 }
      );
    }

    const total = Number(body.total);

    if (!Number.isFinite(total) || total <= 0) {
      return NextResponse.json(
        { success: false, message: "Invalid order total." },
        { status: 400 }
      );
    }

    const order = {
      id: `ORD-${Date.now()}`,
      customer: body.customer || "Demo Customer",
      items: body.items,
      total,
      status: "PLACED",
      createdAt: new Date().toISOString(),
    };

    orders.push(order);

    return NextResponse.json({
      success: true,
      message: "Order placed successfully.",
      order,
    }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }
}
