
import { useRef, useEffect } from "react";

import { Camera } from "../../engine/Camera.ts";
import { TriangleField } from "../../engine/TriangleField.ts";
import { createTriangleFields } from "../../scenes/createTriangleFields.ts";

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

    let fields: TriangleField[] = [];
    let animationId = 0;

    /* -------------------------------- */
    /* Canvas Setup                     */
    /* -------------------------------- */

    function resizeCanvas() {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      canvas!.width = rect.width * dpr;
      canvas!.height = rect.height * dpr;

      canvas!.style.width = `${rect.width}px`;
      canvas!.style.height = `${rect.height}px`;

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      fields = createTriangleFields(canvas!, CAMERA);
    }

    /* -------------------------------- */
    /* Mouse Tracking                   */
    /* -------------------------------- */

    function handleMouseMove(event: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();

      mouseRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    }

    /* -------------------------------- */
    /* Render Loop                      */
    /* -------------------------------- */

    function render() {
      const rect = canvas!.getBoundingClientRect();

      ctx!.clearRect(0, 0, rect.width, rect.height);

      for (const field of fields) {
        field.update(mouseRef.current);
        field.draw(ctx!);
      }

      animationId = requestAnimationFrame(render);
    }

    /* -------------------------------- */
    /* Initialization                   */
    /* -------------------------------- */

    const resizeObserver = new ResizeObserver(resizeCanvas);

    resizeObserver.observe(container);

    window.addEventListener("mousemove", handleMouseMove);

    resizeCanvas();
    render();

    /* -------------------------------- */
    /* Cleanup                          */
    /* -------------------------------- */

    return () => {
      cancelAnimationFrame(animationId);

      resizeObserver.disconnect();

      window.removeEventListener("mousemove", handleMouseMove);

      fields = [];
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full"
      />
    </div>
  );
}

export default EffectWIP;
