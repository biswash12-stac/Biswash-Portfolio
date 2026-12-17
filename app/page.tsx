import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { connectDB } from "@/lib/db";
import { ProjectModel, type ProjectDoc } from "@/features/project/projectModel";
import HomePage from "@/features/Home/Homepage";
import SelectedProjects from "@/features/Home/SelectedProject";

async function getProjects() {
  "use cache";
  cacheLife("hours");

  await connectDB();

  const docs = await ProjectModel.find({ featured: true })
    .sort({ order: 1 })
    .lean();

  return JSON.parse(JSON.stringify(docs)) as ProjectDoc[];
}

async function ProjectsList() {
  const projects = await getProjects();
  return <SelectedProjects projects={projects} />;
}

export default function Page() {
  return (
    <HomePage>
      <Suspense
        fallback={
          <div className="py-28 text-center text-white/40">
            Loading projects…
          </div>
        }
      >
        <ProjectsList />
      </Suspense>
    </HomePage>
  );
}