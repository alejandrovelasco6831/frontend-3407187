let usuario = { 
    nombre:"Ana",
    edad: 25,
    pais:"colombia"
};

let html = `
<div classs="usuario">
    <h2>${usuario.nombre}</h2>
    <p>Edad: ${usuario.edad}</p>
    <p>Pais: ${usuario.pais}</p>
</div>
`;

console.log(html);