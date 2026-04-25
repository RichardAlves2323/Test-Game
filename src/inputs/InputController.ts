export class InputController {
    keys: Record<string, boolean> = {};

    constructor() {
        window.addEventListener("keydown", this.handleKeyDown);
        window.addEventListener("keyup", this.handleKeyUp);
    }

    destroy(): void {
        window.removeEventListener("keydown", this.handleKeyDown);
        window.removeEventListener("keyup", this.handleKeyUp);
    }

    private handleKeyDown = (e: KeyboardEvent) => {
        this.keys[e.key] = true;
    };

    private handleKeyUp = (e: KeyboardEvent) => {
        this.keys[e.key] = false;
    };
}