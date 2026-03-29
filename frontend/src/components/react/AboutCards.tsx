import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import CodeIcon from "../../assets/icons/code-tag-icon.svg";
import StyleIcon from "../../assets/icons/paint-brush-icon.svg";
import ProblemIcon from "../../assets/icons/lightbulb-icon.svg";

gsap.registerPlugin(useGSAP);

interface Card {
  title: string;
  icon: string;
}

const cardsData: Card[] = [
  {
    title: "Developer",
    icon: CodeIcon.src,
  },
  {
    title: "Designer",
    icon: StyleIcon.src,
  },
  {
    title: "Problem Solver",
    icon: ProblemIcon.src,
  },
];

// ALL styling lives here (Tailwind-safe)
const cardStyles = [
  {
    border: "border border-cyan-400",
    text: "from-cyan-300 to-blue-500",
    shadow: "shadow-[0_0_60px_rgba(0,255,255,0.2)]",
    hover: "hover:shadow-[0_0_150px_rgba(0,255,255,0.3)]",
    icon: "drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]",
  },
  {
    border: "border border-purple-400",
    text: "from-purple-300 to-pink-500",
    shadow: "shadow-[0_0_60px_rgba(168,85,247,0.2)]",
    hover: "hover:shadow-[0_0_150px_rgba(168,85,247,0.3)]",
    icon: "drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]",
  },
  {
    border: "border border-green-400",
    text: "from-green-300 to-emerald-500",
    shadow: "shadow-[0_0_60px_rgba(34,197,94,0.2)]",
    hover: "hover:shadow-[0_0_150px_rgba(34,197,94,0.35)]",
    icon: "drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]",
  },
];

function AboutCards() {
  const root = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".info-card");

    gsap.set(root.current, { perspective: 10000 });

    const spacing = 190;
    let order = cards.map((_, i) => i);

    const render = () => {
      gsap.killTweensOf(cards);
      const tl = gsap.timeline();

      order.forEach((cardIndex, position) => {
        const card = cards[cardIndex];

        const currentX = gsap.getProperty(card, "x");
        const currentY = gsap.getProperty(card, "y");
        const currentZ = gsap.getProperty(card, "z");

        tl.fromTo(
          card,
          { x: currentX, y: currentY, z: currentZ },
          {
            x: position * spacing - spacing / 2,
            y: position * 50,
            z: -position * 1500,
            zIndex: -position,
            rotateX: 20,
            rotateY: -50,
            duration: 0.4,
            ease: "power3.inOut",
          },
          0
        );
      });
    };

    render();

    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        order = order.filter((index) => index !== i);
        order.unshift(i);
        render();
      });
    });
  }, []);

  return (
    <div className="relative flex flex-col w-260 h-130" ref={root}>
      {cardsData.map((card, index) => {
        const style = cardStyles[index]; // ✅ correct usage

        return (
          <div
            key={card.title}
            className={`info-card absolute w-250 h-120 
              bg-gray-950 
              ${style.border}
              rounded-2xl 
              ${style.shadow} 
              ${style.hover}
              transition-shadow duration-500 
              flex items-center`}
          >
            <div className="flex w-full h-full justify-between items-center p-10">
              
              {/* TITLE */}
              <div className="flex items-center justify-center w-full h-full">
                <h1
                  className={`
                    text-7xl font-semibold
                    text-transparent bg-clip-text
                    bg-linear-to-r ${style.text}
                    tracking-widest leading-none
                    -translate-y-2
                  `}
                >
                  {card.title}
                </h1>
              </div>

              {/* ICON */}
              <div className="w-1/5 flex items-center justify-center">
                <img
                  src={card.icon}
                  className={`w-50 h-50 opacity-80 ${style.icon}`}
                  alt={`${card.title} Icon`}
                />
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}

export default AboutCards;
