/**
 * ! Abstract Factory:
 * Es un patrón de diseño que permite crear familias de objetos relacionados
 * sin especificar sus clases concretas.
 *
 * En lugar de crear objetos individuales directamente,
 * creamos fábricas que producen un conjunto de objetos relacionados.
 *
 * * Es útil cuando necesitas crear objetos que son parte de una familia
 * * y quieres asegurarte de que estos objetos se complementen entre sí.
 *
 * https://refactoring.guru/es/design-patterns/abstract-factory
 */

import { COLORS } from "../helpers/colors.ts";


/**
 * !Instrucciones:
 	1.Completen las Clases de Productos:
    •	ElectricCar debe implementar Vehicle y mostrar el mensaje "Ensamblando un auto eléctrico".
    •	GasCar debe implementar Vehicle y mostrar el mensaje "Ensamblando un auto de combustión".
    •	ElectricEngine debe implementar Engine y mostrar el mensaje "Arrancando motor eléctrico".
    •	GasEngine debe implementar Engine y mostrar el mensaje "Arrancando motor de combustión".

	2.	Completen las Clases de Fábricas:
    •	ElectricVehicleFactory debe crear un ElectricCar y un ElectricEngine.
    •	GasVehicleFactory debe crear un GasCar y un GasEngine.

	3. Prueben el Código:
	  •	Ejecuten el código para asegurarse de que cada fábrica produce el tipo correcto de vehículo y motor.

 */
// 1. Interfaces de Vehicle y Engine
interface Vehicle {
  assemble(): void;
}

interface Engine {
  start(): void;
}

// 2. Clases Concretas de Productos

class ElectricCar {
  // Implementación del método assemble
  assemble(): void {
    console.log('Ensamblando un auto eléctrico');
  }
  // 'Ensamblando un auto eléctrico'
  
  
}

class GasCar {
  // Implementación del método assemble
  assemble(): void {
    // 'Ensamblando un auto de combustión'
    console.log('Ensamblando un auto de combustión');
  }
  
}

class ElectricEngine {
  // Implementación del método start
  start(): void {
    // 'Arrancando motor eléctrico'
    console.log('Arrancando motor eléctrico');
  }
}

class GasEngine {
  // Implementación del método start
  start(): void {
    // 'Arrancando motor de combustión'
    console.log('Arrancando motor de combustión');
  }
}

// 3. Interfaz de la Fábrica Abstracta

interface VehicleFactory {
  createVehicle(): Vehicle; //createVehicle de cualquier tipo de vehículo
  createEngine(): Engine; //crea el motor de cualquier tipo de vehículo
}

// 4. Clases Concretas de Fábricas

class ElectricVehicleFactory implements VehicleFactory {
  // Implementación de los métodos createVehicle y createEngine
  createVehicle(): Vehicle {
    return new ElectricCar();

  
  };
  createEngine(): Engine {
    return new ElectricEngine();
  
  };
};

class GasVehicleFactory implements VehicleFactory {
  // Implementación de los métodos createVehicle y createEngine
  createVehicle(): Vehicle {
    return new GasCar();
  };

  createEngine(): Engine {

    return new GasEngine();};
};

// 5. Código Cliente

function main(factory: VehicleFactory) {

  const vehicle = factory.createVehicle();

  const engine = factory.createEngine();

  vehicle.assemble(); // Ensamblar el vehículo
  engine.start();  // Arrancar el motor 
}

// Pruebas
console.log('%cCreando vehículo eléctrico:', COLORS.orange);
main(new ElectricVehicleFactory());

console.log('\n\n%cCreando vehículo de combustión:',COLORS.red);
main(new GasVehicleFactory());
