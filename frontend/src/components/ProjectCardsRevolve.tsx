import { useState, useRef, useMemo, useEffect } from "react";

// TODO: replace with Sanity query (Or any Headless CMS)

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

function ProjectCardsRevolve() {

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Set refs
  useEffect(() => {
    if (!containerRef.current || !cardRef.current) return;

    const width = containerRef.current.offsetWidth;
    const cardWidth = cardRef.current.offsetWidth;

    setCardWidth(cardWidth);
    setRadius(width - cardWidth);
    
  }, []);

  // Revolve Logic
  const angle: number = Math.PI / 7;
  const startAngle: number = Math.PI/2;
  const numCards: number = projectItems.length;

  const [radius, setRadius] = useState(2000.0);
  const [rotate, setRotate] = useState(0.0);
  const [cardWidth, setCardWidth] = useState(200.0);

  const [cardPositions, setCardPositions] = useState(
    Array.from({ length: projectItems.length }, () => ({ x: 0, y: 0 }))
  );

  function updateCardPositions() {
    const numCards = projectItems.length;
    const off = 2; // middle card
    let start = -(off * angle) - startAngle;
    let lastPos = { x: 0, y: 0 }; // local tracker

    const positions = Array.from({ length: numCards }, (_, index) => {
      if (index <= 4) {
        const x = Math.cos(start) * radius;
        const y = Math.sin(start) * radius;
        lastPos = { x, y }; // store last computed
        start += angle;
        return lastPos;
      } else {
        return lastPos; // reuse last computed
      }
    });

    setCardPositions(positions);
  }

  useEffect(() => {
    updateCardPositions();
  }, [projectItems, radius, rotate]);

  function revolve() {
    setCardPositions(prev => {
      const copy = [...prev];
      const temp = copy.pop();
      if (temp) copy.unshift(temp);
      return copy;
    });
  }

  return (
    <div 
      className="flex w-full h-150 bg-amber-950 overflow-hidden"
      ref={containerRef}
    >
      <div className="relative flex w-full"
        style={{
          transform: `rotate(${rotate}rad)`,
          height: `${radius * 2 + cardWidth}px`,
        }}
      >
        {projectItems.map((item, index) => (
          <div
            key={index}
            ref={index === 0 ? cardRef : null}
            className="absolute left-[calc(50%-18.75rem)] flex flex-col w-150 bg-white transition-all duration-500 ease-in-out"
            style={{
              top: `${radius}px`,
              transform: `translate(${cardPositions[index].x}px, ${cardPositions[index].y}px)`,
              
            }}
          >
            <img src="/test.jpg" alt="test image" />
            <h1 className="text-black">{projectItems[index].title}</h1>
          </div>
        ))}
      </div>
      
      <button onClick={revolve} className="absolute right-4 bottom-100 w-20 h-10 bg-black text-white cursor-pointer">Click Here</button>
    </div>
  );
}

export default ProjectCardsRevolve;
