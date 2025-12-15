/**
 * ! Singleton:
 * Es un patrón de diseño creacional que garantiza que una clase
 * tenga una única instancia y proporciona un punto de acceso global a ella.
 *
 * * Es útil cuando necesitas controlar el acceso a una única instancia
 * * de una clase, como por ejemplo, en un objeto de base de datos o en un
 * * objeto de configuración.
 *
 * https://refactoring.guru/es/design-patterns/singleton
 */

import { COLORS } from "../helpers/colors.ts";

//?creaos  una clqse llamada DragonBalls
//?.- con esta cles crearemos el patron de diseño Singleton
//?  creando dentro de la clase una instancia privada : del tipo DragollBalls 
//? Y tanbie creando una varible tambienprivds:  del tipo number para llevar la cantidad de esfera recolectadas.
//? Dentro de enstaclase crearemos un gether para poder o
// ?btener la instacia de la clase y sera static para poder acceder e esta fuera de la clase

class DragonBalls {
    private static instance: DragonBalls;
    
    private collectedSpheres: number ;

    private constructor() {

        //?Incializmos lacoleccionde esferas
        this.collectedSpheres = 0;


    }

   public static getInstance(): DragonBalls {
        if (!DragonBalls.instance) {
            DragonBalls.instance = new DragonBalls(); //Podemos crea la instancia ya que estamos dentro de la clase DragonBall()
           //Mostremos por panatalla se fureo creadas la esffreas de dragonBall()

           console.log('%cLas pelotas del Dragon han sido creadas', COLORS.green);

           
            
        }
        return DragonBalls.instance; //regresamos lainstancia qeu se creo, y si ya estaba creados regresamso la que tenmos
    }


    collectSphere(): void {
        if (this.collectedSpheres < 7) {
            this.collectedSpheres++;

            //Presntamos por consloa el total de esfferas recolectadas
            console.log(`Esferas recolectadas. Total de esfras: ${this.collectedSpheres}`);

            //aplico un reurn para que la funcion no se siga ejecuando el método collectSphere()
            return;
            
        }
        console.log('%c¡Todas las esferas han sido recolectadas!  Invoca Shenlong', COLORS.green);
    }

    //Creamo un metodo de invocar al dragon Shenlong cuando hallas completado loa 7 esferas.
    summonShenlong(): void {
        if (this.isComplete()) {
            console.log('%c¡Shenlong ha sido invocado! ¡Tus deseos serán concedidos!', COLORS.green);
            this.collectedSpheres = 0; // Reiniciar las esferas después de invocar a Shenlong
            return; //es para que no continue la function (summonShenlong() )
        } else {
            console.log('%c¡Necesitas recolectar todas las esferas antes de invocar a Shenlong!', COLORS.red);

            this.getCollectedSpheres();
            return;
        }
    }

    getCollectedSpheres(): number {
        return this.collectedSpheres;
    }

    isComplete(): boolean {
        return this.collectedSpheres === 7;
    }
}
  function main(){
  //Instanciemoes la DragonBalls  por medio del metetodo getInstance() ya que es static y public
  //
const dragonBalls = DragonBalls.getInstance();
dragonBalls.collectSphere(); //coleccionamos la primera esfers
dragonBalls.collectSphere();//coleccionamos la sefunda esfers
dragonBalls.collectSphere();//coleccionamos la tercera esfers
dragonBalls.summonShenlong(); // Invocamos a Shenlong para saber sil as esfeas esatn coplta

const vegetadragonBalls = DragonBalls.getInstance();
vegetadragonBalls.collectSphere();//coleccionamos la quinta esfers
vegetadragonBalls.collectSphere();//coleccionamos la sesta esfers
vegetadragonBalls.collectSphere();//coleccionamos la sesta esfers
vegetadragonBalls.summonShenlong();



vegetadragonBalls.collectSphere();//coleccionamos la cuarta esfers
dragonBalls.summonShenlong();


// 
  };

  main();