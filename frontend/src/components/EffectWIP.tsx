import { useRef, useEffect, useState } from "react";

class Triangle {
  position: Vertex3D;
  vertices: Vertex3D[];
  angleX = 0;
  angleY = 0;
  angleZ = 0;

  constructor(x: number, y: number) {
    this.position = { x, y, z: 0 };

    const L = LENGTH;
    const h = Math.sqrt(3) / 2 * L;

    this.vertices = [
      { x: 0, y: 2 * h / 3, z: 0 },
      { x: -L / 2, y: -h / 3, z: 0 },
      { x: L / 2, y: -h / 3, z: 0 },
    ];
  }

  rotateX(v: Vertex3D, a: number): Vertex3D {
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    return { x: v.x, y: v.y * cos - v.z * sin, z: v.y * sin + v.z * cos };
  }

  rotateY(v: Vertex3D, a: number): Vertex3D {
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    return { x: v.x * cos - v.z * sin, y: v.y, z: v.x * sin + v.z * cos };
  }

  rotateZ(v: Vertex3D, a: number): Vertex3D {
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    return { x: v.x * cos - v.y * sin, y: v.x * sin + v.y * cos, z: v.z };
  }

  rotate(v: Vertex3D): Vertex3D {
    let r = this.rotateX(v, this.angleX);
    r = this.rotateY(r, this.angleY);
    r = this.rotateZ(r, this.angleZ);
    return r;
  }

  project(v: Vertex3D): Vertex2D {
    const scale = FOCAL_LENGTH / (FOCAL_LENGTH + v.z);
    return { x: v.x * scale, y: v.y * scale };
  }

  update(mouse: { x: number; y: number }) {
    const mouse3D = {
      x: -mouse.x,
      y: mouse.y,
      z: CAMERA_Z
    };

    const dir = {
      x: mouse3D.x + this.position.x,
      y: mouse3D.y - this.position.y,
      z: mouse3D.z
    };

    const distance = Math.sqrt(dir.x**2 + dir.y**2 + dir.z**2);

    if (distance > 1) {
      this.angleY = Math.atan2(-dir.x, dir.z);
      this.angleX = Math.atan2(dir.y, dir.z);
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    const rotated = this.vertices.map(v => this.rotate(v));
    const projected = rotated.map(v => this.project(v));

    ctx.beginPath();
    ctx.moveTo(projected[0].x + this.position.x, projected[0].y + this.position.y);
    ctx.lineTo(projected[1].x + this.position.x, projected[1].y + this.position.y);
    ctx.lineTo(projected[2].x + this.position.x, projected[2].y + this.position.y);
    ctx.closePath();
    ctx.stroke();
  }
}

const C_WIDTH = 1600;
const C_HEIGHT = 1000;
const LENGTH = 200;

const X_POS = 300;
const Y_POS = 300;

const CAMERA_Z = 1000;
const FOCAL_LENGTH = 300;

type Vertex2D = { x: number; y: number };
type Vertex3D = { x: number; y: number; z: number };

function EffectWIP() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let angleX = 0;
    let angleY = 0;
    let angleZ = 0;

    // --- Keyboard controls ---
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") angleX += 0.1;
      if (e.key === "ArrowDown") angleX -= 0.1;
      if (e.key === "ArrowLeft") angleY -= 0.1;
      if (e.key === "ArrowRight") angleY += 0.1;
      if (e.key === "q") angleZ -= 0.1;
      if (e.key === "e") angleZ += 0.1;
    };
    window.addEventListener("keydown", handleKey);

    // --- Mouse tracking ---
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      
      mouseRef.current = { x, y };
      setMouse({ x, y });

    };
    canvas.addEventListener("mousemove", handleMouseMove);

    // --- Triangle vertices ---
    const L = LENGTH;
    const h = Math.sqrt(3) / 2 * L;
    const vertices: Vertex3D[] = [
      { x: 0, y: 2 * h / 3, z: 0 },
      { x: -L / 2, y: -h / 3, z: 0 },
      { x: L / 2, y: -h / 3, z: 0 },
    ];

    // Compute triangle center
    const triangleCenter: Vertex3D = {
      x: (vertices[0].x + vertices[1].x + vertices[2].x) / 3,
      y: (vertices[0].y + vertices[1].y + vertices[2].y) / 3,
      z: (vertices[0].z + vertices[1].z + vertices[2].z) / 3,
    };

    // --- Rotation & projection functions ---
    const rotateX = (v: Vertex3D, a: number): Vertex3D => {
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      return { x: v.x, y: v.y * cos - v.z * sin, z: v.y * sin + v.z * cos };
    };

    const rotateY = (v: Vertex3D, a: number): Vertex3D => {
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      return { x: v.x * cos - v.z * sin, y: v.y, z: v.x * sin + v.z * cos };
    };

    const rotateZ = (v: Vertex3D, a: number): Vertex3D => {
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      return { x: v.x * cos - v.y * sin, y: v.x * sin + v.y * cos, z: v.z };
    };

    const rotate = (v: Vertex3D, ax: number, ay: number, az: number): Vertex3D => {
      let r = rotateX(v, ax);
      r = rotateY(r, ay);
      r = rotateZ(r, az);
      return r;
    };

    // Rotate around triangle center
    const rotateAroundCenter = (v: Vertex3D, center: Vertex3D, ax: number, ay: number, az: number) => {
      const translated = { 
        x: v.x - center.x, 
        y: v.y - center.y, 
        z: v.z - center.z 
      };
      const rotated = rotate(translated, ax, ay, az);
      return { x: rotated.x + center.x, y: rotated.y + center.y, z: rotated.z + center.z };
    };

    const project = (v: Vertex3D, f: number): Vertex2D => {
      const scale = f / (f + v.z);
      return { x: v.x * scale, y: v.y * scale };
    };

    // --- Animation loop ---
    function draw() {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Mouse in 3D space
      const mouse3D = { 
        x: -mouseRef.current.x, 
        y: mouseRef.current.y, 
        z: CAMERA_Z 
      };

      const dir = {
        x: mouse3D.x + X_POS,
        y: mouse3D.y - Y_POS,
        z: mouse3D.z,
      };

      const distance = Math.sqrt(dir.x ** 2 + dir.y ** 2 + dir.z ** 2);

      if (distance > 1) {
        angleY = Math.atan2(-dir.x, dir.z);
        angleX = Math.atan2(dir.y, dir.z);
      }

      // Rotate vertices around triangle center
      const rotated = vertices.map(v => rotateAroundCenter(v, triangleCenter, angleX, angleY, angleZ));
      const projected = rotated.map(v => project(v, FOCAL_LENGTH));

      // Draw triangle at canvas center
      ctx.strokeStyle = "red";
      ctx.beginPath();
      ctx.moveTo(projected[0].x + X_POS, projected[0].y + Y_POS);
      ctx.lineTo(projected[1].x + X_POS, projected[1].y + Y_POS);
      ctx.lineTo(projected[2].x + X_POS, projected[2].y + Y_POS);
      ctx.closePath();
      ctx.stroke();

      requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener("keydown", handleKey);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div>
      <h2>X:{mouse.x} Y:{mouse.y}</h2>
      <canvas className="border-2" ref={canvasRef} width={C_WIDTH} height={C_HEIGHT} />
    </div>
  );
}

export default EffectWIP;
