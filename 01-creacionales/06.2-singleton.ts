/**
 * ! Singleton:
 * Es un patrón de diseño creacional que garantiza que una clase
 * tenga una única instancia y proporciona un punto de acceso global a ella.
 *
 * * Es útil cuando necesitas controlar el acceso a una única instancia
 * * de una clase, como por ejemplo, en un objeto de base de datos o en un
 * * objeto de configuración.
 */

import { COLORS } from '../helpers/colors.ts';

class DatabaseConnection {
  private static instance: DatabaseConnection;
  private connected: boolean = false;

  // Constructor privado para evitar instancias directas
  private constructor() {
    //?Inicialeizamos la coneccion diciendo que está connected, pero si eso se habi hecho en la linea 15
    //? lo que se escribio está redundante, por lo que no tendriamos que escribir nada el en condturcotr
     this.connected ;
     
  }

  // Método estático para obtener la instancia única
  public static getInstance(): DatabaseConnection {

    // Completar: implementar el patrón Singleton
   if(! DatabaseConnection.instance){
    
    //cramos  la instancia  pero haciendo referncia a la propidad  DatabaseConnection, 
    // para los coneccionde la base de datos
    DatabaseConnection.instance = new DatabaseConnection();

    console.log('\n Se  connection whitch the BASE DATA ');
    
    return DatabaseConnection.instance; // return para que se salga de el método y no cuntinue leyendo.
    
   }

  console.log('\n%cYa estamos conecado witch tha BASE DATA',COLORS.orange);

  //Regesamos  implementacion de la instancia que se creo y si estaba regresamos la  creada.

  return DatabaseConnection.instance;
  
}


  // Método para conectar a la base de datos
  public connect(): void {
    // Completar: si no está conectado, mostrar mensaje de conexión
    if( !this.connected ){

      //hagamos la coneccion con la base de datos
      this.connected = true;
      console.log(` \n%cConectado a la base de datos`,COLORS.green);

     

      return;
         
     
    }
    console.log(`\n%cYa estas conectado con la base`,COLORS.green );
    
  }

  // Método para desconectar de la base de datos
  public disconnect(): void {
    // Completar: desconectar y mostrar mensaje de desconexión
   if (this.connected){

     this.connected = false;
  
    console.log(`\n%cBase de datos desconectada`,COLORS.red );

     return;

   }
   //pero si estamos desconecatdo mustra mensaje
   console.log(`\n%c No hay una conxion actibva con BD`, COLORS.cyan);
   
   
    
  }
}

// Pruebas
function main() {
  const db1 = DatabaseConnection.getInstance();
  db1.connect(); // Debería conectar a la base de datos

  const db2 = DatabaseConnection.getInstance();
  db2.connect(); // Debería mostrar que ya existe una conexión activa

  console.log('Son iguales:', db1 === db2); // Debería mostrar true

  db1.disconnect(); // Debería cerrar la conexión
  db2.disconnect(); // Debería cerrar la conexión

  db2.connect(); // Ahora debería conectar de nuevo, ya que se cerró la anterior
}

main();
