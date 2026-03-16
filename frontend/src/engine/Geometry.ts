import type { Vertex3D } from "../types/geometry";

/**
 * Creates vertices for an equilateral triangle centered at origin.
 */
export function createEquilateralTriangle(length: number): Vertex3D[] {

  const h = Math.sqrt(3) / 2 * length;

  return [
    { x: 0, y: (2 * h) / 3, z: 0 },
    { x: -length / 2, y: -h / 3, z: 0 },
    { x: length / 2, y: -h / 3, z: 0 }
  ];
}
