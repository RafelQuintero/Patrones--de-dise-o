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

// Clase que representa un Pokémon
class Pokemon {
  name: string;
  type: string;

  constructor(name: string, type: string) {
    this.name = name;
    this.type = type;
  }
}

// Clase que representa la colección de Pokemons
class PokemonCollection {
  private pokemons: Pokemon[] = [];

  addPokemon(pokemon: Pokemon): void {
    this.pokemons.push(pokemon);
  }

  //TODO: Implementación del iterador usando una función generadora
  //?Crearems nuetro propio iterador usando una funciónalidades propias de javascrips, generadora,
  // ? para recorrer la colección de Pokemon
  //?Las funcion generadors crean uniterdaor personalizado que puede ser utilizado para recorrer la colección de Pokemons

    *getPokemons(): IterableIterator<Pokemon> {
      // La función generadora se define con el asterisco (*) y devuelve un iterador personalizado.
      //recorremos la estructura interna de la colección de Pokemons
      // y yield cada Pokemon uno por uno, utiizando un for...of dobde of barre pokemon poe  pokemon
      // para iterar sobre el arreglo de pokemons y yield cada pokemon individualmente
      for (const pokemon of this.pokemons) {
        yield pokemon;
      }
    }

    //*veamos como lo utilizamos la funcion generadora *getPokemos() en el codigo cliente
    // * para recorrer la coleccion de pokemons usando un for...of
    
  // Implementación del iterador usando un método con Symbol.iterator
  // para hacer que la colección sea iterable
  // yield* delega la responsabilidad de la iteración a la colección de Pokemons
  // TODO: *[Symbol.iterator]()

    *[Symbol.iterator](): IterableIterator<Pokemon> {
      yield* this.pokemons;
    }
}

// Código Cliente para probar el iterador con función generadora

function main(): void {
  const pokedex = new PokemonCollection();

  // Agregar Pokemones a la colección
  pokedex.addPokemon(new Pokemon('Pikachu', 'Eléctrico'));
  pokedex.addPokemon(new Pokemon('Charmander', 'Fuego'));
  pokedex.addPokemon(new Pokemon('Squirtle', 'Agua'));
  pokedex.addPokemon(new Pokemon('Bulbasaur', 'Planta'));

  // Recorremos la colección usando for...of, gracias a la función generadora
  console.log('Recorriendo la colección de Pokemons:');
  //? con el codigo de bajo probamos el iterador con el método getPokemons() que es una función generadora.
  //*comntamos el codigo de abajo lines 75 hasta el 75 y descomentemos las lineas 80 hasta el 83 para probar el iterador
   
  for (const pokemon of pokedex.getPokemons()) {
    console.log(`Pokémon: ${pokemon.name}, Tipo: ${pokemon.type}`);
  }

  console.log('\n Motrtrondo el otro iteradod: *[Symbol.iterator]() \n');
  
   //*comntamos el codigo de abajo lines 72 hasta el 74 y descomentemos las lineas 68 hasta el 70 para probar el iterador
   // * con la función generadora
  for (const pokemon of pokedex) {
    console.log(`Pokémon: ${pokemon.name}, Tipo: ${pokemon.type}`);
  }
}

main();
