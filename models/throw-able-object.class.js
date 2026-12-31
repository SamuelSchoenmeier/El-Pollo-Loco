class ThrowAbleObject extends MovableObject {
    IMAGE_ROTATION = [
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
    ];

    IMAGE_SPLASH = [
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/bottle_splash/5_bottle_splash.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/bottle_splash/6_bottle_splash.png'
    ];
    isSplashed = false;
    finished = false;
    moveInterval;
    rotationInterval;
    splashInterval;

    constructor(x, y) {
        super().loadImage(this.IMAGE_ROTATION[0]);
        this.loadImages(this.IMAGE_ROTATION);
        this.loadImages(this.IMAGE_SPLASH);
        this.x = x;
        this.y = y;
        this.height = 100;
        this.groundY = 330;
        this.trow();
    }

    trow() {
        this.speedY = 30;
        this.speedX = 20;
        this.applyGravity();

        this.rotationInterval = setInterval(() => {
            if (!this.isSplashed) {
                this.playAnimation(this.IMAGE_ROTATION);
            }
        }, 100);

        this.moveInterval = setInterval(() => {
            if (!this.isSplashed) {
                this.x += 10;
            }
        }, 25);
    }

    splash() {
        if (this.isSplashed) {
            return;
        }

        this.isSplashed = true;
        clearInterval(this.rotationInterval);
        clearInterval(this.moveInterval);
        this.currentImage = 0;
        this.img = this.imageCache[this.IMAGE_SPLASH[this.currentImage]];

        this.splashInterval = setInterval(() => {
            this.currentImage++;

            if (this.currentImage >= this.IMAGE_SPLASH.length) {
                clearInterval(this.splashInterval);
                this.finished = true;
                return;
            }

            this.img = this.imageCache[this.IMAGE_SPLASH[this.currentImage]];
        }, 100);
    }
}
