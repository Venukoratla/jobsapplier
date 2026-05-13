import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { getStore } = await import("@netlify/blobs");
    const store = getStore({ name: "job-images", consistency: "strong" });

    const { id } = params;
    const blob = await store.getWithMetadata(id, { type: "arrayBuffer" });

    if (!blob || !blob.data) {
      return NextResponse.json({ error: "Image not found" }, { status: 404 });
    }

    const contentType =
      (blob.metadata as { contentType?: string })?.contentType ||
      "image/png";

    return new NextResponse(blob.data, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("GET /api/images/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to serve image" },
      { status: 500 }
    );
  }
}
