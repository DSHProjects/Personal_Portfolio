import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import GradientButton from "./GradientButton.tsx";
import TechLogos from "./TechLogos.tsx";

gsap.registerPlugin(useGSAP);

function HomeIntro() {

  const root = useRef<HTMLDivElement | null>(null);

  /**
   * Utility to query elements within the navbar root
   * @param query CSS selector
   * @returns Array of HTMLElements matching the selector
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

    // SET EVERYTHING FIRST (initial state)
    gsap.set(spans, { y: "100%" });
    gsap.set(subtitle, { y: "100%" });
    gsap.set(buttons, { y: "100%", opacity: 0 });
    gsap.set(logos, {opacity: 0, scale: 0.7});

    // THEN animate with timeline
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
      <div className="flex flex-col items-center w-full">
        <h1 className="text-7xl font-bold tracking-wider overflow-hidden">
          <span className="inline-block pr-5">Hello,</span>
          <span className="inline-block pr-5">I'm</span>
          <span className="inline-block pr-5">David</span>
          <span className="inline-block pr-5">Huerta</span>
        </h1>
        <h2 className="text-center text-2xl w-1/2 pt-10 flex flex-wrap justify-center gap-2">
          {"This is my Computer science Portfolio here is where youll see my journey and growth through the computer science world (Filler Text)."
            .split(" ")
            .map((word, i) => (
              <span key={i} className="inline-block overflow-hidden">
                <span className="inline-block">{word}</span>
              </span>
            ))}
        </h2>
      </div>
      <div className="flex gap-10 justify-center">
        <div className="overflow-hidden">
          <div className="btn-anim inline-block">
            <GradientButton
              text="View Projects"
              fromColor="red"
              toColor="purple"
              link="/projects"
            />
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="btn-anim inline-block">
            <GradientButton
              text="Contact Me"
              fromColor="cyan"
              toColor="purple"
              link="/contact"
            />
          </div>
        </div>
      </div>
      <div className="tech-stack flex gap-4 justify-center pt-5">
        <TechLogos />
      </div>
    </div>
  );
}

export default HomeIntro;

