class MovableObject extends DrawAbleObject {
    speed = 0.2;
    otherDirection = false;
    speedY = 0;
    acceleration = 2.5;
    groundY = 500;
    maxJumpHeight = null;
    jumpStartY = null;
    energy = 100;
    lastHit = 0;

    applyGravity() {
        setInterval(() => {
            if(this.isAboveGround() || this.speedY > 0) {
                const nextY = this.y - this.speedY;
                const maxJumpY = this.maxJumpHeight !== null && this.jumpStartY !== null
                    ? this.jumpStartY - this.maxJumpHeight
                    : null;

                if (this.speedY > 0 && maxJumpY !== null && nextY < maxJumpY) {
                    this.y = maxJumpY;
                    this.speedY = 0;
                    this.speedY -= this.acceleration;
                } else {
                    this.y = nextY;
                    this.speedY -= this.acceleration;
                }

                if (this.y >= this.groundY && this.speedY <= 0) {
                    this.y = this.groundY;
                    this.speedY = 0;
                    this.jumpStartY = null;
                }
            }
        }, 1000 / 25);
    }

    isAboveGround() {
        if(this instanceof ThrowAbleObject) { // Throwable object should always fall
            return true;
        } else {
            return this.y < this.groundY;
        }
    }

    isColliding(mo) {
        return this.x + this.width > mo.x &&
            this.y + this.height > mo.y &&
            this.x < mo.x &&
            this.y < mo.y + mo.height;
    }

    hit() {
        this.energy -= 5;
        if (this.energy < 0) {
            this.energy = 0;
        } else {
            this.lastHit = new Date().getTime();
        }
    }

    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit; // Difference in ms
        timepassed = timepassed / 1000; // Difference in s
        return timepassed < 0.8;
    }

    isDead() {
        return this.energy == 0;
    }

    moveRight() {
        this.x += this.speed;
    }

    moveLeft() {
        this.x -= this.speed;
    }

    playAnimation(images) {
        // walk animation
        let i = this.currentImage % images.length; // let i = 0 % 6;   0, Rest 0
        // i = 0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage++;
    } 

    jump() {
        if (!this.isAboveGround()) {
            this.jumpStartY = this.y;
            this.speedY = 30;
        }
    }
}