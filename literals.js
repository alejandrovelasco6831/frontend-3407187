function etiqueta(strings, valor) {
    return `${strings[0]}${valor.toUpperCase()}${strings[1]}`;
}

let nombre = "Juan";
let mensaje = etiqueta`Hola, ${nombre}!`;

console.log(mensaje);
