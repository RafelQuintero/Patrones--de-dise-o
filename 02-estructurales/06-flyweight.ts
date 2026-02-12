/**
 * ! Patrón Flyweight
 * Es un patrón de diseño estructural que nos permite usar objetos compartidos
 * para soportar eficientemente grandes cantidades de objetos.
 *
 * * Es útil cuando necesitamos una gran cantidad de objetos y queremos reducir
 * * la cantidad de memoria que utilizan.
 *
 * https://refactoring.guru/es/design-patterns/flyweight
 */

import { COLORS } from "../helpers/colors.ts";

//1. Crearemos la interface que nos permita defineir el objeto que queremos comprtir
//que esera la localizacón  de un punto en un mapa.
interface Location {

    //?contiene un método que nos permita mostrar la localización del punto en el mapa.
   //? que nos servirá  de referencia para cada objeto

    display(coordenate: {x: number, y: number}):void;

}

//2.- Crearemos la clase Flyweight que implementa la interface Location,
//  esta clase que llamaremos locationIcon  representará el objeto compartido que vamos a mostrarlo en un lugra de un mapa.

class LocationIcon implements Location {

    private type:string;//El tipo  puede sr un hospital, una escuela un modulo de policía, etc. string;
                    // ya que si cambio un tipo de icono todos los demas tambien cabiarán 
                    // por tener un objeto compartido.
    private iconImage:string; //La imagen del icono que se mostrará en el mapa

    constructor(type: string, iconImage: string) {
        this.type = type;
        this.iconImage = iconImage;
    }
  //3.- Implementamos el método display que nos permitirá mostrar el icono en el mapa
    display(coordenate: {x: number, y: number}): void {
        console.log( 
            `Mostrando el icono de ${this.type} en las coordenadas (${coordenate.x}, ${coordenate.y}) con la imagen %c [${this.iconImage}]`,COLORS.green
            
        );
  }

}
//4.- Crearemos una fábrica de flyweight que nos permitirá gestionar los objetos compartidos,
//  esta clase se encargará de crear y almacenar los objetos compartidos. Es decir
//  la clase LocationIconFactory se encargará de crear y almacenar los objetos compartidos de tipo LocationIcon.


class LocationIconFactory {
    //private icons: { [key: string]: LocationIcon } = {}; //se pude hacer así o con un Record
    private icons: Record<string, LocationIcon> = {};
     //crearemos un método para utilizar la fábrica y obtener el objeto compartido, si el objeto no existe lo creará y lo almacenará en la fábrica.
    getLocationIcon(type: string): LocationIcon {
        if (!this.icons[type]) {
           const iconImage = `Imagen_de_${type.toLocaleLowerCase()}.png`; //Aqui se crea la imagen de ese objeto,
                                                                        // por ejemplo si el tipo es hospital se creará
                                                                        //  una imagen de hospital.

            this.icons[type] = new LocationIcon(type, iconImage);  //ahorainsertamos la nueva imagem en la fábrica "LocationIcon"
                                                                    // para que pueda ser compartida por otros objetos
                                                                    //  que necesiten el mismo tipo de icono.
        }
        return this.icons[type]; //Con esta instruccion el tipo de  objeto que ya exisite. 
    }
}

//5.- creareo  una clase para crear un ubicacion en el mapa,
//  esta clase se encargará de mostrar el icono en el mapa 
// utilizando la fábrica de flyweight para obtener el objeto compartido.

class MapLocation {
    private locationIcon: LocationIcon; //El icono que se mostrará en el mapa
    private coordenate: {x: number, y: number}; //Las coordenadas donde se mostrará el 
    
    constructor(locationIcon: LocationIcon, coordenate: {x: number, y: number}) {
        this.locationIcon = locationIcon;
        this.coordenate = coordenate;
    }

    display(): void {
        this.locationIcon.display(this.coordenate); //Mostramos el icono en el mapa utilizando el método display del objeto compartido.
    }   
}

//7.- utilcemos la fábrica de flyweight para crear y mostrar los iconos en el mapa.
function main() {
    //promero cremos nuestro factory de flyweight
    const locationIconFactory = new LocationIconFactory();

    //Ahora creamos varias ubicaciones en el mapa utilizando la fábrica de flyweight para obtener los objetos compartidos.
    const hospitalLocation1 = new MapLocation(locationIconFactory.getLocationIcon("Hospital"), {x: 10, y: 20});
    const hospitalLocation2 = new MapLocation(locationIconFactory.getLocationIcon("Hospital"), {x: 30, y: 40});
    const schoolLocation1 = new MapLocation(locationIconFactory.getLocationIcon("School"), {x: 50, y: 60});
    const policeStationLocation1 = new MapLocation(locationIconFactory.getLocationIcon("Police Station"), {x: 70, y: 80});

    //Mostramos las ubicaciones en el mapa
    hospitalLocation1.display();
    hospitalLocation2.display();
    schoolLocation1.display();
    policeStationLocation1.display();

     //Mostramos la cantidad de objetos compartidos que se han creado en la fábrica de flyweight
    console.log(`Cantidad de objetos compartidos creados: ${Object.keys(locationIconFactory['icons']).length}`);
    


}


main();