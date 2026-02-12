/**
 * ! Patrón Flyweight
 * Es un patrón de diseño estructural que nos permite usar objetos compartidos
 * para soportar eficientemente grandes cantidades de objetos.
 *
 * * Es útil cuando necesitamos una gran cantidad de objetos y queremos reducir
 * * la cantidad de memoria que utilizan.
 */

import { COLORS } from '../helpers/colors.ts';

// 1. Clase que representa el tipo de bala - BulletType (Flyweight)
class BulletType {
  private name: string;  //es el nombre de la bala (Buller).
  private damage: number;  //es un nureo que especifica que tipoo de daño hace la bala
  private color: string;  //es el color que tiene la bala.

  constructor(name: string, damage: number, color: string) {
    this.name = name;  //hacemos referenca¿ia al nombre y se e asigna el nombre que viene en el argumento del constructor..
    this.damage = damage; //iden que el daño que se asigna al damage que viene en el argumento del constructor.
    this.color = color; //iden que el color que se asigna al color que viene en el argumento del constructor..
  }
  // Métodos para obtener la información del tipo de bala.
  getName(): string {
    return this.name;
  }
 //métodos para obtener la información del tipo de bala, como el daño.
  getDamage(): number {
    return this.damage;
  }

  //Métodos para obtener la información del tipo de bala, como el color.

  getColor(): string {
    return this.color;
  }
}

// 2. Fábrica de Flyweights - BulletTypeFactory
class BulletTypeFactory {
  private bulletTypes: Record<string, BulletType> = {};

  
  // TODO: Implementar un método para obtener un tipo de bala
  getBulletType(name: string, damage: number, color: string): BulletType {

    // TODO: El key, debería de ser un identificador único para cada tipo de bala
    // name-damage-color
   
    //creamos na variable donde  la llamaremos  bulletkey; donde de especifica el name, damege y el color de la bala.
    const bulletkey = `${name}-${damage}-${color}`;

    
    // Si no existe ese tipo de bala, crearlo y guardarlo en la lista de tipos de bala
    if (!this.bulletTypes[bulletkey]) {
      console.log(`%c Creando nuevo tipo de bala: ${bulletkey}`,COLORS.red);
      this.bulletTypes[bulletkey] = new BulletType(name, damage, color);
    }
    // Si existe el tipo de bala, devolverlo
    return this.bulletTypes[bulletkey];
  }



  }



// 3. Clase que representa una Bala - Bullet
class Bullet {
  private x: number;
  private y: number;
  private direction: number;
  private bulletType: BulletType;

  constructor(x: number, y: number, direction: number, bulletType: BulletType) {
    this.x = x;
    this.y = y;
    this.direction = direction;
    this.bulletType = bulletType;
  }
 //metodo par mostrar la información de la bala, como el tipo de bala, las coordenadas, la dirección, el daño y el color..

  display(): void {
    const text = `
      Bala del tipo: %c"${this.bulletType.getName()}" 
      %cCoords: (${this.x}, ${this.y})
      Dirección ${this.direction}
      Daño: ${this.bulletType.getDamage()} 
      Color: ${this.bulletType.getColor()}
    `;

    console.log(text, COLORS.green, COLORS.white);
  }
}

// 4. Sistema de Disparos - ShootingSystem

class ShootingSystem {
  private bullets: Bullet[] = [];
  private factory: BulletTypeFactory;

  constructor(factory: BulletTypeFactory) {
    this.factory = factory;
  }

  shoot(
    x: number,
    y: number,
    direction: number,
    type: string,
    damage: number,
    color: string
  ): void {
    const bulletType = this.factory.getBulletType(type, damage, color);
    const bullet = new Bullet(x, y, direction, bulletType);
    this.bullets.push(bullet);
    bullet.display();
  }

  getBulletCount(): number {
    return this.bullets.length;
  }
}

// 5. Código Cliente para probar el Flyweight

function main() {
  const factory = new BulletTypeFactory();
  const shootingSystem = new ShootingSystem(factory);

  // Disparar varias balas de diferentes tipos
  shootingSystem.shoot(10, 20, 0, 'Pistola', 10, 'Gris');
  shootingSystem.shoot(15, 25, 90, 'Escopeta', 20, 'Rojo');
  shootingSystem.shoot(20, 30, 180, 'Rifle', 15, 'Verde');
  shootingSystem.shoot(10, 20, 45, 'Pistola', 10, 'Gris');
  shootingSystem.shoot(25, 35, 270, 'Escopeta', 20, 'Rojo');

  console.log(
    `Total de balas disparadas: %c${shootingSystem.getBulletCount()}\n`,
    COLORS.yellow
  );
}

main();
