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
        start: { r: 255, g: 0, b: 255, a: 1 },
        end: { r: 0, g: 0, b: 255, a: 0.8 },
        angle: 40,
        strength: 3
      },
      camera
    ),

    new TriangleField(
      {
        rows: 8,
        cols: 51,
        triangleLength: 70,

        offsetX: (canvas.width - 70 * (51 / 2)) - 35,
        offsetY: (canvas.height - 70 * 7),

        diagonalScale: 6,
        diagonalDirection: DiagonalDirection.TopLeft
      },
      {
        start: { r: 0, g: 255, b: 0, a: 0.8 },
        end: { r: 0, g: 255, b: 255, a: 0.8 },
        angle: 215,
        strength: 0.05
      },
      camera
    )

  ];
}
