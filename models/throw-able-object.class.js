class ThrowAbleObject extends MovableObject {
    constructor(x, y) {
        super().loadImage('../img_pollo_locco/img/6_salsa_bottle/salsa_bottle.png');
        this.x = x;
        this.y = y;
        this.height = 100;
        this.trow();
    }

    trow() {
        this.speedY = 30;
        this.speedX = 20;
        this.applyGravity();
        
        setInterval( () =>  {
            this.x += 10;
        }, 25);
    }
}
