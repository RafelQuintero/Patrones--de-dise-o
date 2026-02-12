/**
 * ! Patrón Facade
 * Este patrón proporciona una interfaz unificada para un conjunto de interfaces
 * en un subsistema.
 *
 * Facade define una interfaz de nivel más alto que hace que el subsistema
 * sea más fácil de usar.
 *
 * * Es útil cuando un subsistema es complejo o difícil de entender para
 * * proporcionar una interfaz simplificada para el cliente.
 *
 * https://refactoring.guru/es/design-patterns/facade
 */
//?Vamos a crear una clase que represente un sistema de cine en casa
//?craremos una clase con los metos de apagado del proyctor y de encendidio

import { COLORS } from "../helpers/colors.ts";

class Proyector{
    turnon(){
        console.log("%cProyector encendido\n",COLORS.green);
    }
    turnoff(){
        console.log("%cProyector apagado\n",COLORS.red);
    }

}
 //?ahora craremos un sistema de sonido para la sala de cine
class SoundSysytem{
    on(){
        console.log("\nSistema de sonido encendido");
    }
    off(){
        console.log("%c\nSistema de sonido apagado\n",COLORS.violet);
    }
}

//?ahora crearemos el reproductor de video
class VideoPlayer{
 
    videoon(): void {
        console.log("Reproductor de video encendido");
    }
    videooff(): void {
        console.log("%cReproductor de video apagado\n ",COLORS.red );
    }
    
    play(movie:string): void {
        console.log(`Reproduciendo la %cpelicula: ${movie}`,"color:green"  );

    }

    //detenemos  la pelicula
    stop(): void {
        console.log("Pelicula pausada");
    }
}
 //?Ahora creamos la clase de hacer palomitas mientra vemos la película
class PopcornMaker{
poppingPopcorn(): void {
        console.log("%cHaciendo palomitas\n",COLORS.orange);
    }
    turnoffPoppingPop(): void {
        console.log("Palomitas listas");
    }
}

//previamente crearemos una interface para el sistema de cine en casa
interface HomeTheaterFacadeOptions{
    projector: Proyector;
    soundSystem: SoundSysytem;
    videoPlayer: VideoPlayer;
    popcornMaker: PopcornMaker;
}

//?ahora debemos crear la clase fachada que unirá todo el sistema de cine en casa,
// ? es decir para poder utilizar toda las clases extermnas que se crearon.
class HomeTheaterFacade{
    private projector: Proyector;
    private soundSystem: SoundSysytem;
    private videoPlayer: VideoPlayer;
    private popcornMaker: PopcornMaker;

    constructor({  //recubumos como parametros las clases externas que son  dependecnia
    //  de la interface HomeTheaterFacadeOptions  
        projector,
        soundSystem, 
        videoPlayer,
        popcornMaker}: HomeTheaterFacadeOptions   
    ) {
        this.projector = projector;
        this.soundSystem = soundSystem;
        this.videoPlayer = videoPlayer;
        this.popcornMaker = popcornMaker;
    }
    //?metodo para ver la pelicula
    public watchMovie(movie: string): void { //recibe como parametro el nombre de la pelicula
        console.log("%c \n\nPreparando para ver la pelicula...\n",COLORS.violet);
        this.popcornMaker.poppingPopcorn();
        this.projector.turnon();
        this.soundSystem.on();
        this.videoPlayer.videoon();
        this.videoPlayer.play(movie);

        console.log("\n%cDisfruta la pelicula!!!\n",COLORS.green);
    }

    //?metodo para finalizar la pelicula
    public endMovie(): void {
        console.log("%cApagando el cine en casa...\n",COLORS.blue);
        this.popcornMaker.turnoffPoppingPop();
        this.projector.turnoff();
        this.soundSystem.off();
        this.videoPlayer.videooff();
        this.videoPlayer.stop();
        
        console.log("\n%cGracias por usar el cine en casa!!!\n",COLORS.cyan);
    }
}

//?ahora probamos el patron 
function main(){

   //Inicalizamos las clases externas instanciandolas,
    const projector = new Proyector();
    const soundSystem = new SoundSysytem();
    const videoPlayer = new VideoPlayer();
    const popcornMaker = new PopcornMaker();
    
    const homeTheater = new HomeTheaterFacade({  //recuerde que debe ser un objeto por eso leva los {} 
    // y se pasan las dependencias:
        projector,
        soundSystem,
        videoPlayer,
        popcornMaker
        //ya inicializadas.
    });
    
    //?ver una pelicula
    homeTheater.watchMovie("Los tres chiflados");
    
    //?finalizar la pelicula
    homeTheater.endMovie();
    
}

main();
