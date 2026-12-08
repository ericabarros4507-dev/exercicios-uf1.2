/*
variaveis:
    -let
    -const

*/ 
let nome= "Erica";// string
let idade= 20;// number
let estaPresent= true; // boolean (true ou false)
let altura= 1.62; // number (float)

let nota; // undefined
let media= null; // valor intencional de vazio


const morada= "achadinha";

nome="Erica";
idade=20;
//morada="street";// nao e possivel alterar uma const

console.log("Meu nome e:" +nome,"minha idade:" + idade);
console.log("minha morada e:" + morada)
console.log(typeof nome); // tipo de dados da variavel nome

let nomCafe = "Capuccino"
let preco = 250;
let quantidade;
let resposta= prompt("Quantos capuccinos deseja pedir?");
quantidade= parseInt(resposta);


let total = 0;


total= preco * quantidade;
console.log(nome+ "pediu" +quantidade+""+nomCafe);
console.log("O total a pagar e de" + total+"escudos");

//====================================================
//Aula 2- Operadores e Estruturas de Controlo 
// A caixa do Café Morabeza
//===================================================
const aluno ="Erica"

console.log(`O nome do aluno e:${aluno}`); // o nome do aluno e:erica
const precoCafe= 40.5;
const precoCapuccino=50;


console.log(`A soma dos dois: ${precoCafe+precoCapuccino}`);//A soma dos dois:90.5
console.log(`Sutraindo: ${precoCapuccino-precoCafe}`); //Subtraindo:9.5
console.log(`O preco de tres cafes e:${precoCafe*3}`); // O preco de tres cafes
console.log(`black friday preco do cafe pela metade:${precoCafe/2}`);//black friday preco do cafe pela metade:20.25

console.log(`Resto de divisao:${precoCafe % 2}`);
console.log(`Exponencial:${precoCafe **2}`);

let caixa = 0;
let poteGorjeta = 0;

// vendi um cafe
caixa +=  precoCafe; // caixa= caixa +precoCafe
poteGorjeta += precoCafe * 0.1; // poteGorjeta = poteGorjeta + precoCafe * 0.1

// vendi um capuccino
caixa += precoCapuccino; // caixa = caixa + precoCapuccino
poteGorjeta += precoCapuccino * 0.1 // poteGorjeta = poteGorjeta + precoCapuccino * 0.1

// vendi um cafe com desconto de 10%
caixa += precoCafe; // caixa = caixa + precoCafe
caixa -= precoCafe * 0.1 // caixa = caixa - precoCafe * 0.1

poteGorjeta /= 2;
console.log(`o valor atual da caixa e:${caixa}`);

let numCliente =0;

//++ incrementa (adiciona) mais 1 sobre o valor atual
//--decrementa (subtrai) mais 1 do valor atual

// entrou um cliente novo
numCliente++; // adiciona mais 1 sobre o numero de cliente // era 0 e ficou 1
// entrou mais um cliente 
numCliente++; // adiciona mais 1 sobre o numero de cliente // era 1 e ficaram 2

// saiu um cliente 
numCliente--; // subtrai 1 do numero de clientes // eram 2 e ficou 1

console.log (`o numero atual de clientes e: ${numCliente}`);

//verificar se o preco de cafe e maior do que o preco do capuccino
console.log(precoCafe> precoCapuccino); // false
console.log(precoCapuccino> precoCafe);//true

// verifica se o valor do caixa  atual e maior do que 100, se for dou um bonus de 10% de gorjeta 

console.log(caixa> 100); // true

// calculo de troco
let valorPago = 200;
console.log(valorPago> precoCafe); // true

console.log (`o troco e de: ${valorPago- precoCafe}`);

// calculo de troco na venda de um capuccino
let valorPago2= 50;
console.log (valorPago===precoCapuccino) // true
console.log(`o troco e de: ${valorPago2-precoCapuccino}`);

//OPERADORES LOGICOS

const age = 17;
const genero = "m";
console.log(10 > 5 && 10 > 14);// true && false => false
console.log(age >= 18 && genero === "f"); // true && true => true

const temCartaoFidelidade = true;
const temCuponDesconto = false;

console.log(temCartaoFidelidade || temCuponDesconto); // true || false => true
console.log(! temCartaoFidelidade); // !true => false

// ESTRUTURAS DE CONTROLO

//DECISORES

/*
if-> Se
else -> Senao
    else if-> Senao Se
switch-> Escolha ou casos


Se(condicao for verdadeira) entao{
// faça isto
} senao entao {
 // faça aquilo
 } senao se ( outra condicao for verdadeira) entao {
  // faça isto
  }
se idade for maior do que 18 
// pode entrar no churasco
senao se estiver acompanhado de um responsavel entao
// pode entrar no churasco
senao 
// nao pode entrar no churasco

*/

if (age >= 18) {
    console.log("e maior de idade");
} else {
    console.log ("nao e maior de idade")
}

if (age >=18 && genero =="m") {
    console.log ("el eh grande e matxo");
} else if (age >= 18 && genero === "f") {
    console.log ("el eh grande e femia");
}else {
    console.log ("");
}
const nacionalidade = "cv";
switch (nacionalidade) {
    case "cv":
    console.log ("kualeh nha mano");
    break;
    case "pt":
        console.log("Como estas!");
        break;
        case"gui":
        console.log("eh cuman de corpo");
        break;
        case"sen":
        console.log("na nga def");
        break;
        default:
            console.log("agh kz mo stau");


}

//ciclos

//for -> usamos quando soubermos exatamente quantas vezes queremos que o //ciclo  rode
for (let i =1; i <= 5; i++) {
    console.log (`cliente numero ${i}`)
}

let precoTemp = 90;
for (let quantidade = 1; quantidade <=5; quantidade++) {
    console.log (`${quantidade} cafes custam : ${precoTemp * quantidade}`);

}
// contador que conta de 10 a 0

for (let i = 10; i <= 0; i--) {
    console.log(`tempo restante: ${i}`);
}

// while-> quando nao sabemos exatamente quantas vezes queremos que o // ciclo rode
const precoMoinho = 5000;
const poupancaDiaria = 100;
let totalPoupado = 0;
let dia= 1;

while (totalPoupado <= precoMoinho) {
    totalPoupado += poupancaDiaria;
    dia++;

if (dia >= 40) {
    break;
    }

}
    // Funções

    function saudar () {
        console.log ("ola, bem-vindo ao cafe Morabeza");
    }

    saudar(); // chamar a funcao e executar o codigo

    let nomeCliente;

    function receberNomeDoCliente (nome) {
        nomeCliente = nome;


    }

    function saudarNovoCliente () {
        console.log (`ola ${nomeCliente}, bem-vindo ao cafe Morabeza`)
    }

    receberNomeDoCliente("Erica");
   saudarNovoCliente();

   function calcularDesconto (quantidade , temCartao)  {
    let desconto = 0;

    if (quantidade >= 10){
        desconto = 15
    } else if (quantidade >= 5) {
        desconto = 10

    }

    if (temCartao) {
        desconto += 5;
    }

    return desconto;
 
   }

   const valorDesconto = calcularDesconto (15, false); // variavel valorDeDesconto
    // recebe  o valor de retorno da funcao (ex: 15)

    console.log(`Desconto calculado: ${valorDesconto}`);

    function aplicarDesconto (subtotal , desconto) {
        let valorFinal;

        valorFinal = subtotal - (subtotal* desconto) / 100;

        return valorFinal;
    }
    let totalApagar = aplicarDesconto(150, valorDesconto);

    console.log (`O valor final a pagar e de: ${totalApagar} ECV`);

    function nomeDaFuncao(paramentro) {
        // corpo da funcao
        // retorno da funcao
    }
      const nomeDaArrowFuncao =(paramentro) => {
          // corpo da funcao
        // retorno da funcao
      };
      nomeDaFuncao("parametro");
      
      //Arrays
const produtos = ["Cafe", "Capuccino", "Mocha", "Ice Tea", "Sopa"];
console.log(produtos);
console.log(produtos[2]);
produtos[4] = "Sanduiche";//substitui o item na posicao 4
produtos.push("Bolo");//adiciona mais um item no final do array
produtos.pop();//remove o ultimo elemento do array
//arrays de alunos
const alunos = [
    {
        nome: "Erica",
        idade: 20,
        morada: "Achadinha",
    },
    {
        nome: "Yarine",
        idade: 27,
        morada: "tolouse",
    },
    {
        nome: "Taissa",
        idade: 20,
        morada: "Vila Nova",
    },
];
//adiciona mais um aluno no final do array
alunos.push({
    nome: "Gercine",
    idade: 21,
    morada: "Txada Grabe Tras",
});
//=============================================
//substitui o item (morada) na posicao 1
alunos[1].morada = "Tolouse";
console.log(alunos);
//==============================================
//nka sabi pake ki ta sirbi
for (let i = 0; i < alunos.length; i++){
    console.log(alunos[i]);
}

 const estado = document.querySelector("#estado");
 const selo=document.querySelector ("#selo");
 const hora=new Date().getHours(); 

 const aberto= hora>= 7 && hora< 20; 

 if(aberto) {
    estado .textContent=`Estamos Aberto: Sao ${hora} e fechamos as 20 horas`;
    estado.classList.add("aberto");
    selo.src = "./images/aberto.svg";
    selo.alt ="selo aberto";

}else{
    estado.textContent=`Estamos Fechado:sao ${hora} e abrimos as 7 horas`;
    estado.classList.add ("fechado");
    selo.src = "./images/fechado.svg";
    selo.alt = "selo fechado";
}
selo.hidden = false;
  
const menu = document.querySelector("#lista-menu");
const itemMenu = document.createElement("li");
itemMenu.textContent="Cafe Expresso";
0
 menu.appendChild(itemMenu);

const itemMenu2=document.createElement("li");
        
itemMenu.textContent="Capuccino";
menu.appendChild(itemMenu2)


const itemMenu3=document.createElement("li");
itemMenu.textContent="Mocha";
menu.appendChild(itemMenu3);

 
const button = document.querySelector("#abrir-loja");

button.addEventListener("click",() =>{
    console.log("Loja aberto");
});


