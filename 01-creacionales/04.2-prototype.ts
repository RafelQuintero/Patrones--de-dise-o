/**
 * ! Patrón Prototype:

 * Es un patrón de diseño creacional que nos permite copiar objetos existentes sin hacer
 * que el código dependa de sus clases.
 * 
 * * Es útil cuando queremos duplicar el contenido, 
 * * el título y el autor de un documento, por ejemplo o cualquier objeto complejo.
 * 
 * https://refactoring.guru/es/design-patterns/prototype
 */

import { COLORS } from "../helpers/colors.ts";

// Tarea:
// 1. Crear un Pokémon base.
// 2. Clonar el Pokémon base y modificar algunos atributos en los clones.
// 3. Llamar a displayInfo en cada Pokémon para mostrar sus detalles.

// Ejemplo:
// const basePokemon = new Pokemon("Charmander", "Fuego", 1, ["Llamarada", "Arañazo"]);
// const clone1 = basePokemon.clone();
// clone1.name = "Charmeleon";
// clone1.level = 16;
// clone1.attacks.push("Lanzallamas");

// basePokemon.displayInfo(); // Aquí no debe de aparecer "Lanzallamas"
// clone1.displayInfo();
class Pokemon {
  public name: string;  // si no se le coloca el prefijo a la propiedad , se sobrenetiende que es público
  public level: number;  
  public type: string;   
  public attacks : string[];

  constructor(name: string, type: string, level: number, attacks: string[]) {

    this.type    = type;
    this.name    = name;
    this.level   = level;
    this.attacks = attacks ;
  }
  
  // Método para clonar el Pokémon
  clone(): Pokemon {
    // Los valores deben de evitar pasarse por referencia, es decir, no deben de ser el mismo arreglo.
    // Completar: Debe devolver un nuevo Pokémon con los mismos atributos
    return new Pokemon(
       this.name, //aui pasa la asignacion por valor
       this.type, // iden
       this.level, // iden 
       [...this.attacks]  // se colcoaca los 3 puntos para exparcir lo valores y que no se agregue nuvo valor
       // ya  que los arraya en javascript se  pasan por refenrecia. al msimo espacio de moemoria
       // otros que se pasan por refenciao son: Objet, Array, Function, Data,MAp/Set,etc.
        )
     
  }

  displayInfo(): void {
    console.log(
      `Nombre: ${this.name}\nTipo: ${this.type}\nNivel: ${
        this.level
      }\nAtaques: ${this.attacks.join(', ')}`
    );
  }
}

function main(){

  const basePokemon = new Pokemon('Charmander','Fuego', 1,['Llamarada', 'Arañazo'])
  
  
  const clone1 = basePokemon.clone();
  
  clone1.name = "Charmeleon";
  
  clone1.level= 16;
  
  clone1.attacks.push("Lanzallamas");
   console.log('Mostrando el pokemon base %cCharmander', COLORS.blue);
   
  basePokemon.displayInfo();

  console.log('Motrando el clone1 con su  nuevo pokemon, %cCharmeleon',COLORS.orange);
  
  
  clone1.displayInfo();



}

 main()
