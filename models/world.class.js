class World {
    character = new Character();
    level = level1;
    ctx;
    canvas;
    keyboard;
    camera_x = 0;
    statusBarHealth = new StatusBar();
    statusBarCoin = new StatusBar('coin');
    statusBarBottle = new StatusBar('bottle');
    throwAbleObject = [];
    bottles = [];

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.bottles = this.createBottles();
        this.draw();
        this.setWorld();
        this.run();
    }

    createBottles() {
        const bottles = [];
        const endboss = this.level.enemies.find(enemy => enemy instanceof Endboss);
        const minX = 600;
        const maxX = endboss.x - 400;
        const sectionWidth = (maxX - minX) / 5;

        for (let i = 0; i < 5; i++) {
            const sectionMinX = minX + i * sectionWidth;
            const sectionMaxX = sectionMinX + sectionWidth;
            const x = Math.floor(sectionMinX + Math.random() * (sectionMaxX - sectionMinX));
            bottles.push(new Bottles(x, 350));
        }


        // Test Flasche
        //bottles.push(new Bottles(maxX, 350));
        //bottles.push(new Bottles(minX, 350));

        return bottles;
    }

    setWorld() {
        this.character.world = this;
    }

    run() {
        setInterval(() => {
           this.checkCollision();
           this.checkThrowObjects();
        }, 200);
    }

    checkThrowObjects() {
        if (this.keyboard.D && this.statusBarBottle.percentage >= 20) {
            let bottle = new ThrowAbleObject(this.character.x +100, this.character.y + 100);
            this.throwAbleObject.push(bottle);
            this.statusBarBottle.setPercentage(this.statusBarBottle.percentage - 20);
        }
    }

    checkCollision() {
         this.level.enemies.forEach ((enemy) => {
                if(this.character.isColliding(enemy)) {
                    this.character.hit();
                    this.statusBarHealth.setPercentage(this.character.energy);
                    console.log("Collision with Character", this.character.energy);
                }
            });

        for (let i = this.bottles.length - 1; i >= 0; i--) {
            const bottle = this.bottles[i];
            if (this.character.isColliding(bottle)) {
                this.statusBarBottle.setPercentage(
                    Math.min(this.statusBarBottle.percentage + 20, 100)
                );
                this.bottles.splice(i, 1);
            }
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);
        this.addObjectsToMap(this.level.backgroundObject);

        this.addObjectsToMap(this.level.clouds);
        this.addToMap(this.character);
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.bottles);
        this.addObjectsToMap(this.throwAbleObject);
        
        this.ctx.translate(-this.camera_x, 0);
        // ---- Space for fixed objects ----
        this.addToMap(this.statusBarHealth);
        this.addToMap(this.statusBarCoin);
        this.addToMap(this.statusBarBottle);
        this.ctx.translate(this.camera_x, 0);

       

        this.ctx.translate(-this.camera_x, 0);
        

        //draw() wird immer wieder aufgerufen
        let self = this;
        requestAnimationFrame(function() {
            self.draw();
        });
    }

    addObjectsToMap(objects) {
        objects.forEach(object => {
            this.addToMap(object);
        });
    }

    addToMap(mo) {
        if(mo.otherDirection) {
            this.flipImage(mo);
        }

        mo.draw(this.ctx);
        mo.drawFrame(this.ctx);

        if(mo.otherDirection) {
            this.flipImageBack(mo);
        }
    }

    flipImage(mo)  {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }

    flipImageBack(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }
}