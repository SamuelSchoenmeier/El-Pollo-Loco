class Coins extends MovableObject {
    width = 80;
    height = 80;
    offset = {
        top: 10,
        left: 10,
        right: 10,
        bottom: 10
    };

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