import fs from "fs";
import path from "path";
import { JobLink } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "links.json");

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }
}

export function getLinks(): JobLink[] {
  ensureDataFile();
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
}

export function addLink(link: JobLink): JobLink {
  const links = getLinks();
  links.push(link);
  fs.writeFileSync(DATA_FILE, JSON.stringify(links, null, 2));
  return link;
}

export function deleteLink(id: string): boolean {
  const links = getLinks();
  const filtered = links.filter((link) => link.id !== id);
  if (filtered.length === links.length) return false;
  fs.writeFileSync(DATA_FILE, JSON.stringify(filtered, null, 2));
  return true;
}
