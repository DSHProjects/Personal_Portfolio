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


  // Shift Logic
  const [index, setIndex] = useState(0);
  const [shift, setShift] = useState(0);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const rightShift = () => {
    if (!cardRef.current) return;
    const cardWidth = cardRef.current.offsetWidth;
    setShift(prev => prev - cardWidth);
    setIndex(prev => prev + 1);
    if (index >= projectItems.length - 1) {
      setIndex(0);
      setShift(0);
    }
  }


  // Revolve Logic
  const angle = Math.PI / 15;
  const numCards = projectItems.length;

  const [radius, setRadius] = useState(2000);
  const [rotate, setRotate] = useState(Math.PI / 2);

  // Set radius once load
  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.offsetWidth;
    setRadius(width);
  }, []);

  const cardPositions = useMemo(() => {
    const off = Math.trunc(numCards / 2);
    let start = -(off * angle) - rotate;

    return Array.from({ length: numCards }, () => {
      const x = Math.cos(start) * radius;
      const y = Math.sin(start) * radius;
      const tan = Math.tan(start);

      start += angle;

      return { x, y, tan };
    });
  }, [rotate, radius]);

  function revolve() {
    setRotate(prev => prev + angle);
  }

  return (
    <div 
      className="relative flex items-center w-full h-200 bg-amber-950 overflow-hidden"
      ref={containerRef}
    >
      <div className="relative flex w-full h-full transition-all duration-700 ease-in-out"
        style={{ transform: `translateX(${shift}px)` }}
      >
        {cardPositions.map((pos, index) => (
          <div
            key={index}
            ref={index === 0 ? cardRef : null}
            className="absolute left-[calc(50%-6.25rem)] flex flex-col w-50 h-50 bg-white rounded-full transition-all duration-1000 ease-in-out"
            style={{
              top: `${radius}px`,
              transform: `translate(${pos.x}px, ${pos.y}px)`
            }}
          />
        ))}
      </div>
      
      <button onClick={revolve} className="absolute right-4 bottom-4 w-20 h-10 bg-black text-white cursor-pointer">Click Here</button>
    </div>
  );
}

export default ProjectCardsRevolve;