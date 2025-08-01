//Importamos el modulo
const readline = require('readline');

//Creamos una interfas
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout

});

//Realiza pregunta al usario 
rl.question("Ingrese la primera nota ", (Nota1Imput)=>{
    rl.question("ingrese la segunda nota ", (Nota2Imput)=>{
        rl.question("ingrese la tercera nota ", (Nota3Imput)=>{
         let Nota1= parseFloat(Nota1Imput);
         let Nota2= parseFloat(Nota2Imput);
         let Nota3= parseFloat(Nota3Imput);
        const Total = (Nota1 + Nota2 + Nota3) / 3;
        console.log(`El total de notas es : ${Total}` );
        rl.close();
     })
    })
   })