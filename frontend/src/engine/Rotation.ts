import type { Vertex3D } from "../types/geometry";

export function rotateX(v: Vertex3D, angle: number): Vertex3D {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  return {
    x: v.x,
    y: v.y * cos - v.z * sin,
    z: v.y * sin + v.z * cos
  };
}

export function rotateY(v: Vertex3D, angle: number): Vertex3D {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  return {
    x: v.x * cos - v.z * sin,
    y: v.y,
    z: v.x * sin + v.z * cos
  };
}

export function rotateZ(v: Vertex3D, angle: number): Vertex3D {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  return {
    x: v.x * cos - v.y * sin,
    y: v.x * sin + v.y * cos,
    z: v.z
  };
}

/**
 * Applies X → Y → Z rotation.
 */
export function rotate(
  v: Vertex3D,
  ax: number,
  ay: number,
  az: number
): Vertex3D {

  let r = rotateX(v, ax);
  r = rotateY(r, ay);
  r = rotateZ(r, az);

  return r;
}
