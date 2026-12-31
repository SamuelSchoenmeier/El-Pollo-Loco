class ThrowAbleObject extends MovableObject {
    IMAGE_ROTATION = [
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
        'img_pollo_locco/img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
    ];

    constructor(x, y) {
        super().loadImage(this.IMAGE_ROTATION[0]);
        this.loadImages(this.IMAGE_ROTATION);
        this.x = x;
        this.y = y;
        this.height = 100;
        this.trow();
    }

    trow() {
        this.speedY = 30;
        this.speedX = 20;
        this.applyGravity();

        setInterval(() => {
            this.playAnimation(this.IMAGE_ROTATION);
        }, 100);

        setInterval( () =>  {
            this.x += 10;
        }, 25);
    }
}
