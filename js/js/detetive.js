// ==========================================================================
// O Detetive de Erros: a Mercearia da Tia Lena
// Este ficheiro tem 6 erros. Corrijam um de cada vez e, ao lado de cada
// correção, escrevam um comentário com a mensagem que a Console mostrava.
// ==========================================================================

const nomeLoja = "Mercearia da Tia Lena";

//================================================================================
//Erro 1: SyntaxError: Unexpected identifier `produto`
//Nao pode haver espaco no nome de uma variavel

let nomeProduto = "Arroz";
//============================================================================
let precoQuilo = 150;
//===========================================================================
//Erro 2: ReferenceError:PrecoQuilo is not defined
//Nao pode haver numero no nome de uma variavel
let doiQquilos = precoQuilo * 2;

console.log(`${nomeLoja}: ${nomeProduto} a ${PrecoQuilo} escudos o quilo.`);
//=========================================================================
/*Erro:A variavel "stock" estava definida como const isto significa
 que ela e uma variavel que nao pode ser mudado,
mas logop na linha seguinte foi atribuido 
um novo valor para o "stock" / por isso mudei ela para"let"

const stock = 40;
stock = stock - 5;
//====================================================================================
console.log(`Ficaram ${stock} sacos de arroz.`);
//====================================================================================
//Erros 4: A quantidade estava definida como string ("3") em vez de numero
/* O valor da variavel quantidade esta entre aspas entao ela vai ser
interpretado com string*/

let quantidade = "3";
//Erro: Para calcularmos o preco total de um produto  atraves da massa (kg ou gr, etc)
//  o correto seria precoQuilo * quantidade */

let total = precoQuilo + quantidade;
console.log(`3 quilos custam ${total} escudos.`);
/*Erro 6:Como o false esta entre aspas, o resultado no console vai ser string e nao boolean*/
let emPromocao = "false";
//=====================================================================================
console.log(typeof emPromocao);