/**
 * ! Patrón Proxy
 * Este patrón se utiliza para controlar el acceso a un objeto, es decir,
 * se crea un objeto que actúa como intermediario entre el cliente y el objeto real.
 *
 * * Es útil cuando necesitamos controlar el acceso a un objeto,
 * * por ejemplo, para verificar si el cliente tiene permiso
 * * para acceder a ciertos métodos o propiedades.
 *
 * https://refactoring.guru/es/design-patterns/proxy
 *
 */
//* Crearemos una Habiatcion (Room) del juego donde solo puden entrar los jugadores
//* que tengan un nivel mayor o igual de 10

import { COLORS } from "../helpers/colors.ts";


  //? Ceamos la clase Player que representará a los jugadores del juego,
  // ? esta clase tendrá dos propiedades: name y level, y un constructor para inicializarlas.
class Player {
  name: string;
  level: number;
  
  constructor(name: string, level:number) {
    this.name = name;
    this.level = level;
  }
}

//? Crearemos la interface  llamada "Room" que implementarán tanto el objeto real como el proxy
//?esta inteface difinirá el metoddo enter para que reciba el jugador 
//? y permita entrar a la habitación secreta si cumple con los requisitos de nivel.


    interface Room{
  enter(player: Player): void;
}

//?Ya hemos creado el jugador y la interface Room, 
// ?Ahora creamos la clase SecretRoom que implementa Room , que no es maás que la interface que definimos anteriormente, 
// ?  esta clase se encargará de mostrar un mensaje de bienvenida al 
// ? que entre a la habitación secreta y un mensaje de advertencia sobre el gran enemigo que lo espera en esta habitación.
//*Aqui implementamos el método enter  para que el jugador pueda entrar a ala bhabitacion secreta

class SecretRoom implements Room {
  enter(player: Player): void {

    console.log(`%c ¡Bienvenido a la habitación secreta, ${player.name}!\n`, COLORS.blue);

    console.log(`%c Un gran enemigo te espara\n`, COLORS.yellow);
    


  }
}


//? Ahora creamos el Proxy por medion de la clas "MagicPortal", que también implementa Room que es el que controlara para entrar
//?a la habitacion secreta, el Proxy se encargará de verificar el nivel del jugador antes de permitirle
// ?  entrar a la habitación secreta la cual esta clase la llamaremos MagicPortal.

class MagicPortal implements Room {
   
    //*Declaramaos la habitacion a la cual queremos entrar y la instanciamos en el constructor para poder usarla en el método enter
  private roon: Room;

  constructor(room: Room) {
    this.roon = room; //*Asignamos la  habitacion .
  }

  enter(player: Player): void {
    if (player.level >= 10) {
      console.log(`%c ¡Acceso concedido!\n`, COLORS.green);  
      this.roon.enter(player);

      return
    } 

    console.log(`\n %c Lo siento ${player.name}, necesitas un nivel superior para entrar a la habitación secreta.\n`, COLORS.orange);    

  }
}

 //ahora crearemos la funcion main para probar el programa
function main() {
  const secreteRoom = new SecretRoom(); //?Instanciamonos la habitacion secreta 
                                       // ?con la finalidad de poder usarla en el Proxy (MagicPortal) 
                                       // ?para controlar el acceso a esta habitacion secreta
  const portal = new MagicPortal(secreteRoom); //?entramos en el portal secreto 
                                              // ? y le pasamos la habitacion secreta para que el portal 
                                              // ? pueda controlar el acceso a esta habitacion

  const player1 = new Player("Alice", 5); //?Creamos un jugador con un nivel menor a 10 para probar el acceso denegado
  const player2 = new Player("Bob", 15);  //?Creamos un jugador con un nivel mayor a 10 para probar el acceso concedido

//?Probamos el acceso a la habitación secreta con ambos jugadores
 portal.enter(player1); //? Mostramos un mensaje de acceso denegado ya que el nivel del jugador es menor a 10
  portal.enter(player2); //? Mostrar un mensaje de  accesos de bienvenida a la habitación secreta
}

main();
