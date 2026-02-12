import { COLORS } from "../helpers/colors.ts";

/**
 * ! Patrón decorador
 * Es un patrón de diseño estructural que permite añadir
 * funcionalidades a objetos, colocando estos objetos dentro de
 * objetos encapsuladores especiales que contienen estas funcionalidades.
 *
 * No confundirlo con los decoradores de TypeScript que son anotaciones.
 *
 * * Es útil cuando necesitas añadir funcionalidades a objetos
 *  * de manera dinámica y flexible.
 *
 * https://refactoring.guru/es/design-patterns/decorator
 */
interface Notification {
    send(message: string): void;
}

type NewType = Notification;

//?Craeamos una clase base que implementa la interfaz Notification 
//?el cuale el envia un mensaje sin saber de que tipo de mensaje está envindo.
//?Aqui estatamos aplicando el principio solid de responsabilidad unica.
class BasicNotification implements Notification {
  send(message: string): void {
    console.log(`%cSending notification basic: %c${message}`,COLORS.yellow, COLORS.white );
    }
}


//*debemos crear el decoraodr base que tambien implementa la interfaz Notification
//*es abstracta ya que solo se usa como base para otros decoradores.
 abstract class NotificationDecorator implements Notification {

   //La clvae es que tiene un atributo protegida llamada notification de tipo Notification
   //  para guardar el Ojeto que estamos decoando.
    protected notification: Notification;
    
    //Creamos el constructor la cualrecibira la notificacy
    // ion a decorar.

    constructor(notification:Notification){
      this.notification = notification
    }

    //esta clse absrtracta obliga a las clases  a plementar el metodo send
 
  send(message: string): void {

    this.notification.send(message);
  }

}

//? creremos diferentes decoradores para mandar un mensaje por diferentes camales.
 class EmailNotificationDecorator extends NotificationDecorator {


  //V¿Creamo ek método privado para enviar el email llamado sendeEmail para enviar el mensaje.
  private sendEmail(message:string):void{
    console.log(`%cSending notification by  email  :%c ${message}\n`,COLORS.green, COLORS.white);
  }
 
 override send(message : string):void {
    super.send(message);
    this.sendEmail(message);
  }

 }
 class SMSNotificationDecorator extends NotificationDecorator {


  //V¿Creamo ek método privado para enviar el email llamado sendeEmail para enviar el mensaje.
  private sendSMS(message:string):void{
    console.log(`%cSending notification by  SMS  :%c ${message}\n`,COLORS.yellow, COLORS.white);
  }
 
 override send(message : string):void {
    super.send(message);
    this.sendSMS(message);
  }

 }

 //!Implemetemos la funcion main() para ver como funciona el patron decorador.
  function main() {
      //Creamos una notificacion basica
      let notification: Notification = new BasicNotification();
      notification.send("Hello World!"); //stamos enviando una notificacion basica
      
      console.log('---');
      //Ahora decoramos la notificacion basica con el decorador de email
      notification = new EmailNotificationDecorator(notification);
      notification.send("Notificacion enviada email: Hello World!");//estamos enviando una notificacion basica con email
      
      console.log('\n---\n');
      //Ahora decoramos la notificacion con el decorador de SMS
      notification = new SMSNotificationDecorator(notification);
      notification.send("\n Notificacion enviada SMS: Hello World!"); //estamos enviando una notificacion basica con email y SMS
  }

  main();
