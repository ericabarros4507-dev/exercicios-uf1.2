Missão 4: O Relatório
Entreguem as respostas:
Índices: Porque é que o último elemento de um array é ilhas[ilhas.length - 1] e não ilhas[ilhas.length]? O que dá ilhas[ilhas.length]? Resposta: 

Porque os índices de um array começam em 0 e não em 1. Por isso, o último elemento fica na posição length - 1. Se escrevermos ilhas[ilhas.length], o resultado será undefined, porque essa posição não existe no array.

Array ou objeto: Na biblioteca, porque é que cada livro é um objeto e o conjunto dos livros é um array? Deem um exemplo vosso de uma coisa que guardariam num objeto e de outra que guardariam num array. Resposta: 

Cada livro é um objeto porque tem várias características, como título, autor e ano de publicação. O conjunto dos livros é um array porque queremos guardar vários livros numa única lista.

find e filter: Qual é a diferença entre o que devolve o find e o que devolve o filter? O que devolve o find quando não encontra nada, e porque é que a emprestar tem de verificar isso? Resposta: 


O método find devolve apenas o primeiro elemento que corresponde à condição. O método filter devolve um array com todos os elementos que correspondem à condição.

Quando o find não encontra nada, devolve undefined. Por isso, a função emprestar tem de verificar se o livro existe antes de tentar alterá-lo, para evitar erros no programa.


Ciclo ou método: Na mostrarConvidados usaram um for com índice. Porque não um for...of? E na contarDisponiveis, que outra forma havia de contar, com um método do array? Resposta: 

Usámos um ciclo for com índice porque permite aceder à posição de cada convidado no array. Também poderíamos usar for...of, mas este não dá diretamente o índice dos elementos. Na função contarDisponiveis, poderíamos utilizar o método filter() para selecionar os elementos disponíveis e depois usar length para contar quantos são.


const: O array convidados foi criado com const, e mesmo assim o push e o splice mudaram-no. Porquê? O que acontecia se escrevessem convidados = [];? Resposta: 

Porque const impede que a variável receba uma nova referência, mas não impede que o conteúdo do array seja alterado. Por isso, podemos usar push() para adicionar elementos e splice() para remover ou alterar elementos. Se escrevêssemos convidados = [];, aconteceria um erro, porque estaríamos a tentar atribuir um novo array a uma variável declarada com const.


