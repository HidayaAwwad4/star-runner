export class Enemy {
  constructor(canvas, ctx, x, y, speed = 2) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.width = 40;
    this.height = 40;
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.color = "red";
    this.isAlive = true;
  }

  update() {
    this.y += this.speed;
    if (this.y > this.canvas.height) this.isAlive = false; // يموت لو خرج من الشاشة
  }

  draw() {
    if (!this.isAlive) return;
    this.ctx.fillStyle = this.color;
    this.ctx.fillRect(this.x, this.y, this.width, this.height);
  }
}
