/**
 * ! Patrón Bridge
 * Este patrón nos permite desacoplar una abstracción de su implementación,
 * de tal forma que ambas puedan variar independientemente.
 *
 * * Es útil cuando se tienen múltiples implementaciones de una abstracción
 * * Se puede utilizar para separar la lógica de negocio de la lógica de presentación
 * * Se puede utilizar para separar la lógica de la interfaz de usuario también.
 *
 * https://refactoring.guru/es/design-patterns/bridge
 */

import { COLORS } from "../helpers/colors.ts";

//* Pensemos que haremos un tipo de video juegos, unas habilidades de los personajes en nuetros juego.

// Ahoracremos una interface que contenga las habilidades de nuetro personaje
interface Abiltiy {
 
  use(): void; // Creamos un método para usar la habilidad.
}

//? creamos UNA clase concreta que implemente la interface de La  Habilidad de la espada
class SwordAttack implements Abiltiy  {
    //* uSAMOS ME MÉTODO USE PARA DEFINIR LA LÓGICA DE LA HABILIDAD
  use(): void {

    console.log("Ataque con %cespada ferozmente", COLORS.orange);
  }

  }

//? creamos UNA clase concreta que implemente la interface de La  Habilidad de un hechizo mágico

class MagicSpell implements Abiltiy  {
  use(): void {

    console.log("Lanza un hechizo %cmágico poderoso", COLORS.violet);
  }

  }

  //? Creamos una clase abstracta   llmada Character que represente a el personaje en el juego utilic una  de ñas abilidades

  abstract class Character {
    //*Creamos una propiedad llamada ability de tipo Ability 
    // * y es protected es para que solo sea accesible dentro de la clase Character y sus subclases. es decir las extendidadas 
    protected ability: Abiltiy;

    //?creamos un constructor que recibe una habilidad y la asigna a la propiedad ability. que está asinado como argumneto

    constructor(ability: Abiltiy) {
      this.ability = ability;
    }

    //?creamos un método que me indique que habliad voy a utilizar.

      setAbility():void{

      //?hacemos referncia a la propiedad ability y llamamos al método use par usar la habilidad qu se quiere utilizar.
      this.ability.use();
      
    }

    //? UQiero crearme un método abstracto llamado performAbility que será implementado por las subclases de Character.
    //? y pueda utilizarla fuera de la clase Character.
    abstract performAbility(): void; //método para realizar la habilidad.

     }

      //? Creamos una class llamda Warrior que extiende de Character.
     class Warrior extends Character {
      //? Implementamos el método abstracto performAbility.
      override performAbility(): void {
        console.log("\nEl guerrero se prepara para la batalla.");
        this.ability.use(); //? Llama al método use de la habilidad asignada.
      }
     }

     //? Creamos una clas llamda Mage que extiende de Character.
     class Mage extends Character {
      //? Implementamos el método abstracto performAbility.
       override performAbility(): void {
        console.log("\nEl mago preparia su magia.");
        this.ability.use(); // ?Llama al método use de  la habilidad asignada.
      }
     }

     function main() {
   //? Ahora podemos crear instancias de personajes con diferentes habilidades.
   
    const warrior = new Warrior(new SwordAttack());
     warrior.performAbility(); // El guerrero se prepara para la batalla. Ataque con espada ferozmente

     const mage = new Mage(new MagicSpell());
     mage.performAbility(); // El mago canaliza su energía. Lanza un hechizo mágico poderoso

 }

 main();
