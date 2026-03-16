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
        rows: 10,
        cols: 21,
        triangleLength: 80,
        offsetX: 0,
        offsetY: 30,
        diagonalScale: 2,
        diagonalDirection: DiagonalDirection.BottomRight
      },
      {
        start: { r: 255, g: 0, b: 0 },
        end: { r: 0, g: 0, b: 255 },
        angle: 45,
        strength: 2.6
      },
      camera
    ),

    new TriangleField(
      {
        rows: 8,
        cols: 17,
        triangleLength: 70,

        /** right align grid */
        offsetX: (canvas.width - 70 * (17 / 2)) - 35,

        /** bottom align grid */
        offsetY: (canvas.height - 70 * 8),

        diagonalScale: 2,
        diagonalDirection: DiagonalDirection.TopLeft
      },
      {
        start: { r: 0, g: 255, b: 120 },
        end: { r: 255, g: 255, b: 0 },
        angle: 90,
        strength: 1.5
      },
      camera
    )

  ];

}