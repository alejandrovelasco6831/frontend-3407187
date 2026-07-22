//funcion  qwue perimite crear una especie de clase con sus atributos y luegfo instanciar 
function persona(nombre, edad)
{
this.nombre = nombre
this.edad = edad
}
const usuario = new persona ("juan", 30)
console.log (usuario.nombre, usuario.edad)
