import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getLinks, addLink } from "@/lib/storage";

export async function GET() {
  try {
    const links = await getLinks();
    return NextResponse.json(links);
  } catch (err) {
    console.error("GET /api/links error:", err);
    return NextResponse.json(
      { error: "Failed to fetch links" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { companyName, url, logoUrl } = body;

    if (!companyName || !url) {
      return NextResponse.json(
        { error: "Company name and URL are required" },
        { status: 400 }
      );
    }

    const newLink = await addLink({
      id: uuidv4(),
      companyName,
      url,
      logoUrl: logoUrl || "",
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(newLink, { status: 201 });
  } catch (err) {
    console.error("POST /api/links error:", err);
    return NextResponse.json(
      { error: "Failed to add link" },
      { status: 500 }
    );
  }
}
