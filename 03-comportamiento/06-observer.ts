/**
 * ! Patrón Observer
 * El patrón Observer es un patrón de diseño de comportamiento que establece
 * una relación de uno a muchos entre un objeto, llamado sujeto,
 * y otros objetos, llamados observadores, que son notificados
 * y actualizados automáticamente por el sujeto
 * cuando se producen cambios en su estado.
 *
 * * Es útil cuando necesitamos que varios objetos estén
 * * pendientes de los cambios
 *
 * !No confundirlo con RXJS Observables
 *
 * https://refactoring.guru/es/design-patterns/observer
 */
//todo.- creamos como ptron observador, como ejercico el un tetro que pasan palicula por sucripcion

import { COLORS } from "../helpers/colors.ts";

//craremos un interface que tiene un metos de notificacion de una nueva peicula 
 interface Observer {

    //NO declaro en la interface el nobre de oBserver que es el subscriptor por lo que elimino la linea 25d e abajo con un comentario
    
     //name:string;  //EL name ES  EL NOMBRE DE LA PERSONA QUE HEMOS LLAMADO observer y e
   
    notify(playTitle:string): void


}

//todo.- crearemos la cless de sal de cine por suscripción.

class cimenaTheatre{

    private  subcribes: Observer[] = []  //todo.- toso los persosnas que se incriban estarán almacenado en este array de tipo Observer
                                        //todo.- que no es mas que un objeto que contiene un método que contiene un método que contiene
                                        //todo.- una notificacion , que no es mas que un mensaje.


    private nameCinema:string; //todo.- es el nombre de la sala de cine.

    constructor(namecinema:string){ //todo.- Aqui estoy inicializamo la sala de teatro  pormedio de  una persona inscrita

       this.nameCinema = namecinema;

    };


    //todo.- Craaremos el método  para subcribirme en la sala de cine , donde el parametro 
    // todo.- sera  un observer(no es mas que la persona que se está  inscribierndo) del tipo Observer.
    //todo.- Y este ese Observer no es mas que un objeto que tiene un método para llegar al cliente , ejemplo su numero de telefono. 
    //* 📝 NOTA: como la interface no tiene  el método getName() que es para mostrar el nombre del susbscritor,
    //* peor sabemos que lo contiene la clase  Subscriber y para poder utilizar getName() haremos  una coversion de tipo para utilizarlo,
    //* Esta conversion de tipo (cast), se expresa como: (observer as Subscriber). 
    //? 👉 IMPORTANTE:  para no hacer ese cast lo que hacemos el delcarar el método geName() dentro de la interface Observer(); 
    
    
    
    subscribe(observer:Observer):void {

            this.subcribes.push(observer);

            console.log(`Nuevo suscriptor: %c${(observer as Subscriber).getName()} a la Sala de cine %c${this.nameCinema}`, COLORS.green, COLORS.orange); //todo.- Mandamos un mensaje por panatlla que se realizo
                                                                                        //todo.- la subcrpción.
            
    }

    //todo.- Método para darme de baja. ya que no quierio estar inscrito en la sala de cine

    unsubcrib(observer:Observer):void{

        //todo.- Elminemos este subcriptor creando un muvo aaray sin ese observador usando el métod filter. donde el parametro de fiter 
        //es una funcion que mandamado e l sucriptor que se quere eelimnanr devolviendo los restantes subcristores.

        this.subcribes = this.subcribes.filter (sub=> sub != observer)

        console.log(` Un subcritor ${(observer as Subscriber).getName( )}se a retirado de la sala de cine; %C${this.nameCinema} `, COLORS.blue);
        

 
    }


    //todo.- Craremos un método para indicar que la sala de cine tien una nueva peicula y se le noficará a tosdo sus observer inscrito.

    uploadaMovie(moviTitle:string):void {


        console.log(`La sala de teatro %c${ this.nameCinema} tiene una nueve pelicula: %c${moviTitle}`, COLORS.blue, COLORS.brown);


        //todo.-  notifiqumos a todds nuestros subcriptores que existe una nueva pelicula

            this.subcribes.forEach(observer=> {

                console.log(`%cLa nueva pelicula es: %c ${moviTitle}`, COLORS.orange, COLORS.green);
               observer.notify(moviTitle)
            
              
            });

    }
  
    
}


 //todo.- creamos un clase de como luce una persona que se acaba de susbcribir. y debe contener la interface Observe por medio de la implementacion de esa clase

  class Subscriber implements Observer{
    private name: string;  //declaro una varibke llamada neame para indicar que es el nobre de subscriptor

    constructor(namesubscriptor:string){

     this.name = namesubscriptor;


    }
   //todo.- se notificará al subcritor que hay na nueva película
   notify(playTitle: string): void {

    console.log(`${this.name} ha sido notificado: Nuevo película ${playTitle}`);
    
    }

    //METROD PARA MOSTRAR NOMBRE DEL SUBSCRIPTOR
    getName():string{
        return this.name
    }




  }







function main(){

    //todo.- toda sala de cine nace sin sub scriptore


     const salaDeCineDigital = new cimenaTheatre('Cinema Guasdualito');

     //todo.-craremos varias personas que estan subcrito a la Sala de Cine

     const melissa = new Subscriber('Melissa')
     const pablo = new Subscriber('Pablo')
     const juan = new Subscriber('Juan')

     //ahora hasociemos estos subcriptore con el  Cinel Guadualito

salaDeCineDigital.subscribe(melissa);
console.log(`\n`)
salaDeCineDigital.subscribe(pablo);

//todo.- HAgamos la notificacion a los suscritore que tenemos nuva pelicula

console.log(`\n`)
salaDeCineDigital.uploadaMovie(`La mascota de superman`);

console.log(`\n`)
salaDeCineDigital.subscribe(juan);



console.log(`\n\n`)

}

main();
