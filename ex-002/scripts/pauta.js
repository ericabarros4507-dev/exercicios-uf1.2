// ==========================================================================
// A Pauta da Turma
// ==========================================================================

// 10+3 * 2 =16
// (10+3) * 2 =26
// 17 % 3=5,6
// 20 % 2=10
//2 ** 4= 16
//"7" + 30= 730
//"7" * 3= 21
//5 > 3 && 2 > 4= false
//5 > 3 || 2 > 4= true
//!(5 > 3)= false
//"5" == 5= true
//"5" === 5=false
//parseInt("12 anos")= 12
//Number("12 anos")= NaN

let respostaNome = prompt("Insira o seu nome: ");
let respostaNota = parseFloat(prompt("Insira a sua nota final: "));


if (isNaN(respostaNota) || respostaNota > 20 || respostaNota < 0) {
    console.log(`A nota tem de ser um número de 0 a 20`);
} else {
    let classificacao = "";
   
    if (respostaNota < 10) {
        classificacao = "Não aprovado";
    } else if (respostaNota < 14) {
        classificacao = "Suficiente";
    } else if (respostaNota < 16) {
        classificacao = "Bom";
    } else if (respostaNota < 18) {
        classificacao = "Muito bom";
    } else {
        classificacao = "Excelente";
    }


    let aprovado = respostaNota >= 10;
    let faltaPara20 = 20 - respostaNota;
    let ehPar = respostaNota % 2 === 0;


    console.log(`Nome: ${respostaNome}`);
    console.log(`Nota: ${respostaNota}`);
    console.log(`Classificação: ${classificacao}`);
    console.log(`Aprovado: ${aprovado}`);
    console.log(`Faltaram ${faltaPara20} valores para os 20.`);
    console.log(`A nota é par? ${ehPar}`);
}


