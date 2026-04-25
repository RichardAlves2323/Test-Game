import type { BodyEntity } from "./Body";
import { Entity } from "./Entity";
import { Sword } from "./Sword";

export class Player extends Entity {
    life: number = 100;

    constructor(body: BodyEntity, velocity: { x: number; y: number }) {
        super(body, velocity);

        
    }

    update(_keys: Record<string, boolean>): void {
        if (_keys["ArrowUp"]) this.body.y -= this.velocity.y;
        if (_keys["ArrowDown"]) this.body.y += this.velocity.y;
        if (_keys["ArrowLeft"]) this.body.x -= this.velocity.x;
        if (_keys["ArrowRight"]) this.body.x += this.velocity.x;
    }

    draw(ctx: CanvasRenderingContext2D): void {
        ctx.fillRect(this.body.x, this.body.y, this.body.width, this.body.height);
    }

    attack(): Sword {
        const swordBody = {
            x: this.body.x + this.body.width,
            y: this.body.y + this.body.height / 4,
            width: this.body.width / 2,
            height: this.body.height / 2,
        };
        const sword = new Sword(swordBody, 10, 8);
        return sword;
    }
}