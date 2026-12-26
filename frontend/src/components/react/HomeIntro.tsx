
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import GradientButton from "./GradientButton";
import TechLogos from "./TechLogos";

gsap.registerPlugin(useGSAP);

function HomeIntro({ content }: any) {
  const root = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    if (!root.current) return;

    const greeting = root.current.querySelectorAll(".greeting-word");
    const subtitle = root.current.querySelectorAll(".subtitle-word");
    const eyebrow = root.current.querySelector(".eyebrow");
    const buttons = root.current.querySelectorAll(".btn-anim");
    const logos = root.current.querySelector(".tech-stack");
    const divider = root.current.querySelector(".tech-divider");

    gsap.set(eyebrow, { y: 20, opacity: 0 });
    gsap.set(greeting, { y: "110%" });
    gsap.set(subtitle, { y: "110%" });
    gsap.set(buttons, { y: 35, autoAlpha: 0 });
    gsap.set([logos, divider], { opacity: 0, y: 20 });

    const tl = gsap.timeline();

    tl.to(eyebrow, {
      y: 0,
      opacity: 1,
      duration: 0.7,
      ease: "power3.out",
    })
      .to(
        greeting,
        {
          y: "0%",
          duration: 1,
          stagger: 0.15,
          ease: "power4.out",
        },
        "-=0.3"
      )
      .to(
        subtitle,
        {
          y: "0%",
          duration: 0.8,
          stagger: 0.025,
          ease: "power3.out",
        },
        "-=0.6"
      )
      .to(
        buttons,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.5"
      )
      .to(
        [divider, logos],
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.4"
      );
  }, { scope: root });

  return (
    <section
      ref={root}
      className="
        relative isolate flex min-h-[650px] w-full
        flex-col items-center justify-center
        overflow-hidden px-5 py-24
      "
    >
      {/* Ambient background glows */}
      <div className="
        pointer-events-none absolute inset-0 -z-10
        overflow-hidden
      ">
        <div className="
          absolute left-1/2 top-1/3
          h-[350px] w-[600px] -translate-x-1/2
          rounded-full bg-cyan-500/10
          blur-[130px]
        " />

        <div className="
          absolute -right-40 bottom-0
          h-[300px] w-[300px]
          rounded-full bg-indigo-500/10
          blur-[120px]
        " />

        <div className="
          absolute -left-40 top-0
          h-[250px] w-[250px]
          rounded-full bg-blue-500/10
          blur-[120px]
        " />
      </div>

      {/* Main content */}
      <div className="
        flex w-full max-w-6xl flex-col
        items-center gap-10
      ">

        {/* Eyebrow */}
        <div className="
          eyebrow flex items-center gap-3
          rounded-full border border-white/10
          bg-white/[0.03] px-5 py-2
          backdrop-blur-md
        ">
          <span className="
            h-2 w-2 rounded-full
            bg-cyan-400 shadow-[0_0_12px_#22D3EE]
          " />

          <span className="
            text-xs font-medium tracking-[0.25em]
            text-gray-400 uppercase
          ">
            Welcome to my portfolio
          </span>

          <span className="
            h-2 w-2 rounded-full
            bg-cyan-400 shadow-[0_0_12px_#22D3EE]
          " />
        </div>

        {/* Greeting */}
        <div className="flex w-full flex-col items-center gap-6">

          <h1 className="
            flex flex-wrap justify-center
            text-center text-5xl font-bold
            leading-[1.1] tracking-tight
            text-white
            sm:text-6xl
            lg:text-8xl
          ">
            {content.greeting.split(" ").map((word: string, i: number) => (
              <span
                key={i}
                className="inline-block overflow-hidden px-2 py-1"
              >
                <span className="
                  greeting-word inline-block
                  bg-linear-to-r from-white
                  via-cyan-100 to-indigo-300
                  bg-clip-text text-transparent
                ">
                  {word}
                </span>
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <h2 className="
            flex max-w-3xl flex-wrap
            justify-center gap-x-2 gap-y-1
            text-center text-lg leading-relaxed
            text-gray-400
            sm:text-xl
            lg:text-2xl
          ">
            {content.subtitle.split(" ").map((word: string, i: number) => (
              <span
                key={i}
                className="inline-block overflow-hidden py-1"
              >
                <span className="subtitle-word inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h2>
        </div>

        {/* Buttons */}
        <div className="
          flex flex-wrap items-center
          justify-center gap-5 pt-4
          sm:gap-8
        ">
          {content.buttons.map((btn: any, i: number) => (
            <div key={i} className="btn-anim">
              <GradientButton
                text={btn.text}
                link={btn.link}
              />
            </div>
          ))}
        </div>

        {/* Technology stack */}
        <div className="
          mt-12 flex w-full max-w-2xl
          flex-col items-center gap-6
        ">
          <div className="
            tech-divider h-px w-full
            bg-linear-to-r from-transparent
            via-white/20 to-transparent
          " />

          <div className="tech-stack flex flex-col items-center gap-5">
            <span className="
              text-xs font-semibold
              tracking-[0.3em] text-gray-500 uppercase
            ">
              Technologies I work with
            </span>

            <TechLogos logos={content.techLogos} />
          </div>
        </div>

      </div>
    </section>
  );
}

export default HomeIntro;
