import { Player } from './Player.js';
import { EnemyFactory } from './EnemyFactory.js';
import { PowerUp } from './PowerUp.js';

export class Game {
  constructor(canvas, ctx) {
    this.canvas = canvas;
    this.ctx = ctx;

    this.score = 0;
    this.player = new Player(canvas, ctx);
    this.keys = {};

    this.enemyFactory = new EnemyFactory(canvas, ctx);
    this.spawnTimer = 0;

    this.isGameOver = false;
    this.powerUps = [];

    this.levels = [];
    this.currentLevel = 0;
    this.spawnRate = 60;
    this.enemySpeed = 2;
  }

  async start() {
    await this.loadLevels();
    this.bindKeys();
    this.gameLoop();
  }

  bindKeys() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.key] = true;

      if (e.key === " " && !this.isGameOver) {
        this.player.shoot();
      }

      if (e.key === "Enter" && this.isGameOver) {
        this.restart();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key] = false;
    });
  }

  async loadLevels() {
    try {
      const response = await fetch('levels.json');
      this.levels = await response.json();
      this.setLevel(0);
    } catch (error) {
      console.error("Error loading levels:", error);
    }
  }

  setLevel(levelIndex) {
    this.currentLevel = levelIndex;
    if (this.levels[levelIndex]) {
      this.spawnRate = this.levels[levelIndex].spawnRate;
      this.enemySpeed = this.levels[levelIndex].enemySpeed;
    }
  }

  update() {
    if (this.isGameOver) return;

    if (this.keys["ArrowLeft"]) this.player.moveLeft();
    if (this.keys["ArrowRight"]) this.player.moveRight();
    this.player.updateBullets();

    this.spawnTimer++;
    if (this.spawnTimer > this.spawnRate) {
      this.enemyFactory.spawnEnemy(this.enemySpeed);
      this.spawnTimer = 0;
    }

    this.enemyFactory.updateEnemies();

    this.player.bullets.forEach((bullet, bIndex) => {
      this.enemyFactory.enemies.forEach((enemy, eIndex) => {
        if (this.checkCollision(bullet, enemy)) {
          enemy.isAlive = false;
          this.player.bullets.splice(bIndex, 1);
          this.score += 10;
          if (Math.random() < 0.2) {
            const types = ['speed', 'shield', 'double'];
            const type = types[Math.floor(Math.random() * types.length)];
            this.powerUps.push(new PowerUp(this.canvas, this.ctx, enemy.x, enemy.y, type));
          }
        }
      });
    });

    this.enemyFactory.enemies.forEach((enemy) => {
      if (this.checkCollision(this.player, enemy)) {
        this.isGameOver = true;
      }
    });
    this.powerUps.forEach((p, pIndex) => {
      p.update();
      if (!p.isActive) this.powerUps.splice(pIndex, 1);

      if (this.checkCollision(this.player, p)) {
        this.applyPowerUp(p.type);
        this.powerUps.splice(pIndex, 1);
      }
    });
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.player.draw();
    this.player.drawBullets();
    this.enemyFactory.drawEnemies();
    this.powerUps.forEach(p => p.draw());

    document.getElementById('scoreOverlay').innerText = `Score: ${this.score}`;

    if (this.isGameOver) {
      this.ctx.fillStyle = "white";
      this.ctx.font = "50px Arial";
      this.ctx.textAlign = "center";
      this.ctx.fillText("GAME OVER", this.canvas.width / 2, this.canvas.height / 2 - 30);
      this.ctx.font = "25px Arial";
      this.ctx.fillText("Press Enter to Restart", this.canvas.width / 2, this.canvas.height / 2 + 20);
    }
  }

  gameLoop() {
    this.update();
    this.draw();
    requestAnimationFrame(() => this.gameLoop());
  }

  checkCollision(rect1, rect2) {
    return (
      rect1.x < rect2.x + rect2.width &&
      rect1.x + rect1.width > rect2.x &&
      rect1.y < rect2.y + rect2.height &&
      rect1.y + rect1.height > rect2.y
    );
  }

  applyPowerUp(type) {
    switch(type) {
      case 'speed':
        this.player.speed *= 2;
        setTimeout(() => this.player.speed /= 2, 5000);
        break;
      case 'shield':
        this.player.color = 'blue';
        setTimeout(() => this.player.color = 'cyan', 5000);
        break;
      case 'double':
        const originalShoot = this.player.shoot.bind(this.player);
        this.player.shoot = () => {
          this.player.bullets.push(
            { x: this.player.x + 5, y: this.player.y, width: 10, height: 20, speed: 7 },
            { x: this.player.x + this.player.width - 15, y: this.player.y, width: 10, height: 20, speed: 7 }
          );
        };
        setTimeout(() => {
          this.player.shoot = originalShoot;
        }, 5000);
        break;
    }
  }

  restart() {
    this.score = 0;
    this.enemyFactory.enemies = [];
    this.player.bullets = [];
    this.powerUps = [];
    this.player.x = this.canvas.width / 2 - this.player.width / 2;
    this.isGameOver = false;
  }
}
