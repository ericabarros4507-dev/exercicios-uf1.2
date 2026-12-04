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

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const data = document.getElementById("data");
const telefone = document.getElementById("telefone");
const adultos = document.getElementById("adultos");
const pontoDEEncontro = document.getElementById("encontro");
const crianças = document.getElementById("crianças");

//Cria fundo de email

