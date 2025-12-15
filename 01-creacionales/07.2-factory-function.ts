/**
 * ! Factory Function
 * Es un patrón de diseño que nos permite crear objetos o funciones de manera dinámica que serán
 * usados posteriormente en el código.
*
* * Es útil cuando necesitamos crear objetos o funciones de manera dinámica,
* * es decir, en tiempo de ejecución y no en tiempo de compilación.
*
*/

//! Salida esperada
//! Colocar colores de log según el nivel
//* [INFO:2025-10-21:07] Aplicación iniciada correctamente.
//* [WARNING:2025-10-21:07] El uso de memoria está alto.
//* [ERROR:2025-10-21:07] Error de conexión a la base de datos.

import { COLORS } from '../helpers/colors.ts';

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Meses empiezan desde 0
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`; //formato de salida del año,mes,horas, minutos y segundos
}


/**
*
* *Se crea  la documentacion del tipo estrico con la finalidad de conduzca  3 tipos se informacion
*
* 
*/
type LogLevel = 'info' | 'warn' | 'error';

/*
*
* Ahora crearemos la finction que devovera otra funcion  con la informacion.
*/
function createLogger(level: LogLevel) {

  
  
  //*   espeificares el tipo de informacion r para cada level pero lo colcorá  am ayuscula o cualquei indformacion que 
  //*  se quera 

  const etiqueta  = {
    
    info  : `INFO `, 
    
    warn  :`WARNIG `,
    
    error : `ERROR ` ,
    
  }
  
  //* espeificares el tipo de color para cada leve espsciofoco
  const colorSegunMensaje  = {
    info  : COLORS.yellow, 
 
     warn  : COLORS.green,

    error :  COLORS.red,


  }

  //crearemos la funcionque devuelve la informacion que se quiere
  return (message : string) => {
  
    const data = formatDate(new Date())

  console.log( `\n ${etiqueta[level]}: %c[${data}] ${message}\n `,colorSegunMensaje[level]);
  
}



}

// Ejemplo de uso
function main() {
  const infoLogger = createLogger('info');
  const warnLogger = createLogger('warn');
  const errorLogger = createLogger('error');
  
  infoLogger('Aplicación iniciada correctamente.');
  warnLogger('El uso de memoria está alto.');
  errorLogger('Error de conexión a la base de datos.');
}

main();


// 📝 NOTA: lo que esta escrito como comentario tambien funciona y debe estar dentro de la funcion que lo retrona


//  //debo crea uan condiconal si el loglevel es es correcto que me retorne una funcion con el mesagge
// if (!['info', 'warn', 'error'].includes(level)) {
//   throw new Error(`Invalid log level: ${level}`);
// }
// // Seleccionar color según el nivel de log
// const colorMap: Record<LogLevel, string> = {
//   info: COLORS.blue,
//   warn: COLORS.yellow,
//   error: COLORS.red,
// };
// const color = colorMap[level];

// const prefix: Record<LogLevel, string> = {
//   info: 'INFO',
//   warn: 'WARNING',
//   error: 'ERROR',
// }
// const toUpperprefix = prefix[level] //los prefijo or defecto viene en mayusculas( level) 
//  Retorna una función que recibe el "message" como argumento siempre y  cuando logLevel exista en el mensaje
//   return (message: string) => {
//     const date = formatDate(new Date()); //Ila variable data contiene el el año,mes,dia,horas y segundo ,siendo la fehca actual.
    
//     const salidaDeMenssage = `[${toUpperprefix}:${date}]  ${message}`;
//     console.log(`\n %c${salidaDeMenssage}\n `,color);
//   };