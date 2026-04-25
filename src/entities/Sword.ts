import type { BodyEntity } from "./Body";
import { Entity } from "./Entity";
import { Enemy } from "./Enemy";

export class Sword extends Entity {
    damage: number;
    duration: number; // frames remaining
    ownerId: number | null = null;

    constructor(body: BodyEntity, damage: number = 10, duration: number = 10) {
        super(body, { x: 0, y: 0 });
        this.damage = damage;
        this.duration = duration;
    }

    update(): void {
        // Sword is static for its duration
        this.duration -= 1;
        if (this.duration <= 0) this.destroy();
    }

    draw(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = "silver";
        super.draw(ctx);
        ctx.fillStyle = "black";
    }

    // Called when colliding: apply damage to enemy
    hit(entity: Enemy): void {
        entity.takeDamage(this.damage);
        // destroy after hit so it only hits once
        this.destroy();
    }
}
