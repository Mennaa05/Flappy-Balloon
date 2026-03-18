class GameOver extends Phaser.Scene{

    constructor(){
        super("GameOver");
    }

create(data){

let ancho = this.scale.width;
let alto = this.scale.height;

this.add.image(ancho / 2, alto / 2,"fondo")
.setDisplaySize(this.scale.width,this.scale.height);

this.add.text(ancho / 2, alto * 0.35,"Fallaste!! \nVuelve a intentarlo",{
    fontSize:"26px",
    fill:"#8e92ff",
        fontStyle: "bold",
        stroke: "#13174e",
        strokeThickness: 2,
    backgroundColor: "rgba(16, 102, 231, 0.53)"
}).setOrigin(0.5);

this.add.text(ancho / 2, alto * 0.28,"Puntaje: " + data.puntos,{ 
    fontSize:"30px",
    fill:"#e0ff8b",
        fontStyle: "bold",
        stroke: "#1bb2eed2",
        strokeThickness: 4,
    backgroundColor: "rgba(38, 168, 219, 0.77)"
}).setOrigin(0.5);

this.add.text(ancho / 2, alto * 0.78,"Infla el globo \ntoca aqui",{
    fontSize:"20px",
    fill:"#ff9900",
        fontStyle: "bold",
        stroke: "#000000",
        strokeThickness: 6,
        backgroundColor: "rgba(17, 255, 164, 0.84)"
}).setOrigin(0.5);

this.input.once("pointerdown",()=>{   
         this.scene.start("Juego");
        });
    }
}