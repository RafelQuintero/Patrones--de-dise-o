/**
 * !Patrón Memento
 * Permite capturar y externalizar un estado interno de un objeto,
 * de manera que el objeto pueda ser restaurado a ese estado más tarde.
 *
 * * Es útil cuando se necesita guardar el estado de un objeto para poder
 * * volver a él en un futuro.
 *
 * https://refactoring.guru/es/design-patterns/memento
 */

import { COLORS } from '../helpers/colors.ts';

// Una pizarra donde se pueden agregar figuras

// Clase Memento - DrawingMemento
class DrawingMemento {
  private shapes: string[];  //? las figuras que se hagan,  estaran guardadas en un array de tipo caracteres

  constructor(shapes: string[]) {
    // Guardamos una copia de las figuras para evitar mutaciones
    // ?👉 IMPORTANTE: Siempre que se crea un tipo de objeto que sea un memento, es importatnte siempre romper la referncia a los objetos
                      // ? sobre todo en javascript ya que estos son pasado por referncia, Esto se debe hacer tanto 
                      // ?en la asignacio "this.shapes = [...shapes]" , como a la hora de regeresarlo "getshapes(): string[] {
                      // ? return [...this.shapes]     }     "
                      //? ya que si modifico accidentalmentes estos shapes, estaría modificandos esos mementoss y eso no deberí aocurrir.
    
    this.shapes = [...shapes];
  }

  getShapes(): string[] {
    return [...this.shapes];
  }
}

// Clase Originator - DrawingBoard
class DrawingBoard {
  private shapes: string[] = [];

  // Agregar una figura a la pizarra
  addShape(shape: string): void {
    this.shapes.push(shape);
    console.log(`Figura agregada: ${shape}`);
  }

  // Mostrar el estado actual de la pizarra
  showBoard(): void {
    console.log('Pizarra actual:', this.shapes.join(', ') || 'Vacía');
  }

  // Crear un Memento del estado actual de la pizarra
  save(): DrawingMemento {
    // TODO: Implementar el método save para guardar el estado actual
              //todo.- Listo
    return new DrawingMemento(this.shapes);


  }

  // Restaurar el estado de la pizarra desde un Memento
  restore(memento: DrawingMemento): void {
    this.shapes = memento.getShapes();
    console.log('%c\nEstado de la pizarra restaurado.', COLORS.blue);
  }
}

// Clase Caretaker - History
class History {
  private mementos: DrawingMemento[] = [];

  // Guardar un Memento
  // TODO: Implementar push para guardar en la historial
  //todo.- listo
  push(memento: DrawingMemento): void {
   
    this.mementos.push(memento);//todo.- Guaramos la figura hecha utilzando el metoso push
                                //todo.- por mdio del parametor memento, guardamos el historial.
                                //todo.- en el array shapes[]

  }

  // Recuperar el último Memento
  // TODO: Implementar pop para recuperar el último memento
  //todo.- listo
  pop(): DrawingMemento | null{
    return this.mementos.pop()?? null; //todo.- Aqui estamos eliminando 
                                // todo.-el ultimo memento del array 
                                // todo.- de mementos utilizando el método pop().
                                //todo 👉 IMPORTANTE:  donde se colcó mull iva undefine , 
                                // todo.- pero en el return this,mementos,Pop() se coloc colco un ternario y el null para eleiminar el error 
                                //todo.- qu tyoescript me enviaba.
                                
  }
}

// Código Cliente para probar el patrón Memento

function main(): void {
  const drawingBoard = new DrawingBoard();
  const history = new History();

  // El usuario agrega figuras y guarda el estado en cada paso
  drawingBoard.addShape('Círculo');
  history.push(drawingBoard.save());

  drawingBoard.addShape('Cuadrado');
  history.push(drawingBoard.save());

  drawingBoard.addShape('Triángulo');
  drawingBoard.showBoard(); // Mostrar estado actual de la pizarra

  // Deshacer el último cambio
  drawingBoard.restore(history.pop()!);
  drawingBoard.showBoard(); // Mostrar estado después de deshacer

  // Deshacer otro cambio
  drawingBoard.restore(history.pop()!);
  drawingBoard.showBoard(); // Mostrar estado después de deshacer nuevamente
}

main();
