Missão 4: O Relatório
Entreguem as respostas:
for ou while: Na tabuada usaram um for e no mealheiro um while. Porquê? Resposta: 
do...while: Porque é que o do...while é o ciclo certo para perguntar até a resposta ser válida? Resposta: 
O for é ideal quando sabes antecipadamente o número exato de iterações (por exemplo, multiplicar de 1 a 10). Já o while é mais adequado quando a repetição depende de uma condição avaliada dinamicamente cujo número de passos não é fixo à partida — no mealheiro, continuas a poupar/repetir enquanto o objetivo não for atingido ou a condição de paragem se mantiver.

Porque o do...while executa o bloco de código pelo menos uma vez antes de verificar a condição. Ao pedir um valor ao utilizador (prompt), tens sempre de perguntar/ler a entrada primeiro para só depois validar se é válida; se a resposta não servir, a condição faz o ciclo repetir até ser aceite.



return: Qual é a diferença entre a mostrarTabuada, que mostra, e a somarTabuada, que devolve? Quando é que uma função deve devolver em vez de mostrar? Resposta: 
Ciclo infinito: O que acontecia no pedirNumeroPositivo se não tratassem o Cancelar? Porquê? Resposta:

ostrarTabuada (mostra): produz um efeito visual/de saída imediata (por exemplo, escrever na consola ou no DOM/ecrã), mas não entrega um resultado reutilizável ao código que a chamou (retorna implicitamente undefined).

omarTabuada (devolve): calcula e retorna um valor (return) para quem chamou a função, sem ficar presa à forma como esse valor vai ser apresentado.

Podia ocorrer um ciclo infinito (ou comportamento inválido/inesperado) porque, ao clicar em Cancelar num prompt(), a função devolve nullem alguns cenario.


Âmbito: Na função diasParaPoupar há uma variável total. Conseguem usá-la fora da função? Porquê? Resposta: 

Não. Variáveis declaradas com let ou const dentro de uma função têm âmbito de função / bloco (function/block scope): existem apenas durante a execução dessa função e ficam inacessíveis fora dela (tentar usá-las fora gera um ReferenceError). Se precisares do valor cá fora, a função deve devolvê-lo com return.



