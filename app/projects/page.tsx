import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { connectDB } from "@/lib/db";
import { ProjectModel, type ProjectDoc } from "@/features/project/projectModel";

async function getProjects() {
  "use cache";
  cacheLife("hours");

  try {
    await connectDB();
    const docs = await ProjectModel.find()
      .sort({ order: 1 })
      .lean();
    return JSON.parse(JSON.stringify(docs)) as ProjectDoc[];
  } catch (err) {
    console.error("Failed to load projects:", err);
    return [] as ProjectDoc[];
  }
}

async function ProjectsList() {
  const projects = await getProjects();

  return (
    <section className="px-6 py-24 md:px-12 lg:px-20">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#FFF0DC]/60">
        All work
      </p>
      <h1 className="font-display text-5xl leading-none tracking-tight text-[#FFF0DC] md:text-7xl">
        Projects<span className="text-[#2B0306]">.</span>
      </h1>

      {projects.length === 0 ? (
        <p className="mt-12 text-sm text-[#FFF0DC]/50">
          No projects yet.
        </p>
      ) : (
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.slug}
              className="border border-[#FFF0DC]/15 bg-[#2B0306]/30 p-6"
            >
              <h2 className="text-2xl font-bold text-[#FFF0DC]">
                {p.title}
              </h2>
              <p className="mt-2 text-sm text-[#FFF0DC]/65">
                {p.description}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#790B13] text-[#FFF0DC]">
      <Suspense
        fallback={
          <div className="px-6 py-24 text-center text-sm text-[#FFF0DC]/50">
            Loading projects…
          </div>
        }
      >
        <ProjectsList />
      </Suspense>
    </main>
  );
}