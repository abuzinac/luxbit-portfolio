import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import type { Messages } from "@/lib/messages";

type ProjectsProps = {
  section: Messages["projects"];
  projects: Project[];
};

export default function Projects({ section, projects: items }: ProjectsProps) {
  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="container-luxbit">
        <h2 className="mb-8 text-2xl font-semibold sm:mb-10 md:text-3xl">
          {section.sectionTitle}
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
          {items.map((project) => (
            <article
              key={project.title}
              className="glass rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/45"
            >
              <h3 className="text-xl font-medium text-zinc-100">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-cyan-300/40 bg-cyan-300/10 px-2.5 py-1 text-xs font-medium text-cyan-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-5 text-sm">
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-200 transition-colors hover:text-cyan-300"
                  >
                    {section.liveDemo} <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                ) : null}
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-200 transition-colors hover:text-cyan-300"
                  >
                    {section.github} <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                ) : (
                  <span className="text-zinc-500">{section.privateRepo}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
