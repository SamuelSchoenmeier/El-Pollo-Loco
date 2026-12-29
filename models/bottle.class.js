class Bottles extends MovableObject {
    width = 50;
    height = 50;

    IMAGE_BOTTLE_ON_GROUND = [
        'img_pollo_locco/img/6_salsa_bottle/1_salsa_bottle_on_ground.png',
        'img_pollo_locco/img/6_salsa_bottle/2_salsa_bottle_on_ground.png'
    ];

    constructor(x, y) {
        super();
        const imagePath = this.IMAGE_BOTTLE_ON_GROUND[
            Math.floor(Math.random() * this.IMAGE_BOTTLE_ON_GROUND.length)
        ];
        this.loadImage(imagePath);
        if (x !== undefined) this.x = x;
        if (y !== undefined) this.y = y;
    }
}