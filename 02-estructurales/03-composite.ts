/**
 * ! Patrón Composite
 * Es un patrón de diseño estructural que permite componer objetos
 * en estructuras de árbol para representar jerarquías.
 *
 * El patrón permite a los clientes tratar de manera uniforme a los objetos
 * individuales y a sus composiciones.
 *
 * * Es útil cuando necesitas tratar a los objetos individuales
 * * y a sus composiciones de manera uniforme, y la estructura
 * * de los objetos forma una jerarquía en árbol.
 *
 * https://refactoring.guru/es/design-patterns/composite
 *
 */
//  crearemos una inteface llamada Componente y tendrá un método llamado ShowDetails
//que tieneun parámetro opcional indent para manejar la indentación en la salida.
//que me servirá para hacer una separacion cada vz que llego a un folder y lo veremos
//  visualmente  en la consola.
interface FyleSystemComponet {
  ShowDetails(indent?:string): void;
}
//  Ahora crearemos la clase File  que implemetará la interfaz FyleSystemComponet
class File implements FyleSystemComponet{
private name:string; //es ek mnombre del archivo o el del directorio,etc.

constructor( name:string ){ //Inicailizamso el constructor recibiendo como parámetro el name
    this.name = name; //Se le asigana el valor al atributo name
}

//craremos el método lpara mostrar los detalles  de la implemetacion del archivo o carpeta
  ShowDetails(indent: string=''): void {
    console.log(`${indent }-File: ${this.name}`);  // Esta es la clave para mostrar la indentación
                                                        //Mostramos en consola el nombre del archivo con la indentación adecuada
                                                       //la clave es que estamos mostrando el File asi mismo 
                                                       // sin importar si es un archivo o una carpeta.
  }


}

//Creamos la clase Folder que también implementa la interfaz FyleSystemComponet
class Folder implements FyleSystemComponet{
    private name:string; //nombre de la 
    
    private folderContent:FyleSystemComponet[]=[];  //aquí almacenaremos los elementos que contiene la carpeta
                                                    //  y lo inicalizamos como un array vacío.
    
    constructor(name:string){
        this.name = name; //inicializamos el nombre de la carpeta

    }
    //Crearemos el método para mostrar los detalles de la carpeta (folder)
    
    ShowDetails(indent: string= ''): void {
      console.log(`${indent} + Folder: ${this.name}`); //Aqui solo estamso mostrando el nombre de la carpeta
      //mostremos el contenido de la carpeta l, lo hacemos con un forEach
      this.folderContent.forEach( (component )     => {
        component.ShowDetails((indent || '') + '  '); //Aquí estamos llamando recursivamente al método ShowDetails
                                                     //de cada componente dentro de la carpeta y dejando un espacio,
                                                     // aumentando la indentación
                                                     //para reflejar la jerarquía.
      });
    }
    //Agregamos el método para agregar componentes a la carpeta
    addComponent(component:FyleSystemComponet):void{
        this.folderContent.push(component); //Agregamos el componente al array folderContent
    }

}

function main(){
    const file1 = new File('file1.txt');
    const file2 = new File('file2.txt');
    const folder1 = new Folder('folder1');
    const folder2 = new Folder('folder2');

    // Aquí deberíamos agregar los archivos a las carpetas
    // pero olvidé implementar el método para agregar componentes a la carpeta.
    // Vamos a agregar ese método ahora.

    // Agregar método addComponent a la clase Folder
    folder1.addComponent(file1);
    folder2.addComponent(file2);
    folder1.addComponent(folder2);

    // Mostrar la estructura del sistema de archivos
    folder1.ShowDetails();
    folder2.ShowDetails();  
    
    

}
main();