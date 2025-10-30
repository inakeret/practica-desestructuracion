/*Ejercicio 1: Intercambio de valores usando desestructuración

Intercambia los valores de dos variables usando desestructuración.*/

let a = 5;
let b = 10; 
[a,b] = [b,a]
console.log("··················Ejercicio 1··················")
console.log(a,b);

/* Ejercicio 2: Obtener el segundo elemento de un array

Escribe una función que retorne el segundo elemento de un array.*/
/**
 * 
 * @param {Array} array 
 * @returns The second element of the array
 */
const getSegundoElemento = (array) => {
    const[,dos,] = array;
    return dos;
}
console.log("··················Ejercicio 2··················")
console.log([1,2,3,4], getSegundoElemento([1,2,3,4]));

/*Ejercicio 3: Desestructuración de un objeto con valores por defecto

Extrae la propiedad nombre de un objeto. Si no está presente, asigna el valor 'Desconocido'. */

const persona = {edad: 30 };
const { nombre='Desconocido', } = persona;
console.log("··················Ejercicio 3··················")
console.log(nombre)

/*Ejercicio 4: Sumar elementos de un array desestructurado

Crea una función que Desestructura un array con al menos 3 elementos y devuelve la suma de los primeros tres. */
/**
 * 
 * @param {Array<Number>} param0 
 * @returns {number}
 */
function sumarTres([a, b, c,]) {
  return a + b + c;
}
console.log("··················Ejercicio 4··················")
console.log(sumarTres([4, 5, 6, 7])); 

/*Ejercicio 5: Desestructuración con Rest para obtener elementos restantes

Escribe una función que retorne todos los elementos excepto el primero de un array.*/
/**
 * Returns other Array without first element
 * @param {Array} array 
 * @returns {Array}
 */
const sinPrimero = (array) =>{
    const [,...resto] = array;
    return resto
}
console.log("··················Ejercicio 5··················")
console.log(sinPrimero([1, 2, 3, 4])); // [2, 3, 4]

/*Ejercicio 6: Desestructurar un objeto anidado

Extrae las propiedades nombre y pais de la variable persona. */
/**
 * Creamos una definición de tipo
 * @typedef {Object} city
 * @property {String} [ciudad] nombre de la ciudad
 * @property {number} [pais] pais de la ciudad
 */
/**
 * Creamos una definición de tipo
 * @typedef {Object} persona
 * @property {String} [nombre] nombre de la persona
 * @property {number} [edad] edad de la persona
 * @property {object} [ciudad]
 *
 */
/**
 * @type persona
 */
const persona6 = {
  nombre: "Roberto",
  /**
   * @type city
   */
  direccion: {
    ciudad: "Quito",
    pais: "Ecuador",
  },
};
const{name,direccion: {pais}} = persona6
console.log(name,pais);


/*Ejercicio 7: Desestructuración de múltiples objetos

Desestructura dos objetos y combina sus propiedades en uno solo*/
/**
 * @type persona
 */
const persona7 = { nombre: "Ana", edad: 28 };
/**
 * @typedef {Object} details
 * @property {String} [profesion] nombre de la persona
 * @property {String} [pais]
 */
/**
 * @type details
 */
const detalles = { profesion: "Ingeniera", pais: "España" };

const { nombre: nombre1, edad: edad1, profesion, pais: pais1 } = {...persona7,...detalles}
console.log("··················Ejercicio 7··················")
console.log({ nombre1, edad1, profesion, pais1 });

/*Ejercicio 8: Desestructuración en funciones

Desestructura el objeto config en una función llamada conectar para extraer host y port. */
/**
 * @typedef {Object} configuracion
 * @property {String} [host] nombre de la persona
 * @property {number} [port]
 */
/**
 * @type {configuracion}
 */
const config = { host: "localhost", port: 8080 };

/**
 * 
 * @param {Object} obj 
 * @returns String
 */
const conectar = (obj) => {
    const {host, port} = obj
    return `Conectando a ${host} en el puerto ${port}`
}
console.log("··················Ejercicio 8··················")
console.log(conectar(config)); // Conectando a localhost en el puerto 8080

/*Ejercicio 9: Desestructurar un array de objetos

Extrae el nombre del segundo objeto en un array.*/
const personas = [{ nombre: "Juan" }, { nombre: "Pedro" }];
const [,{nombre: nombre9}] = personas
console.log("··················Ejercicio 9··················")
console.log(nombre9); // 'Pedro'

