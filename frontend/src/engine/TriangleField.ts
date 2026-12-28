import { Triangle } from "./Triangle";
import { Camera } from "./Camera";
import { DiagonalDirection } from "./DiagonalDirection";

export type GridConfig = {
  rows: number
  cols: number
  triangleLength: number
  offsetX: number
  offsetY: number
  diagonalScale: number
  diagonalDirection: DiagonalDirection
};

export type ColorConfig = {
  start: { r: number; g: number; b: number; a?: number }
  end: { r: number; g: number; b: number; a?: number }
  angle: number
  strength: number
};

export class TriangleField {

  grid: GridConfig;
  color: ColorConfig;

  triangles: Triangle[] = [];

  camera: Camera;

  constructor(
    grid: GridConfig,
    color: ColorConfig,
    camera: Camera
  ) {

    this.grid = grid;
    this.color = color;
    this.camera = camera;

    this.triangles = this.createGrid();
  }

  /* ------------------------------------------------ */
  /* Grid Generation                                  */
  /* ------------------------------------------------ */

  private createGrid(): Triangle[] {

    const triangles: Triangle[] = [];

    const L = this.grid.triangleLength;
    const h = Math.sqrt(3) / 2 * L;

    for (let r = 0; r < this.grid.rows; r++) {

      const cutoff = r * this.grid.diagonalScale;

      for (let c = 0; c < this.grid.cols; c++) {

        switch (this.grid.diagonalDirection) {

          case DiagonalDirection.BottomLeft:
            if (c < cutoff) continue;
            break;

          case DiagonalDirection.BottomRight:
            if (c > this.grid.cols - cutoff) continue;
            break;

          case DiagonalDirection.TopLeft:
            if (c < (this.grid.rows - r) * this.grid.diagonalScale) continue;
            break;

          case DiagonalDirection.TopRight:
            if (c > this.grid.cols - (this.grid.rows - r) * this.grid.diagonalScale) continue;
            break;
        }

        const x =
          (c / 2) * L +
          (r % 2) * (L / 2) +
          this.grid.offsetX;

        const y =
          r * h +
          this.grid.offsetY;

        const tri = new Triangle(x, y, L, this.camera);

        tri.row = r;
        tri.col = c;

        if ((r + c) % 2 === 0) {
          tri.angleZ = Math.PI;
          tri.position.y += h / 3;
        }

        if (r % 2 === 0) {
          tri.position.x += L / 2;
        }

        triangles.push(tri);
      }
    }

    return triangles;
  }

  /* ------------------------------------------------ */
  /* Gradient Calculation                             */
  /* ------------------------------------------------ */

  private getGradientValue(row: number, col: number) {

    const angleRad = (this.color.angle * Math.PI) / 180;

    const dirX = Math.cos(angleRad);
    const dirY = Math.sin(angleRad);

    const maxX = this.grid.cols - 1;
    const maxY = this.grid.rows - 1;

    const x = col / maxX;
    const y = row / maxY;

    let t = x * dirX + y * dirY;

    t = (t + 1) / 2;

    t = Math.pow(t, this.color.strength);

    return Math.min(1, Math.max(0, t));
  }

  private getGradientColor(t: number) {

    const r = Math.floor(this.color.start.r * (1 - t) + this.color.end.r * t);
    const g = Math.floor(this.color.start.g * (1 - t) + this.color.end.g * t);
    const b = Math.floor(this.color.start.b * (1 - t) + this.color.end.b * t);

    // interpolate alpha
    const aStart = this.color.start.a ?? 1;
    const aEnd = this.color.end.a ?? 1;
    const a = aStart * (1 - t) + aEnd * t;

    return `rgba(${r},${g},${b},${a})`;
  }

  /* ------------------------------------------------ */
  /* Update + Draw                                    */
  /* ------------------------------------------------ */

  update(mouse: { x: number; y: number }): boolean {
    let isAnimating = false;
    for (const tri of this.triangles) {
      isAnimating = tri.update(mouse) || isAnimating;
    }

    return isAnimating;
  }

  draw(ctx: CanvasRenderingContext2D) {

    for (const tri of this.triangles) {

      const t = this.getGradientValue(tri.row, tri.col);

      ctx.strokeStyle = this.getGradientColor(t);

      tri.draw(ctx);

    }

  }

}
