import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

const isNetlify = !!process.env.NETLIFY;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/svg+xml",
      "image/gif",
    ];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Only JPEG, PNG, WebP, SVG, and GIF are allowed." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const ext = file.name.split(".").pop() || "png";
    const fileId = `${uuidv4()}.${ext}`;

    if (isNetlify) {
      // Store in Netlify Blobs
      const { getStore } = await import("@netlify/blobs");
      const store = getStore({ name: "job-images", consistency: "strong" });
      await store.set(fileId, bytes, {
        metadata: { contentType: file.type },
      });
      return NextResponse.json({ url: `/api/images/${fileId}` });
    } else {
      // Store locally in /public/uploads
      const { writeFile } = await import("fs/promises");
      const path = await import("path");
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      await writeFile(path.join(uploadDir, fileId), buffer);
      return NextResponse.json({ url: `/uploads/${fileId}` });
    }
  } catch (err) {
    console.error("POST /api/upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload file" },
      { status: 500 }
    );
  }
}
