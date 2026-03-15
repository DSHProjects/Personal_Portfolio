import { useRef, useEffect, useState } from "react";
import { Triangle } from "../engine/Triangle.ts";

/* =========================================================
   CAMERA / PROJECTION SETTINGS
   ========================================================= */

const CAMERA = {
  z: 200,
  focalLength: 250
};

/* =========================================================
   GRID SETTINGS
   Controls how the triangle grid is generated.
   ========================================================= */

const GRID = {
  rows: 11,
  cols: 21,
  triangleLength: 80,

  offsetX: 0,
  offsetY: 30,

  /**
   * Amount each row shrinks horizontally.
   * Creates a diagonal triangular layout.
   */
  diagonalScale: 3
};

/* =========================================================
   COLOR SETTINGS
   Controls the diagonal gradient.
   ========================================================= */

const COLOR = {
  start: { r: 255, g: 0, b: 0 }, // top-left
  end: { r: 0, g: 0, b: 255 }    // bottom-right
};

/* =========================================================
   EFFECT COMPONENT
   ========================================================= */

function EffectWIP() {

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {

    const canvas = canvasRef.current;
    const container = containerRef.current;

    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeObserver = new ResizeObserver(entries => {
      const rect = entries[0].contentRect;

      canvas.width = rect.width;
      canvas.height = rect.height;
    });

    resizeObserver.observe(container);

    const triangles = createTriangleGrid();

    const handleMouseMove = createMouseHandler(canvas);
    window.addEventListener("mousemove", handleMouseMove);

    function draw() {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const tri of triangles) {

        const t = getDiagonalGradientValue(tri.row, tri.col);

        ctx.strokeStyle = getGradientColor(t);

        tri.update(mouseRef.current);
        tri.draw(ctx);
      }

      requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
    };

  }, []);

  /* =========================================================
     MOUSE HANDLING
     ========================================================= */

  function createMouseHandler(canvas: HTMLCanvasElement) {
    return (e: MouseEvent) => {

      const rect = canvas.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      mouseRef.current = { x, y };
    };
  }

  /* =========================================================
     GRID GENERATION
     Creates the triangular grid layout.
     ========================================================= */

  function createTriangleGrid(): Triangle[] {

    const triangles: Triangle[] = [];

    const L = GRID.triangleLength;
    const h = Math.sqrt(3) / 2 * L;

    let gridCol = GRID.cols;

    for (let r = 0; r < GRID.rows; r++) {

      for (let c = 0; c < gridCol; c++) {

        const x = (c / 2) * L + (r % 2) * (L / 2) + GRID.offsetX;
        const y = r * h + GRID.offsetY;

        const tri = new Triangle(
          x,
          y,
          L,
          CAMERA.z,
          CAMERA.focalLength
        );

        // store grid position for gradient
        tri.row = r;
        tri.col = c;

        if ((r + c) % 2 === 0) {
          tri.angleZ = Math.PI;
          tri.position.y += h / 3;
        }

        if (r % 2 === 0) {
          tri.position.x += L / 2;
        }

        triangles.push(tri);
      }

      gridCol -= GRID.diagonalScale;
    }

    return triangles;
  }

  /* =========================================================
     COLOR HELPERS
     ========================================================= */

  function getDiagonalGradientValue(row: number, col: number) {

    const maxDiag = (GRID.rows - 1) + (GRID.cols - 1);

    return (row + col) / maxDiag;
  }

  function getGradientColor(t: number) {

    const r = Math.floor(COLOR.start.r * (1 - t) + COLOR.end.r * t);
    const g = Math.floor(COLOR.start.g * (1 - t) + COLOR.end.g * t);
    const b = Math.floor(COLOR.start.b * (1 - t) + COLOR.end.b * t);

    return `rgb(${r},${g},${b})`;
  }

  /* =========================================================
     RENDER
     ========================================================= */

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "100%" }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
      />
    </div>
  );
}

export default EffectWIP;
