export class Star {
  // Constants
  static readonly MIN_ALPHA = 0.3;
  static readonly MAX_ALPHA = 1;
  static readonly MIN_TWINKLE_SPEED = 0.0005;
  static readonly MAX_TWINKLE_SPEED = 0.01;
  static readonly MIN_SIZE = 0.5;
  static readonly MAX_SIZE = 1.5;
  static readonly MIN_DRIFT_RADIUS = 10;
  static readonly MAX_DRIFT_RADIUS = 40;
  static readonly MIN_DRIFT_SPEED = 0.0001;
  static readonly MAX_DRIFT_SPEED = 0.001;

  // Position
  x: number;
  y: number;
  originX: number;
  originY: number;
  size: number;

  // Twinkle
  alpha: number;
  twinkleSpeed: number;

  // Drift
  driftRadius: number;
  driftAngle: number;
  driftSpeed: number;

  constructor(width: number, height: number) {
    // Anchor position
    this.originX = Math.random() * width;
    this.originY = Math.random() * height;

    this.x = this.originX;
    this.y = this.originY;

    // Random size
    this.size =
      Star.MIN_SIZE +
      Math.random() * (Star.MAX_SIZE - Star.MIN_SIZE);

    // Twinkle
    this.alpha =
      Star.MIN_ALPHA +
      Math.random() * (Star.MAX_ALPHA - Star.MIN_ALPHA);

    this.twinkleSpeed =
      (Star.MIN_TWINKLE_SPEED +
        Math.random() * (Star.MAX_TWINKLE_SPEED - Star.MIN_TWINKLE_SPEED)) *
      (Math.random() < 0.5 ? 1 : -1);

    // Drift
    this.driftRadius =
      Star.MIN_DRIFT_RADIUS +
      Math.random() * (Star.MAX_DRIFT_RADIUS - Star.MIN_DRIFT_RADIUS);

    this.driftAngle = Math.random() * Math.PI * 2;

    this.driftSpeed =
      Star.MIN_DRIFT_SPEED +
      Math.random() * (Star.MAX_DRIFT_SPEED - Star.MIN_DRIFT_SPEED);
  }

  update() {
    // Twinkle
    this.alpha += this.twinkleSpeed;
    if (this.alpha > Star.MAX_ALPHA) {
      this.alpha = Star.MAX_ALPHA;
      this.twinkleSpeed *= -1;
    } else if (this.alpha < Star.MIN_ALPHA) {
      this.alpha = Star.MIN_ALPHA;
      this.twinkleSpeed *= -1;
    }

    // Drift (circular motion)
    this.driftAngle += this.driftSpeed;
    this.x = this.originX + Math.cos(this.driftAngle) * this.driftRadius;
    this.y = this.originY + Math.sin(this.driftAngle) * this.driftRadius;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.globalAlpha = this.alpha;

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();

    ctx.globalAlpha = 1;
  }
}
