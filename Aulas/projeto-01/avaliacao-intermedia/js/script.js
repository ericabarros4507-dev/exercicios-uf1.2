// ==========================================================================
// Avaliação Intermédia: Inscrição no Passeio à Cidade Velha
// Nome do formando: ...
// ==========================================================================

// Já está feita: devolve a data de hoje no formato do campo de data
// ("2026-12-01"). As datas neste formato comparam-se como texto:
// "2026-11-30" < "2026-12-01" dá true.
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

// A partir daqui, o código é vosso.
const formulario = document.querySelector("#formulario");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email");
const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data");
const campoAdultos = document.querySelector("#adultos");
const campoCriancas = document.querySelector("#criancas");
const campoEncontro = document.querySelector("#encontro");
const campoTermos = document.querySelector("#termos");
const MAXIMO_CRIANCA_ADULTO = 10;

//==========================Validacao de nome=====================================/

function validarNome(nome) {
  if (nome.trim().length < 3) {
    return "Nome Invalido! Insira um nome e tente novamente.";
  }
  return "";
}
//=============================Validacao do email==================================
function validarEmail(emailInserido) {
  const email = emailInserido.trim().toLowerCase();

  if (email === "") {
    return "";
  }

  const arroba = email.indexOf("@");

  if ((arroba < 1 || arroba === email.length - 1 || email, includes(""))) {
    return "Insira um email valido.E.g.: examplo@exemplo.com";
  }
  return "";
}

//=====================================validacao do numero de telefone==============
function validarTelefone(telefone) {
  if (telefone.trim().length !== 7) {
    return `Telefone Invalido ! O numero de telefone deve conter 7 digitos`;
  }
  return "";
}
//===============================Validacao de data ============================//

function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

function validarData(data) {
  if (data === "") {
    return "";
  }

  if (data < hojeEmTexto()) {
    return `A nao ser que tenhas uma maquina do tempo, 
                escolha uma data apartir do dia de hoje!`;
  }
  return "";
}

//=================================Validacao de criancas e adultos=============================//
function validarNumeroDePessoas() {
  const numeroCriancasInserido = campoCriancas.value;
  const numeroAdultoInserido = campoAdultos.value;

  if (numeroAdultoInserido + numeroCriancasInserido > MAXIMO_CRIANCA_ADULTO) {
    return `O numero maximo de criancas e adultos nao pode  ultrapassar 
            ${MAXIMO_CRIANCA_ADULTO}`;
  }
  return "";
}

//===============================Validacao ponto de encontro=========================
function validarPontoDeEncontro(encontro) {
  if (encontro === "") {
    return "Tens que escolher um pomto de encontro!";
  }
  return "";
}
//===================================Validacao de condicoes========================================================
function validarCondicao(condicao) {
  if (condicao === "") {
    return "Nao podes prosseguir sem aceitar os Termos!";
  }
  return "";
}
function erroDoCampo(campo) {
  switch (campo.id) {
    case "nome":
      return validarNome(campo.value);
    case "email":
      return validarEmail(campo.value);
    case "telefone":
      return validarTelefone(campo.value);
    case "data":
      return validarData(campo.value);
    case "adultos":
      return validarAdultos(campo.value);
    case "criancas":
      return validarCriancas(campo.value);

    case "encontro":
      return validarPontoDeEncontro(campo.value);
    case "aceito":
      return validarAceite(campo.value);

    default:
      return "";
  }
}
function validarAdultos(valorAdultos) {
  const numAdultos = Number(valorAdultos);
  if (
    valorAdultos === "" ||
    isNaN(numAdultos) ||
    !Number.isInteger(numAdultos) ||
    numAdultos < 1 ||
    numAdultos > 10
  ) {
    return "O numero de adultos deve ser um numero inteiro entre 1 e 10.";
  }
  return "";
}

function validarCriancas(valorCriancas, valorAdultos) {
  const numCriancas = Number(valorCriancas);
  const numAdultos = Number(valorAdultos);

  if (
    valorCriancas === "" ||
    isNaN(numCriancas) ||
    !Number.isInteger(numCriancas) ||
    numCriancas < 0 ||
    numCriancas > 10
  ) {
    return " O numero de criancas deve ser um inteiro entre 0 e 10.";
  }

  if (numAdultos + numCriancas > 10) {
    return "O total de adultos e criancas nao pode ultrapassar 10 pessoas.";
  }
}

function validarCampo(campo) {
  const erro = erroDoCampo(campo);
  const paragrafoErro = document.querySelector(`#erro-${campo.id}`);

  paragrafoErro.textContent = erro;

  if (erro === "") {
    campo.removeAttribute("area-invalid");
    return true;
  }

  campo.setAttribute("area-invalid", "true");
  return false;
}

//================================================================================================================
const camposValidos = [
  campoNome,
  campoEmail,
  campoTelefone,
  campoData,
  campoAdultos,
  campoCriancas,
  campoEncontro,
  campoTermos,
];
//========================================================================================================
//* kel parti li ta sirbi pa validason de campo pa contici logo horas qui nu sai di
//  kel campo como por exemplo si nu poi um email
//  invalidocameste ki bai clica na inscrever.//*

//Enquanto que escreve / muda (input) , se tiver erro, revalida para o limpar
// assim que corrigir(imput) horas ki nu sta na screvi, si teni erro djunto ku if
//  ,js ta fika ta analisa cada entrada di informason//



function validarFormulario() {
  let primeiroErrado = null;

  for (const campo of camposValidos) {
    if (!validarCampo(campo)) {
      primeiroErrado = campo;
      break;
    }
  }
  if (primeiroErrado) {
    primeiroErrado.focus();
    return false;
  }
  return true;
}
//===================================================================================================================
function atualizarPreco() {
    const adultos = Number(campoAdultos.value);
    const criancas = Number(campoCriancas.value);
    //
    if(campoCriancas.value==="" || campoAdultos.value==="" || isNaN(adultos) || isNaN(criancas) || !Number.isInteger(adultos) || !Number.isInteger(criancas) || adultos < 1 || criancas < 0 || adultos + criancas > 10){
        elementoTotal.textContent= "-";
        return;
    }
    //calculo : Adultos a 2500$00 e Criancas a 1500$00
    let precoTotal = (adultos * 2500) + (criancas * 1500);
    const totalPessoas = criancas + adultos;

    // Se total de pessoas for 5 ou mais , aplica 10% de desconto (multiplica por 0.9)
    if(totalPessoas >= 5) {
        total = total * 0.9;
    }
    elementoTotal.textContent = Math.round(total);
}

// Ligamos a funcao aos inputs para atualizar sempre que mudarem os numeros
campoAdultos?.addEventListener("input",atualizarPreco);
campoCriancas?.addEventListener("input",atualizarPreco);
//======================================================================
// kel parti li ta sirbi pa conta caracters ki sta na comentario=========
const campoComentarios = document.querySelector("#comentarios");
const paragrafoContador= document.querySelector("#contador");


campoComentarios.addEventListener ("input" , () => {
    const tamanhoAtual = campoComentarios.value.length;
    paragrafoContador.textContent =`${tamanhoAtual}/200 caracteres`;
})


formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!validarFormulario()) {
    return;
  }
  console.log("Formulario enviado com sucesso!");
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!validarFormulario()) {
    return;
  }
  console.log("Formulario enviado com sucesso!");
});


    // Calcula o total final para guardar no objeto
    const adultos = Number(campoAdultos.value);
    const criancas = Number(campoCriancas.value);
    let totalCalculado = (adultos * 2500) + (criancas * 1500);
    if ((adultos + criancas) >= 5) {
        totalCalculado = totalCalculado * 0.9;
    }
    totalCalculado = Math.round(totalCalculado);


    // 1. Cria o objeto com os dados da inscrição
    const novaInscricao = {
        nome: campoNome.value,
        email: campoEmail.value,
        telefone: campoTelefone.value,
        data: campoData.value,
        adultos: adultos,
        criancas: criancas,
        totalPessoas: adultos + criancas,
        encontro: campoEncontro.value,
        comentarios: campoComentarios.value,
        total: totalCalculado
    };


    // Acrescenta ao array de inscrições
    listaInscricoesArray.push(novaInscricao);
    




    // 2. Mostra a lista atualizada
    renderizarInscricoes();


    // 5. Mostra a mensagem de sucesso
    divMensagem.textContent = `Obrigado, ${campoNome.value}! A inscrição foi registada.`;


    // 6. Limpa o formulário e põe o preço e o contador de volta ao estado inicial
    formulario.reset();
    elementoTotal.textContent = "—";
    paragrafoContador.textContent = "0/200 caracteres";


    console.log("Formulario enviado com Sucesso!!!");





