/**
 * ! Patrón Prototype:

 * Es un patrón de diseño creacional que nos permite copiar objetos existentes sin hacer
 * que el código dependa de sus clases.
 * 77
 * * Es útil cuando queremos duplicar el contenido, 
 * * el título y el autor de un documento, por ejemplo o cualquier objeto complejo.
 * 
 * https://refactoring.guru/es/design-patterns/prototype
 */

import { COLORS } from "../helpers/colors.ts";

//*crearemos una clase de  document y luego clonaremos sus instancias.

class Document {
   public title: string;
   private content: string;
   public author: string;

   //ahotra creamos el constructor
   constructor(title:string, content:string, author:string){
    //hagamos refernca a cada proiedad o atributo para inicializarlos
    this.title   = title;
    this.content = content;
    this.author  = author;

   }

   clone():Document{

    return new Document(
      this.title ,
      this.content,
      this.author
    )
   }
   
   //*Crearemos un SEt Y un GET para poder acceder a content......
   // *Ya que solo con el metodo  clone() que se hizo para conar una clase, no lo puede hacer debido a que  es
   //*  una propeida privada.

   setContent(newContent:string):void {
    this.content =newContent;
   }

   getContent():string{
    //Mostramos lo que se registro con el setContent
    return this.content;
   }


   //*++++++++++++++********
   
   
   //creamos el metodo para mostrara la informacion
    displayInfo():void{
       console.log(`
        Title: ${this.title}
        Content: ${this.content}
        Author: ${this.author}`);
       
       
    }
  
    

   //* haciendo un clone de un documento existente


}

 //creamos la funcion para correr el programa
 function main(){
 //creamos una instancia de Document
 const document1 = new Document('Cotización', '2.500,00 dolareas', 'Juan Perez');

 //mostremos por consola el ducumento creado  (document1)
 console.log('%cPrimera cotizacion',COLORS.purple);
 
 console.log({ document1}); //tambien lo puedo expsra como objeto  console.log({document1})
   //mostarmos la informacion que es la clase document
 document1.displayInfo();

 
 const document2 = document1.clone() //clonamos document1 en document2 usando el operador spread (...)

 //cambiemosle el titulo al documento2

  document2.title = 'Nueva cotización';
  //cambiemos en contenido por el emtod setya que content es una porpiedd privada
  document2.setContent('1.250,00 dolares');


  console.log('%cNueva Cotización',COLORS.pink)
 console.log({ document2});

 document2.displayInfo();


 }


main() 