import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type NavItem = {
  label: string;
  href: string;
  number: string;
};

const navItems: NavItem[] = [
  { label: "Home", href: "#home", number: "01" },
  { label: "Projects", href: "#projects", number: "02" },
  { label: "About", href: "#about", number: "03" },
  { label: "Contact", href: "#contact", number: "04" },
];

function Navbar() {
  const navRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const indicatorRef = useRef<HTMLDivElement | null>(null);

  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);

  // Animate navbar entrance
  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      timeline.fromTo(
        navRef.current,
        {
          y: -35,
          opacity: 0,
          filter: "blur(10px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1,
        }
      );

      timeline.fromTo(
        ".nav-link",
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
        },
        "-=0.5"
      );
    },
    { scope: navRef }
  );

  // Detect which section is currently visible
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          const index = navItems.findIndex(
            (item) => item.href === `#${visibleSections[0].target.id}`
          );

          if (index !== -1) {
            setActiveIndex(index);
          }
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: "-20% 0px -55% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Animate the active navigation indicator
  useEffect(() => {
    const updateIndicator = () => {
      const activeLink = linkRefs.current[activeIndex];
      const indicator = indicatorRef.current;

      if (!activeLink || !indicator) return;

      gsap.to(indicator, {
        x: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        duration: 0.55,
        ease: "power3.out",
        overwrite: true,
      });
    };

    updateIndicator();

    window.addEventListener("resize", updateIndicator);

    return () => {
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeIndex]);

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="
        relative z-50
        flex items-center gap-8
        rounded-2xl
        border border-white/35
        bg-[#080c12]/85
        px-5 py-3
        shadow-[0_8px_40px_rgba(0,0,0,0.35)]
        backdrop-blur-2xl
        before:absolute before:inset-0
        before:rounded-2xl
        before:bg-gradient-to-br
        before:from-white/[0.07]
        before:to-transparent
        before:pointer-events-none
      "
    >
      {/* Brand */}
      <a
        href="#home"
        onClick={() => setActiveIndex(0)}
        className="relative z-10 flex items-center gap-3 group"
      >
        <div
          className="
            flex h-10 w-10 items-center justify-center
            rounded-xl border border-cyan-300/30
            bg-cyan-400/10
            text-sm font-black tracking-tight text-cyan-300
            shadow-[0_0_20px_rgba(34,211,238,0.12)]
            transition-all duration-300
            group-hover:border-cyan-300/70
            group-hover:shadow-[0_0_25px_rgba(34,211,238,0.3)]
          "
        >
          DH
        </div>

        <div className="flex flex-col leading-none">
          <span className="text-sm font-bold tracking-[0.18em] text-white">
            PORTFOLIO
          </span>
          <span className="mt-1 text-[9px] tracking-[0.25em] text-gray-200">
            DEVELOPER/DESIGNER
          </span>
        </div>
      </a>

      {/* Separator */}
      <div className="h-8 w-px bg-white/10" />

      {/* Navigation */}
      <ul
        ref={listRef}
        className="relative flex items-center gap-1"
      >
        {navItems.map((item, index) => {
          const isActive = activeIndex === index;

          return (
            <li key={item.href} className="relative z-10">
              <a
                ref={(element) => {
                  linkRefs.current[index] = element;
                }}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveIndex(index)}
                className="
                  nav-link group relative
                  flex items-center gap-2
                  rounded-xl px-4 py-3
                  transition-colors duration-300
                "
              >
                {/* Number */}
                {/* <span
                  className={`
                    text-[9px] font-bold tracking-wider
                    transition-colors duration-300
                    ${isActive
                      ? "text-cyan-300"
                      : "text-gray-600 group-hover:text-cyan-400/70"}
                  `}
                >
                  {item.number}
                </span> */}

                {/* Label */}
                <span
                  className={`
                    text-sm font-semibold tracking-wide
                    transition-colors duration-300
                    ${isActive
                      ? "text-white"
                      : "text-gray-400 group-hover:text-white"}
                  `}
                >
                  {item.label}
                </span>

                {/* Active dot */}
                <span
                  className={`
                    h-1 w-1 rounded-full
                    transition-all duration-300
                    ${isActive
                      ? "bg-cyan-300 shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]"
                      : "bg-transparent"}
                  `}
                />
              </a>
            </li>
          );
        })}
      </ul>

      {/* Availability indicator */}
      {/* <div className="ml-auto hidden items-center gap-2 border-l border-white/10 pl-6 lg:flex">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>

        <span className="whitespace-nowrap text-[10px] font-medium tracking-[0.15em] text-gray-400">
          AVAILABLE FOR WORK
        </span>
      </div> */}
    </nav>
  );
}

export default Navbar;
