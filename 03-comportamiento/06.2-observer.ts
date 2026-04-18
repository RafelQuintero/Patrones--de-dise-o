/**
 * ! Patrón Observer
 * El patrón Observer es un patrón de diseño de comportamiento que establece
 * una relación de uno a muchos entre un objeto, llamado sujeto,
 * y otros objetos, llamados observadores, que son notificados
 * y actualizados automáticamente por el sujeto
 * cuando se producen cambios en su estado.
 *
 * * Es útil cuando necesitamos que varios objetos estén
 * * pendientes de los cambios
 *
 * !No confundirlo con RXJS Observables
 *
 * https://refactoring.guru/es/design-patterns/observer
 */

import { COLORS } from '../helpers/colors.ts';

// Interfaz Observer
interface Observer {
  name:string //nombre de subscritpor 
  update(weatherData: string): void;  //metod que actuaiza el clima
}

// Clase Subject - WeatherStation
// TODO: Terminal la implementación
class WeatherStation {
  // observers = [];  //cambie la palabra observer por subscribers ya que es mas claro que son los usuarios que se registran.

  private subscribers :  Observer []=[];  //aqui se registraran cada una las apliccacones que podran tenerlos datos del tiempo

  // weatherData = 'Soleado';  Esto es un dato meteorologico

  private weatherData : string = 'Soleado ';//  SE inicialza el tiempo de meteorología , diciendo que esta soleado.

  constructor(){  //En el constructor nose necesita crear la estacion que dá el dato del tiempo ya que fue inicaliada. 
    


  }

  // Agregar un Observer
  subscribe(observer: Observer): void {
    // TODO: añadir observer , listo hecho

    this.subscribers.push(observer);  //una aplicacion se ha registrod para obtener los dato del tiempo.
 
    //Al Observador que se subscribe se le manda la data del clima
    //observer.update(this.weatherData);
    
    
    console.log(
      '%cNueva aplicación suscrita al sistema meteorológico.',
      COLORS.green
    );
    
    //le mostramos como esta eltiempo como esta en ese momneto de la inscripcion
   // this.notifyObservers();


  }

  // Eliminar un Observer que en este cao es una aplicación
  unsubscribe(subscritor: Observer): void {
    // TODO: eliminar observer, listo

     //eliminamos  un subscriptor que se quiere de dar de baja , que lo llamaremos "subs", para no  recibir los datos del tiempo 
  //TODO: CORRECCIÓN DEL ERROR EL METODO FILTER; Ya lo quE está haciendo es :
  // todo.- que el arreglo  de subscritores quede vacio porque no retorna nada, 
  // todo.-  this.subscribers= this.subscribers.filter( (subs)=> {  subs !=subscritor}
  // todo,. y hace que el arrray  subcribe se tome como vacio "[]" , es debido A QUE NO ESTOY HACIENDO UN RETONO IMPLICITO,
  //TODO.- ESTO SE HACE QUE A LA FUNCION DEBE QUIITARLE LAS LLAVES. "{}" .-S CORRIGIO(ÑINAS 76 HASTA EL 82) 

  
  
  // this.subscribers= this.subscribers.filter(subs=>
  //   subs !==subscritor      );
    
  //   console.log(`%cUna aplicación se ha dado de baja`, COLORS.red);
    
    
  // }
  
  //*++++++++++++ Utilizando en forma explicita el return ++++++
  
  // *👉 IMPORTANTE: lA FORMAA DE RETORMO EXPLICITO  EN UNA ARROW FUNCTION ES:
  
  
   this.subscribers= this.subscribers.filter( (subs)=> {return  subs !==subscritor}      );
    
     console.log(`%cUna aplicación se ha dado de baja`, COLORS.red);
    
    
   }
  
//*+++++++++++++++++++++++++++++++++

  // Actualizar el clima y notificar a todos los Subscripotres
  // Notificar a todos los Observers
  setWeather(weatherData: string): void {
    
    // TODO: actualizar clima y notificar a todos los Observers con el método notifyObservers , listo
    //Actualizo el clima
    console.log(`\nClima actualizado: %c${weatherData}`, COLORS.blue);  //se actualiza el clima 
    
    //Gardando la informacion del clima actual, en caso que se inscriba un nuevo sobscriptor y quiera notificarle a este.
    this.weatherData = weatherData; 
    
    //notificco a todps lso subscriptores de la estacion llamada Soleado
    
    this.notifyObservers();
    
    
  }
  
  private notifyObservers(): void {
    // TODO: implementar método

    // for (const subscritor of this.subscribers) {

    //   subscritor.update(this.weatherData);
      
    // }
    //? Se hizo el recorrido de todos los usarios registros con un forEach
    this.subscribers.forEach(subscritor=>{

     subscritor.update(this.weatherData)
    })
}

}

// Clase Observer - WeatherApp
class WeatherApp implements Observer {
   name: string;  //es el nomre de la aplicacion (observado) que se registró para ver cpmo está el tiempo.

  constructor(name: string) {
    this.name = name;
  }

  // Recibir actualización del clima
  update(weatherData: string): void {
    console.log(
      `%c${this.name} %cha recibido notificación del clima: %c${weatherData}`,
      COLORS.red,
      COLORS.white,
      COLORS.yellow
    );
  }

}
 
// Código Cliente para Probar
function main(): void {

  // creamos una nueva instancia de la estacion meteorologica para  mmostrar como está el tiempo.
  const weatherStation = new WeatherStation( );

  // Crear aplicaciones
  // 📝 NOTA:  crean tres aplicaciones qe recibiran información del clima. de  la estación weatherStation(""llamas: SOLEADO") 
  
  const flutterWeatherApp = new WeatherApp('Flutter WeatherApp');
  const reactNativeWeatherApp = new WeatherApp('React Native WeatherApp');
  const weatherTrackerApp = new WeatherApp('Weather Tracker App');

  // Suscribir aplicaciones a la estación meteorológica
  weatherStation.subscribe(flutterWeatherApp);
  weatherStation.subscribe(reactNativeWeatherApp);

  // Actualizar el clima
  weatherStation.setWeather('Lluvioso');

  // Agregar una nueva aplicación
  weatherStation.subscribe(weatherTrackerApp);
  weatherStation.setWeather('Nublado');

  // Una aplicación se da de baja
  weatherStation.unsubscribe(reactNativeWeatherApp);

  weatherStation.setWeather('Tormenta eléctrica');

  console.log(`\n\n`);
  
}

main();
