/**
 * ! Patrón Command
 * Este patrón encapsula una solicitud como un objeto,
 * lo que le permite parametrizar otros objetos con diferentes solicitudes,
 * encolar solicitudes, o registrar solicitudes, y soporta operaciones que pueden deshacerse.
 *
 * Me gustó mucho la explicación de Refactoring Guru
 * https://refactoring.guru/es/design-patterns/command
 *
 * * Es útil cuando se necesita desacoplar el objeto que invoca
 * * la operación del objeto que sabe cómo realizarla.
 *
 */

import { COLORS } from '../helpers/colors.ts';

// 1. Interfaz Command

//? Ibtrefacepara que se ejecuteel métpdp execute() en cada comando concreto
interface Command {
  execute(): void;
}

// 2. Clase Receptor - TextEditor

//?Esta clase de TexEditor que tenems un texto, un portapapeles y el historial de cambios para poder deshacer acciones.
// ? Tiene métodos para escribir texto, copiar, pegar y deshacer.

class TextEditor {
  private text: string = '';
  private clipboard: string = '';
  private history: string[] = [];

  // Agregar texto al editor
  //?aquie  se crea el metodo Type donde se guarda el estado actual del texto antes de modificarlo
  // ? para poder deshacerlo después si es necesario

  type(text: string): void {
    this.history.push(this.text); // ?Guardar estado actual deñ texto antes de cambiarlo
    this.text += text; //?agregamos el texto al editor
    console.log(`Texto actual: \n%c"${this.text}"`, COLORS.blue);
  }

  // Creamos el Método Copiar el texto actual
  copy(): void {
    this.clipboard = this.text;
    console.log(
      `Texto copiado al portapapeles: \n%c"${this.clipboard}"`,
      COLORS.blue
    );
  }

  // Pegar el texto del portapapeles
  //? Aquí se crea el método pegar "paste()"" donde se guarda el estado actual del texto antes de modificarlo
  // ? para poder deshacerlo después si es necesario
  paste(): void {
    this.history.push(this.text); // Guardar estado antes de pegar
    this.text += this.clipboard;
    console.log(`Texto después de pegar: \n%c"${this.text}"`, COLORS.blue);
  }

  // Deshacer la última acción
  //? Aquí se crea el método deshacer "undo()" que verifica si hay algo en el historial para deshacer
  //?si es así, se restaura el texto al estado anterior y se muestra el resultado.
  // ? Si no hay nada para deshacer, se muestra un mensaje indicando que no hay acciones para deshacer.
  undo(): void {
    if (this.history.length > 0) {
      this.text = this.history.pop()!;
      console.log(`Texto después de deshacer: \n%c"${this.text}"`, COLORS.blue);
      return;
    }

    console.log('No hay nada para deshacer.');
  }

  // Mostrar el texto actual
  //? Se crea el metordo getText() para obtener el texto actual del editor,
  // ? lo que nos permitirá mostrar el resultado final después de realizar las operaciones de copiar, pegar y deshacer.
  getText(): string {
    return this.text;
  }
}

// 3. Clases de Comandos Concretos
class CopyCommand implements Command {
  private editor: TextEditor;

  // TODO: Inyectar el editor en el constructor y el método execute con la acción 
  constructor(texteditor: TextEditor) {
    this.editor = texteditor;
  }
 //? aqui se  creo el método execute() para ejecutar la acción de copiar el texto actual del editor al portapapeles, 
 //? utilizando el método copy() del editor.
  execute(): void {
    this.editor.copy();
  }
}

class PasteCommand implements Command {
  private editor: TextEditor;

  // TODO: Inyectar el editor en el constructor y el método execute con la acción respectiva
  constructor(texeditor:TextEditor) {
    this.editor = texeditor;
  }

  //? aquí se crea el método execute() para ejecutar la acción de pegar el texto del portapapeles al editor, utilizando el método paste() del editor.
  execute(): void {
    this.editor.paste();
  } 
}

class UndoCommand implements Command {
  private editor: TextEditor;

  // TODO: Inyectar el editor en el constructor y el método execute con la acción respectiva
  constructor(texeditor: TextEditor) {
    this.editor =texeditor;
  }

  //? aquí se crea el método execute() para ejecutar la acción de deshacer la última acción realizada en el editor,
  //? utilizando el método undo() del editor.
  execute(): void {
    this.editor.undo();
  } 
}

// 4. Clase Cliente - Toolbar

class Toolbar {
  //? Aquí se crea la clase Toolbar que gestionará los comandos de la barra de herramientas
  //? Se declara un objeto "commands" para almacenar los comandos asignados a cada botón de la barra de herramientas.
  //?por medio re un Record y se inicializa como un objeto vacío.   
  // ? Este objeto se utilizará para asignar comandos a botones específicos y para ejecutar los comandos correspondientes cuando se presionen los botones.
  private commands: Record<string, Command> = {};

  setCommand(button: string, command: Command): void {
    // TODO: Asignar el comando al botón correspondiente,, es decir  registramos el button
    // TODO: como llave y el command es el valor de esa llave.

    this.commands[button] = command;

  }
   //
   // *📝 NOTA: Aquí se crea el método clickButton() que se encargará de ejecutar el comando correspondiente al botón presionado en la barra de herramientas.
   
  clickButton(button: string): void {
//todo: Obtener el comando asignado al botón presionado utilizando el objeto "commands" y la llave del botón.
//todo: y se lo asignamos a la variable command
    const command = this.commands[button];
    
    //TODO: Aqui debemos confirmar si existe el comando regitrado en ese buton, 
    // TODO:si existe se ejecuta el comando utilizando el método execute() del comando correspondiente.
    if (command) {
      //TODO: Ejecutar el comando correspondiente al botón
      command.execute();
      return;
    }
    // TODO: Manejar el caso en que no haya un comando asignado al botón
    console.error(`No hay un comando asignado al botón "${button}"`);
  }
}

// 5. Código Cliente para probar el patrón Command
// !Nada del código main debe ser modificado
function main() {
  const editor = new TextEditor(); //crae una istancias  del editor de texto
  const toolbar = new Toolbar(); //crae una instancia de la barra de herramientas

  // Crear comandos para el editor
  const copyCommand = new CopyCommand(editor); //crea una instancia del comando de copiar, pasando el editor como receptor
  const pasteCommand = new PasteCommand(editor); //crea una instancia del comando de pegar, pasando el editor como receptor
  const undoCommand = new UndoCommand(editor); //crea una instancia del comando de deshacer, pasando el editor como receptor

  // Asignar comandos a los botones de la barra de herramientas
  toolbar.setCommand('copy', copyCommand);
  toolbar.setCommand('paste', pasteCommand);
  toolbar.setCommand('undo', undoCommand);

  // Simulación de edición de texto
  editor.type('H');
  editor.type('o');
  editor.type('l');
  editor.type('a'); 
  editor.type(' ');
  editor.type('M');
  editor.type('u');
  editor.type('n');
  editor.type('d');
  editor.type('o');
  editor.type('!');
  console.log(`Texto actual: %c"${editor.getText()}"`, COLORS.green);

  // Usar la barra de herramientas
  console.log('\nCopiando texto:');
  toolbar.clickButton('copy');

  console.log('\nPegando texto:');
  toolbar.clickButton('paste');

  console.log('\nDeshaciendo la última acción:');
  toolbar.clickButton('undo');

  console.log('\nDeshaciendo de nuevo:');
  toolbar.clickButton('undo');

  console.log(`\nTexto final: "${editor.getText()}"`);
}

main();
