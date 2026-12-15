// ==========================================================================
// A Biblioteca da Escola
// ==========================================================================

// Os livros da biblioteca (não mudem estes dados)
const livros = [
  {
    titulo: "O Mar de Santo Antão",
    autor: "Lúcia Fortes",
    ano: 1998,
    paginas: 212,
    disponivel: true,
  },
  {
    titulo: "Contos da Ribeira Grande",
    autor: "Lúcia Fortes",
    ano: 2005,
    paginas: 148,
    disponivel: false,
  },
  {
    titulo: "A Morna do Pescador",
    autor: "Manuel Semedo",
    ano: 1987,
    paginas: 96,
    disponivel: true,
  },
  {
    titulo: "Chuva no Fogo",
    autor: "Inês Varela",
    ano: 2012,
    paginas: 310,
    disponivel: true,
  },
  {
    titulo: "O Último Barco para o Maio",
    autor: "Manuel Semedo",
    ano: 1979,
    paginas: 254,
    disponivel: false,
  },
  {
    titulo: "Histórias da Praia",
    autor: "Inês Varela",
    ano: 2020,
    paginas: 180,
    disponivel: true,
  },
];

// Escrevam o vosso código por baixo desta linha

function mostrarLivros() {
  for (const livro of livros) {
    const estado = livro.disponivel ? "disponível" : "emprestado";
    console.log(`${livro.titulo}, de ${livro.autor} (${livro.ano}): ${estado}`);
  }
}

function contarDisponiveis() {
  return livros.filter((livro) => livro.disponivel).length;
}

function totalPaginas() {
  let total = 0;
  for (const livro of livros) {
    total += livro.paginas;
  }
  return total;
}

function procurarLivro(titulo) {
  return livros.find((livro) => livro.titulo === titulo);
}

function emprestar(titulo) {
  const livro = procurarLivro(titulo);
  if (livro === undefined) {
    console.log(`O livro "${titulo}" não existe.`);
    return;
  }
  if (!livro.disponivel) {
    console.log(`"${livro.titulo}" já está emprestado.`);
    return;
  }
  livro.disponivel = false;
  console.log(`Emprestaram "${livro.titulo}".`);
}

function devolver(titulo) {
  const livro = procurarLivro(titulo);
  if (livro === undefined) {
    console.log(`O livro "${titulo}" não existe.`);
    return;
  }
  if (livro.disponivel) {
    console.log(`"${livro.titulo}" já estava na biblioteca.`);
    return;
  }
  livro.disponivel = true;
  console.log(`Devolveram "${livro.titulo}".`);
}

function livrosDe(autor) {
  return livros.filter((livro) => livro.autor === autor);
}

// Passos 6 e 7 dos testes:
const livrosManuel = livrosDe("Manuel Semedo");
console.log(`De Manuel Semedo: ${livrosManuel.map((livro) => livro.titulo).join(", ")}`);

const antesDe2000 = livros.filter((livro) => livro.ano < 2000);
console.log(`Livros de antes de 2000: ${antesDe2000.length}`);