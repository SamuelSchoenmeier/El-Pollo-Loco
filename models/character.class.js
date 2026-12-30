class Character extends MovableObject {
    width = 120;
    height = 270;
    y = 160;
    groundY = 160;
    maxJumpHeight = 200;
    fallAcceleration = 1.8;
    offset = {
        top: 100,
        left: 20,
        right: 20,
        bottom: 10
    };

    IMAGES_WALKING = [
        '../img_pollo_locco/img/2_character_pepe/2_walk/W-21.png',
        '../img_pollo_locco/img/2_character_pepe/2_walk/W-22.png',
        '../img_pollo_locco/img/2_character_pepe/2_walk/W-23.png',
        '../img_pollo_locco/img/2_character_pepe/2_walk/W-24.png',
        '../img_pollo_locco/img/2_character_pepe/2_walk/W-25.png',
        '../img_pollo_locco/img/2_character_pepe/2_walk/W-26.png'
    ];

    IMAGES_JUMPING = [
        '../img_pollo_locco/img/2_character_pepe/3_jump/J-31.png',
        '../img_pollo_locco/img/2_character_pepe/3_jump/J-32.png',
        '../img_pollo_locco/img/2_character_pepe/3_jump/J-33.png',
        '../img_pollo_locco/img/2_character_pepe/3_jump/J-34.png',
        '../img_pollo_locco/img/2_character_pepe/3_jump/J-35.png',
        '../img_pollo_locco/img/2_character_pepe/3_jump/J-36.png',
        '../img_pollo_locco/img/2_character_pepe/3_jump/J-37.png',
        '../img_pollo_locco/img/2_character_pepe/3_jump/J-38.png',
        '../img_pollo_locco/img/2_character_pepe/3_jump/J-39.png'
    ];

    IMAGES_DEATH = [
        '../img_pollo_locco/img/2_character_pepe/5_dead/D-51.png',
        '../img_pollo_locco/img/2_character_pepe/5_dead/D-52.png',
        '../img_pollo_locco/img/2_character_pepe/5_dead/D-53.png',
        '../img_pollo_locco/img/2_character_pepe/5_dead/D-54.png',
        '../img_pollo_locco/img/2_character_pepe/5_dead/D-55.png',
        '../img_pollo_locco/img/2_character_pepe/5_dead/D-56.png',
        '../img_pollo_locco/img/2_character_pepe/5_dead/D-57.png'
    ]

    IMAGES_HURT = [
        '../img_pollo_locco/img/2_character_pepe/4_hurt/H-41.png',
        '../img_pollo_locco/img/2_character_pepe/4_hurt/H-42.png',
        '../img_pollo_locco/img/2_character_pepe/4_hurt/H-43.png'
    ];

    IMAGES_IDLE = [
        '../img_pollo_locco/img/2_character_pepe/1_idle/idle/I-1.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/idle/I-2.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/idle/I-3.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/idle/I-4.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/idle/I-5.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/idle/I-6.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/idle/I-7.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/idle/I-8.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/idle/I-9.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/idle/I-10.png'
    ];

    IMAGES_LONG_IDLE = [
        '../img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-11.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-12.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-13.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-14.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-15.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-16.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-17.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-18.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-19.png',
        '../img_pollo_locco/img/2_character_pepe/1_idle/long_idle/I-20.png'
    ];

    world;
    speed = 5;
    currentAnimation = null;
    lastAnimationUpdate = 0;
    lastMovementTime = Date.now();
    
    constructor() {
        super().loadImage('../img_pollo_locco/img/2_character_pepe/2_walk/W-21.png');
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_DEATH);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_LONG_IDLE);
        this.applyGravity();
        this.animate();
    }

    animate() {
        const animationSpeeds = {
            death: 180,
            hurt: 50,
            jumping: 120,
            walking: 100,
            idle: 250,
            long_idle: 250
        };

        setInterval(() => {
            if (this.world.keyboard.RIGHT && this.x < this.world.level.level_end_x) {
                this.otherDirection = false;
                this.moveRight();
                this.lastMovementTime = Date.now();
            //    this.walking_sound.play();
            }

            if (this.world.keyboard.LEFT && this.x > 0) {
                this.moveLeft();
                this.lastMovementTime = Date.now();
                //    this.walking_sound.play();
                this.otherDirection = true;
            }            

            if((this.world.keyboard.SPACE || this.world.keyboard.UP) && !this.isAboveGround()) {
                this.jump();
                this.lastMovementTime = Date.now();
            }

            this.world.camera_x = -this.x +100;
        }, 1000 / 60);

        setInterval(() => {
            let animation;
            let images;
            const now = Date.now();

            if (this.isDead()) {
                animation = 'death';
                images = this.IMAGES_DEATH;
            } else if (this.isHurt()) {
                animation = 'hurt';
                images = this.IMAGES_HURT;
            } else if (this.isAboveGround()) {
                animation = 'jumping';
                images = this.IMAGES_JUMPING;
            } else if (
                (this.world.keyboard.RIGHT && this.x < this.world.level.level_end_x) ||
                (this.world.keyboard.LEFT && this.x > 0)
            ) {
                animation = 'walking';
                images = this.IMAGES_WALKING;
            } else if (now - this.lastMovementTime >= 10000) {
                animation = 'long_idle';
                images = this.IMAGES_LONG_IDLE;
            } else {
                animation = 'idle';
                images = this.IMAGES_IDLE;
            }

            if (animation !== this.currentAnimation) {
                this.currentAnimation = animation;
                this.currentImage = 0;
                this.playAnimation(images, animation !== 'jumping');
                this.lastAnimationUpdate = now;
            } else if (now - this.lastAnimationUpdate >= animationSpeeds[animation]) {
                this.playAnimation(images, animation !== 'jumping');
                this.lastAnimationUpdate = now;
            }
        }, 10);
    }
}