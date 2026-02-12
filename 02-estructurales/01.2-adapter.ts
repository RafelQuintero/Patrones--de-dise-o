/**
 * ! Patrón Adapter
 *  Permite que objetos con interfaces incompatibles trabajen juntos, también es muy
 *  util para utilizar librerías de terceros en nuestra aplicación sin depender
 *  directamente de ellas.
 *
 * * Es útil cuando se quiere reutilizar una clase que no tiene la interfaz que
 * * necesitamos o cuando queremos crear una capa de abstracción para una librería
 * * de terceros.
 *
 * https://refactoring.guru/es/design-patterns/adapter
 */

import { COLORS } from '../helpers/colors.ts';

// 1. Interfaz  para procesar el cualquier tipo de pago.
interface PaymentProcessor {
  //metodo para procesar el pago
  processPayment(amount: number): void;
}

// 2. Clases de Servicios de Pago Externos
// Estas clases simulan los servicios externos de PayPal, Stripe y MercadoPago
//Cada clase tiene su propia forma de procesar pagos.

class PayPalService {
  sendPayment(amount: number): void {
    console.log(`Procesando pago de $${amount} con %cPayPal`, COLORS.blue);
  }
}

class StripeService {
  makeCharge(amount: number): void {
    console.log(`Procesando pago de $${amount} con %cStripe`, COLORS.purple);
  }
}

class MercadoPagoService {
  pay(amount: number): void {
    console.log(
      `Procesando pago de $${amount} con %cMercadoPago`,
      COLORS.yellow
    );
  }
}

// 3. Clases Adaptadoras para unificar el interfaz de los servicios de pago


//  Clase Adaptador  para prcesar el pago  para PayPal 
//  por medio de la interfaz PaymentProcessor
class PayPalAdapter  implements PaymentProcessor {

//? 📝 NOTA: creamoos una pprpiedad privada de ala clase para hacer el pago de servicio
  
  private paypalService: PayPalService;

  //? 📝 NOTA: creamos el constructor que recibira el servicio que es el tipo de pago

  constructor (service:PayPalService){

    //? 📝 NOTA: se le asigna el servicio a paypalService  por medio de this
    

    this.paypalService = service;
  }

  //? 📝 NOTA: cremoas un método paara realizar  el monto a pagar recibido como amount
  

  processPayment(amount: number): void {
    this.paypalService.sendPayment(amount);
  }

  
}

//? 👉 IMPORTANTE: Repetimo e mismp procedimiento para las otras 2 clases, para  recibir el servicio 
      //?  que será la foma a pagar y el monto a pagar. 

// Adaptador para Stripe
class StripeAdapter  implements PaymentProcessor{
  

   //creamos la propiedad de la class stripeAdacer
  private stripeService : StripeService
//creamo el constructor, para incilaizsr el pago de service

  constructor ( service:StripeService  ){

    this.stripeService =  service;


  }
  //procemedemos a pagar la cantidad de amount,

  processPayment(amount: number): void { 
    this.stripeService.makeCharge(amount)
  }


  }




// Adaptador para MercadoPago
class MercadoPagoAdapter implements PaymentProcessor {
  
//creamos una propiedad para caragarle el pago
//  con este tipo de servicon
private mercadoServicio:MercadoPagoService;

//creamos el costructor que recibira 
// con que tipo de pago se reliza
constructor(service:MercadoPagoService){
 this.mercadoServicio = service;

}

//procemedemoa a pagar con este tipo  de pago


  processPayment(amount: number): void {
 this.mercadoServicio.pay(amount);

  }
}

// 4. Código Cliente para probar el Adapter

function main() {
  const paymentAmount = 100;

  // TODO: Agregar los adaptadores para los servicios de pago
  const paypalProcessor: PaymentProcessor = new PayPalAdapter(new PayPalService); //El argmento que recibe el constructor es la
                                                                                //   la instancia  de la clase PayPalService .
                                                                             //  para decirle que voy a pagar
  const stripeProcessor: PaymentProcessor = new StripeAdapter(new StripeService); //El argumento que recibe el constructor es la
                                                                                //  la instancia de la clase StripeService.

  const mercadoPagoProcessor: PaymentProcessor = new MercadoPagoAdapter(new MercadoPagoService);//El argumento, 
                                                                                                // creando  con la instancia 
                                                                                                // de la clase MercadoPagoService.

  // Porcedemaos a  hacer los pagos con los diferentes servicios.
  // Los 3 procesadores de pago trabajan exactamente igual después de adaptadores.
  console.log('Usando PayPal: \n');
  paypalProcessor.processPayment(paymentAmount);

  console.log('\nUsando Stripe:');
  stripeProcessor.processPayment(paymentAmount);

  console.log('\nUsando MercadoPago:\n');
  mercadoPagoProcessor.processPayment(paymentAmount);
}

main();
