import { COLORS } from '../../helpers/colors.ts';

// TODO: Implementar el LocalLogger Class



//* 📝 NOTA:  Aqui plantearemos el problena  y luego resolvemos el problema 
// * con la impemantacion del adaptador

//?empecemos implemantamos una class para la creación o implemetacion 
// ? de nuestros registros y lo llamaremos LocalLOggers.

export class LocalLoggers {

    //declaramos la propiedads de lolcalloge que es en este caso un file
    private file: string 
     
     
     //? Crearemos el constructor la cual uilizaremos 
    //? el file como parametro del tipo y su  carateristicaes un  (string) 
     //? 
     constructor(file:string) {
        //? Hacems referencia a la propiedad file por medio del this y le asignamos el vlaor file
     this.file = file

     }
     
     //  podemos declarar la  propiedad "file" dentro del construcotor que signifca lo mismo
     // ejeemplo: constructor( private file:string) { }
      

 // !📝 NOTA: puedo declarar la propiedades de la clase 
 // !      directamente del constructor como su parametros.
 
    // **📝 NOTA: Creremso tres  metodos para esta clase  segun el  tipo de loggers que necesitemos mencionar
     //? Informacion verde
     writelog (msg:string):void {
         
         console.log(`${this.file} log %c${msg}`,COLORS.green)
         
         
         
        }
        
        //? Informacion amarillo
        writeWarnig (msg:string):void {
            
            console.log(`${this.file} warnimg %c${msg}`,COLORS.yellow)
        }
        
        
        //? Informacion rojo
    writeError (msg:string):void {

            console.log(`${this.file} error %c${msg}`,COLORS.red);
    }
 //* 📝 NOTA: Utilicemos esta clase (localLoggers) en el 
 //* archivo 01-adapter.ts que es en donde vamos 
 // * a implemenar la adaptación.
 
    



}