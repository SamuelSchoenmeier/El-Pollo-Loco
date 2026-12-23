class StatusBar extends DrawAbleObject {
    STATUSBAR_HEALTH = [
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/0.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/20.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/40.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/60.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/80.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/100.png',
    ]

    STATUSBAR_COIN = [
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/0.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/20.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/40.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/60.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/80.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/100.png'
    ];

    STATUSBAR_BOTTLE = [
        '../img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/0.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/20.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/40.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/60.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/80.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/orange/100.png'
    ];

    percentage = 50;
    coins = 0;
    bottle = 0;

    constructor(type = 'health') {
        super();
        this.type = type;

        if (type == 'coin') {
            this.loadStatusbarCoin();
            this.setPercentage(0);
        } else if(type == 'bottle') {
            this.loadStatusbarBottle();
            this.setPercentage(0);
        } else {
            this.loadStastusbarHealth();
            this.setPercentage(100);
        }
    }

    loadStatusbarBottle() {
        this.loadImages(this.STATUSBAR_BOTTLE);
        this.x = 25;
        this.y = 80;
        this.height = 50;
        this.width = 150;
    }

    loadStastusbarHealth() {
        this.loadImages(this.STATUSBAR_HEALTH);
        this.x = 25;
        this.y = 0;
        this.height = 50;
        this.width = 150;
    }

    loadStatusbarCoin() {
        this.loadImages(this.STATUSBAR_COIN);
        this.x = 25;
        this.y = 40;
        this.height = 50;
        this.width = 150;
    }

    // log percentage(50);
    setPercentage(percentage) {
        this.percentage = percentage;
        let images = this.type == 'coin'
            ? this.STATUSBAR_COIN
            : this.type == 'bottle'
                ? this.STATUSBAR_BOTTLE
                : this.STATUSBAR_HEALTH;
        let path = images[this.resolveImageIndex()];
        this.img =  this.imageCache[path];
    }

    resolveImageIndex() {
        if(this.percentage == 0) {
            return 0;
        } else if(this.percentage <= 20) {
            return 1;
        } else if(this.percentage <= 40) {
            return 2;
        } else if(this.percentage <= 60) {
            return 3;
        } else if(this.percentage <= 80) {
            return 4;
        } else {
            return 5;
        }
    }
}