import { Schema, models, model } from "mongoose";

export interface ProjectDoc {
  title: string;
  slug: string;
  category?: string;
  description: string;
  coverImage?: string;
  status: "ongoing" | "completed";
  featured?: boolean;
  order?: number;
}

const ProjectSchema = new Schema<ProjectDoc>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String },
    description: { type: String, required: true },
    coverImage: { type: String },
    status: {
      type: String,
      enum: ["ongoing", "completed"],
      default: "ongoing",
    },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const ProjectModel =
  models.Project || model<ProjectDoc>("Project", ProjectSchema);