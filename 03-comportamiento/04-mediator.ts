/**
 * ! Patrón mediator
 * Es un patrón de diseño de comportamiento que ayuda a reducir
 * las dependencias desordenadas entre objetos.
 * Este patrón limita la comunicación directa entre ellos,
 * haciendo que solo interactúen a través de un objeto mediador.
 *
 * * Es útil reducir la complejidad de las relaciones entre objetos
 *
 * https://refactoring.guru/es/design-patterns/mediator
 */

import { COLORS } from "../helpers/colors.ts";

 //* CREAREMOS UNA APLICACIÓN DE CHAT CON EL PATRÓN MEDIATOR

// Interfaz del mEDIAIDOR QUE LLAMEREMOS CChatroom


//*crearemos una clase que llamaremos Chtroom que  que debe contener una lista de usuarios 
//* y un método para enviar mensajes a los usuarios


//! 📝 NOTA:  la clase cartRoom simularioa nuestro servidor y la clase User simularía nuestro clientes que estan en la sala. 

class ChatRoom{

  private users: User[] = [];  //todo: este es el arrglo de usuarios dode tenmos que añadir los usuarios que se unan a la sala de chat. y lo incializamos vacio.
  private title: string;


  constructor(title:string){
    this.title =title

  }


  //todo: Tendrmosdos método , uno para añedir un usuario a la sala de chat y otro para enviar un mensaje a todos los usuarios de la sala de chat
  
  addUser(user: User): void {
    this.users.push(user);
  }
 //todo: crearemos el meto de mandar un mensaje a todos los usuariosque esten en esten en este chaRoom

 sendMessage(sender:User, message:string):void {


  //todo: chequearemos que el suario que envia el mensaje en el chatRoom se lo envie a toods los usarios pero que el no lo reciba a si mismo el mensaje.
  const userToMessage = this.users.filter(user => user !== sender); //todo: creamaos un nuenvo arrgolo solo con los usuarios que recibiran el mensaje,
                                                                    // todo: es decir, todos los usuarios menos el que envia el mensaje.
//todo_, enviemos el mensaje a cada usuario del arrglo userToMessage
  userToMessage.forEach(user => {
    console.log(`Mensaje de ${sender} a ${user}: ${message}`);
    //user.reciveMessage(sender,message); //todo_. El usuario recibe el mensaje del usuario que lo envia, y le pasamos el mensaje
  });

  //? 📝 NOTA:  No utilice un for para enviar el emsaje a cada unos de los usuarios de la sala chatRoom. sion un forEach(), que es lo mismo pero mas estetico.
   


 }


}


//* Crearemos la clase que reperesebta el usuaro, esta clase tendrá un nombre y una referencia a la sala de chat a la que pertenece

class User{

private username: string;
private chatRoom:ChatRoom; //sera ala sala a la cual el usuario va a pertenecer.


constructor(username:string, charRoom:ChatRoom){
  this.username = username;
  this.chatRoom = charRoom;

  //todo.- Debemso añadir el usuario a la sala de chat a la que pertenece, para eso llamamos al método addUser() de la sala de chat, y le pasamos el usuario que se esta creando.
  this.chatRoom.addUser(this); //todo: añadimos el usuario a la sala de chat a la que pertenece, y le pasamos el usuario que se esta creando. esto es necesario para que el usuario pueda enviar mensajes a la sala de chat a la que pertenece, y para que pueda recibir mensajes de la sala de chat a la que pertenece.
} 


//Métod paraenviar un mensaje a la sala de chat a la que pertenece el usuario

sendMessage(message:string):void {

  //? Mandemos u memsaje que aparezca pro consola

  console.log(`\n\n\n%c${this.username} envia: %c${message}`,
    COLORS.blue,
    COLORS.white); //todo: el usuario envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje
  
  // this.chatRoom.sendMessage(this, message); //todo: el usuario envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje 
                                            // todo_:  y el usuario que lo envia. esta información es necesaria para que la sala de chat
                                            // todo_:  sepa a quien enviar el mensaje y que mensaje enviar.
                                            //?nota: this es la instancia del usuario que envia el mensaje, y message es el mensaje que se envia a la sala de chat a la que pertenece el usuario.

                                  
}

reciveMessage(sender: User,message:string):void {

  //? Mandemos u memsaje que aparezca pro consola

  console.log(`\n\n\n%c${this.username} recive  mensaje: %c${message} y lo envia: %c${sender.username}`,
    COLORS.blue,
    COLORS.white); //todo: el usuario envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje

    //recibimos el mensaje en la sala de chat a la que pertenece el usuario, y le pasamos el mensaje
     
  
 // this.charRoom.reciveMessage(this.charRoom,message); //todo: los usuario reciben un mensaje a la sala de chat a la que pertenece, menos
                                               // todo_  el usuario que lo envia. esta información es necesaria para que la sala de chat
                                               // todo_  sepa a quien enviar el mensaje y que mensaje enviar.
                                  
}

}

function main() {

//todo_ Crearemos una instancia d la sala de chat y algunos usuarios, y los añadiremos a la sala de chat

const chatRoom = new ChatRoom(`Sala de chat de reunines de trabajo`); //todo: creamos una instancia de la sala de chat, y le pasamos el titulo de la sala de chat.

//todo.- Craremos tres unsurios y los añadiremos a la sala de chat

const user1 = new User(`Juan`, chatRoom); //todo: creamos una instancia del usuario, y le pasamos el nombre del usuario y la sala de chat a la que pertenece.
const user2 = new User(`Maria`, chatRoom);
const user3 = new User(`Pedro`, chatRoom);


//todo.- Añadiremos los tres usuarios a la ssala del chat
chatRoom.addUser(user1);
chatRoom.addUser(user2);
chatRoom.addUser(user3);


//todo.-: Probemos  enviando un mensaje desde el usuario 1 a la sala de chat, y veamos que los otros usuarios lo reciben

user1.sendMessage(`Hola a todos, soy Juan!`); //todo: el usuario 1 envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje
user2.sendMessage(`Hola Juan, soy Maria!`); //todo: el usuario 2 envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje
user3.sendMessage(`Hola Juan y Maria, soy Pedro!`); //todo: el usuario 3 envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje 

//? Ahora enviaremos el mensaje desde el usuario 2 a la sala de chat, y veamos que los otros usuarios lo reciben

user2.sendMessage(`Hola a todos, soy Maria!`); //todo: el usuario 2 envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje
user1.sendMessage(`Hola Maria, soy Juan!`); //todo: el usuario 1 envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje
user3.sendMessage(`Hola  Maria, soy Pedro!`); //todo: el usuario 3 envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje 

//? Ahora enviaremos el mensaje desde el usuario 3 a la sala de chat, y veamos que los otros usuarios lo reciben

user3.sendMessage(`Hola a todos, soy Pedro!`); //todo: el usuario 3 envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje
user1.sendMessage(`Hola Pedro, soy Juan!`); //todo: el usuario 1 envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje
user2.sendMessage(`Hola Pedro, soy Maria!`); //todo: el usuario 2 envia un mensaje a la sala de chat a la que pertenece, y le pasamos el mensaje

//! 📝 NOTA:  En este ejemplo, hemos implementado el patrón mediator utilizando una sala de chat como mediador entre los usuarios. 
//!: Cada usuario puede enviar mensajes a la sala de chat, y la sala de chat se encarga de enviar esos mensajes a todos los demás usuarios que están en la sala, excepto al usuario que envió el mensaje. 
//!: Esto permite que los usuarios se comuniquen entre sí sin tener que conocer directamente a los demás usuarios, lo que reduce las dependencias entre ellos y hace que el código sea más fácil de mantener y escalar.

//! : Ahora, si ejecutamos el código, veremos que el usuario 1 envia un mensaje a la sala de chat, y los otros usuarios lo reciben, 
//!: y lo mismo con los otros usuarios. esto es gracias al patrón mediator, que nos permite reducir las dependencias entre los objetos, y hacer que solo interactuen a través de un objeto mediador, que en este caso es la sala de chat.

}
main();
