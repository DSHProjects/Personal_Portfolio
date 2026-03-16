import type { Vertex2D, Vertex3D } from "../types/geometry";

/**
 * Projects a 3D vertex onto a 2D plane using perspective projection.
 */
export function project(
  v: Vertex3D,
  focalLength: number
): Vertex2D {

  const scale = focalLength / (focalLength + v.z);

  return {
    x: v.x * scale,
    y: v.y * scale
  };
}
