// Simple sprite-strip animator (based on the class shown in the course demo).
// Assumes frames are laid out in a single horizontal row.

class Animator {
    /**
     * @param {HTMLImageElement} spritesheet
     * @param {number} xStart source x (px)
     * @param {number} yStart source y (px)
     * @param {number} width frame width (px)
     * @param {number} height frame height (px)
     * @param {number} frameCount number of frames in the strip
     * @param {number} frameDuration seconds per frame
     * @param {number} framePadding optional horizontal padding between frames (px)
     * @param {boolean} reverse play backwards
     * @param {boolean} loop loop animation
     */
    constructor(spritesheet, xStart, yStart, width, height, frameCount, frameDuration,
                framePadding = 0, reverse = false, loop = true) {

        Object.assign(this, {
            spritesheet, xStart, yStart, width, height,
            frameCount, frameDuration, framePadding, reverse, loop
        });

        this.elapsedTime = 0;
        this.totalTime = this.frameCount * this.frameDuration;
    }

    currentFrame() {
        return Math.floor(this.elapsedTime / this.frameDuration);
    }

    isDone() {
        return this.elapsedTime >= this.totalTime;
    }

    /**
     * Draws the current frame and advances time by `tick` (unless `freeze` is true).
     * @param {number} tick game clock tick (seconds)
     * @param {CanvasRenderingContext2D} ctx
     * @param {number} x dest x
     * @param {number} y dest y
     * @param {number} scale dest scale multiplier
     * @param {boolean} freeze if true, do NOT advance the animation time
     */
    drawFrame(tick, ctx, x, y, scale = 1, freeze = false) {
        if (!freeze) {
            this.elapsedTime += tick;
            if (this.loop) {
                if (this.isDone()) this.elapsedTime -= this.totalTime;
            } else if (this.isDone()) {
                // Clamp to last frame when not looping
                this.elapsedTime = this.totalTime - this.frameDuration;
            }
        }

        let frame = this.currentFrame();
        if (this.reverse) frame = this.frameCount - 1 - frame;

        const sx = this.xStart + frame * (this.width + this.framePadding);
        const sy = this.yStart;

        ctx.drawImage(
            this.spritesheet,
            sx, sy,
            this.width, this.height,
            x, y,
            this.width * scale, this.height * scale
        );
    }
}
