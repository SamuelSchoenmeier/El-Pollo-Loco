class Coins extends MovableObject {
    width = 80;
    height = 80;

    IMAGE_COINS = [
        'img_pollo_locco/img/8_coin/coin_1.png',
        'img_pollo_locco/img/8_coin/coin_2.png'
    ];

    constructor(x, y) {
        super();
        let imagePath = this.IMAGE_COINS[
            Math.floor(Math.random() * this.IMAGE_COINS.length)
        ];
        this.loadImage(imagePath);
        if (x !== undefined) this.x = x;
        if (y !== undefined) this.y = y;
    }
}