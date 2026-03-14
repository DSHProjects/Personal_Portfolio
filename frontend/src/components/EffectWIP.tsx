import { useRef, useEffect, useState } from "react";
import { Triangle } from "../engine/Triangle.ts"

const C_WIDTH = 1600;
const C_HEIGHT = 1000;
const LENGTH = 200;

const CAMERA_Z = 500;
const FOCAL_LENGTH = 400;

function EffectWIP() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // --- Mouse tracking ---
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      mouseRef.current = { x, y };
      setMouse({ x, y });
    };

    canvas.addEventListener("mousemove", handleMouseMove);

    // --- Create triangles ---
    // const triangles = [
    //   new Triangle(300, 300, LENGTH, CAMERA_Z, FOCAL_LENGTH),
    //   new Triangle(600, 400, LENGTH, CAMERA_Z, FOCAL_LENGTH),
    //   new Triangle(900, 200, LENGTH, CAMERA_Z, FOCAL_LENGTH),
    //   new Triangle(1200, 500, LENGTH, CAMERA_Z, FOCAL_LENGTH),
    // ];

    const L = 80;
    const h = Math.sqrt(3)/2 * L;
    const rows = 6;
    const cols = 10;

    const triangles: Triangle[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // center position for this triangle
        const x = c * L + (r % 2) * (L / 2);
        const y = r * h;

        const tri = new Triangle(x, y, L, CAMERA_Z, FOCAL_LENGTH);
        
        triangles.push(tri);
      }
    }

    // --- Animation loop ---
    function draw() {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const tri of triangles) {
        tri.update(mouseRef.current);
        tri.draw(ctx);
      }

      requestAnimationFrame(draw);
    }

    draw();

    return () => {
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div>
      <h2>
        X:{mouse.x} Y:{mouse.y}
      </h2>

      <canvas
        className="border-2"
        ref={canvasRef}
        width={C_WIDTH}
        height={C_HEIGHT}
      />
    </div>
  );
}

export default EffectWIP;
