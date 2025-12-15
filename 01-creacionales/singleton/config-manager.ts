
//Este es la clase ConfigManger{} el que va a ser nuestro  singlento

//la idea es que regrese una única clase cunado este sea instanciada 
// en en algun lugar y regrese los mismos valores

// 👉 IMPORTANTE: ojo ver la nppta 

// 📝 NOTA: no se le cpñpcó  el prefijo  export a la clse ConfigMaager(),
//          significa queno lo estoy exportand

class ConfigManager {
    // 📝 NOTA:  la variblr privada config es del tpo Record ,
    // 📝 NOTA: la cual va a tener como Key un srting , y un valor un string y es igual a un objeto vacio {}
    // 📝 NOTA: donde el  Key  es "llave"  del tipo srting :  , y un  "value" es el valor de la llavey es  un string.
    // 📝 NOTA: dicho lo anterior es crear un objetos con "n" cantida de llaves.



    
 private config: Record <string,string> ={};

// 📝 NOTA: Creamos un metor publico par asignar la key y su value
  /**
   * setConfig
key:string, value:string   

*/
  public setConfig(key:string, value:string):void{

    this.config[key] = value;
    
  }

  // 📝 NOTA:  getConfig() regresa un string y no un void que no regesa nada , peor si no exite una llave regreas un null
  
  public getConfig(key:string):string |null{

    // 📝 NOTA:  Retornamos el valoir(value )de la llve (key)
    

    return   this.config[key];
    
  }
  
  // 📝 NOTA: getAllConfig( regresa el registro (Record) de llaves que tiene el objeto config.
  
  public getAllConfig():Record <string,string>{

    // 📝 NOTA:  Retornamos  el objeto que tiene config. pero la hacemos  (...) el objeto 
    // 📝 NOTA: para que no sea manipulado 
    
    

    return { ...this.config};
    
  }
  
}
// 📝 NOTA: Estamos importando la instancia de la clase para ser utilizada en cualquier otra parte

 export const configManager = new ConfigManager(); 


