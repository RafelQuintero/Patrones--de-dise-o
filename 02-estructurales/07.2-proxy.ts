/**l acceso a un objeto,
 * * por ejemplo, para verificar si el clie
 * ! Patrón Proxy
 * Este patrón se utiliza para controlar el acceso a un objeto, es decir,
 * se crea un objeto que actúa como intermediario entre el cliente y el objeto real.
 *
 * * Es útil cuando necesitamos controlar ente tiene permiso
 * * para acceder a ciertos métodos o propiedades.
 *
 * https://refactoring.guru/es/design-patterns/proxy
 *
 */

import { COLORS } from '../helpers/colors.ts';

//? 1. Interfaz Document
interface Document {
  displayContent(user: User): void;
}

//? 2. Clase que representa el Documento Confidencial - ConfidentialDocument
class ConfidentialDocument implements Document {
  private content: string;

  constructor(content: string) {
    this.content = content;
  }

  displayContent(): void {
    console.log(`Contenido del documento: \n%c${this.content}\n`, COLORS.blue);
  }
}

//? 3. Clase Proxy - DocumentProxy
class DocumentProxy implements Document {


  private document: ConfidentialDocument;
  private mustHaveRole: string[] = ['admin'];//? Definimos un array de roles que pueden acceder
                                                    // ? al documento confidencial, en este caso solo el rol de admin  
constructor(document: ConfidentialDocument) {
    this.document = document;
  }



  displayContent(user: User): void {

    // TODO: Se  Implementar la lógica para verificar si el usuario tiene permisos

    if(this.mustHaveRole.includes(user.getRole())){ //? Verificamos si el rol del usuario esta incluido en el array de roles permitidos
      //? Sólo si es admin puede ver el contenido
      this.document.displayContent(); //? Si el rol del usuario es permitido, mostramos el contenido del documento confidencial
      return;
    }
      
    //? Caso contrario, mostrar un mensaje de acceso denegado:
    
    console.log(`%cAcceso denegado. ${user.getName()}, no tienes permisos suficientes para ver este documento.\n`, COLORS.red); //? Si el rol del usuario no es permitido,
                                                                                              //?  mostramos un mensaje de acceso denegado  
  }
}

//? 4. Clase que representa al Usuario - User
class User {
  private name: string;
  private role: 'admin' | 'user';

  constructor(name: string, role: 'admin' | 'user') {
    this.name = name;
    this.role = role;
  }

  getName(): string {
    return this.name;
  }

  getRole(): string {
    return this.role;
  }
}

// 5. Código Cliente para probar el Proxy

function main() {
  const confidentialDoc = new ConfidentialDocument(
    'Este es el contenido confidencial del documento.'
  );
  const proxy = new DocumentProxy(confidentialDoc);

  const user1 = new User('Juan', 'user');
  const user2 = new User('Ana', 'admin');

  console.log('Intento de acceso del usuario 1:');
  proxy.displayContent(user1); // Debería denegar el acceso

  console.log('\nIntento de acceso del usuario 2:');
  proxy.displayContent(user2); // Debería permitir el acceso
}

main();
