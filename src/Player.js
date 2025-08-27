export class Player {
  constructor(canvas, ctx) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.width = 50;
    this.height = 50;
    this.x = canvas.width / 2 - this.width / 2;
    this.y = canvas.height - this.height - 10;
    this.speed = 5;
    this.color = "cyan";
    this.bullets = [];
  }

  draw() {
    this.ctx.fillStyle = this.color;
    this.ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  moveLeft() {
    this.x = Math.max(0, this.x - this.speed);
  }

  moveRight() {
    this.x = Math.min(this.canvas.width - this.width, this.x + this.speed);
  }

  shoot() {
    this.bullets.push({ x: this.x + this.width / 2 - 5, y: this.y, width: 10, height: 20, speed: 7 });
  }

  updateBullets() {
    this.bullets.forEach((b, i) => {
      b.y -= b.speed;
      if (b.y + b.height < 0) this.bullets.splice(i, 1);
    });
  }

  drawBullets() {
    this.ctx.fillStyle = "yellow";
    this.bullets.forEach(b => {
      this.ctx.fillRect(b.x, b.y, b.width, b.height);
    });
  }
}
