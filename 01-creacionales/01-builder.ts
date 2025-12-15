/**
 * ! Patrón Builder:
 * Es un patrón de diseño creacional que nos permite construir objetos complejos
 * paso a paso.
 *
 * El patrón nos permite producir distintos tipos y representaciones
 * de un objeto empleando el mismo código de construcción.
 *
 * * Es útil cuando necesitamos construir un objeto complejo con muchas partes
 * * y queremos que el proceso de construcción sea independiente de las partes
 * * que lo componen.
 *
 * https://refactoring.guru/es/design-patterns/builder
 *
 */

import { COLORS } from "../helpers/colors.ts";

//?defiinir una clase para crear  un objeto   llamdo Cpomputadora la cual   define  los caracteristicas de una coputadora

class Computer {

    //crearemos la varible que define enste objeto y sera del tipo pblicar es decir posdeoa acceder a ellas decualquier lugar
    //tendra un cpu
    public cpu:string='cpu-not defined';
    
    //tendrauna memoria ininterna
    public ram  :string = 'ram not-defined'
    
    //tendrauna disco e almacenimiento
    public storage :string = 'storage not-defined'
    //tendra una la targeta grafica y es opcional por lo que noes ncesario definirla.
    public gpu ?:string
     
     //creamos los metodos para  mostrar lo que contiene esta computadora

     displaConfiguration():void{
        //mostremos lo como esat configurado la 
        console.log(`Configuaración de la Computadora
            CPU:     ${this.cpu}
            RAM:     ${this.ram}
            Storege: ${this.storage}
            GPU:      ${this.gpu}          
            `)
        
     
     }
}
 
//?Crearemos nuetra clase que implemantará el patron builder: que no es maás que un cnostructor de computadora

 class ComputerBuilder{

    //? TENDDREMOS UN un metodo  PRIVADA QUE LUCE COMO LA  Computer
     private computer:Computer;

     //Mandemos a laar el costructor odemos recibir la instancia de la computadora y establecerla
     
     constructor(){
         //creamero una nueva instancia de la computadoar
         this.computer = new Computer();

     }

     //cuando inicialicemos Para construir una computadora nueva con Builder 
     // que tiene toda las caractersitcas definida en Computer.
     //debemos estalbecer unos metodos seters para establcer los vaores de la computadora nueva
    setCPU(cpu: string):ComputerBuilder{
        this.computer.cpu= cpu;
        return this;

     }
    setRAM(ram: string):ComputerBuilder{
        this.computer.ram = ram;
        return this;

     }
    setSTORGE(storage: string):ComputerBuilder{
        this.computer.storage =storage;
        return this; //aqui estamos regresando la instancia de la clase

     }
    setGPU(gpu: string):ComputerBuilder{
        this.computer.gpu =gpu;
        return this;

     }

     //? Creamos un método privado  para cuostruir nuetra computadra ;
     // ? ya que computer es privado y no se pude llamar fuera de esta clase
     build(){
        //que es lo que hacer construir la colutaodra 
        return this.computer
     };

     
     
    } 
    
    //?Para  o utilizar  el patron bulider es invocado a la class computerBuilder,
    //? esto se hace por medio de una funcion para poder llmar computerBuilded

    function main(){


//? Se crea una instancia de CompueteBuilder, para que  cumpla 
// ?con toda la informacion para  la construccion de una Computadora 



        const basicComputer:Computer = new ComputerBuilder()
        //*Haremos la invocación de cada unos de los métodos seters para construir la computaodra
        //*utilzando el . despues del        const basicComputer = new ComputerBuilder()
        .setCPU(`Intel Core 2 Duo`)
        .setRAM(`4GB`)
        .setSTORGE(`256GB`)
        .setGPU(`4GB`)
        .build() //En este punto mostamos  la computaodra comstruida llamado el método buid()

        console.log('%Computadora Básica:', COLORS.blue);
        
        //*mosstermos  el nuevo computador
        basicComputer.displaConfiguration();

    }

    //?aquiimvocamos o llamamos la fucnión main
 
main();



