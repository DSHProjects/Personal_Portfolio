import { useState, useRef, useEffect } from "react";

// TODO: 
// 1. Replace with Sanity query (Or any Headless CMS)
// 2. Change cards to be placed one after the other on left shifting

type Project = {
  title: string;
  description: string;
  teckStack: string[];
  imgurl: string;
}

const projectItems: Project[] = [
  { title: 'Project 1', description: 'Project 1 description', teckStack: ['test', 'test2', 'test3'], imgurl: '/test.jpg'},
  { title: 'Project 2', description: 'Project 2 description', teckStack: ['test', 'test2', 'test3'], imgurl: '/test.jpg'},
  { title: 'Project 3', description: 'Project 3 description', teckStack: ['test', 'test2', 'test3'], imgurl: '/test.jpg'},
  { title: 'Project 4', description: 'Project 4 description', teckStack: ['test', 'test2', 'test3'], imgurl: '/test.jpg'},
  { title: 'Project 5', description: 'Project 5 description', teckStack: ['test', 'test2', 'test3'], imgurl: '/test.jpg'},
  { title: 'Project 6', description: 'Project 6 description', teckStack: ['test', 'test2', 'test3'], imgurl: '/test.jpg'},
  { title: 'Project 7', description: 'Project 7 description', teckStack: ['test', 'test2', 'test3'], imgurl: '/test.jpg'},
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
    console.log("Right Called");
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
    console.log("Left Called");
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
      className="relative flex items-center overflow-hidden"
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
            className="flex p-5 min-w-1/3 max-w-1/3"
          >
            <article className="flex p-10 min-w-full max-w-full bg-gray-900 rounded-4xl shadow-[0_0_20px_rgba(0,255,255,1)]">
              <div className="flex flex-col max-w-1/3">
                <header>
                  <h1 className="text-xl px-4 py-1 w-fit bg-purple-950 rounded-4xl">Web App</h1>
                </header>

                <h2 className="text-4xl mt-7">Creative Dashboard</h2>

                <hr className="w-1/5 mt-2 border-gray-400" />

                <p className="mt-7 text-lg text-gray-500">
                  A sleek analytics dashboard to show insights and display multiple real-time statistical data management.
                </p>

                <ul className="flex flex-wrap gap-3 mt-7 text-center">
                  <span className="w-min border border-gray-500 text-lg px-4 py-0.5 bg-[rgba(255,255,255,0.15)] rounded-lg">React</span>
                  <span className="w-min border border-gray-500 text-lg px-4 py-0.5 bg-[rgba(255,255,255,0.15)] rounded-lg">TypeScript</span>
                </ul>

                <a href="#" className="mt-12 block text-3xl text-center py-3 rounded-2xl border border-blue-600 bg-[linear-gradient(to_right,rgba(59,130,246,0.3),rgba(30,58,138,0.15))]">
                  View More
                </a>
              </div>
              <figure className="flex flex-col pl-10 w-full max-w-2/3">
                <img src="/test.jpg" alt="Screenshot of Creative Dashboard project" className="rounded-2xl object-cover" />
              </figure>
            </article>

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
