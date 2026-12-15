// ==========================================================================
// A Tabuada
// ==========================================================================

function pedirNumeroDeUmADez(){
    let numero;
    let valido;

    do{
        const entrada = prompt("Que tabuada querem ver?(1 a 10 )");


        if(entrada === null){
            return 0;
        }

        const textoLimpo = entrada.trim();
    numero = textoLimpo === "" ? NaN : Number(textoLimpo);

        valido = Number.isInteger(numero) && numero >= 1 && numero <= 10;

        if(!valido){
            console.log("Introduza um numero valido e inteiro(1 a 10)");
        }


    } while(!valido);
    return numero;
}
pedirNumeroDeUmADez();

function mostrarTabuada(numero) {
    for(i=1; i<=10 ; i++){
        console.log(`${numero} ${i} = ${numero * i}`)
    }
}

mostrarTabuada(7);

function somarTabuada(numero) {
    let soma = 0;

    for(i=0; i<=10; i++) {
        soma += numero *i;
    }

   return soma; 
}

console.log(somarTabuada(7));

function  mostrarResultadosPares(numero) {
     for(i=0; i<=10; i++){
        const resultado = numero * i;

        if(resultado % 2 !== 0) {
            continue;

        }console.log( resultado);
     }
}

mosteResultadosPares(7);

const numeroEscolhido = pedirNumeroDeUmaDez();

if(numeroEscolhido !==0){
    mostrarTabuada(numeroEscolhido);


    const soma = somarTabuada(numeroEscolhido);
    console.log(`A soma da Tabuada do ${numeroEscolhido} e ${soma}`);

    mostrarResultadosPares(numeroEscolhido);
}





 