import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import GradientButton from "./GradientButton";
import TechLogos from "./TechLogos";

gsap.registerPlugin(useGSAP);

// ----------------------------
// CMS-ready content object
// ----------------------------
const content = {
  greeting: ["Hello,", "I'm", "David", "Huerta"],
  subtitle: "This is my Computer science Portfolio here is where you'll see my journey and growth through the computer science world (Filler Text).",
  buttons: [
    { text: "View Projects", fromColor: "red", toColor: "purple", link: "/projects" },
    { text: "Contact Me", fromColor: "cyan", toColor: "purple", link: "/contact" },
  ]
};

function HomeIntro() {
  const root = useRef<HTMLDivElement | null>(null);

  /**
   * Utility to query elements within the root
   */
  function q(query: string): HTMLElement[] {
    return gsap.utils.toArray(query, root.current) as HTMLElement[];
  }

  useGSAP(() => {
    if (!root.current) return;

    const spans = root.current.querySelectorAll("h1 span");
    const subtitle = root.current.querySelectorAll("h2 span");
    const buttons = root.current.querySelectorAll(".btn-anim");
    const logos = root.current.querySelectorAll(".tech-stack");

    // INITIAL STATE
    gsap.set(spans, { y: "100%" });
    gsap.set(subtitle, { y: "100%" });
    gsap.set(buttons, { y: "100%", opacity: 0 });
    gsap.set(logos, { opacity: 0, scale: 0.7 });

    // TIMELINE ANIMATION
    const tl = gsap.timeline();

    tl.to(spans, {
      y: "0%",
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
    })
      .to(subtitle, {
        y: "0%",
        duration: 1,
        ease: "power3.out",
        stagger: 0.01
      }, "-=1")
      .to(buttons, {
        y: "0%",
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      }, "-=1")
      .to(logos, {
        opacity: 1,
        scale: 1,
        duration: 1
      }, "-=1");

  }, []);

  return (
    <div className="flex flex-col gap-10" ref={root}>
      {/* Greeting */}
      <div className="flex flex-col items-center w-full">
        <h1 className="text-7xl font-bold tracking-wider overflow-hidden">
          {content.greeting.map((word, i) => (
            <span key={i} className="inline-block pr-5">{word}</span>
          ))}
        </h1>

        {/* Subtitle */}
        <h2 className="text-center text-2xl w-1/2 pt-10 flex flex-wrap justify-center gap-2">
          {content.subtitle.split(" ").map((word, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <span className="inline-block">{word}</span>
            </span>
          ))}
        </h2>
      </div>

      {/* Buttons */}
      <div className="flex gap-10 justify-center">
        {content.buttons.map((btn, i) => (
          <div key={i} className="overflow-hidden">
            <div className="btn-anim inline-block">
              <GradientButton
                text={btn.text}
                fromColor={btn.fromColor}
                toColor={btn.toColor}
                link={btn.link}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Tech Logos */}
      <div className="tech-stack flex gap-4 justify-center pt-5">
        <TechLogos />
      </div>
    </div>
  );
}

export default HomeIntro;
