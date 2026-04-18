/**
 * ! Patrón Strategy
 *
 * El patrón Strategy es un patrón de diseño de software que define una
 * familia de algoritmos, los encapsula y los hace intercambiables.
 *
 *
 * * Es útil cuando se tiene una clase que tiene un comportamiento que puede
 * * cambiar en tiempo de ejecución y se quiere delegar la responsabilidad de
 * * la implementación a otra clase.
 *
 * https://refactoring.guru/es/design-patterns/strategy
 */

import { COLORS } from "../helpers/colors.ts";

/**
 * !Objetivo: Explicar el patrón Strategy usando un ejemplo donde varios
 * ! patitos compiten en una carrera y cada uno tiene su propia
 * ! estrategia de movimiento (por ejemplo, nadar, volar o caminar).
 */
//Creamos nuetra interfaz de estrategia
interface MoveStrategy {
  
    move(): void; // Método que define la estrategia de movimiento, 
  // es decir todas la estrategias deben utilizadar este método.


}

//cramos nuestras estrategias concretas

//Estategia rápida  pero costosa
class SwimmingWinningStrategies implements MoveStrategy{

    move(): void {
        console.log("%cEl patito nada rápidamente para ganar la carrera.", COLORS.blue);
    }
}

//Estrategía no tan rápida pero más económica.
class FlyingWinningStrategies implements MoveStrategy{
     move(): void {
        console.log("%cEl patito vuela alto para ganar la carrera.", COLORS.green);
     }
}
//Estrategía lenta pero económica.
class WalkingWinnigStrategies implements MoveStrategy{
     move(): void {
        console.log("%cEl patito camina rápidamentepor la orilla para ganar la carrera.", COLORS.yellow);
     }
}

//creamos nuetra clase  de contexto que el el  que tomara alguna de las  tres estrategias
//   de movimiento para competir en la carrera de patitos.
 class Duck {
    private name :string // que es el nombre del patito, para identificarlo en la estrategia.
     moveStrategy: MoveStrategy; //el patito tiene el atributo de estrategia de movimiento,
    // que es una instancia de la interfaz MoveStrategy.    
         
    //creamos el construcot para inyectar la estrategia de movimiento al patito.

         constructor(name: string, moveStrategy: MoveStrategy) {
            this.name = name;
            this.moveStrategy =moveStrategy;

            // Mostramos po console que el apto va a relizar una de las estategiaas.
            console.log(`El patito %c${this.name} %cESTA LISTO PARA COMPETIR.\n`, COLORS.green, COLORS.white    );
         }

         //étodo para ejecutar la estrategia de movimiento del patito, que es el que se va a llamar durante la carrera para que el patito realice su movimiento.
         performMove(): void {
            this.moveStrategy.move();
         }


         //CREAREMOS UN MÉTODO PARA CAMBIAR LA ESTRATEGIA DE MOVIMIENTO EN TIEMPO DE EJECUCIÓN, SI QUEREMOS QUE EL PATITO CAMBIE SU ESTRATEGIA DURANTE LA CARRERA.
         setMoveStrategy(moveStrategy: MoveStrategy): void {
            this.moveStrategy = moveStrategy;
            console.log(`El patito %c${this.name} %cha cambiado su estrategia de movimiento.\n`, COLORS.yellow, COLORS.white);
         }



 }

 /*agora hacemos el consumidor del patrón, que es la carrera de patitos.
*
* creando la funcion mauin() para simular cuale es la estategia que va a tomar el patito
*   ._ Si va a volar 
*   ._ Si va a nadar
*   ._ Si va a caminar  
*   
*
*/
function main(){

    //Creamos un patito  con un nombre con la estrategia de nadar y su estartegia de movimiento.. 
    const duck1 = new Duck("Patito Nadador", new SwimmingWinningStrategies());
    duck1.performMove(); // El patito nada rápidamente para ganar la carrera.
    

    //creamos un patito con la estrategia de volar
    const duck2 = new Duck( 'El patito volador',new FlyingWinningStrategies());
    duck2.performMove(); // El patito vuela alto para ganar la carrera.

    //creamos un patito con la estrategia de caminar
    const duck3 = new Duck("Patito Caminante",  new WalkingWinnigStrategies());
    duck3.performMove(); // El patito camina rápidamente por la orilla para ganar la carrera.

    //todo.- el patito Nadador cambia de estrategia
    duck1.setMoveStrategy(new FlyingWinningStrategies());
    duck1.performMove(); // El patito vuela alto para ganar la carrera. 

}
 main();

   