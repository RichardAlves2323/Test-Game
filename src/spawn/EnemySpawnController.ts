/* eslint-disable no-useless-assignment */
import { Enemy } from "../entities/Enemy";
import type { Entity } from "../entities/Entity";

export class EnemySpawnController {
    spawnCooldown: number = 0;
    maxEnemies: number = 5;
    spawnCooldownTime: number = 120; // 2 seconds at 60fps
    spawnCooldownRef: { current: number } = { current: 0 };

    constructor() {}

    update(entities: Entity[], canvas: HTMLCanvasElement) { 
        const enemyCount = entities.filter(ent => ent instanceof Enemy).length;
        if (enemyCount < this.maxEnemies && this.spawnCooldownRef.current <= 0) {
            // spawn at a random edge
            const canvasRect = { width: canvas.width, height: canvas.height };
            const side = Math.floor(Math.random() * 4);
            let x: number = 0;
            let y: number = 0;
            if (side === 0) { // top
                x = Math.random() * canvasRect.width;
                y = -30;
            } else if (side === 1) { // right
                x = canvasRect.width + 30;
                y = Math.random() * canvasRect.height;
            } else if (side === 2) { // bottom
                x = Math.random() * canvasRect.width;
                y = canvasRect.height + 30;
            } else { // left
                x = -30;
                y = Math.random() * canvasRect.height;
            }
            const speedX = (Math.random() * 2 + 0.5) * (Math.random() > 0.5 ? 1 : -1);
            const speedY = (Math.random() * 2 + 0.5) * (Math.random() > 0.5 ? 1 : -1);
            const newEnemy = new Enemy({ x: x, y: y, width: 30, height: 30 }, { x: speedX, y: speedY });
            entities.push(newEnemy);
            this.spawnCooldownRef.current = this.spawnCooldownTime;
        }

        if (this.spawnCooldownRef.current > 0) this.spawnCooldownRef.current -= 1;

        }

    }