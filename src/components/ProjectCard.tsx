import { Link } from "react-router-dom";
import { ArrowUpLeft } from "lucide-react";
import { Plate } from "@/components/Plate";
import { STATUS_LABEL, type Project } from "@/data/projects";
import { cx, toFa } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
  className?: string;
}

export function ProjectCard({ project, index, className }: ProjectCardProps) {
  return (
    <Link
      to={`/works/${project.slug}`}
      data-cursor="view"
      aria-label={`${project.title} — ${project.tagline}`}
      className={cx("group card block overflow-hidden", className)}
    >
      <Plate
        variant={project.plate}
        latin={project.latin}
        index={toFa(`0${index + 1}`)}
        className="aspect-[4/3]"
      />

      <div className="relative p-5 md:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="h3 text-text transition-colors duration-300 group-hover:text-accent-ink">
              {project.title}
            </h3>
            <p className="mono mt-1 text-[11px] tracking-[0.1em] text-muted/80 uppercase">
              {project.latin}
            </p>
          </div>
          <ArrowUpLeft
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="mt-1 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
          />
        </div>

        <p className="mt-3 max-w-[42ch] text-[14px] leading-[1.9] text-muted">
          {project.tagline}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
          <span
            className={cx(
              "chip ms-auto",
              project.status === "live" && "chip-red",
            )}
          >
            <span
              aria-hidden="true"
              className={cx(
                "inline-block h-[5px] w-[5px] rounded-full",
                project.status === "live" ? "bg-accent" : "bg-muted/50",
              )}
            />
            {STATUS_LABEL[project.status]}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="mono pointer-events-none absolute -bottom-4 end-3 text-[56px] leading-none text-transparent transition-all duration-500 group-hover:-translate-y-2 group-hover:text-text/[0.04]"
        >
          {toFa(`0${index + 1}`)}
        </span>
      </div>
    </Link>
  );
}
