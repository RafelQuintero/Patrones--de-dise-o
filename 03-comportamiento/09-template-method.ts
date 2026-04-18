/**
 * ! Patrón Template Method
 *
 * El patrón Template Method es un patrón de diseño de comportamiento
 * que define el esqueleto de un algoritmo en una operación,
 * delegando algunos pasos a las subclases.
 *
 * Permite que las subclases redefinan ciertos pasos de un algoritmo
 * sin cambiar su estructura.
 *
 * * Es útil cuando se tiene un algoritmo que sigue una secuencia de pasos
 * * y se quiere permitir a las subclases que redefinan algunos de esos pasos.
 *
 * https://refactoring.guru/es/design-patterns/template-method
 */


/**
 * Contexto: Vamos a implementar un sistema que permite preparar
 * diferentes bebidas calientes, como café y té.
*
* Aunque el proceso general para preparar ambas bebidas es similar
* (hervir agua, añadir el ingrediente principal, servir en una taza),
* hay pasos específicos que varían dependiendo de la bebida.
*
* El patrón Template Method es perfecto para este caso,
* ya que define un esqueleto general del algoritmo en una clase base
* y delega los detalles específicos a las subclases.
*/

import { COLORS } from "../helpers/colors.ts";

//? Crearemos una clase abstracta porque queremos implemetar cierto
//?tipo de código común a todas las bebidas, 
//? pero también queremos que cada bebida tenga su propia implementación de ciertos pasos.

//Por eso no se utilizó una interface, ya que las interfaces no pueden contener implementación de métodos,
//? y en este caso necesitamos que la clase base tenga una implementación común para algunos métodos.

abstract class HotBeverage {
  //metodo planilla/ temple) que define el algoritmo general para preparar una bebida caliente
  prepareRecipe(): void {
    //pasos pa prepara la bebida.
    this.boilWater(); // Paso común: hervir agua
    this.addMainIngredient(); // Paso específico: añadir el ingrediente principal (café molido o té en bolsa).
    this.pourInCup(); // Paso común: servir en una taza
    this.addCondiments(); // Paso específico: añadir condimentos (azúcar, leche, etc.).

    //nota: this.addMainIngredient() y this.addCondiments() son métodos abstractos
    //  que serán implementados por las subclases, es decir noestan implementados en la clasebase (HotBeverage).
    //  esto permite que cada subclase defina su propia versión de estos pasos específicos.
}
// Paso común: hervir agua
private boilWater(): void{
    console.log("Hirviendo agua...");
    
};

 // Paso específico: preparar la bebida (café o té)
private pourInCup():void {
    console.log("Sirviendo en una taza...");
}; // Paso común: servir en una taza


//Los dos  Métodos siguintes depende del mecanismo que vallamos a prparar la bebida, 
//  por eso es abstracto, para que cada subclase lo implemente a su manera
//es protegida porque solo queremos que sea accesible dentro de la clase base y sus subclases,
//  no desde fuera de ellas.

protected  abstract addMainIngredient():void;
protected abstract addCondiments():void; 



}


//cmmensemonos  creando nuestra bebida: el té. Para esto, creamos una subclase de HotBeverage llamada Tea.

class Tea extends HotBeverage {
  protected override addMainIngredient(): void {
    //asumanos que el ingrdiente principal es unabolsa de té.
    console.log(`Añadiendo una bolsa de té...`);

    
  }
  protected override addCondiments(): void {
    console.log(`Añadiendo miel y limon....`);

    
  }
    // Implementamos el método abstracto para añadir el ingrediente principal (té en bolsa)
    
}


// Ahora, creamos otra subclase para el café.


class Coffee extends HotBeverage {
  protected override addMainIngredient(): void {
    //asumanos que el ingrdiente principal es unabolsa de té.
    console.log(`Añadiendo tres cucharadas de café molido...`);

    
  }
  protected override addCondiments(): void {
    console.log(`Añadiendo azúcar y leche...`);

    
  }
    
}


// Finalmente, podemos usar estas clases para preparar nuestras bebidas calientes.
function main() {

    const tea = new Tea(); //creamos una instancia de la clase Tea
    console.log("%cPreparando té...", COLORS.green); //Mandamos un mesaje por consola para indicar que estamos preparando té
    tea.prepareRecipe();  //Llamamos al método prepareRecipe() que es el método plantilla que define el algoritmo general para preparar una bebida caliente.    

    console.log("\n");

    const coffee = new Coffee(); //creamos una instancia de la clase Coffee
    console.log("%cPreparando café...", COLORS.brown); //Mandamos un mesaje por consola para indicar que estamos preparando café
    coffee.prepareRecipe(); //llamamos al método prepareRecipe() que es el método plantilla que define el algoritmo general para preparar una bebida caliente.


}
main();



