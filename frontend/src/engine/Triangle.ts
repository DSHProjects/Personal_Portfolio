import type { Vertex2D, Vertex3D } from "../types/geometry";

export class Triangle {

  CAMERA_Z = 500;
  FOCAL_LENGTH = 400;

  position: Vertex3D;
  vertices: Vertex3D[];
  angleX = 0;
  angleY = 0;
  angleZ = 0;

  constructor(x: number, y: number, length: number, cameraZ: number, focalLength:number) {
    this.position = { x, y, z: 0 };

    const L = length;
    const h = Math.sqrt(3) / 2 * L;

    this.vertices = [
      { x: 0, y: 2 * h / 3, z: 0 },
      { x: -L / 2, y: -h / 3, z: 0 },
      { x: L / 2, y: -h / 3, z: 0 },
    ];

    this.CAMERA_Z = cameraZ;
    this.FOCAL_LENGTH = focalLength;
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
    const scale = this.FOCAL_LENGTH / (this.FOCAL_LENGTH + v.z);
    return { x: v.x * scale, y: v.y * scale };
  }

  update(mouse: { x: number; y: number }) {
    const mouse3D = {
      x: -mouse.x,
      y: mouse.y,
      z: this.CAMERA_Z
    };

    const dir = {
      x: mouse3D.x + this.position.x,
      y: mouse3D.y - this.position.y,
      z: mouse3D.z
    };

    const distance = Math.sqrt(dir.x**2 + dir.y**2 + dir.z**2);

    const smoothing = 0.05;
    if (distance < 600) {
      const targetY = Math.atan2(-dir.x, dir.z);
      const targetX = Math.atan2(dir.y, dir.z);

      this.angleY += (targetY - this.angleY) * smoothing;
      this.angleX += (targetX - this.angleX) * smoothing;
    }
    else if (distance > 1) {

      const targetY = Math.atan2(0, dir.z);
      const targetX = Math.atan2(0, dir.z);

      this.angleY += (targetY - this.angleY) * smoothing;
      this.angleX += (targetX - this.angleX) * smoothing;

    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    const rotated = this.vertices.map(v => this.rotate(v));
    const projected = rotated.map(v => this.project(v));

    ctx.strokeStyle = "red";

    ctx.beginPath();
    ctx.moveTo(projected[0].x + this.position.x, projected[0].y + this.position.y);
    ctx.lineTo(projected[1].x + this.position.x, projected[1].y + this.position.y);
    ctx.lineTo(projected[2].x + this.position.x, projected[2].y + this.position.y);
    ctx.closePath();
    ctx.stroke();
  }
}
