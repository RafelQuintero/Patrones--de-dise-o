/**
 * ! Patrón Builder:
 * Es un patrón de diseño creacional que nos permite construir objetos complejos
 * paso a paso.
 *
 * El patrón nos permite producir distintos tipos y representaciones
 * de un objeto empleando el mismo código de construcción.
 *
 * * Es útil cuando necesitamos construir un objeto complejo con muchas partes
 * * y queremos que el proceso de construcción sea independiente de las partes
  * * que lo componen.
 */

import { COLORS } from '../helpers/colors.ts';

//! Tarea: crear un QueryBuilder para construir consultas SQL
/**
 * Debe de tener los siguientes métodos:
 * - constructor(table: string)
 * - select(fields: string[]): QueryBuilder -- si no se pasa ningún campo, se seleccionan todos con el (*) ;listo hecho.
 * - where(condition: string): QueryBuilder - opcional
 * - orderBy(field: string, order: string): QueryBuilder - opcional
 * - limit(limit: number): QueryBuilder - opcional
 * - execute(): string - retorna la consulta SQL
 * 
 ** Ejemplo de uso:
  const usersQuery = new QueryBuilder("users") // users es el nombre de la tabla
    .select("id", "name", "email")
    .where("age > 18")
    .where("country = 'Cri'")
    .orderBy("name", "ASC")
    .limit(10)
    .execute();

  console.log('Consulta: ', usersQuery);
  // Select id, name, email from users where age > 18 and country = 'Cri' order by name ASC limit 10;
 */

//! Solución

class QueryBuilder {
  private table: string;
  private fields: string[] = [];
  private conditions: string[] = [];
  private orderFields: string[] = [];
  private limitCount?: number;

  constructor(table: string) {
    this.table = table;
  }

 //select recibe un número variable de argumentos de tipo string (campos a seleccionar)
  select(...fields: string[]): QueryBuilder {
  try {
    
    // Si no se pasan campos, seleccionamos todos 
      // con el asterisco (*)
      if (fields.length === 0) {
        this.fields = ['*'];
        return this; //estamsos retornando la instancia del QueryBuilder.

      }
      this.fields=fields; //aqui estamos asignando los campos pasados al arreglo fields de la clase
      return this; //retornamos la instancia del QueryBuilder. para permitir el encadenamiento de métodos
                  
    } catch (error) {
      // El mensaje de error debe incluir el nombre del método donde ocurrió el error
      
        throw new Error(`Method not implemented: ${error}`);

      ;
  }  
  
  }
// el méodo where recibe una condición en forma de string
 
  where(condition: string): QueryBuilder {
     try {
       
       this.conditions.push(condition); // Agregamos una  conditión al arreglo de conditions, 
       // creando un nuevo elemento al final  en el arreglo
       return this; // Retornamos la instancia actual para permitir el encadenamiento de métodos
     
    } catch (error) {
      
      throw new Error(`Method not implemented and erorr is: ${error}`);
    }

  }

  // el méodo orderBy recibe un campo y una dirección (ASC o DESC)

  orderBy(field: string, direction: 'ASC' | 'DESC' = 'ASC'): QueryBuilder {
    try {
      // Agregamos la ordenación al arreglo de orderFields
      //y se quiere agregar una nueva cadena al arreglo orderFields 
      // QUES E QUIRE CONSTRUIR AGRAGANDO AL FINAL DEL ARRAY,DE LA FOMA: order by name ASC 
      this.orderFields.push(`order by ${field}  ${direction}`);
      return this; // Retornamos la instancia actual para permitir el encadenamiento de métodos
      
      
    } catch (error) {
      
      throw new Error(` Method not implemented and erorr is: ${error}`);
    }
  }
  //Método limit recibe un número que indica el límite de resultados a retornar
  
  limit(count: number): QueryBuilder {
    try {
      
      this.limitCount = count; // Asignamos el límite al atributo limitCount de la instancia actual que es:QueryBuilder
      return this; // Retornamos la instancia actual para permitir el encadenamiento de métodos
      
    } catch (error) {
      
      throw new Error(` Method not implemented and erorr is: ${error}`);
    }
  }
  
  // El método execute construye y retorna la consulta SQL como una cadena de texto
  execute(): string {
    //Esta es la parte más compleja, ya que debemos construir la consulta SQL
    
    try {
      
      // Select id, name, email from users where age > 18 and country = 'Cri' order by name ASC limit 10;
            
      //solucinemos la consulta primero de los nombres de los campos
      const fieldsPart = this.fields.length > 0 
      ? this.fields.join(', ') 
      : '*';
      //se debe costruir este objeto de consulta SQL. 
      //luego la parte de las condiciones
      const wherePart = this.conditions.length > 0 
      ? ` WHERE   ${this.conditions.join(' AND ')}`
      : ' ';
      //luego la parte de ordenamiento
      const orderByPart = this.orderFields.length > 0 
      ?` ORDER BY  ${ this.orderFields.join(', ')} `
      : '';
      //luego la parte del límite
      const limitPart = this.limitCount !== undefined 
      ? ` LIMIT ${this.limitCount}`
      : ' ';
      
      //primero defenimos la salida y luego retornamos la consulta SQL por parte, hata ahacerla toda.
      return `Select ${fieldsPart} from ${this.table}  ${wherePart} order by  ${orderByPart} ${limitPart}`
      
      
    }
    
   catch (error) {
    throw new Error(` Method not implemented and erorr is: ${error}`);
    
     }
  }
  
}

function main() {
  const usersQuery = new QueryBuilder('users')
    .select('id', 'name', 'email')
    .where('age > 18')
    .where("country = 'Cri'") // Esto debe de hacer una condición AND
    .orderBy('name', 'ASC')
    .limit(10)
    .execute();

  console.log('%cConsulta:\n', COLORS.red);
  console.log(usersQuery, COLORS.green);
}
main();
