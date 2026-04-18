/**
 * !Patrón Memento
 * Permite capturar y externalizar un estado interno de un objeto,
 * de manera que el objeto pueda ser restaurado a ese estado más tarde.
 *
 * * Es útil cuando se necesita guardar el estado de un objeto para poder
 * * volver a él en un futuro.
 *
 * https://refactoring.guru/es/design-patterns/memento
 */
 //clearemos  de un juego donde defineremos el nivel, la salud y la posición del jugador

import { COLORS } from "../helpers/colors.ts";

 class GameMemento{
    private level: number;
    private health: number;
    private position: string

    constructor(level: number, health: number, position :string){
        this.level= level;
        this.health = health;
        this.position = position;

    }
    
    //creareops los getters para obtener el estado del juego
    
    getlevel():number{
        return this.level;
    }
    
    getHelath():number{
        return this.health;
        
    }
    getPosition():string{
        return this.position;
    }
}

//?todos.- crearemos a clase game que tendra el estado del juego y los metodos para guardar y restaurar el estado

class Game {
    
    private level: number = 1;
    private health: number = 100;
    private position: string ='inicio'
    //* Como se incializaro las variabele , no necesitamso colocarla en el  construcotr por las que la puedo eliminar
    
    constructor(){

        ////todo.- Dentro de el constructor creamos un console log para mostrar el estado del juego cada vez que se crea una instancia de la clase Game
        console.log(`
            Juego creado en el nivel: ${this.level},
            con salud  ${this.health} y
            en la posición ${this.position} `);
        
    
    } //Nota: el constructor se ejecuta cada vez que se crea una nueva instancia de la clase Game, por lo que el console log se mostrará cada vez que se cree un nuevo juego.

 // todo.-Método Para Guardar el estado del juego, ese mecanismo de guardar vaa a regresasar un estado GameMemento, 
 // todo.- que es la clase que creamos para guardar el estado del juego. Este método se llama save() y devuelve una instancia de GameMemento con el estado actual del juego.

    save(): GameMemento {
        return new GameMemento(this.level, this.health, this.position);
    }

    //todo.- Crearemos el método de jugar
    play(level:number, health:number,position:string):void{

        this.level = level;
        this.health = health;
        this.position = position;

        console.log(`
            
            El juagador esta juagando en le nivel ${this.level},
            en salud: ${this.health},
            y en la posicion : ${this.position}
                         
                       
            `);
        
    
    }

    //todo.-restauracion dende quedo el jugador para seguir jugando

    restore( memento: GameMemento):void{    
        //regreso la ultima posicion, salud y psicion dende qued+o el jugador
        this.level = memento.getlevel();
        this.health = memento.getHelath();
        this.position = memento.getPosition();

        console.log(`
            \n %cProgreso  restaurado :
           %c Resaturacion en:
           %cnivel: ${this.level}
            salud: ${this.health}
            posición ${this.position}`,
            COLORS.yellow,COLORS.blue, COLORS.white
    );
        

    }

     
}

//todo.- Creremos una clase donde tendremso el hitorial del juego,
// todo.-  esta clase se llama GameHistory y tiene un array de GameMemento para guardar los estados del juego.

class GameHistory{

    private mementos: GameMemento[]= [];

    //todo.- Método para agregar un estado del juego al historial, este método se llama addMemento() 
    //todo:.- En el curso le dieron el nobre de push()
    //todo.-  y recibe un GameMemento como parámetro y lo agrega al array de mementos.

    addMemento(memento: GameMemento): void {
        this.mementos. push (memento); //todo.- Aqui estamos agregando el memento al array de mementos 
                                        // todo.-utilizando el método push().para guardarlo en el historial del juego.


    }

    //todo.- Crear un método para remover el ultimo estado del juego del historial, este método se llama removeLastMemento()
    // todo.-  y elimina el último GameMemento del array de mementos. en el curso le diroen el nombre de pop()

    removeLastMemento(): GameMemento | null {
      return   this.mementos.pop() ?? null; //todo.- Aqui estamos eliminando el ultimo memento del array de mementos utilizando el método pop().

    }




}
function main(){
     //* Cramos las instancias para acceder al game y que toma los valores inciados en la clase Game

     const game =new Game();
 //* Creamos ahora u historial del jugador

 const history = new GameHistory();
    
  //*utlizamos el historial y guardamos el juego con el método push , que nostros lo hemos llamado addMemento()

  //todo.- Con la instrucción de abajo puedosaber el esado actual del jugador.
  
  history.addMemento(game.save());

  //todo.- ahora el jugador empieza el juego 

  game.play(2, 90, 'Estoy en el bosque encantado.');
  
  //todo.- por las momentos no hemos guardado en que nivel está.
  //todo.- ahora gaudemos el juego para revenir cualquier evetualidad.
  history.addMemento(game.save());


  //todo.- ahora el jugador va por el nivel 3 , fue golpeaor y avanzo a otro lugar
  game.play(3, 70, 'Estoy en el cueva del Guacharo.');

  //todo.- Sigo jugamdo
  game.play(5, 120, 'esto en las sabnas de Apure');
  
  //todo.-debo gardarlo por cualquier evetualida ya que me voy a dormir para continuar mañana
  
  history.addMemento(game.save());
  
  
  
  game.play(6, 50, 'esto en la dunas de Apure ');
  
  //todo.- cremos un informacion por consola para sabrer el estado actual de jugador
  console.log('\n %c Estado actual de juego:\n');
  
  //todo.- Quiero regresar al nivel donde estaba anteriormnte
  game.restore(history.removeLastMemento()!) //todo.- Coloque el simbolo de ! para decir que siempre voy a tener un historial
                                             // todo.- y asi poder eliminar el error que me daba tyscript
  

  // ✅ TODO: Recurede que el juego fue guadado cuando estaba en el niel 2
  





}


main(); //* invocamos la función main()