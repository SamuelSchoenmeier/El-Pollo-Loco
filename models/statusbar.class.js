class StatusBar extends DrawAbleObject {
    STATUSBAR_HEALTH = [
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/0.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/20.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/40.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/60.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/80.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/2_statusbar_health/blue/100.png',

        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/0.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/20.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/40.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/60.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/80.png',
        '../img_pollo_locco/img/7_statusbars/1_statusbar/1_statusbar_coin/green/100.png'
    ]

    STATUSBAR_COIN = [
        
    ];

    percentage = 50;

    constructor() {
        super();
        this.loadImages(this.STATUSBAR_HEALTH);
        this.x = 50;
        this.y = 0;
        this.height = 50;
        this.width = 150;
        this.setPercentage(100);
    }

    // log percentage(50);
    setPercentage(percentage) {
        this.percentage = percentage;
        let path = this.STATUSBAR_HEALTH[this.resolveImageIndex()];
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