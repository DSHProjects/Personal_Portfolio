import type { Vertex2D, Vertex3D } from "../types/geometry";

// Projection.ts
export function projectInto(v: Vertex3D, focal: number, out: Vertex2D) {
  const scale = focal / (focal + v.z);
  out.x = v.x * scale;
  out.y = v.y * scale;
}
