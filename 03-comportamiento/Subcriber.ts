import { COLORS } from "../helpers/colors.ts";
import { Observer } from "./06-observer.ts";

//todo.- Crearemos una clase de como luce una persona que se acaba de subcribir en la sala de cine
export class Subcriber implements Observer {

  private name: string;

  constructor(name: string) {

    this.name = name;

  }

  notify(playTitle: string): void {
    console.log(` La sala de cine: ${this.name}  tiene  a disponibilidad nuevo palícula:%c ${playTitle} `, COLORS.yellow);


  }
}
