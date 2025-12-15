/**
 * ! Abstract Factory:
 * Es un patrón de diseño que permite crear familias de objetos relacionados
 * sin especificar sus clases concretas.
 *
 * En lugar de crear objetos individuales directamente,
 * creamos fábricas que producen un conjunto de objetos relacionados.
 *
 * * Es útil cuando necesitas crear objetos que son parte de una familia
 * * y quieres asegurarte de que estos objetos se complementen entre sí.
 *
 * https://refactoring.guru/es/design-patterns/abstract-factory
 */

import { COLORS } from "../helpers/colors.ts";

/**
 *  El propósito del Abstract Factory es crear familias de objetos relacionados
 *  (en este caso, hamburguesas y bebidas) sin especificar las clases concretas
 *  de cada uno de esos objetos en el código principal.
 */

//el proposito es de crear dos restaurantesmun uno que produzca Hmaburguwsa saludable
// y el otro restaurante que produzaca  hamburguesa no tan saludable

//?1.0  Declaramos en foma explicita  la Interface de Hamburguesa 
interface Hamburger {  
    //Métod para preoarar un Hamburguesa
    prepare(): void; //es del tip void porque el método no devuelve nada.
}

 //?1.1 Declaramos en foma explicita  la Interface de Bebida
interface Drink {
    //Método para servir una bebida
    pour(): void; //es del tip void porque el método no devuelve nada.
}
//?2.0 Clases concretas de productos ;hamburgueda de pollo y de res
class ChickenHamburger implements Hamburger {
  prepare(): void {
    
    console.log("%cPreparando una hamburguesa saludable de pollo", COLORS.yellow);
    
    
  }
}

class BeefHamburger implements Hamburger {
  prepare(): void {
    
    console.log("%cPreparando una hamburguesa saludable de res", COLORS.brown);
    
    
  }
  
}

//?2.0 creando las clases concretas de bebidas: saludable agua y  poca saludale soda
class Water implements Drink{
  pour(): void {

    console.log("%cSirviendo  bebeida agua saludable", COLORS.blue);

  }

}
class Soda implements Drink{
  pour(): void {

    console.log("%cSirviendo bebida de soda ", COLORS.pink);

  }

}

//?3.0Crearemos la Fabica abstracta de resaturantes la cual la llamaremos (RestaurantFcactory) 
// ? que hace la creacion  para todos los  productos.
//?  Nota:Este método  deben deben devolver productos abstractos, reperesentados por las interfaces
// ? que extarjimos previamene hambuguersa (Hamburger) y bebida (Drink)
interface RestaurantFactory{

    createHamburger(): Hamburger; //metodo para crear hamburguesas

    createDrink(): Drink; //metodo para crear bebidas

}


//?4. Constuimos la clss de Fábrica de restaurante poca  saludable (Unhealthy)
class UnhealthyRestaurantFactory implements RestaurantFactory {
  createHamburger(): Hamburger {



        return new BeefHamburger();

  };
  createDrink(): Drink {

          return new Soda();


  };

    
};



//?4.1implementem  la class de  Fábrica de restaurante saludable (Healthy)
class HealthyRestaurantFactory implements RestaurantFactory {
  createHamburger(): Hamburger {

      
         return new ChickenHamburger();

  };
  createDrink(): Drink {


          return new Water();


  }

};


//?5.0 cramos la función main que recibe una fábrica de restaurante como parámetro

function main(factory :RestaurantFactory){
 
    //Craremos una variable que recibe un factory de uno de los restauranes
    const hamburger =factory.createHamburger(); //tomamo la fabrica (factory.) cualquiera que sea y creamos la hamburguesa
    const drink =factory.createDrink(); //tomamo la fabrica (factory.) que sea y creamos la bebida
    //Usamos los productos creados por la fábrica
    hamburger.prepare(); //preparamos la hamburguesa
    drink.pour(); //preparamos la bebida.



}

main(new  HealthyRestaurantFactory)  // Ejecuta el código con la fábrica de restaurante saludable si queremos 
//hamburguesa saludable y bebida saludable

// Ejecuta el código con la fábrica de restaurante poco saludable si queremos Hamburgusa
// y bebida no tan saludable.
main(new  UnhealthyRestaurantFactory)  