class Guide extends Phaser.Scene {
    constructor() {
        super("Guide");
    }
    preload(){
    }
    create(){
        let txt = this.add.text(400, 250, "This is a simple guide to the game!\nPress A and D to control the movement of the player.\nPress space bar to fire bullets.\nYou have 3 hp. Try not to die! You also get rewarded 300 points per hp remaining!\nEach enemy has different hp, behavior, and point reward.\nAnyways, Have fun!", {
            fontSize: "20px",
            color: "#ffffff",
            padding: {
                x: 10,
                y: 5
            },
            wordWrap: {
                width: 500
            }
        });
        txt.setOrigin(0.5, 0.5); 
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