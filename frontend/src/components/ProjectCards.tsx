import { useState, useRef, useEffect } from "react";

// TODO: 
// 1. Replace with Sanity query (Or any Headless CMS)
// 2. Change cards to be placed one after the other on left shifting

type Project = {
  title: string;
  description: string;
}

const projectItems: Project[] = [
  { title: 'Project 1', description: 'Project 1 description'},
  { title: 'Project 2', description: 'Project 2 description'},
  { title: 'Project 3', description: 'Project 3 description'},
  { title: 'Project 4', description: 'Project 4 description'},
  { title: 'Project 5', description: 'Project 5 description'},
  { title: 'Project 6', description: 'Project 6 description'},
  { title: 'Project 7', description: 'Project 7 description'},
]

  // Card index
  let c1 = 0;
  let c2 = 1;
  let c3 = 2;

  // Buffer Card index
  let b1 = 0;

function ProjectCards() {

  const [shift, setShift] = useState(0);
  const [shifted, setShifted] = useState(false);
  const [cardWidth, setCardWidth] = useState(200.0);

  const [displayItem, setDisplayItem] = useState([
    projectItems[c1],
    projectItems[c2],
    projectItems[c3]
  ]);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const animatingRef = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !cardRef.current) return;
    setCardWidth(cardRef.current.offsetWidth);
  }, []);


  const rightShift = () => {
    if (!cardRef.current || animatingRef.current) return;

    animatingRef.current = true; 
    
    setShifted(false);

    b1 = c3 === projectItems.length - 1 ? 0 : c3 + 1;

    // Add buffer card for smooth shift animation
    setDisplayItem([
        projectItems[c1],
        projectItems[c2],
        projectItems[c3],
        projectItems[b1]
      ]);
    
    setShift((prevShift) => prevShift - cardWidth);

    const handleAnimationEnd = () => {
      c1 = c2;
      c2 = c3;
      c3 = b1;

      // Remove buffer card after animation completes
      setDisplayItem([
        projectItems[c1],
        projectItems[c2],
        projectItems[c3]
      ]);

      // Re-enable transition for next animation
      setShifted(true);

      setShift((prevShift) => prevShift + cardWidth);

      // Unlock carousel
      animatingRef.current = false;
    };

    if (containerRef.current) {
      containerRef.current.addEventListener(
        "transitionend", 
        handleAnimationEnd, 
        { once: true }
      );
    }
  }


  const leftShift = () => {
    if (!cardRef.current || animatingRef.current) return;

    animatingRef.current = true;

    setShifted(true);

    b1 = c1 === 0 ? projectItems.length - 1 : c1 - 1;

    // Add buffer card to the front
    setDisplayItem([
      projectItems[b1],
      projectItems[c1],
      projectItems[c2],
      projectItems[c3]
    ]);

    // Move container left instantly so c1 is still visible
    setShift(-cardWidth);

    requestAnimationFrame(() => {
      setShifted(false);
      setShift(0);
    });

    const handleAnimationEnd = () => {
      c3 = c2;
      c2 = c1;
      c1 = b1;

      setDisplayItem([
        projectItems[c1],
        projectItems[c2],
        projectItems[c3]
      ]);

      setShift(0);
      animatingRef.current = false;
    };

    containerRef.current?.addEventListener(
      "transitionend",
      handleAnimationEnd,
      { once: true }
    );
  };


  return (
    <div 
      className="relative flex items-center bg-amber-500 overflow-hidden"
      ref={containerRef}
    >
      {/* Card Container */}
      <div className="flex w-full h-full transition-all duration-700 ease-in-out"
      style={{ 
        transform: `translateX(${shift}px)`,
        transition: !shifted ? "transform 0.7s ease-in-out" : "none", 
      }}
      >
        {displayItem.map((item, index) => (
          <div
            key={item.title + index}
            ref={index === 0 ? cardRef : null}
            className="flex flex-col min-w-1/3 max-w-1/3 p-10 transition-all duration-700 ease-in-out"
          >
            <img src="/test.jpg" alt="test image" />
            <h1>{item.title}</h1>
            <p>{item.description}</p> 
          </div>
        ))}
      </div>

      {/* PrevCard Scroll Area */}
      <div onClick={leftShift} className="absolute w-1/3 h-full cursor-pointer"></div>

      {/* NextCard Scroll Area */}
      <div onClick={rightShift} className="absolute w-1/3 h-full right-0 cursor-pointer"></div>

    </div>
  );

}

export default ProjectCards;
