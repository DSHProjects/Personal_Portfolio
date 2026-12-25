import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TECHNOLOGIES,
  type ProjectCardData,
} from "./gallery.config";

// ==================================================
// TYPES
// ==================================================

interface ProjectCardProps {
  card: ProjectCardData;
  index: number;
  total: number;
}

// ==================================================
// CARD STYLES
// ==================================================

const styles = {
  card: `
    project-card group relative isolate grid w-full min-w-0
    grid-cols-1 gap-7 overflow-hidden
    rounded-[2rem] border border-white/60
    bg-[#080D18] p-6
    shadow-[0_30px_100px_rgba(0,0,0,0.45)]
    will-change-transform
    md:min-h-150 md:grid-cols-[0.82fr_1.18fr]
    md:gap-10 md:p-10
  `,

  background: `
    absolute inset-0 z-0 rounded-[2rem] bg-[#080D18]
  `,

  glowWrapper: `
    pointer-events-none absolute inset-0 z-0 overflow-hidden
  `,

  glowOne: `
    absolute -right-40 -top-40 h-[450px] w-[450px]
    rounded-full bg-cyan-500/[0.12]
    blur-[120px] transition-all duration-700
    group-hover:-translate-x-8 group-hover:translate-y-8
    group-hover:bg-cyan-400/[0.18]
  `,

  glowTwo: `
    absolute -bottom-48 -left-40 h-[400px] w-[400px]
    rounded-full bg-blue-600/[0.12]
    blur-[120px] transition-all duration-700
    group-hover:translate-x-8 group-hover:-translate-y-8
  `,

  content: `
    relative z-10 flex min-w-0 flex-col
    justify-center py-3 md:py-5
  `,

  header: `
    flex items-center justify-between gap-4
  `,

  badge: `
    inline-flex w-fit items-center gap-2
    rounded-full border border-cyan-300/20
    bg-cyan-300/[0.07] px-3 py-1.5
    text-[10px] font-semibold uppercase
    tracking-[0.2em] text-cyan-200
  `,

  projectNumber: `
    text-xs font-medium tabular-nums
    tracking-[0.15em] text-slate-500
  `,

  title: `
    mt-8 text-3xl font-semibold
    leading-[1.08] tracking-[-0.04em]
    text-white md:text-5xl
  `,

  divider: `
    mt-5 h-[2px] w-14 rounded-full
    bg-linear-to-r from-cyan-300 to-blue-500
  `,

  description: `
    mt-6 max-w-md text-sm leading-7
    text-slate-400 md:text-base
  `,

  tagList: `
    mt-8 flex flex-wrap gap-2
  `,

  tag: `
    rounded-lg border border-white/10
    bg-white/[0.035] px-3 py-2
    text-xs font-medium text-slate-300
    transition-all duration-300
    hover:border-cyan-300/30
    hover:bg-cyan-300/[0.07]
    hover:text-cyan-100
  `,

  button: `
    mt-9 inline-flex w-fit items-center gap-4
    rounded-xl border border-cyan-300/20
    bg-cyan-300/[0.07] px-5 py-3.5
    text-sm font-semibold text-cyan-100
    transition-all duration-300
    hover:-translate-y-0.5
    hover:border-cyan-200/50
    hover:bg-cyan-300/[0.14]
    hover:shadow-[0_10px_35px_rgba(34,211,238,0.12)]
  `,

  imageWrapper: `
    relative z-10 min-h-[260px] min-w-0
    overflow-hidden rounded-2xl
    border border-white/10
    bg-[#0B1423]
    md:min-h-[400px]
  `,

  image: `
    absolute inset-0 h-full w-full
    object-cover
    transition-transform duration-700 ease-out
    group-hover:scale-[1.035]
  `,

  imageOverlay: `
    pointer-events-none absolute inset-0
    bg-linear-to-t
    from-[#050914]/60
    via-transparent
    to-[#050914]/10
  `,

  imageLabel: `
    absolute left-4 top-4
    inline-flex items-center gap-2
    rounded-lg border border-white/10
    bg-black/40 px-3 py-2
    text-[10px] font-medium uppercase
    tracking-[0.18em] text-slate-200
    backdrop-blur-xl
  `,

  imageDetail: `
    absolute bottom-4 right-4
    rounded-lg border border-white/10
    bg-black/40 px-3 py-2
    text-[10px] tracking-[0.15em]
    text-slate-300 backdrop-blur-xl
  `,
};

// ==================================================
// PROJECT CARD
// ==================================================

function ProjectCard({
  card,
  index,
  total,
}: ProjectCardProps) {
  const projectNumber = String(
    (index % total) + 1
  ).padStart(2, "0");

  const technologies =
    card.technologies?.length
      ? card.technologies
      : DEFAULT_TECHNOLOGIES;

  return (
    <article className={styles.card}>
      {/* Background */}
      <div className={styles.background} />

      {/* Ambient lighting */}
      <div className={styles.glowWrapper}>
        <div className={styles.glowOne} />
        <div className={styles.glowTwo} />
      </div>

      {/* Project information */}
      <div className={styles.content}>
        <header className={styles.header}>
          <h3 className={styles.badge}>
            <span
              className="
                h-1.5 w-1.5 rounded-full
                bg-cyan-300
                shadow-[0_0_10px_rgba(103,232,249,0.8)]
              "
            />
            {card.badge}
          </h3>

          <span className={styles.projectNumber}>
            {projectNumber}
            <span className="mx-1.5 text-slate-700">
              /
            </span>
            {String(total).padStart(2, "0")}
          </span>
        </header>

        <h2 className={styles.title}>
          {card.title}
        </h2>

        <div className={styles.divider} />

        <p className={styles.description}>
          {card.description || DEFAULT_DESCRIPTION}
        </p>

        {/* Technologies */}
        <ul className={styles.tagList}>
          {technologies.map((technology) => (
            <li className={styles.tag} key={technology}>
              {technology}
            </li>
          ))}
        </ul>

        {/* Project link */}
        <a
          href={card.href || "#"}
          className={styles.button}
          onClick={
            card.href
              ? undefined
              : (event) => event.preventDefault()
          }
          draggable={false}
        >
          <span>Explore project</span>

          <span
            className="
              text-lg text-cyan-300
              transition-transform duration-300
              group-hover:translate-x-1
            "
          >
            ↗
          </span>
        </a>
      </div>

      {/* Project preview */}
      <figure className={styles.imageWrapper}>
        <img
          src={card.imageUrl}
          alt={card.title}
          className={styles.image}
          loading="lazy"
          decoding="async"
          draggable={false}
        />

        {/* Image overlay */}
        <div className={styles.imageOverlay} />

        {/* Preview label */}
        <div className={styles.imageLabel}>
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
          Project preview
        </div>

        {/* Bottom image detail */}
        <div className={styles.imageDetail}>
          {projectNumber}
          <span className="mx-1 text-slate-500">
            —
          </span>
          FEATURED WORK
        </div>
      </figure>
    </article>
  );
}

export default ProjectCard;
