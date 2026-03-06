class Zoro {
    constructor(game) {
        this.game = game;
        this.spritesheet = ASSET_MANAGER.getAsset("./zoro.png");

        this.scale = 3;
        this.speed = 250;

        // 这张 strip 的真实帧位置（按你裁出来的这一行）
        this.frameXs = [13, 86, 159, 236, 312, 384, 454, 534];
        this.frameWidth = 54;
        this.frameHeight = 64;

        // 初始放到画布中央
        this.x = (1024 - this.frameWidth * this.scale) / 2;
        this.y = (768 - this.frameHeight * this.scale) / 2;

        this.elapsedTime = 0;
        this.frameDuration = 0.10;
        this.currentFrame = 0;

        this.moving = false;
        this.facing = "right";
    }

    update() {
        const k = this.game.keys;

        const left  = k["ArrowLeft"]  || k["a"] || k["A"];
        const right = k["ArrowRight"] || k["d"] || k["D"];
        const up    = k["ArrowUp"]    || k["w"] || k["W"];
        const down  = k["ArrowDown"]  || k["s"] || k["S"];

        let dx = 0;
        let dy = 0;

        if (left) {
            dx -= 1;
            this.facing = "left";
        }
        if (right) {
            dx += 1;
            this.facing = "right";
        }
        if (up) dy -= 1;
        if (down) dy += 1;

        if (dx !== 0 && dy !== 0) {
            const inv = 1 / Math.sqrt(2);
            dx *= inv;
            dy *= inv;
        }

        this.moving = dx !== 0 || dy !== 0;

        this.x += dx * this.speed * this.game.clockTick;
        this.y += dy * this.speed * this.game.clockTick;

        // 限制在画布内
        const maxX = 1024 - this.frameWidth * this.scale;
        const maxY = 768 - this.frameHeight * this.scale;

        this.x = Math.max(0, Math.min(maxX, this.x));
        this.y = Math.max(0, Math.min(maxY, this.y));

        // 只有移动时才播放动画
        if (this.moving) {
            this.elapsedTime += this.game.clockTick;

            if (this.elapsedTime >= this.frameDuration) {
                this.elapsedTime = 0;
                this.currentFrame = (this.currentFrame + 1) % this.frameXs.length;
            }
        } else {
            // 停下来时固定到第一帧
            this.currentFrame = 0;
            this.elapsedTime = 0;
        }
    }

    draw(ctx) {
        const sx = this.frameXs[this.currentFrame];
        const sy = 0;

        if (this.facing === "right") {
            ctx.drawImage(
                this.spritesheet,
                sx, sy,
                this.frameWidth, this.frameHeight,
                this.x, this.y,
                this.frameWidth * this.scale,
                this.frameHeight * this.scale
            );
        } else {
            // 向左走时镜像翻转
            ctx.save();
            ctx.scale(-1, 1);
            ctx.drawImage(
                this.spritesheet,
                sx, sy,
                this.frameWidth, this.frameHeight,
                -this.x - this.frameWidth * this.scale, this.y,
                this.frameWidth * this.scale,
                this.frameHeight * this.scale
            );
            ctx.restore();
        }
    }
}