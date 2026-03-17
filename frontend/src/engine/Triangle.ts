import type { Vertex2D, Vertex3D } from "../types/geometry";

import { rotate } from "./Rotation";
import { project } from "./Projection";
import { createEquilateralTriangle } from "./Geometry";
import { Camera } from "./Camera";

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

    const rotated = this.vertices.map(v =>
      rotate(v, this.angleX, this.angleY, this.angleZ)
    );

    const projected = rotated.map(v =>
      project(v, this.camera.focalLength)
    );

    ctx.beginPath();

    ctx.moveTo(
      projected[0].x + this.position.x,
      projected[0].y + this.position.y
    );

    ctx.lineTo(
      projected[1].x + this.position.x,
      projected[1].y + this.position.y
    );

    ctx.lineTo(
      projected[2].x + this.position.x,
      projected[2].y + this.position.y
    );

    ctx.closePath();
    ctx.stroke();
  }
}