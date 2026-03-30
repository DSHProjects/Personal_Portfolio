import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);


// styles extracted (Tailwind-safe)
const cardStyles = {
  frame: "relative flex min-w-1/3 items-center justify-center",

  card: "card group relative flex min-w-200 min-h-140 p-10 rounded-[2.5rem] border overflow-hidden",

  innerBg: "absolute inset-px rounded-[2.5rem] bg-[rgb(0,0,20)] backdrop-blur-xl",

  glowWrapper: "absolute inset-0 pointer-events-none",

  glowOne: `absolute w-125 h-125 -right-30 -bottom-30 rounded-full 
            bg-[radial-gradient(circle,rgba(120,80,255,0.25)_0%,transparent_60%)]
            blur-[100px] transition-all duration-700
            group-hover:-translate-x-7 group-hover:-translate-y-7 group-hover:scale-110`,

  glowTwo: `absolute w-125 h-125 left-1/2 -bottom-40 -translate-x-1/2 rounded-full
            bg-[radial-gradient(circle,rgba(255,100,150,0.2)_0%,transparent_60%)]
            blur-[120px] transition-all duration-700
            group-hover:-translate-x-1/2 group-hover:-translate-y-5 group-hover:scale-110`,

  content: "relative flex flex-col max-w-1/3 justify-between z-10",

  badge: "text-sm px-4 py-1 w-fit bg-purple-900/60 border border-purple-400/20 backdrop-blur-md rounded-full tracking-wide",

  title: "text-4xl mt-7 font-semibold tracking-tight",

  divider: "w-10 h-0.5 mt-3 bg-linear-to-r from-purple-400 to-transparent rounded-full",

  description: "mt-7 text-lg text-gray-400 leading-relaxed",

  tag: "border border-white/15 bg-white/5 px-3 py-1 rounded-xl text-sm backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5",

  button: `block text-center text-2xl px-3 py-3 rounded-2xl border border-blue-500/40
           bg-[linear-gradient(to_right,rgba(59,130,246,0.3),rgba(30,58,138,0.15))]
           transition-all duration-400 hover:-translate-y-1 hover:scale-[1.02]
           hover:shadow-[0_10px_30px_rgba(59,130,246,0.25)] mt-12`,

  imageWrapper: "relative flex flex-col pl-10 w-full max-w-2/3 z-10",

  image: "rounded-2xl object-cover shadow-2xl transition-transform duration-700 group-hover:scale-[1.03]"
};

function Gallery({ cards }: any) {

  const gallery = useRef<HTMLDivElement | null>(null);

  const location = useRef<number[]>(Array.from({ length: cards.length }, (_, i) => i));
  const isAnimating = useRef(false);
  const upperScale = useRef(1.1);
  const lowerScale = useRef(0.9);

  function q(query: string): HTMLElement[] {
    return gsap.utils.toArray(query, gallery.current) as HTMLElement[];
  }

  useGSAP(() => {

    const updatePosition = () => {

      const cards = q('.card');
      const frames = q('.card-frame');
      const container = q('.cards-container');

      const card = cards[0];
      const naturalWidth = card.offsetWidth;

      const scale = (container[0].offsetWidth / 3) / naturalWidth;

      upperScale.current = scale * 1.1;
      lowerScale.current = scale * 0.8;

      const offset = frames[0].getBoundingClientRect().width;

      gsap.set(cards, { scale: lowerScale.current });

      gsap.set(cards[location.current[3]], {
        scale: upperScale.current,
      });

      gsap.set(container, {
        x: -offset * 2,
        opacity: 1
      });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);

  }, []);

  function moveFirstToEnd() {
    const first = location.current.shift();
    if (first !== undefined) location.current.push(first);
  }

  function moveLastToFront() {
    const last = location.current.pop();
    if (last !== undefined) location.current.unshift(last);
  }

  function moveCards(direction: 1 | -1 = 1) {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const frames = q('.card-frame');
    const cards = q('.card');
    const length = frames.length;

    const loc = location.current;

    const targetIdx = direction === 1 ? loc[loc.length - 1] : loc[0];

    const offset =
      direction === 1
        ? -(targetIdx + 1) * 100
        : (length - targetIdx) * 100;

    gsap.set(frames[targetIdx], { x: offset + "%" });

    if (direction === 1) moveLastToFront();
    else moveFirstToEnd();

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating.current = false;
      }
    });

    tl.to(frames, {
      x: "+=" + (100 * direction) + "%",
      duration: 0.4,
      ease: 'power1.inOut'
    }, 0);

    tl.to(cards, {
      scale: (i) => (i === location.current[3] ? upperScale.current : lowerScale.current),
      duration: 0.4,
      ease: 'power1.inOut'
    }, 0);
  }

  return (
    <div className="relative flex" ref={gallery}>
      <div className="cards-container flex w-full opacity-0">

        {cards.map((item: any, index: number) => (
          <div className="card-frame" key={index + "a"}>
            
            <div className={cardStyles.frame}>
              <article className={cardStyles.card}>

                <div className={cardStyles.innerBg} />

                <div className={cardStyles.glowWrapper}>
                  <div className={cardStyles.glowOne} />
                  <div className={cardStyles.glowTwo} />
                </div>

                <div className={cardStyles.content}>
                  <header>
                    <h1 className={cardStyles.badge}>{item.badge}</h1>
                  </header>

                  <h2 className={cardStyles.title}>{item.title}</h2>
                  <div className={cardStyles.divider} />
                  <p className={cardStyles.description}>
                    A sleek analytics dashboard to show insights and display multiple real-time statistical data management.
                  </p>

                  <ul className="flex flex-wrap gap-3 mt-7">
                    <span className={cardStyles.tag}>React</span>
                    <span className={cardStyles.tag}>TypeScript</span>
                  </ul>

                  <a href="#" className={cardStyles.button}>
                    View More
                  </a>
                </div>

                <figure className={cardStyles.imageWrapper}>
                  <img
                    src={item.imageUrl}
                    alt="Screenshot"
                    className={cardStyles.image}
                  />
                </figure>

              </article>
            </div>

          </div>
        ))}

      </div>

      {/* Click zones */}
      <div onClick={() => moveCards(1)} className="absolute w-1/3 h-full left-0 top-0 cursor-pointer" />
      <div onClick={() => moveCards(-1)} className="absolute w-1/3 h-full right-0 top-0 cursor-pointer" />
    </div>
  );
}

export default Gallery;
