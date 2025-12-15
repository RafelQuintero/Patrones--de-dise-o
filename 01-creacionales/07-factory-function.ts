/**
 * ! Factory Function
 * Es un patrón de diseño que nos permite crear objetos o funciones de manera dinámica que serán
 * usados posteriormente en el código.
 *
 * * Es útil cuando necesitamos crear objetos o funciones de manera dinámica,
 * * es decir, en tiempo de ejecución y no en tiempo de compilación.
 *
 */
//? Creamos un funcion que hace de resepcionista createGreeter() y esta saluda

import { COLORS } from "../helpers/colors.ts";

//? creamms los lengauges  y es de type estricto 

type lenguage = 'es' | 'en' | 'fr';

//?Crearemos un function que devuelve otra function

function createGreeter(lang : lenguage| string){

    //como vamos a crear un Factory Function 
    // debemos devolver una function  que está dentro de la  function createGreeter()
    //? esta el la funcion que devuelve la functiom createrGreeter()
    // la funnction que retorna recibe un name o un key, ocualquier otra cosa.
    return function( name:string ) {

        //parq que?, supongamso que estamos creando un sistema de internacionalización
        //donde podemos devvoer informacion en español, en  ingles  o en  frances unicamente
        //dependiendo del lenguaje que recibe regresa un message en  solo tres tipos de lenguaje,
        //  ya que estan definods como modo estricto 
       
        //Creamos un objeto  llamado message, que devoverá uno de los mesaje que contiene. 
       
        const messages  = {

            //si es  en español , colocamos un saludo y el nobmre de la pperosona.
            es:  `Hola    %c${name}!`,
            en : `Hello   %c${ name}!`,
            fr : `Bonyour %c${name}!`,
         
        }
        
        //?Creammos un varible para ver si el lenguaje que se seleccionó está en el objto menssages


        const exists = (lang in messages);

        if(!exists){

            // mande un mesaje diciemdo que no existe ese lenguaje  y colocque por defecto el lenguaje en español

            console.log(`\nLanguage "${lang}" not supported. Using Spanish ; "en " by default.`);
            console.log(`\nI will give you the  answer  in spanish\n`)
            lang = 'es';
            return console.log(messages[lang as lenguage], COLORS.red);
        }

        //devolvemos el menssage y le damos 
        return console.log(messages[lang as lenguage],COLORS.red);
        



    }


}
function main(){

     const spanishGreeter = createGreeter('es');

     spanishGreeter('Rafael Quintero');
     const franceGreeter = createGreeter('wwwa');
     franceGreeter ('Nepatqli');

}

main();