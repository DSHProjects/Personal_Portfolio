import { useRef, useEffect } from "react";
import { DiagonalDirection } from "../engine/DiagonalDirection.ts";
import { Triangle } from "../engine/Triangle.ts";
import { Camera } from "../engine/Camera.ts";

/* =========================================================
   CAMERA / PROJECTION SETTINGS
   Controls perspective projection used by all triangles.
   ========================================================= */

/**
 * Camera settings for 3D projection.
 *
 * @param z - Distance of the camera from the scene along the Z-axis. 
 *            Larger values push the camera further back and reduce perspective distortion.
 * @param focalLength - The focal length of the camera. 
 *                      Larger values zoom in; smaller values zoom out.
 */
const CAMERA = new Camera(200, 300);

/* =========================================================
   GRID SETTINGS
   Defines the triangular grid layout.
   ========================================================= */

/**
 * GRID configuration for the triangle grid.
 *
 * @property rows - Number of rows in the grid.
 * @property cols - Number of columns in the first row.
 * @property triangleLength - Side length of each triangle.
 * @property offsetX - Horizontal offset applied to the entire grid.
 * @property offsetY - Vertical offset applied to the entire grid.
 * @property diagonalScale - Amount each row shortens horizontally. 
 *                           Produces a diagonal triangular effect.
 * @property diagonalDirection - The corner where cutoff ends.
 * 
 * Example usage:
 *   GRID.rows = 12;
 *   GRID.cols = 25;
 *   GRID.diagonalScale = 2;
 */
const GRID = {
  rows: 10,
  cols: 21,
  triangleLength: 80,
  offsetX: 0,
  offsetY: 30,
  diagonalScale: 2,
  diagonalDirection: DiagonalDirection.BottomRight
};

/* =========================================================
   COLOR / GRADIENT SETTINGS
   Controls the color gradient across the triangle grid.
   ========================================================= */

/**
 * COLOR configuration for the triangle gradient.
 *
 * @property start - RGB color at the start of the gradient (object with r,g,b properties).
 * @property end - RGB color at the end of the gradient (object with r,g,b properties).
 * @property angle - Direction of the gradient in degrees. 
 *                   0 = horizontal (left → right), 90 = vertical (top → bottom), 45 = diagonal.
 * @property strength - Controls how aggressively the gradient shifts toward the end color.
 *                      1   = linear
 *                      >1  = slower start, faster finish
 *                      <1  = faster start
 *
 * Example usage:
 *   COLOR.angle = 90;       // vertical gradient
 *   COLOR.strength = 2.5;   // more aggressive shift toward end color
 */
const COLOR = {
  start: { r: 255, g: 0, b: 0 },
  end: { r: 0, g: 0, b: 255 },
  angle: 45,
  strength: 2.6
};

/* =========================================================
   EFFECT COMPONENT
   Canvas-based animated triangle grid.
   ========================================================= */

function EffectWIP() {

  /** Container used to track size */
  const containerRef = useRef<HTMLDivElement | null>(null);

  /** Canvas element */
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  /** Mouse position stored in a ref to avoid rerenders */
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {

    const canvas = canvasRef.current;
    const container = containerRef.current;

    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    /* -----------------------------------------------------
       Resize Handling
       Keeps the canvas matched to the container size.
       ----------------------------------------------------- */

    const resizeObserver = new ResizeObserver(entries => {

      const rect = entries[0].contentRect;

      canvas.width = rect.width;
      canvas.height = rect.height;
    });

    resizeObserver.observe(container);

    /* -----------------------------------------------------
       Scene Setup
       ----------------------------------------------------- */

    const triangles = createTriangleGrid();

    /* -----------------------------------------------------
       Mouse Handling
       ----------------------------------------------------- */

    const handleMouseMove = createMouseHandler(canvas);
    window.addEventListener("mousemove", handleMouseMove);

    /* -----------------------------------------------------
       Animation Loop
       ----------------------------------------------------- */

    function render() {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const tri of triangles) {

        const t = getGradientValue(tri.row, tri.col);

        ctx.strokeStyle = getGradientColor(t);

        tri.update(mouseRef.current);
        tri.draw(ctx);
      }

      requestAnimationFrame(render);
    }

    render();

    /* -----------------------------------------------------
       Cleanup
       ----------------------------------------------------- */

    return () => {

      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();

    };

  }, []);

  /* =========================================================
     MOUSE HANDLING
     Tracks mouse position relative to the canvas.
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
     Produces a triangular grid layout using equilateral
     triangle spacing.
     ========================================================= */

  function createTriangleGrid(): Triangle[] {

    const triangles: Triangle[] = [];

    const L = GRID.triangleLength;
    const h = Math.sqrt(3) / 2 * L;

    for (let r = 0; r < GRID.rows; r++) {

      const cutoff = r * GRID.diagonalScale;

      for (let c = 0; c < GRID.cols; c++) {

        /* -------------------------------------------
          Diagonal masking
          ------------------------------------------- */

        switch (GRID.diagonalDirection) {

          case DiagonalDirection.BottomLeft:
            if (c < cutoff) continue;
            break;

          case DiagonalDirection.BottomRight:
            if (c > GRID.cols - cutoff) continue;
            break;

          case DiagonalDirection.TopLeft:
            if (c < (GRID.rows - r) * GRID.diagonalScale) continue;
            break;

          case DiagonalDirection.TopRight:
            if (c > GRID.cols - (GRID.rows - r) * GRID.diagonalScale) continue;
            break;

        }

        /* -------------------------------------------
          Positioning
          ------------------------------------------- */

        const x =
          (c / 2) * L +
          (r % 2) * (L / 2) +
          GRID.offsetX;

        const y =
          r * h +
          GRID.offsetY;

        const tri = new Triangle(x, y, L, CAMERA);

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
    }

    return triangles;
  }

  /* =========================================================
     COLOR HELPERS
     Generates a diagonal gradient across the grid.
     ========================================================= */

  function getGradientValue(row: number, col: number) {

    const angleRad = (COLOR.angle * Math.PI) / 180;

    const dirX = Math.cos(angleRad);
    const dirY = Math.sin(angleRad);

    const maxX = GRID.cols - 1;
    const maxY = GRID.rows - 1;

    // normalize row/col into 0–1 space
    const x = col / maxX;
    const y = row / maxY;

    // project onto gradient direction
    let t = x * dirX + y * dirY;

    // normalize result to 0–1
    t = (t + 1) / 2;

    // apply strength curve
    t = Math.pow(t, COLOR.strength);

    return Math.min(1, Math.max(0, t));
  }

  function getGradientColor(t: number) {

    const r =
      Math.floor(COLOR.start.r * (1 - t) + COLOR.end.r * t);

    const g =
      Math.floor(COLOR.start.g * (1 - t) + COLOR.end.g * t);

    const b =
      Math.floor(COLOR.start.b * (1 - t) + COLOR.end.b * t);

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
