class Cloud extends MovableObject {
    y = 50;
    width = 450;
    height = 250;

    constructor() {
        super().loadImage('../img_pollo_locco/img/5_background/layers/4_clouds/1.png');

        this.x = 0 + Math.random() * 500; // Zuffällige Zahl zwischen 200 und 700

        this.animate();
    }

    animate() {
        this.moveLeft();
    }
}