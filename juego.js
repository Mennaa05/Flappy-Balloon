class Juego extends Phaser.Scene {

    constructor() {
        super("Juego");
    }

    create() {
        //pantalla
        this.ancho = this.scale.width;
        this.alto = this.scale.height;

        //fondo
        this.fondo = this.add.tileSprite(this.ancho / 2, this.alto / 2, this.ancho, this.alto, "fondo");

        //pajaro/globo
        this.bird = this.physics.add.sprite(100, this.alto / 2, "bird")
            .setScale(0.6); 
        this.bird.body.gravity.y = 900;

        //hitbox del pajaro/globo
        this.bird.body.setSize(this.bird.width * 0.6, this.bird.height * 0.6);

        //agrupacion de tubos
        this.pipes = this.physics.add.group();

        //puntaje
        this.puntos = 0;
        this.textoPuntos = this.add.text(20, 20, "0", {
            fontSize: "40px",
            fill: "#e6e5e7",
            fontStyle: "bold",
            stroke: "#00000098",
            strokeThickness: 4
        });

        //controles
        this.input.on("pointerdown", this.saltar, this);
        this.input.keyboard.on("keydown-SPACE", this.saltar, this);

        //generar tubos
        this.time.addEvent({
            delay: 2500,
            callback: this.crearTubos,
            callbackScope: this,
            loop: true
        });

        //colision
        this.physics.add.collider(this.bird, this.pipes, this.gameOver, null, this);

        //hitbox visual
        this.debugGraphics = this.add.graphics();
        //activar visualmente las colisiones
        //this.physics.world.createDebugGraphic(); 
    }

    update() {
        this.verificarCaida();
        this.verificarPuntos();

        this.fondo.tilePositionX += 0.5;

    }

    //saltos
    saltar() {
        this.bird.setVelocityY(-350);
    }

    //verificar caida
    verificarCaida() {
        if (this.bird.y > this.alto || this.bird.y < 0) {
            this.gameOver();
        }
    }

    //conteo de puntos
    verificarPuntos() {
        this.pipes.getChildren().forEach(pipe => {
            if (pipe.getData("tipo") == "arriba") {
                if (pipe.x < this.bird.x && !pipe.getData("pasado")) {
                    pipe.setData("pasado", true);
                    this.puntos++;
                    this.textoPuntos.setText(this.puntos);
                }
            }
        });
    }

    //crear los tubos
 crearTubos() {
    let espacio = 150; 
    let posicion = Phaser.Math.Between(this.alto * 0.3, this.alto * 0.7);
    let escala = 0.4; 

    //tamaño hitbox
    let anchoHB = 0.8; 
    let altoHB = 0.9;  

    //tubo de arriba
    let arriba = this.pipes.create(this.ancho, posicion - espacio, "pipe")
        .setScale(escala)
        .setOrigin(0, 1);

    let offsetX = (arriba.width * (1 - anchoHB)) / 2; 

    arriba.body.allowGravity = false;
    arriba.setVelocityX(-200);
    arriba.setData("tipo", "arriba");
    arriba.setData("pasado", false);

    //colision de arriba
    arriba.body.setSize(arriba.width * anchoHB, arriba.height * altoHB);
    arriba.body.setOffset(offsetX, 0);

    //tubo de arriba
    let abajo = this.pipes.create(this.ancho, posicion, "pipe")
        .setScale(escala)
        .setOrigin(0, 0);

    abajo.body.allowGravity = false;
    abajo.setVelocityX(-200);
    abajo.setData("tipo", "abajo");

    //colision abajo
    abajo.body.setSize(abajo.width * anchoHB, abajo.height * altoHB);
    abajo.body.setOffset(offsetX, 0);

    //limpieza de elementos que ya no aparezcan en pantalla
    this.pipes.getChildren().forEach(pipe => {
        if (pipe.x < -100) {
            pipe.destroy();
        }
    });
}

    //gameover
    gameOver() {
        this.scene.start("GameOver", { puntos: this.puntos });
    }
}