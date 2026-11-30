import type { FEATURED_WORK } from "../../data/Home";

type Project = (typeof FEATURED_WORK)[number];

export function ProjectArtwork({ project, caseStudy = false }: { project: Project; caseStudy?: boolean }) {
  const cover = caseStudy ? undefined : project.coverPhoto;
  const photos = caseStudy
    ? project.reel ? [project.reel.cover] : project.photos
    : cover ? [cover] : project.photos?.slice(0, 1);

  if (photos?.length) {
    return (
      <figure className={`project-plate plate-${project.art}`}>
        <div className={`project-screens${photos.length > 1 ? " project-screens-pair" : ""}${cover ? " project-screens-cover" : ""}`}>
          {photos.map(photo => <img key={photo.src} {...photo} loading={caseStudy ? "eager" : "lazy"} decoding="async" />)}
        </div>
      </figure>
    );
  }

  return (
    <div className={`project-plate plate-${project.art}`} aria-hidden="true">
      <div className="plate-art">
        {Array.from({ length: 6 }, (_, index) => <i key={index} />)}
      </div>
    </div>
  );
}
