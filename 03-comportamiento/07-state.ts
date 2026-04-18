/**
 * ! Patrón State
 * Este patrón permite a un objeto cambiar su comportamiento
 * cuando su estado interno cambia.
 *
 * * Es útil cuando un objeto tiene un comportamiento que depende de su estado
 * * y debe cambiar su comportamiento en tiempo de ejecución dependiendo de ese estado.
 *
 * https://refactoring.guru/es/design-patterns/state
 */

import { COLORS } from "../helpers/colors.ts";

/**
 * * Objetivo: Implementar el patrón State para simular el funcionamiento
 * * de una máquina expendedora.
 * * La máquina tiene diferentes estados,
 *  * Como Esperando Dinero,
 *  * Seleccionando Producto,
 *  * Entregando Producto,
 * * y su comportamiento varía dependiendo del estado actual.
 */

/**
* cREAMOS UNA INTERCACE PARA LOS ESTADOS DE LA MÁQUINA EXPENDEDORA
* Y ESTA INTERFCACE TENDARA CONO NOMBR STATE-
*  LA CUAL TENDRA 3 MÉTODOS y una proiendad ,par que me indique en que estado se encuentra la máquina expendedora.
*  - name:string
*  - insertMoney(amount: number): void ; donde aount es la cantidad de dinero que se inserta en la máquina expendedora.
*  - selectProduct(product: string): void , donde product es el nombre del producto que se desea seleccionar.
*  - dispenseProduct(): void
* 
*/

interface State {
    //NOTA: CUANDO SE DECLARA UNA PROPIEDAD EN UNA INTERFACE, SE ASUME QUE ESA PROPIEDAD ES PÚBLICA,
    //  POR LO QUE NO ES NECESARIO DECLARARLA EXPLICITAMENTE COMO PÚBLICA. 
    name:string;
    insertMoney(amount :number):void;
    selecProduct(product:string):void;
    dispenseProduct():void;
}

/* Creamos la clase VendingMachine que implementa la lógica de la máquina expendedora y 
 mantiene una referencia al estado actual.
  */

class   VendingMachine{
/*
? Aqui lo que se quere hacee es uqe la class VendingMachine cambie su compoertameinto dependiendo 
?del estado actual de la máquina expendedora, por lo que se delegará el comportamiento
? a los métodos de la interfaz State,
? y cada estado implementará su propio comportamiento para cada método.
*/

 private state:State;

 constructor() {
    //AQUI SE INICIALIZA EL ESTADO  DE LA MÁQUINA EXPENDEDORA, POR EJEMPLO, EN ESPERANDO DINERO.
     this.state = new WaitingForMoneyState(this);   //EL THIS COMO PARAMETRO    ESTE THIS SE REFIERE A LA INSTANCIA DE LA MÁQUINA EXPENDEDORA,
     //  PARA QUE LOS ESTADOS PUEDAN CAMBIAR EL ESTADO DE LA MÁQUINA CUANDO SEA NECESARIO.  
      //ACLARATORIA : THIS ES LA INSTANCIA ACTUAL DE LA CLASE VENDINGMACHINE.
      //ESTOQ UIERE DEICR: eSTOY  CREANDO  UN ESTADO (WaitingForMoneyState) 
      // Y LE PASO LA MAQUINA COMPLETA PARA QUE PUEDA INTERECTUR CON ELLA..
 //TODO: SE PASA ESTE THIS AL ESTADO, PORQUE EN PATRON STATE, LOS ESTADOS NECESITAN
 // TODO: CONTROLA O MODIFICAR LA MÁQUINA.


 }

 //todo: crearemos las funcione de insertMoney, selectProduct y dispenseProduct
 //todo:-  que delegarán el comportamiento al estado actual.   

insrtMoney(amount:number):void{
    this.state.insertMoney(amount);


}

selectProduct(product:string):void{
    this.state.selecProduct(product);
}

dispenseProduct():void{
    this.state.dispenseProduct();
     
}

/*
 metod pata camniar el estado de la maquina dispensadora, el cual se llamará setState() 
 y recibirá como parámetro el nuevo estado al que se desea cambiar.

*/
setState(newState: State): void {
    this.state = newState;

    console.log(`%cLa máquina expendedora ha cambiado al estado: ${newState.name}`, COLORS.yellow);
    
}



/*
todo::_crearemos el método para sber cual es el estado actual en que esta la máquina expendedora,
 todo:.- y este método se llamará getState(), el cual retornará el nombre del estado actual. 

*/

getStateName():string{
    return this.state.name; 

}


}

//creamos las clases para cada estado de la máquina expendedora, implementando la interfaz State.

class WaitingForMoneyState implements State{

     name: string = 'Esperando Dinero';

    //todo:_ Crearemso uan propiedad para almacenar la referencia a la máquina expendedora, para poder cambiar el estado de la máquina cuando sea necesario.

    private vendingMachine: VendingMachine;

    constructor(vendingMachine: VendingMachine) {
        this.vendingMachine = vendingMachine;
    }

    insertMoney(amount: number): void {
         //todo.- Aquí se implementará la lógica para manejar la inserción de dinero en el estado de "Esperando Dinero".
         //todo.- Por ejemplo, si se inserta una cantidad válida, se puede cambiar el estado a "Seleccionando Producto".
        
         console.log(`Dinero insertado:%c${amount} , %cahoar pude seleccionar un producto.`, COLORS.green, COLORS.yellow);

        /*  Ahosra cambiemos el estdo de la máquina expendedora a "Seleccionando Producto" después de insertar dinero.
        * Para esto, necesitaremos crear una nueva clase para el estado "Seleccionando Producto" 
        *que también implemente la interfaz State, y luego cambiar el estado de la máquina expendedora a esa nueva clase.
        

            //* el nuevo estado se creará pasando la referencia de la máquina expendedora al constructor de la nueva clase, para que esa nueva clase pueda cambiar el estado de la máquina expendedora cuando sea necesario.
        */ 
           this.vendingMachine.setState (new SelectingProductState(this.vendingMachine) );

    }
    selecProduct(product: string): void {
        
        //*Como esty esla clas estrando dinero no se puede seleccionar un producto, por lo que se puede mostrar un mensaje indicando que no se puede seleccionar un producto sin insertar dinero.

        console.log(`%cNo puedes seleccionar un producto: ${product} sin insertar dinero.`, COLORS.red);  

         }
    
    dispenseProduct(): void {
//*Como este estado es "Esperando Dinero", no se puede dispensar un producto, por lo que se puede mostrar un mensaje indicando que no se puede dispensar un producto sin insertar dinero.

        console.log(`%cNo puedes dispensar un producto sin insertar dinero.`, COLORS.red);

    }
}

//*definimo otro clase para el estado "Seleccionando Producto", que también implementa la interfaz State.

class SelectingProductState implements State{

     name: string = 'Seleccionando Producto';

    private vendingMachine: VendingMachine;

    constructor(vendingMachine: VendingMachine) {
        this.vendingMachine = vendingMachine ;
    
    }

    insertMoney(amount: number): void {
        //*En este estado, si se inserta dinero adicional, se puede mostrar un mensaje indicando que ya se ha insertado dinero y que se puede seleccionar un producto.

        console.log(`%cYa has insertado dinero ${amount}. Puedes seleccionar un producto.`, COLORS.red);

    }
    selecProduct(product: string): void {
        //*Aquí se implementará la lógica para manejar la selección de un producto en el estado de "Seleccionando Producto".
        
        console.log(`Has seleccionado el producto: ${product}. Ahora puedo dispensar el producto.`, COLORS.green);
        
        //* Por ejemplo, si se selecciona un producto válido, se puede cambiar el estado a "Entregando Producto".
        //*Ahora cambiemos el estado de la máquina expendedora a "Entregando Producto" después de seleccionar un producto.
        //* Para esto, necesitaremos crear una nueva clase para el estado "Entregando Producto" que también implemente la interfaz State, y luego cambiar el estado de la máquina expendedora a esa nueva clase.

        this.vendingMachine.setState(new DispensingProductState(this.vendingMachine) );

    }
    
    dispenseProduct(): void {
        //*Como este estado es "Seleccionando Producto", no se puede dispensar un producto, por lo que se puede mostrar un mensaje indicando que no se puede dispensar un producto sin seleccionar uno.

        console.log(`%cNo puedes dispensar un producto sin seleccionar uno.`, COLORS.red);

    }
}

//*definimos otra clase para el estado "Entregando Producto", que también implementa la interfaz State.

class DispensingProductState implements State{

     name: string = 'Entregando Producto'; //se eleimno el errr colocando la instanci publica ya que asi due declarado en la interface.

    private vendingMachine: VendingMachine;

    constructor(vendingMachine: VendingMachine) {
        this.vendingMachine = vendingMachine;
    }

    insertMoney(amount: number): void {
        //*En este estado, si se inserta dinero adicional, se puede mostrar un mensaje indicando que ya se ha insertado dinero y que se está entregando un producto.

        console.log(`%cYa has insertado dinero ${amount}. Se está entregando tu producto.`, COLORS.red);

    }
    selecProduct(product: string): void {
        //*En este estado, si se selecciona otro producto, se puede mostrar un mensaje indicando que ya se ha seleccionado un producto y que se está entregando ese producto.

        console.log(`%cYa has seleccionado un producto : ${product}. Se está entregando tu producto.`, COLORS.red);

    }
    
    dispenseProduct(): void {
        //*Aquí se implementará la lógica para manejar la entrega de un producto en el estado de "Entregando Producto".
        //* Por ejemplo, se puede mostrar un mensaje indicando que el producto se está entregando y luego cambiar el estado a "Esperando Dinero" para que la máquina expendedora esté lista para la próxima transacción.

        console.log(`Tu producto se está entregando. ¡Disfrútalo!`, COLORS.green);

        //*Ahora cambiemos el estado de la máquina expendedora a "Esperando Dinero" después de dispensar un producto.

        this.vendingMachine.setState(new WaitingForMoneyState(this.vendingMachine));

        }
    }


    async function main() {


        /*
        Nos creamos la maquina expededora llamada "vendingMachine"
        */

        /*
        Estado actual de la máquina expendedora.
        */
     const vendingMachine = new VendingMachine();

        console.log(`Estado actual de la máquina expendedora: ${vendingMachine.getStateName()}`);

      //hagamos un promt parapara elegir que quier que haga la máquina

      let selectedOption: string | null = "4";

         // ¿Qué quieres hacer?
        //  (1: Insertar dinero, 2: Seleccionar producto, 3: Dispensar producto)`);

         //Hagamos con un do while
         do{
            //limpiemos la consola 
            console.clear();

            //mostramos en pantalla de seleccionar una opción,
             console.log(`Selecciona una opcion, su estados actual es: %c${vendingMachine.getStateName()}`, COLORS.orange );
                          
            //hagamos el promt para sabe que queremos hacer mostrandose en la pantalla el estado actual de la máquina expendedora,
            //  para que el usuario sepa en que estado se encuentra la máquina expendedora antes de seleccionar una opción.
            selectedOption = prompt(`

            1. Insertar dinero
            2. Seleccionar producto
            3. Dispensar producto
            4. Salir
            
            Opcioón :     `);
                      
            switch (selectedOption) {
            case "1":
                //insertamos dinero a la máquina expendedora
                 vendingMachine.insrtMoney(100);
                
                break;
            case "2":
                //seleccionamos el producto
                 vendingMachine.selectProduct('COCA_COLA');
                break;
            case "3":   
                //sleccionamo el producto
                 vendingMachine.dispenseProduct();
   
                break;
            case "4":
                console.log("Saliendo de sistema...");
                break;
            default:
                console.log("Opción no válida");
                break;
        }

        //utilicemo la funcion  para esperar 2 segundos antes de mostrar el menú nuevamente,
        // para que el usuario pueda ver el resultado de su acción antes de que se limpie la consola
        // 
        await new Promise(resolve => {return setTimeout(resolve, 5000)});
        
        
         }while(selectedOption !== "4");

            
    } 
    
    
    
    main() 


    
