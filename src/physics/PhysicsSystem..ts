import type { BodyEntity } from "../entities/Body";
import { Enemy } from "../entities/Enemy";
import type { Entity } from "../entities/Entity";
import { Player } from "../entities/Player";
import { Sword } from "../entities/Sword";

export class PhysicsSystem {

    isColliding(bodyA: BodyEntity, bodyB: BodyEntity): boolean {
        return (
            bodyA.x < bodyB.x + bodyB.width &&
            bodyA.x + bodyA.width > bodyB.x &&
            bodyA.y < bodyB.y + bodyB.height &&
            bodyA.y + bodyA.height > bodyB.y
        );
    }

    handleCollisions(entities: Entity[]) {
        for (let i = 0; i < entities.length; i++) {
            for (let j = i + 1; j < entities.length; j++) {
                const entityA = entities[i];
                const entityB = entities[j];
                if (this.isColliding(entityA.body, entityB.body)) {
                    // Sword hits enemy
                    if (entityA instanceof Sword && entityB instanceof Enemy) {
                        entityA.hit(entityB);
                    } else if (entityB instanceof Sword && entityA instanceof Enemy) {
                        entityB.hit(entityA);
                    }

                    // Player and Enemy collision (melee bump)
                    else if (entityA instanceof Player && entityB instanceof Enemy) {
                        entityB.takeDamage(10);
                    } else if (entityA instanceof Enemy && entityB instanceof Player) {
                        entityA.takeDamage(10);
                    }
                }
            }
        }
    }
}