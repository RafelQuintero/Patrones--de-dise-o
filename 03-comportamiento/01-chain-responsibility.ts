/**
 * ! Patron Chain of Responsibility
 * Es un patrón de diseño de comportamiento que te permite pasar solicitudes
 * a lo largo de una cadena de manejadores.
 *
 * * Es útil cuando se necesita procesar datos de diferentes maneras, pero no
 * * se sabe de antemano qué tipo de procesamiento se necesita o en qué orden
 * * pero se sabe que se necesita procesar en una secuencia.
 *
 * https://refactoring.guru/es/design-patterns/chain-of-responsibility
 */
//?crearemos una inteface  llamad handler para manejar la cadena de respuestabilidad

import { COLORS } from "../helpers/colors.ts";

// ? para esto la interface tendra dos metodos uno para setear el siguiente handler y otro para manejar la solicitud
interface Handler {
 

    //?Etse Método "setNext" recibirá como parametro el siguiente handler en la cadena de responsabilidad 
    // ?y devolverá el mismo handler para permitir encadenar llamadas a este método,
    // ? es decir, para poder decir que el siguiente handler es el mismo handler
    // ? que estamos creando o otro handler diferente
    
    // ?'
    setNext(handler: Handler): Handler;//? con este Método me permitirá decir cuales e siguiente eslavon en micadena
                                    //?responsabilidad, es decir, a quien le voy a pasar la solicitud 
                                    // ?si yo no puedo manejarla
  

    //?este Método "handle" intentará manejar la solicitud, si el handler actual no puede manejarla, 
    // ?pasará la solicitud al siguiente handler en la cadena
    //?tendra como parametiro una solicitud  "request" de tipo string y devolverá una respuesta de tipo string,
    // ? que puede ser la respuesta del handler actual o la respuesta del siguiente handler en la cadena si el handler actual no puede manejar la solicitud
  handle(request: string): void; //? este método se encargará de manejar la solicitud,
                                    //? si el handler actual no puede manejarla, pasará la solicitud 
                                    // ?al siguiente handler en la cadena. sin devolver nada. 
}


//? Crearemos una clase abstracta de todos los tipos de soportes que vamos a resolver
abstract class BasetHandler implements Handler {
    //?utilizamos las teclas ctl+ . para crear auntomaticamnte los metodos de la interface Handler

    //?creremos una propiedad privada "nextHandler?" de cualquier tipo "?" y es de  tipo Handler para almacenar el siguiente handler
    //? en la cadena de responsabilidad
    //? como en de cualquier tipo no tenh¿go que inicalizarlo en el constructor, por eso lo comento
    private nextHandler?: Handler ;
    // constructor(nextHandler?: Handler) {
    //     this.nextHandler = nextHandler ;
    // }



  setNext(handler: Handler): Handler {
    //?Implementams el metod setHext.
    //?este método setNext asignará el siguiente handler a la propiedad "nextHandler" y 
    // ?devolverá el handler pasado como argumento para permitir encadenar llamadas a este método
    //? es decir, para poder decir que el siguiente handler es el mismo handler que estamos creando o otro handler diferente
    //?recurede mandar la instruccion return para devolover el handler pasado como argumento.
    this.nextHandler = handler;
    return handler;

  }

  //?lO QUE HEMOS CREADOS SON LO  DOS MÉTODOS DE LA INTERFACE HANDLER, PARA MANEJAR LA CADENA DE RESPUESTA
  // ? PERO AUN NO HEMOS IMPLEMENTADO EL MÉTODO HANDLE,


  //?Implementamos el método handle, este método intentará manejar la solicitud,
  // ? si el handler actual no puede manejarla, pasará la solicitud al siguiente handler en la cadena
  handle(request: string): void {

    //?Hagamos la pregunat si el handler actual tiene un siguiente handler en la cadena de responsabilidad, 
    //?es decir, si la propiedad "nextHandler" no es undefined ES DECIR QUE EXISTE UN SIGUIENTE HANDLER,
    // ? entonces pasamos la solicitud al siguiente handler en la cadena de responsabilidad
    if (this.nextHandler) {
        //?Si el handler actual tiene un siguiente handler, 
        // ?pasamos la solicitud al siguiente handler llamando al método "handle" del siguiente handler y devolvemos su respuesta
        this.nextHandler.handle(request);
        
    }
    
  }

}

//?CREAREOS CLASES CONCRETAS QUE EXTENDERAN DE LA CLASE ABSTRACTA BASEHANDLER PARA IMPLEMENTAR EL MÉTODO HANDLE
// ? Y MANEJAR DIFERENTES TIPOS DE SOLICITUDES

//* Primera clae Soporet Básico.
class BasicSupport extends BasetHandler {

    //?Implementamos el método handle para manejar solicitudes .
    override handle(request: string): void {
        if (request === 'Básico') {

            console.log(`${request} es una solicitud de tipo  %cSoporte Básico; Resolviendo problema básico`, COLORS.green);          

            return ;
        }

        //?Si el handler actual no puede manejar la solicitud, pasamos la solicitud al siguiente handler en la cadena de responsabilidad
        console.log('Soporte básico: Pasando a siguiente soporte: Soprte avanzado');
        //? ahrora llamamos al método handle del siguiente handler en la cadena de 
        // ? utilizando la palabra reservada "super" para acceder al método handle de la clase padre (BasetHandler)

        super.handle(request);
    }
}



    //?Implementamos el método handle para manejar solicitudes de tipo "A"

class AdvanceSupport extends BasetHandler {
    //?Implementamos el método handle para manejar solicitudes de tipo "A"
   override handle(request: string): void {
       
    if (request === 'Avanzando') {

            console.log(`${request} es una solicitud de tipo  %cSoprete Avanzando; Resolviendo problema avanzado`, COLORS.yellow);          

            return ;
        }

        //?Si el handler actual no puede manejar la solicitud, pasamos la solicitud al siguiente handler en la cadena de responsabilidad
        console.log('Soporte avanzado:Pasando el problema a siguiente soporte: Soporte experto');
        super.handle(request);
    }


}

class ExpertSupport extends BasetHandler {

    //?Implementamos el método handle para manejar solicitudes de tipo "A"

   override handle(request: string): void {

       

    if (request === 'Experto') {



            console.log(`${request} es una solicitud de tipo  %cSoprete Experto; Resolviendo problema experto`, COLORS.blue);          



            return ;

        }



        //?Si el handler actual no puede manejar la solicitud, pasamos la solicitud al siguiente handler en la cadena de responsabilidad

        console.log('Soporte expreto:No pudo resolverel probleaa auixlio no haj mas soportes disponibles');


    }





}









//?Ahora podemos crear una cadena de responsabilidad y probarla con diferentes solicitudes

function main() {

    
    //?Creamos la cadena de responsabilidad, donde BasicSuport es el primer handler, seguido AvanceSupport y luego  al siguiente suporte pero no hay mas handlers en la cadena de responsabilidad
    const basicSupport = new BasicSupport();
    const advanceSupport = new AdvanceSupport();
    const expertSupport = new ExpertSupport();


    basicSupport.setNext(advanceSupport); 
    advanceSupport.setNext(expertSupport);
    
    //?Probamos la cadena de responsabilidad con diferentes solicitudes
    
    basicSupport.handle('Básico');
    basicSupport.handle('Avanzando');
    basicSupport.handle('Experto');
    
}

main();
