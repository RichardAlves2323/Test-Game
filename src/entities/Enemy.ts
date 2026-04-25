import type { BodyEntity } from "./Body";
import { Entity } from "./Entity";

export class Enemy extends Entity {
    life: number = 50;

    constructor(body: BodyEntity, velocity: { x: number; y: number }, life: number = 50) {
        super(body, velocity);
        this.life = life;
    }

    update(_keys?: Record<string, boolean>, _player?: { body: BodyEntity }): void {
        if (_player) {
            // compute direction vector from enemy to player
            const dx = _player.body.x - this.body.x;
            const dy = _player.body.y - this.body.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            // normalize and multiply by speed (use magnitude from velocity)
            const speed = Math.sqrt(this.velocity.x * this.velocity.x + this.velocity.y * this.velocity.y) || 1;
            this.body.x += (dx / dist) * speed;
            this.body.y += (dy / dist) * speed;
        } else {
            // default behavior
            super.update();
        }
    }

    draw(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = "red";
        super.draw(ctx);
        ctx.fillStyle = "black";
    }

    takeDamage(amount: number): void {
        this.life -= amount;
        console.log(`Enemy took ${amount} damage, remaining life: ${this.life}`);
        if (this.life <= 0) {
            this.destroy();
        }   
    }

}