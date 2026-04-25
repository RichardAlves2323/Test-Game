/* eslint-disable @typescript-eslint/no-unused-vars */
import type { BodyEntity } from "./Body";

export class Entity {
    body: BodyEntity;
    velocity: { x: number; y: number };
    isDestroyed: boolean = false;

    constructor(body: BodyEntity, velocity: { x: number; y: number }) {
        this.body = body;
        this.velocity = velocity;
    }

    update(_keys?: Record<string, boolean>, _player?: Entity): void {
        this.body.x += this.velocity.x;
        this.body.y += this.velocity.y;
    }

    draw(ctx: CanvasRenderingContext2D): void {
        ctx.fillRect(this.body.x, this.body.y, this.body.width, this.body.height);
    }

    destroy(): void {
        this.isDestroyed = true;
    }
}