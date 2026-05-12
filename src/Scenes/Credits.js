class Credits extends Phaser.Scene {
    constructor() {
        super("Credits");
    }
    preload(){
    }
    create(){
        let txt = this.add.text(400, 300, "Thank you for playing!", {
            fontSize: "32px",
            color: "#ffffff",
            padding: {
                x: 10,
                y: 5
            }
        });
        txt.setOrigin(0.5, 0.5); 
        let txt2 = this.add.text(400, 360, "Game by Cristine Wang", {
            fontSize: "25px",
            color: "#ffffff",
            padding: {
                x: 10,
                y: 5
            }
        });
        txt2.setOrigin(0.5, 0.5); 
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
    update(){
        
    }
}