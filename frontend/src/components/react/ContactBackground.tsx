import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

function ContactBackground() {

  const root = useRef<HTMLDivElement | null>(null);

  /**
   * Utility to query elements within the navbar root
   * @param query CSS selector
   * @returns Array of HTMLElements matching the selector
   */
  function q(query: string): HTMLElement[] {
    return gsap.utils.toArray(query, root.current) as HTMLElement[];
  }

  // Styling Animation
  useGSAP(() => {


  }, []);


  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" ref={root}>


    </div>
  );
}

export default ContactBackground;
