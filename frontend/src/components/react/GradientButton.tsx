interface GradientButtonProps {
  text: string;
  fromColor?: string;
  toColor?: string;
  link?: string;
}

function GradientButton(props: GradientButtonProps) {
  const {
    text,
    fromColor = "#22d3ee",
    toColor = "#6366f1",
    link = "#",
  } = props;

  return (
    <div
      className="
        group relative isolate inline-flex rounded-xl p-[1.5px]
        transition-all duration-500
        hover:-translate-y-1
        hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]
      "
      style={{
        background: `linear-gradient(110deg, ${fromColor}, ${toColor})`,
      }}
    >
      {/* Continuous ambient glow */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute -inset-3 -z-10
          rounded-2xl blur-xl
          opacity-30
          animate-pulse [animation-duration:4s]
          motion-reduce:animate-none
        "
        style={{
          background: `linear-gradient(110deg, ${fromColor}, ${toColor})`,
        }}
      />

      <a
        href={link}
        className="
          relative z-10 flex items-center justify-center
          gap-8 overflow-hidden rounded-[10px]
          bg-[#080D18] px-8 py-4
          text-lg font-semibold tracking-wide text-white
          whitespace-nowrap
          transition-all duration-300
          hover:bg-[#0B1423]
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-cyan-300
          sm:px-10 sm:py-5 sm:text-xl
        "
      >
        {/* Animated light sweep */}
        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-y-0 -left-1/2
            w-1/3 skew-x-[-25deg]
            bg-linear-to-r from-transparent
            via-white/15 to-transparent
            transition-all duration-700
            group-hover:left-[120%]
          "
        />

        {/* Button text */}
        <span className="relative z-10">
          {text}
        </span>

        {/* Arrow */}
        <span
          className="
            relative z-10 flex h-8 w-8 items-center
            justify-center rounded-lg
            border border-white/10
            bg-white/[0.05] text-cyan-300
            transition-all duration-300
            group-hover:translate-x-1
            group-hover:border-cyan-300/30
            group-hover:bg-cyan-300/10
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </span>
      </a>
    </div>
  );
}

export default GradientButton;
