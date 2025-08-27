import { Enemy } from './Enemy.js';
import { PowerUp } from './PowerUp.js';

export class EnemyFactory {
  constructor(canvas, ctx) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.enemies = [];
  }

  spawnEnemy() {
    const x = Math.random() * (this.canvas.width - 40);
    const y = -40;
    const speed = 2 + Math.random() * 3;
    const enemy = new Enemy(this.canvas, this.ctx, x, y, speed);
    this.enemies.push(enemy);
  }

  updateEnemies() {
    this.enemies.forEach((e, i) => {
      e.update();
      if (!e.isAlive) this.enemies.splice(i, 1);
    });
  }

  drawEnemies() {
    this.enemies.forEach(e => e.draw());
  }

  spawnEnemy(speed = 2) {
  const x = Math.random() * (this.canvas.width - 40);
  const y = -40;
  const enemy = new Enemy(this.canvas, this.ctx, x, y, speed);
  this.enemies.push(enemy);
}

}
