import type { Vertex2D, Vertex3D } from "../types/geometry";

import { rotate } from "./Rotation";
import { createEquilateralTriangle } from "./Geometry";
import { Camera } from "./Camera";
import { projectInto } from "./Projection";

export class Triangle {

  row = 0;
  col = 0;

  position: Vertex2D;
  vertices: Vertex3D[];

  angleX = 0;
  angleY = 0;
  angleZ = 0;

  smoothing = 0.02;
  interactionRadius = 250;

  camera: Camera;

  rotated: Vertex3D[] = [
    { x: 0, y: 0, z: 0 },
    { x: 0, y: 0, z: 0 },
    { x: 0, y: 0, z: 0 }
  ];

  projected: Vertex2D[] = [
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 }
  ];

  constructor(
    x: number,
    y: number,
    length: number,
    camera: Camera
  ) {

    this.position = { x, y };
    this.vertices = createEquilateralTriangle(length);
    this.camera = camera;
  }

  update(mouse: Vertex2D) {

    const mouse3D = {
      x: -mouse.x,
      y: mouse.y,
      z: this.camera.z
    };

    const dir = {
      x: mouse3D.x + this.position.x,
      y: mouse3D.y - this.position.y,
      z: mouse3D.z
    };

    const distance = Math.sqrt(dir.x ** 2 + dir.y ** 2);

    let targetX = 0;
    let targetY = 0;

    if (distance < this.interactionRadius) {
      targetY = Math.atan2(-dir.x, dir.z);
      targetX = Math.atan2(dir.y, dir.z);
    }

    this.angleY += (targetY - this.angleY) * this.smoothing;
    this.angleX += (targetX - this.angleX) * this.smoothing;
  }

  draw(ctx: CanvasRenderingContext2D) {
    // Rotate vertices into reusable rotated array
    for (let i = 0; i < 3; i++) {
      const r = rotate(this.vertices[i], this.angleX, this.angleY, this.angleZ);
      this.rotated[i].x = r.x;
      this.rotated[i].y = r.y;
      this.rotated[i].z = r.z;
    }

    // Project vertices into reusable projected array (no new objects)
    for (let i = 0; i < 3; i++) {
      projectInto(this.rotated[i], this.camera.focalLength, this.projected[i]);
    }

    // Draw triangle
    ctx.beginPath();
    ctx.moveTo(
      this.projected[0].x + this.position.x,
      this.projected[0].y + this.position.y
    );
    ctx.lineTo(
      this.projected[1].x + this.position.x,
      this.projected[1].y + this.position.y
    );
    ctx.lineTo(
      this.projected[2].x + this.position.x,
      this.projected[2].y + this.position.y
    );
    ctx.closePath();
    ctx.stroke();
  }
}
