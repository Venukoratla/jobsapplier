import { NextRequest, NextResponse } from "next/server";
import { deleteLink } from "@/lib/storage";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const deleted = await deleteLink(id);

    if (!deleted) {
      return NextResponse.json({ error: "Link not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Link deleted" });
  } catch (err) {
    console.error("DELETE /api/links/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete link" },
      { status: 500 }
    );
  }
}
