const ventas = require("./datos");

console.log("--------------------");
console.log("Cantidad de registros\n",ventas.length)
console.log("--------------------");
console.log("Primer registro\n",ventas[0]);
console.log("--------------------");
const ultimo = ventas[ventas.length-1];
console.log("Ultimo registro\n", ultimo);
console.log("--------------------");
console.log("Posición 4:\n", ventas[3].producto);
console.log("--------------------");
console.log("Tabla completa\n");
console.table(ventas);
