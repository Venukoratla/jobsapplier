import { connectDB } from "./mongodb";
import JobLinkModel from "@/models/JobLink";
import { JobLink } from "./types";

export async function getLinks(): Promise<JobLink[]> {
  await connectDB();
  const docs = await JobLinkModel.find().sort({ createdAt: -1 }).lean();
  return docs.map((doc) => ({
    _id: doc._id.toString(),
    companyName: doc.companyName,
    url: doc.url,
    logoUrl: doc.logoUrl,
    createdAt: doc.createdAt.toISOString(),
  }));
}

export async function addLink(data: {
  companyName: string;
  url: string;
  logoUrl: string;
}): Promise<JobLink> {
  await connectDB();
  const doc = await JobLinkModel.create(data);
  return {
    _id: doc._id.toString(),
    companyName: doc.companyName,
    url: doc.url,
    logoUrl: doc.logoUrl,
    createdAt: doc.createdAt.toISOString(),
  };
}

export async function deleteLink(id: string): Promise<boolean> {
  await connectDB();
  const result = await JobLinkModel.findByIdAndDelete(id);
  return !!result;
}
