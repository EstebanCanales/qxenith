import { Project, color } from "./data";

const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src);

/**
 * A project's visual. Real media when `media` is set; otherwise a flat
 * field in the project's colour with its name, marked as a placeholder.
 */
export default function ProjectArt({
  project,
  big = false,
  priority = false,
}: {
  project: Project;
  big?: boolean;
  priority?: boolean;
}) {
  const c = color(project);

  if (project.media) {
    return isVideo(project.media) ? (
      <video
        src={project.media}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload={priority ? "auto" : "metadata"}
      />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.media}
        alt={project.name}
        className="absolute inset-0 h-full w-full object-cover"
        loading={priority ? "eager" : "lazy"}
      />
    );
  }

  return (
    <div
      className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6"
      style={{ backgroundColor: c.color, color: "var(--ink)" }}
    >
      <span className="site-ui uppercase opacity-60">
        {project.placeholder ? "Placeholder" : project.category}
      </span>
      <span
        className={`font-semibold tracking-[-0.05em] leading-[0.85] ${
          big ? "text-[22vw] sm:text-[14vw] lg:text-[11rem]" : "text-5xl sm:text-6xl"
        }`}
      >
        {project.name}
      </span>
    </div>
  );
}
