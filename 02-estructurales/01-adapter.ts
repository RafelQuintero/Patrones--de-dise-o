/**
 * ! Patrón Adapter
 *  Permite que objetos con interfaces incompatibles trabajen juntos, también es muy
 *  util para utilizar librerías de terceros en nuestra aplicación sin depender
 *  directamente de ellas.
 *
 * * Es útil cuando se quiere reutilizar una clase que no tiene la interfaz que
 * * necesitamos o cuando queremos crear una capa de abstracción para una librería
 * * de terceros.
 *
 * https://refactoring.guru/es/design-patterns/adapter
 */
//Hagamso la implementacion

import { DenoLoggerAdacter } from "./adapter-files/logger-adapter.ts";

// import { LocalLoggers } from "./adapter-files/local-logger.ts";


const logger= new DenoLoggerAdacter('01-acapater.ts')
 //ahora utiicemos, mostrando estos logger en consola
 
 logger.writelog('Mensaje de log normal, Hola como estas');

 logger.writeWarnig('Mensaje de advertencia, cuidado estas casi que te sales de la carretera ');

 logger.writeError('Mensaje de un error, te caiste');

 //?Ahora ejecutemos el archivo 01-adapter.
 

