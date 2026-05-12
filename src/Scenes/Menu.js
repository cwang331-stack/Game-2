class Menu extends Phaser.Scene {
    constructor() {
        super("Menu");
    }
    preload(){
        this.load.setPath("./assets/Menu");
        this.load.image("lvl1", "ui_num1.png");
        this.load.image("lvl2", "ui_num2.png");
        this.load.image("lvl3", "ui_num3.png");
        this.load.image("box", "ui_select.png");
    }
    create(){
        this.add.image(200,300,"box");
        this.add.image(400,300,"box");
        this.add.image(600,300,"box");
        this.add.image(200,300,"lvl1").setInteractive().on("pointerdown", () => this.scene.start("Level1"));
        this.add.image(400,300,"lvl2").setInteractive().on("pointerdown", () => this.scene.start("Level2"));
        this.add.image(600,300,"lvl3").setInteractive().on("pointerdown", () => this.scene.start("Level3"));
        let button = this.add.text(300, 500, "Guide", {
            fontSize: "25px",
            color: "#ffffff",
            backgroundColor: "#aaaaaa",
            padding: {
                x: 10,
                y: 5
            }
        });
        button.setOrigin(0.5, 0.5);
        button.setInteractive();
        button.on("pointerdown", () => {
            this.scene.start("Guide");
        });
         let button2 = this.add.text(500, 500, "Credits", {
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
            this.scene.start("Credits");
        });
    }
    update(){
        
    }
}