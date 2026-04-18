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
 *
 */

import { COLORS } from "../helpers/colors.ts";

//creamos ua intercae que va a ser el comando que e un método para ejecutar la acción pero este método no devuelve náda
interface Command {
  execute(): void;
}

//cremos un par de objtos que van a ser los receptores de las acciones un para apagar la luz y otro para encenderla en nuestra casa.

class Light {
  touron() {
    console.log("%cLa luz está encendida", COLORS.yellow);
  }

 touroff() {
    console.log("%cLa luz está apagada", COLORS.yellow   );
  }
}

//crearemos el segundo objeto que va a ser el ventilador y que también va a tener dos métodos uno para encenderlo y otro para apagarlo

class Fan {
  On() {
    console.log("%cEl ventilador está encendido", COLORS.green);
  }

  Off() {
    console.log("%cEl ventilador está apagado", COLORS.green);
  }
}   



//creamos un comando concreto que implementa la interfaz Command para enceder la luz y otro para apagarla
class LightOnCommand implements Command {
  private light: Light;

  constructor(light: Light) {
    this.light = light;
  }

  execute():void {
    this.light.touron();
  }
}

class LightOffCommand implements Command {
  private light: Light;

  constructor(light: Light) {
    this.light = light;
  }

  execute():void{
    this.light.touroff();
  }
}

//|creamos comandos concretos para el ventilador para encenderlo y apagarlo

class FanOnCommand implements Command {
  private fan: Fan;

  constructor(fan: Fan) {
    this.fan = fan;
  }

  execute():void {
    this.fan.On();
  }
}

class FanOffCommand implements Command {
  private fan: Fan;

  constructor(fan: Fan) {
    this.fan = fan;
  }

  execute():void {
    this.fan.Off();
  }
}       

//creamos un invocador que va a ser el encargado de ejecutar los comandos de la luz y delventilador.
//  Este invocador va a tener un método para asignar un comando a un botón y
//  otro método para presionar el botón y ejecutar el comando asignado a ese botón.

class RemoteControl {
  private commands: Record<string, Command> ={} ; //declaramos un objeto para almacenar los comandos asignados a cada botón 
  // y lo inicializamos como un objeto vacio

  // Metodo para asignar un comando (un número) a un botón, recibe el nombre del botón y el comando que se va a asignar a ese botón.

 
  setCommand(button: string, command: Command) {
    this.commands[button] = command;
  }

  //Método par simular cuando se presiona un botón y ejecutar el comando asignado a ese botón

  pressButton(button: string):void {
    if (this.commands[button]) {  //loscomandos por la llave existe? si es así ejecutamos el comando asignado a ese botón
      this.commands[button].execute();
      return;
    } 
      console.log("%cNo se ha asignado ningún comando a ese boton.", COLORS.red);
    
  }
}

//código cliente para probar el patrón command

function main() {
  
  const remoteControl = new RemoteControl();
  
  const light = new Light();
  const fan = new Fan();
  
  //crearemos los comandos concretos para la luz y el ventilador, y les pasaremos los objetos receptores correspondientes en el constructor 
  // para que los comandos puedan llamar a los métodos de los objetos receptores para realizar las acciones correspondientes.

  const lightOnCommand = new LightOnCommand(light);
  const lightOffCommand = new LightOffCommand(light);
  const fanOnCommand = new FanOnCommand(fan);
  const fanOffCommand = new FanOffCommand(fan);

 

  //  Asignar las acciones del contro remoto paa  Encender la luz
  // Encender la luz
  remoteControl.setCommand("1", lightOnCommand);
  // Apagar la luz
  remoteControl.setCommand("2", lightOffCommand);
  
  
  //encender ventilador
  remoteControl.setCommand("3", fanOnCommand);
  // Apagar el ventilador
  remoteControl.setCommand("4", fanOffCommand);
  
  //utilizamos el control remoto para presionar los botones 
  // y ejecutar los comandos asignados a cada botón, lo que a su vez ejecutará las acciones correspondientes en los objetos receptores (luz y ventilador). 
 
  // remoteControl.pressButton("1");
  // remoteControl.pressButton("2");
  // remoteControl.pressButton("3");
  // remoteControl.pressButton("4");
 
  //activenos los bototnes para ver el resultado en la consola 
  //prienro haciendo la condicion do white en estre presetaremos un pronts para que ljia que botn queres presiona
 let continuePrograma = true;

  do {
    //Limpiamos la consola para que se vea más claro
    //  el resultado de cada acción al presionar los botones.


    console.clear();

    const presionaButton = prompt(`\n
      ¿Qué botón quieres presionar:?
      1: Encender luz,
      2: Apagar luz,
      3: Encender ventilador,
      4: Apagar ventilador, 
      Boton;
      \n\n`) ?? "";
       
      //?presionamos el botón ingresado por el usuario y ejecutamos el comando asignado a ese botón.
      remoteControl.pressButton(presionaButton);

      const continueProgramResponse = prompt("¿Quieres seguir p? (s/n)") ?? "";
      continuePrograma = continueProgramResponse.toLowerCase() === "s";
  } while (continuePrograma);



}
main();
