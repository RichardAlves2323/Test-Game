import React, { useEffect, useRef } from "react";
import { Player } from "../entities/Player";
import { PhysicsSystem } from "../physics/PhysicsSystem.";
import type { Entity } from "../entities/Entity";
import { InputController } from "../inputs/InputController";
import { EnemySpawnController } from "../spawn/EnemySpawnController";

const Game: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);  

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const inputController = new InputController();
    const physicsSystem = new PhysicsSystem();
    const enemySpawnController = new EnemySpawnController();

    const player = new Player({ x: 50, y: 50, width: 30, height: 30 }, { x: 5, y: 5 });

    const entities: Entity[] = [player];

    const update = () => {
      entities.forEach(e => e.update(inputController.keys, player));

      if (inputController.keys[" "]) {
        const sword = player.attack();
        entities.push(sword);
      }
  
      enemySpawnController.update(entities, canvas);
      physicsSystem.handleCollisions(entities);
      
      for (let i = entities.length - 1; i >= 0; i--) {
        if (entities[i].isDestroyed) {
          entities.splice(i, 1);
        }
      }

    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      entities.forEach(e => e.draw(ctx));
    };

    const gameLoop = () => {
      update();
      draw();
      requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      player.destroy();
      inputController.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={500}
      height={400}
      style={{ border: "1px solid black" }}
    />
  );
};

export default Game;