/**
 * !Patrón Visitor
 *
 * El patrón Visitor es un patrón de diseño de comportamiento
 * que te permite separar algoritmos de los objetos sobre
 * los que operan.
 *
 * * Es útil cuando necesitas añadir nuevas operaciones a
 * * clases estables sin cambiar su código.
 *
 * https://refactoring.guru/es/design-patterns/visitor
 */

import { COLORS } from "../helpers/colors.ts";

/**
 * Contexto: Imagina que estás diseñando un sistema para un parque
 * temático con diferentes tipos de atracciones:
 * montañas rusas, casas del terror y ruedas de la fortuna.
 *
 * Cada atracción tiene su propio precio de entrada y ofrece un descuento
 * dependiendo del tipo de visitante (niño, adulto o adulto mayor).
 *
 * Aquí es donde entra el patrón Visitor, que permite aplicar operaciones
 * específicas (como calcular el precio con descuento) dependiendo tanto
 * de la atracción como del tipo de visitante,
 * sin modificar las clases originales.
 */


//?Definamosnos la interface de lo que es un visitante (visitante del parque temático)

interface Visitor {
  visitRollerCoaster(rollerCoaster: RollerCoaster): void; //?metodo para visitar una montaña rusa
  visitHauntedHouse(hauntedHouse: HauntedHouse): void; //? Metodo para visitar una casa del terror
  visitFerrisWheel(ferrisWheel: FerrisWheel): void; //? Metodo para visitar una rueda de la fortuna    
}

//?creremos unainterface para saver co,oluce la atraccion.
interface Attraction {
    //todo.- nota: Toda Atrcción tiene que recibir au visitante 
    // todo:.- para que el visiatante pudea interactuar con la atraccion y aplicar al descuento correspondiente
    accept(visitos:Visitor):void; //?metodo para aceptar a un visitante

    //todo. crearemos un método  para poder mostar el precio de la atarccion que se visite

     getPrice():number;

     getName():string;



}


//ahora implemetemos las clases de las atracciones

class RollerCoaster implements Attraction {
     private price: number = 50; //?Aquie se le pude poner el precio de la montaña rusa 
    // ? para no creara el constructor cada vez que se cree una nueva montaña rusa
    private name:string = "RollerCoester";
  

    getName ():string {
        return this.name;
     }

    // constructor(price: number) {
    //     this.price = price;
    // }

    //?Rste Método para poder leer el precio de la montaña rusa desde el visitante y aplicar el descuento correspondiente
getPrice():number {
    return this.price;
}

accept(visitor: Visitor): void {
     //? Mandamos a llamar al método visit del visitante, 
     // ?pasándole la instancia actual de la montaña rusa para que el visitante pueda interactuar 
     // ?con ella y aplicar el descuento correspondiente
     visitor.visitRollerCoaster(this);   

    
  console.log(`%cVisitando la montaña rusa. Precio base: %c$${this.price}`, COLORS.blue, COLORS.white);

}
}

//IMpleemtemso la clase de la casa del terror

class HauntedHouse implements Attraction {
    private price: number = 40; //?Precio base de la casa del terror

    private name:string = "HauntedHouse";

     getName ():string {
        return this.name;
     }

    getPrice():number {
        return this.price;
    }

    accept(visitor: Visitor): void {
        visitor.visitHauntedHouse(this);
        console.log(`%cVisitando la casa del terror. Precio base: %c$${this.price}`, COLORS.red, COLORS.white);
    }   


}


//impementamos la clase de la rueda de la fortuna
class FerrisWheel implements Attraction {

private price: number = 30; //?Precio base de la casa del terror

private name:string = "FerrisWheel";
  

    getName ():string {
        return this.name;
     }


    getPrice():number {
        return this.price;
    }


  accept(visitor: Visitor): void {
    visitor.visitFerrisWheel(this);
    console.log(`%cVisitando la rueda de la fortuna. Precio base: %c$${this.price}`, COLORS.green, COLORS.white);
  }

}


//? Ahora nos crearemos nuestro visitante, que puede ser un niño, un adulto o un adulto mayor

//? Visitenate niño
class ChildVisitor implements Visitor {
    visitRollerCoaster(rollerCoaster: RollerCoaster): void {
        const price = rollerCoaster.getPrice();
        const discountPrice = price * 0.5; //? Descuento del 50% para niños
        console.log(`%cNiño visitando la montaña rusa. Precio con descuento: %c$${discountPrice}`, COLORS.yellow, COLORS.white);
    }
    visitHauntedHouse(hauntedHouse: HauntedHouse): void {
        const price = hauntedHouse.getPrice();
        const discountPrice = price * 0.7; //? Descuento del 50% para niños
        console.log(`%cNiño visitando la casa del terror. Precio con descuento: %c$${discountPrice}`, COLORS.yellow, COLORS.white);
    }
    visitFerrisWheel(ferrisWheel: FerrisWheel): void {
        const price = ferrisWheel.getPrice();
        const discountPrice = price * 0.6; //? Descuento del 50% para niños
        console.log(`%cNiño visitando la rueda de la fortuna. Precio con descuento: %c$${discountPrice}`, COLORS.yellow, COLORS.white);
    }
}
//? Visitante Adulto
class AdultVisitor implements Visitor {

    //No tendra nigun descueto donde esta visite laa ataracción, por lo que se le cobrará el precio base de cada atracción.
    visitRollerCoaster(rollerCoaster: RollerCoaster): void {
        const price = rollerCoaster.getPrice();
        console.log(`%cAdulto visitando la montaña rusa. Precio: %c$${price}`, COLORS.cyan, COLORS.white);
    }
    visitHauntedHouse(hauntedHouse: HauntedHouse): void {
        const price = hauntedHouse.getPrice();
        console.log(`%cAdulto visitando la casa del terror. Precio: %c$${price}`, COLORS.cyan, COLORS.white);
    }
    visitFerrisWheel(ferrisWheel: FerrisWheel): void {
        const price = ferrisWheel.getPrice();
        console.log(`%cAdulto visitando la rueda de la fortuna. Precio: %c$${price}`, COLORS.cyan, COLORS.white);
    }
}

//? Visitante adulto mayor
class SeniorVisitor implements Visitor {
    visitRollerCoaster(rollerCoaster: RollerCoaster): void {
        const price = rollerCoaster.getPrice();
        const discountPrice = price * 0.85; //? Descuento del 30% para adultos mayores
        console.log(`%cAdulto mayor visitando la montaña rusa. Precio con descuento: %c$${discountPrice}`, COLORS.yellow, COLORS.white);
    }
    visitHauntedHouse(hauntedHouse: HauntedHouse): void {
        const price = hauntedHouse.getPrice();
        const discountPrice = price * 0.85; //? Descuento del 30% para adultos mayores
        console.log(`%cAdulto mayor visitando la casa del terror. Precio con descuento: %c$${discountPrice}`, COLORS.yellow, COLORS.white);
    }
    visitFerrisWheel(ferrisWheel: FerrisWheel): void {
        const price = ferrisWheel.getPrice();
        const discountPrice = price * 0.85; //? Descuento del 30% para adultos mayores
        console.log(`%cAdulto mayor visitando la rueda de la fortuna. Precio con descuento: %c$${discountPrice}`, COLORS.yellow, COLORS.white);
    }
}


 //crearemos la funciton mai() para crarnos algunas instancias de atracciones y visitantes para ver cómo funciona el patrón Visitor

function main() {
    //PARA QUE FUNCIONES MAÁS RÁPIDO DENTRO DEL LAS INSTANCIA LAS ATRACCIONE LAS COLCOACAMOS DENTRO DE UN ARRAY.
    const attractions : Attraction[ ]=[
            new RollerCoaster(),
            new HauntedHouse(),
            new FerrisWheel(),
    ]

    console.log(`Precios de las Atrecciones:`);
    
    //el niño hara un recorrido por todas las atracciones del parque temático, aplicando el descuento correspondiente a cada una de ellas.
    attractions.forEach(attraction =>{
        console.log(` %cLa atraccion %c${attraction.getName()} %cel precio  es: %c$${attraction.getPrice()} `, COLORS.green,COLORS.orange,COLORS.white,COLORS.green)
})
     //Mostremos en consloa que el visotane es un niño
     console.log("\n\n%cEl visitante es un niño\n ", COLORS.yellow);
     
     const childVisitor = new ChildVisitor(); //creamos la instancia de que el vistante es eun niño

     //Utilzaremso un foreach para que se muestre el precio de la atracción
      
     
     //alcao un forEach para que sea mas eficiente el recorido de las atracciones y no tener que escribir el mismo código para cada una de ellas.
     attractions.forEach(attraction => {  return     attraction.accept(childVisitor)});
     
     //Ahora creammos la instancia de que el visitante es un adulto y hacemos el mismo recorrido por las atracciones del parque temático, pero sin aplicar ningún descuento, ya que los adultos no tienen descuento en este caso.
     
     console.log("\n\n%cEl visitante es un Adulto\n ", COLORS.yellow);
     const adultVisitor = new AdultVisitor(); //creamos la instancia de que el visitante es un adulto
     
     attractions.forEach(attraction => attraction.accept(adultVisitor));
     
     
     //Finalmente, creamos la instancia de que el visitante es un adulto mayor y hacemos el mismo recorrido por las atracciones del parque temático, aplicando el descuento correspondiente a cada una de ellas.
     console.log("\n\n%cEl visitante es un Anciano:\n  ", COLORS.yellow);
     
        const seniorVisitor = new SeniorVisitor(); //creamos la instancia de que el visitante es un adulto mayor
        attractions.forEach(attraction => attraction.accept(seniorVisitor));
        
        console.log('\n');
      


}

//com la funiction mai() corremos el progara y lo probamos.
main();

