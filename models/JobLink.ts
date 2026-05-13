import mongoose, { Schema, Document } from "mongoose";

export interface IJobLink extends Document {
  companyName: string;
  url: string;
  logoUrl: string;
  createdAt: Date;
}

const JobLinkSchema = new Schema<IJobLink>(
  {
    companyName: { type: String, required: true },
    url: { type: String, required: true },
    logoUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.JobLink ||
  mongoose.model<IJobLink>("JobLink", JobLinkSchema);
