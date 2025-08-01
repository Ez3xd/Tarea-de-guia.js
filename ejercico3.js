//Importamos el modulo
const readline = require('readline');

//Creamos una interfas
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout

});

//Realiza pregunta al usario 
rl.question("Ingrese el precio unitario del producto: ", (precio) => {
  rl.question("Ingrese la cantidad de productos comprados: ", (cantidad) => {
    const precioUnitario = parseFloat(precio);
    const cantidadProductos = parseInt(cantidad);
    const total = precioUnitario * cantidadProductos;

    console.log(`El costo total de la compra es: $${total.toFixed(2)}`);
    rl.close();
  });
});