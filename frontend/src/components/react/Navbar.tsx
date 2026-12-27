
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

// ==================================================
// NAVIGATION TYPES
// ==================================================

type NavItem = {
  label: string;
  href: string;
  number: string;
};

// ==================================================
// NAVIGATION CONFIGURATION
// ==================================================

const navItems: NavItem[] = [
  { label: "Home", href: "#home", number: "01" },
  { label: "Projects", href: "#projects", number: "02" },
  { label: "About", href: "#about", number: "03" },
  { label: "Contact", href: "#contact", number: "04" },
];

// ==================================================
// NAVBAR
// ==================================================

function Navbar() {
  const navRef = useRef<HTMLElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  // ==================================================
  // NAVBAR ENTRANCE ANIMATION
  // ==================================================

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      // Main navbar entrance.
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

      // Stagger navigation links.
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

  // ==================================================
  // ACTIVE SECTION DETECTION
  // ==================================================

  useEffect(() => {
    // Determine which section is currently active.
    function updateActiveSection(): void {
      const activationPoint =
        window.scrollY + window.innerHeight * 0.35;

      let currentIndex = 0;

      navItems.forEach((item, index) => {
        const section = document.querySelector(item.href);

        if (!section) return;

        const sectionTop =
          section.getBoundingClientRect().top + window.scrollY;

        // Activate the section once it reaches the viewport marker.
        if (sectionTop <= activationPoint) {
          currentIndex = index;
        }
      });

      setActiveIndex(currentIndex);
    }

    // Optimize scroll updates using requestAnimationFrame.
    let animationFrame: number | null = null;

    function handleScroll(): void {
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(() => {
        updateActiveSection();
        animationFrame = null;
      });
    }

    // Detect the active section immediately.
    updateActiveSection();

    // Listen for manual scrolling and viewport changes.
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    // Cleanup event listeners.
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  // ==================================================
  // NAVBAR RENDER
  // ==================================================

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="
        relative z-50 ml-auto mr-0
        flex w-fit max-w-[calc(100vw-1.5rem)]
        items-center
        gap-1.5 sm:gap-6
        rounded-xl sm:rounded-2xl
        border border-white/35
        bg-[#080c12]/85
        px-2 py-2
        sm:px-5 sm:py-3
        shadow-[0_8px_40px_rgba(0,0,0,0.35)]
        backdrop-blur-2xl
        before:pointer-events-none
        before:absolute before:inset-0
        before:rounded-xl sm:before:rounded-2xl
        before:bg-gradient-to-br
        before:from-white/[0.07]
        before:to-transparent
      "
    >

      {/* ================================================== */}
      {/* BRAND                                               */}
      {/* ================================================== */}

      <a
        href="#home"
        onClick={() => setActiveIndex(0)}
        className="
          group relative z-10
          flex shrink-0 items-center
          gap-2 sm:gap-3
        "
      >

        {/* Brand logo */}
        <div
          className="
            flex h-8 w-8 sm:h-10 sm:w-10
            shrink-0 items-center justify-center
            rounded-lg sm:rounded-xl
            border border-cyan-300/30
            bg-cyan-400/10
            text-xs sm:text-sm
            font-black tracking-tight text-cyan-300
            shadow-[0_0_20px_rgba(34,211,238,0.12)]
            transition-all duration-300
            group-hover:border-cyan-300/70
            group-hover:shadow-[0_0_25px_rgba(34,211,238,0.3)]
          "
        >
          DH
        </div>

        {/* Brand text */}
        <div className="
          hidden min-[420px]:flex
          flex-col leading-none
        ">
          <span className="
            text-xs sm:text-sm
            font-bold tracking-[0.14em] sm:tracking-[0.18em]
            text-white
          ">
            PORTFOLIO
          </span>

          <span className="
            mt-1 text-[8px] sm:text-[9px]
            tracking-[0.18em] sm:tracking-[0.25em]
            text-gray-200
          ">
            DEVELOPER/DESIGNER
          </span>
        </div>

      </a>


      {/* ================================================== */}
      {/* NAVIGATION SEPARATOR                               */}
      {/* ================================================== */}

      <div className="
        h-6 sm:h-8 w-px shrink-0
        bg-white/10
      " />


      {/* ================================================== */}
      {/* NAVIGATION LINKS                                   */}
      {/* ================================================== */}

      <ul className="
        relative z-10
        flex min-w-0 shrink
        items-center gap-0 sm:gap-1
      ">

        {navItems.map((item, index) => {
          const isActive = activeIndex === index;

          return (
            <li key={item.href} className="relative min-w-0">

              <a
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveIndex(index)}
                className="
                  nav-link group relative
                  flex shrink-0 items-center
                  gap-1 sm:gap-2
                  whitespace-nowrap
                  rounded-lg sm:rounded-xl
                  px-1.5 min-[380px]:px-2 sm:px-4
                  py-2.5 sm:py-3
                  transition-colors duration-300
                "
              >

                {/* Navigation number */}
                {/*
                <span
                  className={`
                    text-[9px] font-bold tracking-wider
                    transition-colors duration-300
                    ${isActive
                      ? "text-cyan-300"
                      : "text-gray-600 group-hover:text-cyan-400/70"}
                  `}
                >
                  {item.number}
                </span>
                */}

                {/* Navigation label */}
                <span
                  className={`
                    text-[11px] min-[380px]:text-xs sm:text-sm
                    font-semibold tracking-wide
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
                    h-1 w-1 shrink-0 rounded-full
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
    </nav>
  );
}

export default Navbar;
