class MovableObject extends DrawAbleObject {
    speed = 0.2;
    otherDirection = false;
    speedY = 0;
    acceleration = 2.5;
    fallAcceleration = null;
    groundY = 500;
    maxJumpHeight = null;
    jumpStartY = null;
    energy = 100;
    lastHit = 0;
    offset = {
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
    };

    applyGravity() {
        const frameScale = 25 / 60;

        setInterval(() => {
            if (this.isSplashed) {
                return;
            }

            if(this.isAboveGround() || this.speedY > 0) {
                const nextY = this.y - this.speedY * frameScale;
                const maxJumpY = this.maxJumpHeight !== null && this.jumpStartY !== null
                    ? this.jumpStartY - this.maxJumpHeight
                    : null;

                if (this.speedY > 0 && maxJumpY !== null && nextY < maxJumpY) {
                    this.y = maxJumpY;
                    this.speedY = 0;
                } else {
                    this.y = nextY;
                }

                const acceleration = this.speedY > 0 || this.fallAcceleration === null
                    ? this.acceleration
                    : this.fallAcceleration;
                this.speedY -= acceleration * frameScale;

                if (this.y >= this.groundY && this.speedY <= 0) {
                    this.y = this.groundY;
                    this.speedY = 0;
                    this.jumpStartY = null;
                    if (this instanceof ThrowAbleObject) {
                        this.splash();
                    }
                }
            }
        }, 1000 / 60);
    }

    isAboveGround() {
        if(this instanceof ThrowAbleObject) { // Throwable object should always fall
            return true;
        } else {
            return this.y < this.groundY;
        }
    }

    isColliding(mo) {
        return this.x + this.width - this.offset.right > mo.x + mo.offset.left &&
            this.y + this.height - this.offset.bottom > mo.y + mo.offset.top &&
            this.x + this.offset.left < mo.x + mo.width - mo.offset.right &&
            this.y + this.offset.top < mo.y + mo.height - mo.offset.bottom;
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

    playAnimation(images, loop = true) {
        // walk animation
        let i = loop ? this.currentImage % images.length : Math.min(this.currentImage, images.length - 1);
        let path = images[i];
        this.img = this.imageCache[path];
        if (loop || this.currentImage < images.length - 1) {
            this.currentImage++;
        }
    } 

    jump() {
        if (!this.isAboveGround()) {
            this.jumpStartY = this.y;
            this.speedY = 30;
        }
    }
}