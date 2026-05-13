import { JobLink } from "./types";

const isNetlify = !!process.env.NETLIFY;

// ── Netlify Blobs storage ──
async function getLinksFromBlobs(): Promise<JobLink[]> {
  const { getStore } = await import("@netlify/blobs");
  const store = getStore({ name: "job-links", consistency: "strong" });
  const data = await store.get("links", { type: "text" });
  if (!data) return [];
  return JSON.parse(data) as JobLink[];
}

async function saveLinksToBlobs(links: JobLink[]): Promise<void> {
  const { getStore } = await import("@netlify/blobs");
  const store = getStore({ name: "job-links", consistency: "strong" });
  await store.set("links", JSON.stringify(links));
}

// ── Local JSON file storage ──
async function getLinksFromFile(): Promise<JobLink[]> {
  const fs = await import("fs");
  const path = await import("path");
  const filePath = path.join(process.cwd(), "data", "links.json");

  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]");
  }

  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

async function saveLinksToFile(links: JobLink[]): Promise<void> {
  const fs = await import("fs");
  const path = await import("path");
  const filePath = path.join(process.cwd(), "data", "links.json");
  fs.writeFileSync(filePath, JSON.stringify(links, null, 2));
}

// ── Public API ──
export async function getLinks(): Promise<JobLink[]> {
  if (isNetlify) {
    return getLinksFromBlobs();
  }
  return getLinksFromFile();
}

export async function addLink(link: JobLink): Promise<JobLink> {
  const links = await getLinks();
  links.push(link);
  if (isNetlify) {
    await saveLinksToBlobs(links);
  } else {
    await saveLinksToFile(links);
  }
  return link;
}

export async function deleteLink(id: string): Promise<boolean> {
  const links = await getLinks();
  const filtered = links.filter((l) => l.id !== id);
  if (filtered.length === links.length) return false;
  if (isNetlify) {
    await saveLinksToBlobs(filtered);
  } else {
    await saveLinksToFile(filtered);
  }
  return true;
}
