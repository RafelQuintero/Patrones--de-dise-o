/**
 * ! Patrón Facade
 * Este patrón proporciona una interfaz unificada para un conjunto de interfaces
 * en un subsistema.
 *
 * Facade define una interfaz de nivel más alto que hace que el subsistema
 * sea más fácil de usar.
 *
 * * Es útil cuando un subsistema es complejo o difícil de entender para
 * * proporcionar una interfaz simplificada para el cliente.
 *
 * https://refactoring.guru/es/design-patterns/facade
 */
 
// !Tarea: Tarea: Sistema de Encendido de una Computadora con el Patrón Facade

import { COLORS } from '../helpers/colors.ts';

// 1. Clases del Subsistema

//creamos la clase cpu
class CPU {

  //creamos los metodos de la clase cpu stopOperations, jump y execute  
  stopOperations(): void {
    console.log('CPU: Deteniendo operaciones.');
  }

  jump(position: number): void {
    console.log(`CPU: Saltando a la posición de memoria ${position}.`);
  }

  execute(): void {
    console.log('CPU: Ejecutando instrucciones.');
  }
}

 //creamos la clase hardDrive
class HardDrive {

  //creamos los métodos de la clase hardDrive read y close
  read(position: number, size: number): string {
    console.log(
      `HardDrive: Leyendo ${size} bytes desde la posición ${position}.`
    );
    return '001010001010100';
  }

  close() {
    console.log('HardDrive: Deteniendo disco duro.');
  }
}

//Cramos la clase memory
class Memory {
  //Creamos los métodos de la clase memory load y free.
  load(position: number, data: string): void {
    console.log(`Memory: Cargando datos en la posición ${position} ${data}.`);
  }

  free(): void {
    console.log('Memory: Liberando memoria.');
  }
}

// 2. Clase Facade - ComputerFacade con la ifinalodad de utilizar las clases del subsistema.

class ComputerFacade {
  // TODO: Agregar los atributos necesarios CPU, Memory y HardDrive 
  // todo ( son private y  se inicializaron aqui como  ya que esta informacion es interna del computaodor 
  // todo por lo que en el constructor no se le pasa esos doatos para inicalizarlo) .
  private cpu: CPU = new CPU();
  private memory: Memory = new Memory();
  private hardDrive: HardDrive = new HardDrive();

  // TODO: Agregar el constructor para instanciar los atributos CPU, Memory y HardDrive, (estos se inicializan sin parametros)
  constructor( ) {}

  startComputer(): void {
    console.log('\n%cIniciando la computadora...', COLORS.cyan);

    // TODO: ejecutar las operaciones necesarias para encender la computadora
    // 1. Cargar el sistema operativo en la memoria - memory.load(0, hardDrive.read(0, 1024))
    this.memory.load(0, this.hardDrive.read(9,1024));
    // 2. Saltar a la posición de memoria 0 - cpu.jump(0)
    this.cpu.jump(0);
    // 3. Ejecutar las instrucciones del CPU - cpu.execute()
    this.cpu.execute();

    console.log('Computadora lista para usar.\n');
  }

  shutDownComputer(): void {
    console.log('\n%cApagando la computadora...', COLORS.red);
    console.log('Cerrando procesos y guardando datos...');

    // TODO: ejecutar las operaciones necesarias para apagar la computadora
    // 1. Detener las operaciones del CPU - cpu.stopOperations()
    this.cpu.stopOperations();
    // 2. Liberar la memoria - memory.free()
    this.memory.free();
    // 3. Cerrar el disco duro - hardDrive.close()
    this.hardDrive.close();

  // Mostramos en consloa que se apago la computadora

    console.log('Computadora apagada.\n');

  }
}

// 3. Código Cliente para Usar la Facade
// TODO: Aquí no hay nada que hacer, debe de encender la computadora y apagarla sin problemas
function main() {
  const computer = new ComputerFacade();

  // Encender la computadora usando la fachada
  computer.startComputer();

  // Apagar la computadora usando la fachada
  computer.shutDownComputer();
}

main();
