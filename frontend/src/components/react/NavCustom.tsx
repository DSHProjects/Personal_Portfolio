import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins
gsap.registerPlugin(useGSAP);

/**
 * Type definition for each navigation item
 */
type NavItem = {
  label: string; // Text displayed for the link
  href: string;  // URL target for the link
};

/**
 * Array of navigation items
 */
const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/**
 * Navbar component
 * Animates background border layer, text slide-up, and underline reveal
 */
function Navbar() {
  // Root reference for scoping queries
  const root = useRef<HTMLDivElement | null>(null);

  /**
   * Utility to query elements within the navbar root
   * @param query CSS selector
   * @returns Array of HTMLElements matching the selector
   */
  function q(query: string): HTMLElement[] {
    return gsap.utils.toArray(query, root.current) as HTMLElement[];
  }

  /**
   * GSAP animations
   * Timeline:
   * 1. Animate the top border layer diagonally
   * 2. Slide up each nav link sequentially
   * 3. Animate each underline after the link
   */
  useGSAP(() => {
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    const items = q("li");

    // Animate the main border layer: X and Y separately for custom easing
    timeline.fromTo(
      q(".border-layer"),
      { x: "100%", y: "95%" },        // start off bottom-right
      { x: "0%", duration: 1, ease: "power3.out" }
    );

    timeline.to(
      q(".border-layer"),
      { y: "0%", duration: 1, ease: "power1.out" },
      "-=0.5" // slight overlap for smoothness
    );

    // Animate each nav item
    items.forEach((item, i) => {
      const link = item.querySelector("a");
      const underline = item.querySelector(".underline-nav-item");

      if (link && underline) {
        // Slide up the text
        timeline.fromTo(
          link,
          { y: "200%" },
          { y: "0%", duration: 1 },
          i * 0.3 // stagger each item
        );

        // Reveal the underline after text finishes
        timeline.fromTo(
          underline,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, transformOrigin: "center" },
          i * 0.3 + 0.5
        );
      }
    });
  }, { scope: root });

  return (
    <nav
      className="relative pl-10 pr-5 pb-5 rounded-bl-4xl overflow-hidden"
      ref={root}
    >
      {/* Top animated border layer */}
      <div className="border-layer absolute w-full h-full right-0 bottom-0 bg-white rounded-bl-4xl"></div>

      {/* Background layer behind the border */}
      <div className="absolute w-full h-full right-0 bottom-0.5 left-0.5 bg-black rounded-bl-4xl"></div>

      <ul className="flex gap-10 text-xl font-bold">
        {navItems.map((item, index) => (
          <li key={index} className="relative h-10 overflow-hidden">
            <a href={item.href} className="block h-full group">
              {/* Outer container for GSAP slide-up */}
              <div className="outer h-full">
                {/* Inner container for Tailwind hover effects */}
                <div className="inner flex flex-col px-5 transition-all duration-300 ease-in-out group-hover:-translate-y-1/2">
                  <span className="py-1 transition-all duration-300 group-hover:scale-50">
                    {item.label}
                  </span>
                  <span className="py-1 scale-50 text-emerald-600 transition-all duration-300 group-hover:scale-100">
                    {item.label}
                  </span>
                </div>
              </div>
            </a>

            {/* Underline animated separately with GSAP */}
            <div className="underline-nav-item absolute bottom-0 w-full border-2 rounded-2xl"></div>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
