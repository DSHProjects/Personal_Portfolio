import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

function AboutCards() {

  const root = useRef<HTMLDivElement | null>(null);

  /**
   * Utility to query elements within the navbar root
   * @param query CSS selector
   * @returns Array of HTMLElements matching the selector
   */
  function q(query: string): HTMLElement[] {
    return gsap.utils.toArray(query, root.current) as HTMLElement[];
  }

  let temp = [1,2,3];

  function moveToFrontByIndex(arr: any[], index: number) {
    if (index < 0 || index >= arr.length) return arr; // invalid index
    const [item] = arr.splice(index, 1); // remove the element
    arr.unshift(item);                   // add it to the front
    return arr;
  }

  // =====================
  // Start Of Animation
  // =====================
  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".info-card");

    gsap.set(root.current, { perspective: 10000 });

    const spacing = 110;

    // =====================
    // ORDER (source of truth)
    // =====================
    let order = cards.map((_, i) => i);

    // =====================
    // RENDER FUNCTION
    // =====================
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
          {
            x: currentX,
            y: currentY,
            z: currentZ,
          },
          {
            x: position * spacing,
            y: 500 + position * 20,
            z: -position * 1000,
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

    // initial layout
    render();

    // =====================
    // CLICK HANDLER
    // =====================
    cards.forEach((card, i) => {
      card.addEventListener("click", () => {

        // remove clicked card from current order
        order = order.filter(index => index !== i);

        // put it at FRONT (visually RIGHT)
        order.unshift(i);

        render();
      });
    });

  }, []);
  

  return (
    <div className="relative flex flex-col w-1/2" ref={root}>

      {temp.map((index) => (
        <div
          key={index}
          className="info-card absolute  w-250 h-150 bg-black border rounded-2xl shadow-2xl flex items-center"

        >
          <span
            className="text-center text-8xl text-green-500"
            style={{
              textShadow: `
                0 0 50px #00ff00,
                0 0 5px #00ff00,
                0 0 5px #00ff00,
                0 0 50px #00ff00
              `
            }}
          >
            I Love to Build Animated Apps
          </span>
        </div>
      ))}

    </div>
  );

}

export default AboutCards;
