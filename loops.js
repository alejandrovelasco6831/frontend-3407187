let numeros = [1, 2, 3, 4];
let resultrado = `
numeros:
${numeros.map(n => `numero: ${n}`).join("\n")}
`;
console.log(resultrado);