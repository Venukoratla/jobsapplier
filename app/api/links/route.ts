import { NextRequest, NextResponse } from "next/server";
import { getLinks, addLink } from "@/lib/storage";

export async function GET() {
  try {
    const links = await getLinks();
    return NextResponse.json(links);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("GET /api/links error:", message);
    return NextResponse.json(
      { error: "Failed to fetch links", details: message },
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
      companyName,
      url,
      logoUrl: logoUrl || "",
    });

    return NextResponse.json(newLink, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("POST /api/links error:", message);
    return NextResponse.json(
      { error: "Failed to add link", details: message },
      { status: 500 }
    );
  }
}
