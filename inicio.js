class Inicio extends Phaser.Scene {
    constructor() {
        super("Inicio");
    }

    preload() {
        //imagenes
        this.load.image("fondo", "FondoF.jpg");
        this.load.image("bird", "globo.png");
        this.load.image("pipe", "regalo1.PNG");
        this.load.image("boton", "boton.png");
    }

    create() {
        //ancho y alto
        const ancho = this.scale.width;
        const alto = this.scale.height;

        // Fondo
        this.add.image(ancho / 2, alto / 2, "fondo")
            .setDisplaySize(ancho, alto);

        // Texto
        this.add.text(ancho / 2, 200, "FLAPPY", {
            fontSize: "35px",
            fill: "#de58ff",
            fontStyle: "bold",
            stroke: "#090b86",
            strokeThickness: 2,
            backgroundColor: "rgba(81, 252, 172, 0.74)"
        }).setOrigin(0.5); 

        //boton
        let boton = this.add.image(ancho / 2, alto * 0.60, "boton")
         .setScale(.6)
         .setInteractive({ useHandCursor: true });
        // Evento de clic
        boton.on("pointerdown", () => {
            this.scene.start("Juego");
        });

    }
}