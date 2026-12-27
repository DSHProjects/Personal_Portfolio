
import type { ProjectCardData } from "./gallery.config";
import { GALLERY_CONFIG } from "./gallery.config";

import ProjectCard from "./ProjectCard";
import { useProjectGallery } from "./useProjectGallery";

// ==================================================
// TYPES
// ==================================================

interface ProjectGalleryProps {
  cards: ProjectCardData[];
}

// ==================================================
// PROJECT GALLERY
// ==================================================

function ProjectGallery({ cards }: ProjectGalleryProps) {
  const {
    galleryRef,
    trackRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleClickCapture,
  } = useProjectGallery(cards);

  // Don't render an empty gallery.
  if (!cards.length) return null;

  // Repeat cards to create the infinite track.
  const repeatedCards = Array.from(
    { length: GALLERY_CONFIG.copies },
    () => cards
  ).flat();

  return (
    <div
      ref={galleryRef}
      className="
        relative w-full overflow-hidden
        cursor-grab active:cursor-grabbing
        select-none
      "
      // Preserve vertical scrolling while handling horizontal swipes.
      style={{ touchAction: "pan-y" }}
      aria-label="Project gallery"

      // Desktop pointer interaction.
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onLostPointerCapture={handlePointerUp}

      // Prevent accidental navigation after dragging.
      onClickCapture={handleClickCapture}
    >
      <div
        ref={trackRef}
        className="
          cards-container flex w-max
          items-stretch opacity-0
        "
      >
        {repeatedCards.map((card, index) => (
          <div
            className="
              card-frame shrink-0
              w-[min(88vw,900px)]
            "
            data-card-index={index}
            key={`${index}-${card.title}`}
          >
            <div className="
              relative flex w-full items-center justify-center
            ">
              <ProjectCard
                card={card}
                index={index}
                total={cards.length}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectGallery;
