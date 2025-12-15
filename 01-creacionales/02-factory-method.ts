/**
 * ! Factory Method:
 * El patrón Factory Method permite crear objetos sin especificar
 * la clase exacta del objeto que se creará.
 *
 * En lugar de eso, delegamos la creación de objetos a subclases o métodos
 * que encapsulan esta lógica.
 *
 * * Es útil cuando una clase no puede anticipar la clase
 * * de objetos que debe crear.
 *
 * https://refactoring.guru/es/design-patterns/factory-method
 *
 */
 //*---------------------------------------*/

import { COLORS } from "../helpers/colors.ts";

//Con la finalidad de explicar  que es un Método Factory
//?Procedimeinto de fábrica:
// Hagamo que resaturan preparae variso tipos de hamburger
//Por lo que impementaremos una interfaz par definine el metodo de preparación  de la Hamburger
//Tdas las clase ce Hambuger  para hacer  un tipo de Hamburguer deben implementar el metodo preparar() que se define en la interfaz Hamburguesa.
//Hamburguesa de pollo
// clase de Hmaburguesa de carne
 //comos e resuelve con el Factory Method
    interface Hamburguesa {
        //ña interfaz que define la preparacioón de una hamburguesa
        preparar(): void; //prepara la hamburguesa de cualquier tipo  y no devuelve nada, por eso es que se declar del tipo void:
        //metodo preparar no devuelve nada. 
        

    }
    
   
//!Supongamos que creamos las clases concretas de hamburguesas, una de carne (bf) y ora de pollo(chicken). crearemos las clases concretas de hamburguesas:


//creamos la clase concreta para la preparacion de hamburguesa de pollo
    class ChickenHamburger implements Hamburguesa {
      preparar(): void {
         
              console.log("Preparando hamburguesa de %cpollo", COLORS.yellow);
          }
      
    
    }
    


    //creamos las clases concretas  para la preaparcion de hamburguesa de carne 
    class BeefHamburguesa implements Hamburguesa {
        preparar(): void {
            console.log("Preparando hamburguesa de %cres", COLORS.brown);

        }

    }
    class BeanHamburguesa implements Hamburguesa {
        preparar(): void {
            console.log("Preparando hamburguesa de %cfrijol", COLORS.green);

        }

    }


    //ceamos las fabricas  donde se preparan las hamburget, que en este caso 
    //  los llamaremos los Restaurant de hamburguesas.

    // Lo hacemos creandonos la clase abstracta llamada Restaurant,  que  hara un tipo de hamburguesa. cualquira

    abstract class Restaurant {
        
        //Este restaurant tiene un método factory que es el que crea un tipo de  hamburguesa (createHamburger() )
       protected abstract createHamburger(): Hamburguesa; //este método es del tipo Hamurguesa ya que regresa 
        // una instancia de cualquier tipo de hamburguesa, 
        // y es abstracto porque no tiene implementación,  
        // por lo que las clases que hereden de Restaurant deben implementar este método.
        //se le colca protected para que solo las subclases puedan acceder a él..
        
        //Metodo para ordenar la  hamburguesa, y es ahi donde debe crearse la Hamburgusa del cualquier tipo 
        orderHamburger(): void {
            const hamburger = this.createHamburger(); //llamamos al método factory para crear la hamburguesa de cualquier tiipo
            hamburger.preparar(); //preparamos la hamburguesa
        }   
    }


//? 📝 NOTA:  Cuando la class  es abstract  no se pude hacer una instancia de un nuevo objeto para que tome sus caracterisiticas
// ? ej:(const rest = new Restaurant)
//?📝 NOTA:  Una clase abstract me difine,el esqueleto ( es la clase padre), pora  construir
// ? o  definir  otras class abstract (siendo la clase hijo).
// ?📝 NOTA: Al crear otras clases,  debe ser declarada como extendida de la class abstracta, en este caso  Restaurant
// ? para que pueda implementar el método factory createHamburger() 
//? que devuelve una hamburguesa de cualquier tipo.

 
//todo: Ahora crearemos el  restaurant de pollo o de res en forma  concreto
//todo: que implemente el método factory para crear enl tipo de Hamburguesa.


    class ChickenRestaurant extends Restaurant {
        override createHamburger(): Hamburguesa {
            return new ChickenHamburger(); //retornamos una instancia de la hamburguesa de pollo
        }

        
        //? 📝 NOTA:  El método createHamburger()  devuelve una instancia de la clase ChickenHamburger
       
        // ?📝 NOTA: Se extends  Restaurant para poder crear una  class llamada  ChickenRestaurant para que pueda crear (: createHambuger) que se creo en la clse abstracta Restauurenat 
        //? 📝 NOTA: Escribe override  para indicar que se esta sobreescribiendo el método createHamburger()
        
    }
    class BeefRestaurant extends Restaurant{
       override createHamburger(): Hamburguesa {
            return new BeefHamburguesa(); //retornamos una instancia de la hamburguesa de res
        }
    }
    //? 📝 NOTA:  El método createHamburger()  devuelve una instancia de la clase BeefHamburger
    
    // ?📝 NOTA: Se extends  Restaurant para poder crear una  class llamada  BeefRestaurant para que pueda crear (: createHambuger) que se creo en la clse abstracta Restauurenat 
    
    //? 📝 NOTA: Escribe override  para indicar que se esta sobreescribiendo el método createHamburger()
    
    class BeanRestaurant extends Restaurant{
        override createHamburger(): Hamburguesa {
            return new BeanHamburguesa(); //retornamos una instancia de la hamburguesa de res
        }
    }

    

    
//!Usemos el tipo de Restaun, para solocitar el tipo de Hamburger.
//*por medio de la function main(){}
    
    function mani(){
  // Preimero definamos un restaurant y es del tipo let porque no sabemos que tipo de restaurant sera. de polo o de res

        let restaurant: Restaurant;
        
        //Supongamos que el cliente quiere un tipo de hamburgues
        const burgerTyoe = prompt("¿Qué tipo de hamburguesa deseas? (chicken/beef/bean)") ;

        //?seleccionemos la consulta con la condicon switch
        switch (burgerTyoe) {
            case "chicken":
                restaurant = new ChickenRestaurant(); //creamos una instancia del restaurant de pollo
                break;
            case "beef":
                restaurant = new BeefRestaurant(); //creamos una instancia del restaurant de res
                break;
            case "bean":
                restaurant = new BeanRestaurant(); //creamos una instancia del restaurant de res
                break;
            default:
            throw new Error("Tipo de hamburguesa no válido. Por faovr elige 'chicken' o 'beef'.");
            
            //salimos de la función si el tipo no es válido
        }
    
        //Ordenamos la  Hamburguesa  que se pidio basaso en el restaurant seleccionado que piodo pollo o de res
        restaurant.orderHamburger();
    
    }

    //LLameos la función main para ejecutar el código
    mani();
