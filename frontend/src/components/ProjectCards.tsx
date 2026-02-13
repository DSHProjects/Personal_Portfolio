import { useState, useRef } from "react";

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

function ProjectCards() {
  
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

  return (
    <div 
      className="relative flex items-center bg-amber-500 overflow-hidden"
      ref={containerRef}
    >
      <div className="flex w-full h-full  transition-all duration-700 ease-in-out"
        style={{ transform: `translateX(${shift}px)` }}
      >
        {projectItems.map((item, index) => (
          <div
            key={index} // TODO: Give these unique ID's in the future.
            ref={index === 0 ? cardRef : null}
            className="flex flex-col min-w-1/3 max-w-1/3 p-10"
          >
            <img src="/test.jpg" alt="test image" />
            <h1>{item.title}</h1>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
      
      <button onClick={rightShift} className="absolute right-4 bottom-4 w-20 h-10 bg-black text-white cursor-pointer">Click Here</button>
    </div>
  );
}

export default ProjectCards;