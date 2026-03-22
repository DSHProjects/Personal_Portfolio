import { useRef, useEffect } from "react";
import { Camera } from "../../engine/Camera.ts";
import { TriangleField } from "../../engine/TriangleField.ts";
import { createTriangleFields } from "../../scenes/createTriangleFields.ts";
import { Star } from "../../engine/Star.ts";

const CAMERA = new Camera(150, 300);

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

      fields = createTriangleFields(canvas, CAMERA);

      // Create stars when loaded
      stars = [];
      for (let i = 0; i < 500; i++) {
        stars.push(createStar(canvas.width, canvas.height, canvas.getBoundingClientRect().left, canvas.getBoundingClientRect().top));
      }

    });

    resizeObserver.observe(container);

    /* ------------------------------------------------ */
    /* Create Star Helper                               */
    /* ------------------------------------------------ */

    function createStar(width: number, height: number, left: number, top: number) {
      let x: number, y: number;

      x = Math.random() + 1 * width + left;
      y = Math.random() + 1 * height + top;

      return new Star(x, y);
    }

    /* ------------------------------------------------ */
    /* Create Multiple Fields                           */
    /* ------------------------------------------------ */

    let fields: TriangleField[] = [];

    let stars: Star[] = [];

    /* ------------------------------------------------ */
    /* Mouse Tracking                                   */
    /* ------------------------------------------------ */

    window.addEventListener("mousemove", e => {

      const rect = canvas.getBoundingClientRect();

      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };

    });

    /* ------------------------------------------------ */
    /* Render Loop                                      */
    /* ------------------------------------------------ */

    function render() {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const star of stars) {

        star.update();
        star.draw(ctx);

      }

      for (const field of fields) {

        field.update(mouseRef.current);
        field.draw(ctx);

      }

      requestAnimationFrame(render);

    }

    render();

  }, []);

  return (
    <div ref={containerRef} style={{ width: "100%", height: "100%" }}>
      <canvas ref={canvasRef} className="w-full h-full"/>
    </div>
  );
}

export default EffectWIP;
