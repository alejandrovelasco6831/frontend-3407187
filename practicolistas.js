let productos = ["laptop" , "mouse", "teclado"];

let lista = `
<ul>
${productos.map(p => `<li>${p}</li>`).join("")}
</ul>
`;

console.log(lista);
