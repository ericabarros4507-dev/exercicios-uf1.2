// 1. Pedir e validar o destino com Number.isNaN e switch
const codigoDestino = Number(
  prompt("Escolha o destino:\n1 - Assomada\n2 - Tarrafal\n3 - Pedra Badejo\n4 - Cidade Velha")
);

let destino = "";
let precoBase = 0;
let destinoValido = true;

if (Number.isNaN(codigoDestino)) {
  destinoValido = false;
  alert("Esse destino não existe.");
} else {
  switch (codigoDestino) {
    case 1:
      destino = "Assomada";
      precoBase = 250;
      break;
    case 2:
      destino = "Tarrafal";
      precoBase = 500;
      break;
    case 3:
      destino = "Pedra Badejo";
      precoBase = 200;
      break;
    case 4:
      destino = "Cidade Velha";
      precoBase = 100;
      break;
    default:
      destinoValido = false;
      alert("Esse destino não existe.");
      break;
  }
}

// 2. Pedir idade, hora e bagagem apenas se o destino for válido
if (destinoValido) {
  const idade = Number(prompt("Qual é a idade do passageiro?"));
  const hora = Number(prompt("Qual é a hora da viagem (0 a 23)?"));
  const respostaBagagem = prompt("Leva bagagem grande? (s/n)");

  const bagagemNormalizada = respostaBagagem === null ? "" : respostaBagagem.trim().toLowerCase();

  // Validar com Number.isNaN antes de qualquer conta
  const idadeInvalida = Number.isNaN(idade) || idade < 0 || idade > 120;
  const horaInvalida = Number.isNaN(hora) || hora < 0 || hora > 23;
  const bagagemInvalida = bagagemNormalizada !== "s" && bagagemNormalizada !== "n";

  if (idadeInvalida || horaInvalida || bagagemInvalida) {
    alert("Erro: introduza uma idade válida, uma hora entre 0 e 23 e bagagem com 's' ou 'n'.");
  } else {
    // 3. Calcular tarifa base conforme a idade
    let precoTarifa = precoBase;
    let descricaoTarifa = "Normal";

    if (idade < 5) {
      precoTarifa = 0;
      descricaoTarifa = "Grátis";
    } else if (idade < 12 || idade >= 65) {
      precoTarifa = precoBase / 2;
      descricaoTarifa = "Metade do preço";
    }

    // 4. Bagagem grande (+100 escudos)
    const temBagagemGrande = bagagemNormalizada === "s";
    const custoBagagem = temBagagemGrande ? 100 : 0;

    // 5. Viagem noturna: às 19h ou depois, ou antes das 6h (+50 escudos)
    const isNoturna = hora >= 19 || hora < 6;
    const custoNoturna = isNoturna ? 50 : 0;

    // 6. Total do bilhete
    const total = precoTarifa + custoBagagem + custoNoturna;

    // 7. Resumo com template literals
    const resumo = `Resumo do bilhete:
- Destino: ${destino}
- Hora: ${hora}h
- Tarifa: ${descricaoTarifa} (${precoTarifa} escudos)
- Bagagem grande: ${temBagagemGrande ? "Sim (+100 escudos)" : "Não (0 escudos)"}
- Viagem noturna: ${isNoturna ? "Sim (+50 escudos)" : "Não (0 escudos)"}
- Total: ${total} escudos`;

    console.log(resumo);
    alert(resumo);
  }
}