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
    let animationId: number | null = null;

    /* -------------------------------- */
    /* Canvas Setup                     */
    /* -------------------------------- */

    function resizeCanvas() {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas!.width = rect.width * dpr;
      canvas!.height = rect.height * dpr;

      canvas!.style.width = `${rect.width}px`;
      canvas!.style.height = `${rect.height}px`;

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      fields = createTriangleFields(canvas!, CAMERA);
      requestRender();
    }

    /* -------------------------------- */
    /* Mouse Tracking                   */
    /* -------------------------------- */

    function handlePointerMove(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();

      mouseRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
      requestRender();
    }

    /* -------------------------------- */
    /* Render Loop                      */
    /* -------------------------------- */

    function render() {
      animationId = null;

      const rect = canvas!.getBoundingClientRect();

      ctx!.clearRect(0, 0, rect.width, rect.height);

      let isAnimating = false;
      for (const field of fields) {
        isAnimating = field.update(mouseRef.current) || isAnimating;
        field.draw(ctx!);
      }

      if (isAnimating) requestRender();
    }

    function requestRender() {
      if (animationId === null) {
        animationId = requestAnimationFrame(render);
      }
    }

    /* -------------------------------- */
    /* Initialization                   */
    /* -------------------------------- */

    const resizeObserver = new ResizeObserver(resizeCanvas);

    resizeObserver.observe(container);

    window.addEventListener("pointermove", handlePointerMove);

    resizeCanvas();

    /* -------------------------------- */
    /* Cleanup                          */
    /* -------------------------------- */

    return () => {
      if (animationId !== null) cancelAnimationFrame(animationId);

      resizeObserver.disconnect();

      window.removeEventListener("pointermove", handlePointerMove);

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
