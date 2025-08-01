//Importamos el modulo
const readline = require('readline');

//Creamos una interfas
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout

});

//Realiza pregunta al usario 
rl.question("Ingrese la cantidad en kilómetros: ", (km) => {
  const kilometros = parseFloat(km);
  const millas = kilometros * 0.621371;
  
  console.log(`${kilometros} km equivalen a ${millas.toFixed(2)} millas`);
  rl.close();
});