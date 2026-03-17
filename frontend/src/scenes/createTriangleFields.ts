import { TriangleField } from "../engine/TriangleField";
import { DiagonalDirection } from "../engine/DiagonalDirection";
import { Camera } from "../engine/Camera";

export function createTriangleFields(
  canvas: HTMLCanvasElement,
  camera: Camera
) {

  return [

    new TriangleField(
      {
        rows: 8,
        cols: 51,
        triangleLength: 70,
        offsetX: 0,
        offsetY: 30,
        diagonalScale: 7,
        diagonalDirection: DiagonalDirection.BottomRight
      },
      {
        start: { r: 255, g: 0, b: 0, a: 1 },
        end: { r: 0, g: 0, b: 255, a: 0 },
        angle: 45,
        strength: 2.6
      },
      camera
    ),

    new TriangleField(
      {
        rows: 8,
        cols: 51,
        triangleLength: 70,

        /** right align grid */
        offsetX: (canvas.width - 70 * (51 / 2)) - 35,

        /** bottom align grid */
        offsetY: (canvas.height - 70 * 7),

        diagonalScale: 6,
        diagonalDirection: DiagonalDirection.TopLeft
      },
      {
        start: { r: 0, g: 255, b: 120, a: 1 },
        end: { r: 255, g: 255, b: 0, a: 0 },
        angle: 220,
        strength: 0.12
      },
      camera
    )

  ];

}