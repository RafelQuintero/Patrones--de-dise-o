/**
 * ! Inmutabilidad con copia
 * Aunque la inmutabilidad es una buena práctica, no siempre es posible.
 * En estos casos, se puede hacer una copia del objeto y modificar la copia.
 *
 *  * Es útil para mantener un historial de estados en aplicaciones interactivas.
 *
 */

import { COLORS } from "../helpers/colors.ts";

//*Crearemos una clase del estado del editor de codigo para ver que posición se tiene el cursor en un editor
//*Puedo utilira los comandos rápidos para que copilot me genere el código (Ctrl+I)
class CodeEditorState {
   //Hagamos tosa la propiedade  solo de lectura y ese es el ojetivo de inmutabilidad con con copia
   //Esto me permite mantener estados del misdmo.
   //SIGNIFICADO: ccontent; contenido, cursorPosition: Posicion del cursor, unsavedChanger: deshaser los combios

     readonly content: string;
     readonly cursorPosition: number;
     readonly unsavedChanges: boolean;
     
  //se crea al constructor de la clase

    constructor(content: string = '', cursorPosition: number = 0, unsaveChanges: boolean) {
        this.content = content;
        this.cursorPosition = cursorPosition;
        this.unsavedChanges=unsaveChanges;
    }

    //Creamos un método para mostrar el estado
    displayState(){

 console.log('\n%cEstado del editor:', COLORS.green);

 //*Mostremos el objeto en cuestion
 console.log(`
    
    Contenido: ${this.content}
    PosicionCursor: ${this.cursorPosition}
    UnsavedChanges: ${this.unsavedChanges}
    
    
    `);

}

 //*craremos un método llamado copywith(){} para hacer un inmutabilidad con copia
 //el parametro de este método recibe:
 // 1.- un objeto "{}" 
 //2.- El Objeto es del tipo Parcial que son claves opcionales.
 //3.- y Partial es de tipo CodeEditorState es decir, contiene todas las propiedades de este :
 //content: string;
// cursorPosition: number;
// unsavedChanges: boolean;
//pero como son de tipo Parcial estas ahora son opcionale.
//5.- Pero se debe regresar un nuevo CodeEditorState

 copywith({
    content,
    cursorPosition,
    unsavedChanges,
 }:Partial<CodeEditorState>): CodeEditorState
 
{
    //creamos en nuevo estado  CodeEditorState para hacer las  propiedades opcionales 
return new CodeEditorState(

    //expicacion el doble ??(NullLish Coalescing) eje: si content tiene un valor úsalo,
    //  y sino (viene un null o un undifined ) mantega el que está: que es this.content
    content ?? this.content, 
    cursorPosition ?? this.cursorPosition,
    unsavedChanges ?? this.unsavedChanges,
  );

 }
 


}

//*Crearemos una clase (CodeEditorHistory) para manejar todos os posibles  
// estados  en que puede estar el editorial (CodeEditorState)
//esto no es mas que un historial del editor.
 class CodeEditorHistory{

    //creo un arreglo private  llamado history del tipo CodeEditorState [] para ir guardando la informacion de cada cambio
    //que ocurren en  el editor  
     private history :CodeEditorState []  = [];

     //crearemos otra propiedad privada para rlleavar el número del historial del editor

     private currentIndex: number = -1; // para indicar el inicio del historial , indicando que no tiene nada.
     // ya que el número 0 si exite en nuestro arrglo cyo valor empieza por cero.

     //crearemos un método para guardar el estado del edtior (codeEditorState), donde insertamos el historial

     save(state : CodeEditorState) : void {

        //se debe verificar en que posicoN se esta guardando la informacion en el array HISTORY 
        //supongamos que prevaiamente estan el pal posicion 6 (0,1,2,3,4,5,6) y 
        //ahora quede enla posicion 3  (0,1,2,3)el resto de posiciones deben ser borrados (4,5,6)
        //po eso debemsos hacer un condcional if para verificar en que posicion esta el correntIndex 
       if(this.currentIndex< this.history.length-1){

         
        //! 👉 IMPORTANTE: 
        
        //? ✅ TODO:   this.history =  this.history.splice(0,this.correntIndex + 1); no se debe utilizar el splice
        //? ya que estoy nmutando el array original , la cual estoy rompiendo la idea de inmutabilidad
        //? YA que si el array history esta refernciado en otra parte,  
        //? al usar splice estoy usando un método destructivo y eso no es lo que se quiere.
        //! 👉 IMPORTANTE: fin        
        
        //*hagamos el correcto  para recortar la historia es  uitliando slice():
        //* slice (nroInicial,tomalosValore_de-La-cantidad-que-se-indica)
        this.history =  this.history.slice(0,this.currentIndex + 1);
    }
    
    //? Insertamos en el  array historial (history) el state por medio  método push()  
    this.history.push(state);
    this.currentIndex++; //esto es exactamete igual a this.correntIndex=this.correntIndex+1
    // significa que el histrioa fue guardado en la posicion cero cuando se  hace por primera vez.
    
}

//! 👉 IMPORTANTE: 

    //todo: Hagamos un método de volver atras ( undo() ), Esto significa regresar   al estado anterior,
    // todo:   del editor o null si no lo pude hacer.
    undo(): CodeEditorState | null {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            return this.history[this.currentIndex];
        }
        return null;
    }

    
    //todo: Hagamos un método ( redo() ) de volver hacerlo, que es lo mismo rehacer algo , Esto significa avanzar al estado siguiente,
    //todo: si ya esta en el ultimo elemento del historial, devuelve null
        redo(): CodeEditorState | null {

            if(this.currentIndex < this.history.length -1){

                this.currentIndex++;
                return this.history[this.currentIndex];

            }
            //regresamos null si  el currentIndex esta en la ultima posición  del array y no puedo acceder al siguuinete
             return null;
            
        }

     
     
     }

     //creamos la funcion main(){} pra probar la inmutabilidad
     function main(){

     
        //Creaemos una variable  par llevar un historial de codigo
        
        const history =new CodeEditorHistory()
        //Creaemos una variable  "editorState" del tipo CodeEditorState o del tipo null          
        let editorState: CodeEditorState | null = new CodeEditorState(
            "console.log('Hola Mundo');",
            2,
            false,
                        
            )
            history.save(editorState);

            console.log('%cEstado inicial', COLORS.orange);

            //*Mostremos el estado del editor
            editorState.displayState();

            //creamos un nuevo estad basado en una copia del anterior
            editorState = editorState.copywith({
                content: "console.log('Hola Mundo);\nconsole.log('Nueva linea');",
                cursorPosition: 3,
                unsavedChanges:true,
            })

            //Lo volvemos a guardar
            history.save(editorState);
            
            console.log('\n%cEstado después del primer cambio', COLORS.violet);

            //y luego lo mostarmos
            editorState.displayState();


            //hagamos otro cambio unicamnete  cambiando la posicin del cursor
            editorState = editorState.copywith({
                cursorPosition: 5,
            });

            history.save(editorState);

            console.log('\n%cEstado después del segundo cambio', COLORS.cyan);
            
            editorState.displayState();
            
            
            //hagamos la prueba de un metodo undo() 
            console.log('\n%cEstado después del Undo', COLORS.brown);
            editorState = history.undo();
            if (editorState) {
                console.log('\n%cEstado después de deshacer', COLORS.red);
                editorState.displayState();
            } else {
                console.log('%cNo hay más estados para deshacer.', COLORS.red);
            }
            
            //volvamos hacer el metodo redo() para rehacer un undo()
            
            console.log('\n%cEstado  de redo después de un Undo', COLORS.brown);
            editorState = history.redo();
            
            if (editorState) {
                console.log('\n%cEstado después de deshacer', COLORS.red);
                editorState.displayState();
            } else {
                console.log('%cNo hay más estados para deshacer.', COLORS.red);
            }
            

     }

     main();


 
 
 

 
 

 






