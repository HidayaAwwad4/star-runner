export class PowerUp {
  constructor(canvas, ctx, x, y, type) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.x = x;
    this.y = y;
    this.width = 30;
    this.height = 30;
    this.speed = 2;
    this.type = type; 
    this.color = this.getColor();
    this.isActive = true;
  }

  getColor() {
    switch (this.type) {
      case 'speed': return 'lime';
      case 'shield': return 'blue';
      case 'double': return 'orange';
      default: return 'white';
    }
  }

  update() {
    this.y += this.speed;
    if (this.y > this.canvas.height) this.isActive = false;
  }

  draw() {
    if (!this.isActive) return;
    this.ctx.fillStyle = this.color;
    this.ctx.fillRect(this.x, this.y, this.width, this.height);
  }
}
