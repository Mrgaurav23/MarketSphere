import { NextResponse } from "next/server";
import { products } from "../store";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const productId = Number(id);

  const index = products.findIndex(p => p.id === productId);

  if (index === -1) {
    return NextResponse.json(
      { success: false, message: "Product not found." },
      { status: 404 }
    );
  }

  products.splice(index, 1);

  return NextResponse.json({
    success: true,
    message: "Product deleted successfully."
  });
}
