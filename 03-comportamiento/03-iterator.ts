/**
 * ! Patrón Iterator
 * Este patrón permite recorrer los elementos de una colección sin exponer
 * la estructura interna de la colección.
 *
 * * Es útil cuando se necesita recorrer una colección de elementos sin importar
 * * cómo se almacenan los elementos.
 *
 * https://refactoring.guru/es/design-patterns/iterator
 */
/**
 * Cuando se dice que el Patrón Iterator es un patrón agnóstico, 
 * significa que no depende de un tipo específico de estructura de datos o de lenguaje,
 *  sino que funciona igual sin importar el contexto donde se use.
 * * Esto lo hace muy flexible y reutilizable, ya que se puede aplicar a cualquier colección de elementos, 
 * 
 */


//?  Cr¿trearemos un interface para el iterador , que sea del tipo generico <T>, donde "T" representa 
// ?el tipo de datos que se va a manejar en la colección.
// ?Para definir que tipo de datos que se va a manejar y esta interface  define los métodos necesarios
// ? para recorrer la colección.
interface Iterator<T> {
    next(): T|null; //donde el metodo next() devuelve el siguiente elemento de la colección o null si no hay más elementos.
    hasNext(): boolean; //donde el método hasNext() devuelve un booleano indicando si hay más elementos para recorrer. 
    current(): T|null; //donde el método current() devuelve el elemento actual de la colección o null si no hay un elemento actual. 
}

//? Luego, crearemos una clase concreta que implementa el iterador para una colección específica, 
//en este caso es una clse de Pokemon donde tenddremos una coleccion  de obletos  pokemons donde tendra un nombre y un tipo.
class Pokemon {
 
    public name: string;
    public type: string;

 constructor(name: string,  type: string) {
    this.name=name;  //recibe el nombre del pokemon y lo asigna a la propiedad name de la clase.
    this.type=type;  //recibe el tipo del pokemon y lo asigna a la propiedad type de la clase.
 }


} 

//?Creamos una clase que llamremos PokemnCollection que representa una colección de pokemons, esta clase tiene un array privado de pokemons y un método para agregar pokemons a la colección.
class PokemonCollection {

    private pokemons: Pokemon[] = []; //donde se declara un array privado de pokemons para almacenar los objetos pokemon.


    // 📝 NOTA: Cramos 3 métodos para agregar el pokemon 

    //1er Método es agregar un poequmoe de tipo Pokemn
    
    addPokemon(pokemon: Pokemon): void { //donde se define un método addPokemon que recibe un objeto pokemon y lo agrega al array de pokemons.
        this.pokemons.push(pokemon);
    }
    
    // ?📝 NOTA: Cramos otro método getPokemons() para saber la poicion de ese pokemon

    getPokemonAt(index: number): Pokemon|null { //donde se define un método getPokemon que recibe un índice y devuelve el pokemon en esa posición 
                                                // del array o null si el índice es inválido.
        if (index >= 0 && index < this.pokemons.length) {
            return this.pokemons[index];
        }
        return null;
    }

    //? 📝 NOTA: Creamos un metos para saber el el úmero de pokemons tiene el array ""que es la coleccion de pokemones
    
    getLength(): number { //donde se define un método getCount que devuelve el número de pokemons en la colección.
        return this.pokemons.length;
    }
    
    //Por ultimo, creamos un método createIterator() que devuelve una instancia del iterador para esta colección de pokemons.
    createIterator(): PokemonIterator { //donde se define un método createIterator que devuelve una instancia de PokemonIterator para esta colección de pokemons.
         return new PokemonIterator(this); //donde se crea una nueva instancia de PokemonIterator pasando la colección actual (this) 
                                            // y ese this se refiere a la instancia actual de PokemonCollection,
                                            //  que se pasa como argumento al constructor del iterador.
                                            //  como argumento al constructor del iterador. 
                                            // Esto permite que el iterador tenga acceso a la colección de pokemons para poder recorrerla.

        
    }   

}

//? Luego, creamos una clase concreta que implementa el iterador para la colección de pokemons, esta clase se llama PokemonIterator y tiene una referencia a la colección de pokemons y un índice para rastrear la posición actual en la colección.
class PokemonIterator implements Iterator<Pokemon> {

    // 📝 NOTA: voy a tuilzar dos propiedade privasas.
    private collection: PokemonCollection;   //ese PokemoColleciton va a ser una instancia de la clase PokemonCollection,
                                            //  que representa la colección de pokemons que se va a recorrer con este iterador.
    private position: number =0; // esa propiedad position es un número que se utiliza para rastrear la posición actual de pokemnos en la colección de pokemons. 
                                // Se inicializa en 0, lo que significa que el iterador comenzará 
                                // a recorrer la colección desde el primer pokemon.

    constructor(collection: PokemonCollection) { //ceramos el construcotr a que recibe una instancia de PokemonCollection
                                                 //  como parámetro y la asigna a la propiedad collection del iterador.   
        this.collection = collection;
        
    }

  next(): Pokemon | null {
    //Aqui queremos saber el siguiente pokemon en la colección, 
    // para eso utilizamos el método hasNext() para verificar si hay más pokemons para recorrer. Si hay más pokemons, incrementamos la posición y devolvemos el pokemon en esa posición utilizando el método current(). Si no hay más pokemons, devolvemos null.
    if (this.hasNext()) { //donde se verifica si hay más pokemons para recorrer utilizando el método hasNext().
        const siguientePokemon = this.position++;  //donde se incrementa la posición para avanzar al siguiente pokemon en la colección.
        return this.collection.getPokemonAt(siguientePokemon); //donde se devuelve el pokemon en la posición actual utilizando el método getPokemnonAt
                                                                // que me indica  el suguiente pokemnon en la collection:
    }
    return null;  //donde se devuelve null si no hay más pokemons para recorrer..

  }
  hasNext(): boolean {
    return this.position < this.collection.getLength(); //donde se implementa el método hasNext() 
                                                        // PARA VER SI HAY MÁS ELEMENTOS PARA RECORRER ,
                                                        // COMPARANDO LA POSICIÓN ACTUAL CON LA LONGITUD DE LA COLECCIÓN DE POKEMONES.
                                                        //esto me indica que existe otros  pokemons para recorrer.
  }
  current(): Pokemon | null {
//donde se implementa el método current() para devolver el pokemon actual 
// en la posición actual de la colección 
// o null si no hay un pokemon actual.
 return this.collection.getPokemonAt(this.position); //donde se llama al método getPokemon de la colección 
                                                    //para obtener el pokemon en la posición actual. 

  }


}

function main() {
    const pokemonCollection = new PokemonCollection(); //donde se crea una nueva instancia de PokemonCollection para almacenar la colección de pokemons.

    // Agregar algunos pokemons a la colección
    pokemonCollection.addPokemon(new Pokemon("Pikachu", "Eléctrico"));
    pokemonCollection.addPokemon(new Pokemon("Charmander", "Fuego"));
    pokemonCollection.addPokemon(new Pokemon("Bulbasaur", "Planta"));

    //Ahora hacemos uso del iterador para recorrer la colección de pokemons. 
    // Para eso, creamos un iterador utilizando el método createIterator() de la colección de pokemons 
    // y luego utilizamos un bucle while para recorrer la colección utilizando el iterador.

    const iterator = pokemonCollection.createIterator(); //donde se crea un iterador para la colección de pokemons utilizando el método createIterator().

    console.log("Pokemons en la colección:");
    while (iterator.hasNext()) { //donde se utiliza un bucle while para recorrer la colección de pokemons utilizando el iterador. 
                                // El bucle continúa mientras haya más pokemons para recorrer, lo que se verifica con el método hasNext().
        const pokemon = iterator.next(); //donde se obtiene el siguiente pokemon en la colección utilizando el método next() del iterador.
        if (pokemon) { //donde se verifica si el pokemon obtenido no es null antes de intentar acceder a sus propiedades.
            console.log(`\n:- ${pokemon.name},Tipo: (${pokemon.type})`); //donde se imprime el nombre y el tipo del pokemon en la consola.
        }
    }   
    

}
main();