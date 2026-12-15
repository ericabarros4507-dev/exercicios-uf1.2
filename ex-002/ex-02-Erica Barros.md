    Missão 4: O Relatório
Entreguem as respostas:
O resto da divisão: O que dá 17 % 3 e porquê? Como se usa o % para saber se um número é par? Resposta:

O resto da divisãoO que dá 17 % 3 e porquê?Dá 2. O operador % (módulo) devolve o resto de uma divisão inteira. Como $3 \times 5 = 15$, cabem 5 grupos de 3 dentro de 17 e sobram 2 ($17 - 15 = 2$).Como se usa o % para saber se um número é par?Faz-se numero % 2 === 0. Se o resto da divisão por 2 for 0, o número é par; se for 1, é ímpar.


Igualdade: Porque é que "5" == 5 dá true e "5" === 5 dá false? Qual dos dois usamos e porquê? Resposta: 
E e OU: Na hiace, porque é que a regra da metade do preço usa || e não &&? Resposta: 

Igualdade (== vs ===)
Porque é que "5" == 5 dá true e "5" === 5 dá false?

O == (igualdade abstrata) faz coerção de tipos, convertendo a string "5" para o número 5 antes de comparar (5 == 5 → true). Já o === (igualdade estrita) exige que o valor e o tipo de dados sejam iguais — como string é diferente de number, "5" === 5 dá false.

Qual dos dois usamos e porquê?

Usamos === por defeito. Evita conversões automáticas inesperadas e bugs difíceis de detetar (por exemplo, "" == 0 ou "0" == false podem dar true com ==).


if ou switch: Porque é que o destino da hiace fica melhor num switch, e a classificação da pauta num if com else if? Resposta:
Validar: O que acontecia na pauta se não validassem a nota e o utilizador escrevesse dezassete? Resposta:

if ou switch
Porque é que o destino da hiace fica melhor num switch, e a classificação da pauta num if com else if?

Destino da hiace (switch): Avalia uma única variável/expressão contra valores discretos e exatos (nomes ou códigos de rotas/destinos), tornando a leitura mais limpa e direta.

Classificação da pauta (if / else if): Avalia intervalos numéricos e desigualdades (por exemplo, nota menor que 10, entre 10 e 13, etc.), algo para que o if com else if é adequado.


