// deno-lint-ignore-file
// import { Logger } from 'jsr:@deno-library/logger'; 


import { Logger } from 'jsr:@deno-library/logger@1.2.0'; 
import { COLORS } from "../../helpers/colors.ts";




// TODO: Implementar el LoggerAdapter

interface ILoggerAdacter{
     //debe contenr la proiedad file con su tipo
    file : string;
     //Debe contener estos  métodos que se va adaptar
    writelog :(msg:string)=>void;
    writeWarnig :(msg:string)=>void;
    writeError :(msg:string)=>void;
    

}

export class DenoLoggerAdacter implements ILoggerAdacter{
   public file: string;

   private logger =new Logger();

   constructor(file:string){
     
    this.file = file;

   };


//*creamos los metods que estamos adaptando,

//? Informacion verde
writelog (msg: string){
  this.logger.info(
    `[${this.file} | log ]  %c${msg}`,
     COLORS.violet
    );
  
};

//? Informacion amarillo

writeWarnig (msg: string){
    
    this.logger.warn(
      `[${this.file} |  warnig]  %c${msg}`,
       COLORS.green
      );
    
    
    
};

 //? Informacion rojo

writeError(msg: string){
    
    this.logger.error(
      `[${this.file} | error]  %c${msg}`, 
       COLORS.green
      );


  };


}




// 📝 NOTA: hacemos una instancide este logger que es un paquete de tercero par dr infomacio


//* 📝 NOTA: 

// const logger = new Logger();

//si quwermos mostarr lael tipo de iformacion, hacmos,

// logger.info('');
// logger.warn('');
// logger.error('');
//* las interfaces son incompatible /lineas 11,12y 13
//* con las lineas 20, 22 y 24  que son del archivo 01-adapter


//*20 logger.writelog('Mensaje de log normal, Hola como estas');

//*22  logger.writeWarnig('Mensaje de advertencia, cuidado estas casi que te sales de la carretera ');

//*24  logger.writeError('Mensaje de un error, te caiste');

//**Ya que no itene el mismo nombre
//* por lo que debemos crear el patron adaptador con esta libretia de tercero




