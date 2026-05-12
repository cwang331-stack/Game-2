class Level2 extends Phaser.Scene {
    constructor() {
        super("Level2");
        this.xb = 800;
        this.yb = 600;
    }
    init() {
        this.my = {
            particles: {
                pparticles: new Set(),
                eparticles: new Set()
            },
            agents: {
                plr: null,
                enemies: new Set()
            }
        };
        this.ppphysics;
        this.epphysics;
        this.ephysics;
        this.score = 0;
        this.scoretext;
        this.wave = 0;
        this.end = 4;
        this.remaining = 0;
        this.hearts = []
    }
    preload(){
        this.load.setPath("./assets/Level");
        this.load.image("player", "character_squareRed.png");
        this.load.image("particle", "tile_coin.png");
        this.load.image("enemy", "character_RoundGreen.png");
        this.load.image("eparticle", "character_handGreen.png");
        this.load.image("enemy2", "character_RoundYellow.png");
        this.load.image("eparticle2", "character_handYellow.png");
        this.load.image("heart", "tile_heart.png");
    }
    create(){
        this.ppphysics = this.physics.add.group();
        this.epphysics = this.physics.add.group();
        this.ephysics = this.physics.add.group();

        let my = this.my;

        let p = this.physics.add.sprite(400, 500, "player");
        p.body.setSize(45,60);
        let mp = new DirectionalMovable(this, p, 200);
        let plratk = () => {
            let new_particle = this.physics.add.sprite(p.x, p.y - 30, "particle");
            this.ppphysics.add(new_particle);
            new_particle.setScale(0.25);
            new_particle.body.setSize(40,40);
            let mnp = new DirectionalMovable(this, new_particle, 400, 5, false, new Phaser.Math.Vector2(0,-1));
            my.particles.pparticles.add(mnp)
        }
        let pa = new PlayerAgent(mp, 0.2, plratk, 3);
        p.agent = pa;
        my.agents.plr = pa;

        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        let spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        spaceKey.on('down', () => {
            if (my.agents.plr != null) {
                my.agents.plr.attack()
            }
        });
        // group physics utilize loops internally
        // collision check between player and enemy particles
        this.physics.add.overlap(my.agents.plr.sprite, this.epphysics, (obj1, obj2) => {
            obj2.destroy();
            let hp = obj1.agent.subhp(1);
            let heart = this.hearts.pop();
            heart.destroy();
            if (hp <= 0){
                my.agents.plr = null;
                this.displaylose();
            }        
        });
        // group physics utilize loops internally
        //collision check between enemy and player particles
        this.physics.add.overlap(this.ephysics, this.ppphysics, (obj1, obj2) => {
            obj2.destroy();
            let hp = obj1.agent.subhp(1);
            if (hp <= 0) {
                this.remaining -= 1;
                this.score += obj1.agent.score;
                this.scoretext.setText("score: " + String(this.score));
                my.agents.enemies.delete(obj1.agent);
                if (this.remaining == 0) {
                    this.spawnwave();
                }
            }
        });
        
        this.scoretext = this.add.text(670, 20, "score: 0", {fontSize: 20});
        for (let i = 0; i < 3; i++) {
            this.hearts.push(this.add.sprite(685 + 28 * i, 60, "heart"));
        }

        this.spawnwave();
    }
    update(time, delta){
        let my = this.my;

        if (my.agents.plr == null || this.wave == this.end) {
            return;
        }
        
        // particles loc update
        let mppp = my.particles.pparticles;
        for (let particle of mppp) {
            if (particle.sprite.active) {
                particle.update(time, delta);
            } else {
                mppp.delete(particle);
            }
        }

        // eparticles loc update
        let mpep = my.particles.eparticles;
        for (let particle of mpep) {
            if (particle.sprite.active) {
                particle.update(time, delta);
            } else {
                mpep.delete(particle);
            }
        }

        // plr movement
        let ad = 0
        if(this.aKey.isDown){
            ad -= 1;
        }
        if(this.dKey.isDown){
            ad += 1;
        }
        my.agents.plr.moveAD = ad;
        my.agents.plr.update(time, delta);

        // enemy movement
        for (let e of my.agents.enemies) {
            if (e.sprite.active) {
                e.update(time, delta);
            }
        }

        // enemy attack
        for (let e of my.agents.enemies) {
            if (e.sprite.active) {
                e.attack();
            }
        }
    }
    spawnwave(){
        this.wave += 1;
        let my = this.my;
        if (this.wave == 1) {
            let n = 3;
            let sc = 100;
            let path = this.add.path(0, 100)
            let points = [800,100,0,100]
            path.splineTo(points);
            for (let i = 0; i < n; i++){
                let p = this.physics.add.sprite(0, 0, "enemy2");
                p.setScale(0.5);
                p.body.setSize(90,120);
                this.ephysics.add(p);
                let mp = new PathMovable(this, p, 150, path, -1, i/n, true, true);
                let enemyatk = () => {
                    for (let j = -1; j <= 1; j++) {
                        let new_particle = this.physics.add.sprite(p.x, p.y + 30, "eparticle2");
                        new_particle.setScale(0.5);
                        new_particle.body.setSize(20,20);
                        this.epphysics.add(new_particle);
                        let mnp = new DirectionalMovable(this, new_particle, 200, 5, false, new Phaser.Math.Vector2(j, 3));
                        my.particles.eparticles.add(mnp)
                    }
                }
                let a = new Agent(mp, 2, enemyatk, 2);
                a.score = sc;
                p.agent = a;
                my.agents.enemies.add(a);
            }
            this.remaining = n;
        } else if (this.wave == 2) {
            let n = 3;
            let sc = 200;
            let path = this.add.path(0, 100)
            let points = [800,100,0,100]
            path.splineTo(points);
            for (let i = 0; i < n; i++){
                let p = this.physics.add.sprite(0, 0, "enemy2");
                p.setScale(0.5);
                p.body.setSize(90,120);
                this.ephysics.add(p);
                let mp = new PathMovable(this, p, 150, path, -1, i/n, true, true);
                let enemyatk = () => {
                    for (let j = -1; j <= 1; j++) {
                        let new_particle = this.physics.add.sprite(p.x, p.y + 30, "eparticle2");
                        new_particle.setScale(0.5);
                        new_particle.body.setSize(20,20);
                        this.epphysics.add(new_particle);
                        let mnp = new DirectionalMovable(this, new_particle, 200, 5, false, new Phaser.Math.Vector2(j, 3));
                        my.particles.eparticles.add(mnp)
                    }
                }
                let a = new Agent(mp, 2, enemyatk, 2);
                a.score = sc;
                p.agent = a;
                my.agents.enemies.add(a);
            }
            n = 4;
            sc = 150;
            path = this.add.path(0, 150)
            points = [800,150,0,150]
            path.splineTo(points);
            for (let i = 0; i < n; i++){
                let p = this.physics.add.sprite(0, 0, "enemy");
                p.setScale(0.5);
                p.body.setSize(90,120);
                this.ephysics.add(p);
                let mp = new PathMovable(this, p, 200, path, -1, i/n, true, true);
                let enemyatk = () => {
                    let new_particle = this.physics.add.sprite(p.x, p.y + 30, "eparticle");
                    new_particle.setScale(0.5);
                    new_particle.body.setSize(20,20);
                    this.epphysics.add(new_particle);
                    let mnp = new DirectionalMovable(this, new_particle, 200, 5, false, new Phaser.Math.Vector2(0,1));
                    my.particles.eparticles.add(mnp)
                }
                let a = new Agent(mp, 2, enemyatk);
                a.score = sc;
                p.agent = a;
                my.agents.enemies.add(a);
            }
            this.remaining = 7;
        } else if (this.wave == 3) {
            let n = 4;
            let sc = 250;
            let path = this.add.path(0, 100)
            let points = [800,100,0,100]
            path.splineTo(points);
            for (let i = 0; i < n; i++){
                let p = this.physics.add.sprite(0, 0, "enemy2");
                p.setScale(0.5);
                p.body.setSize(90,120);
                this.ephysics.add(p);
                let mp = new PathMovable(this, p, 150, path, -1, i/n, true, true);
                let enemyatk = () => {
                    for (let j = -1; j <= 1; j++) {
                        let new_particle = this.physics.add.sprite(p.x, p.y + 30, "eparticle2");
                        new_particle.setScale(0.5);
                        new_particle.body.setSize(20,20);
                        this.epphysics.add(new_particle);
                        let mnp = new DirectionalMovable(this, new_particle, 200, 5, false, new Phaser.Math.Vector2(j, 3));
                        my.particles.eparticles.add(mnp)
                    }
                }
                let a = new Agent(mp, 2, enemyatk, 2);
                a.score = sc;
                p.agent = a;
                my.agents.enemies.add(a);
            }
            n = 6;
            sc = 150;
            path = this.add.path(0, 150)
            points = [800,150,0,150]
            path.splineTo(points);
            for (let i = 0; i < n; i++){
                let p = this.physics.add.sprite(0, 0, "enemy");
                p.setScale(0.5);
                p.body.setSize(90,120);
                this.ephysics.add(p);
                let mp = new PathMovable(this, p, 200, path, -1, i/n, true, true);
                let enemyatk = () => {
                    let new_particle = this.physics.add.sprite(p.x, p.y + 30, "eparticle");
                    new_particle.setScale(0.5);
                    new_particle.body.setSize(20,20);
                    this.epphysics.add(new_particle);
                    let mnp = new DirectionalMovable(this, new_particle, 300, 5, false, new Phaser.Math.Vector2(0,1));
                    my.particles.eparticles.add(mnp)
                }
                let a = new Agent(mp, 1, enemyatk);
                a.score = sc;
                p.agent = a;
                my.agents.enemies.add(a);
            }
            this.remaining = 10;
        } else if (this.wave == this.end) {
            this.score += my.agents.plr.hp * 300;
            this.scoretext.setText("score: " + String(this.score));
            this.displaywin();
        }
    }
    displaylose() {
        let txt = this.add.text(400, 340, "You died! Score: " + String(this.score), {
            fontSize: "30px",
            color: "#ffffff",
            padding: {
                x: 10,
                y: 5
            }
        });
        txt.setOrigin(0.5, 0.5); 
        let button1 = this.add.text(400, 400, "retry", {
            fontSize: "25px",
            color: "#ffffff",
            backgroundColor: "#aaaaaa",
            padding: {
                x: 10,
                y: 5
            }
        });
        button1.setOrigin(0.5, 0.5);
        button1.setInteractive();
        button1.on("pointerdown", () => {
            this.scene.restart();
        });
        let button2 = this.add.text(400, 440, "return to menu", {
            fontSize: "25px",
            color: "#ffffff",
            backgroundColor: "#aaaaaa",
            padding: {
                x: 10,
                y: 5
            }
        });
        button2.setOrigin(0.5, 0.5);
        button2.setInteractive();
        button2.on("pointerdown", () => {
            this.scene.start("Menu");
        });
    }
    displaywin() {
        let txt = this.add.text(400, 340, "Clear! Score: " + String(this.score), {
            fontSize: "32px",
            color: "#ffffff",
            padding: {
                x: 10,
                y: 5
            }
        });
        txt.setOrigin(0.5, 0.5); 
        let button1 = this.add.text(400, 400, "retry", {
            fontSize: "25px",
            color: "#ffffff",
            backgroundColor: "#aaaaaa",
            padding: {
                x: 10,
                y: 5
            }
        });
        button1.setOrigin(0.5, 0.5); 
        button1.setInteractive();
        button1.on("pointerdown", () => {
            this.scene.restart();
        });
        let button2 = this.add.text(400, 440, "return to menu", {
            fontSize: "25px",
            color: "#ffffff",
            backgroundColor: "#aaaaaa",
            padding: {
                x: 10,
                y: 5
            }
        });
        button2.setOrigin(0.5, 0.5);
        button2.setInteractive();
        button2.on("pointerdown", () => {
            this.scene.start("Menu");
        });
    }
}