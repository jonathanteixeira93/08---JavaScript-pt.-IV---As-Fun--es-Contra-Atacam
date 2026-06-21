/*
ESTRUTURA DE REPETIÇÃO

FOR ->  1) INICIALIZAÇÃO => Criar uma variavel e colocar um valor inicial para ela
        2) CONDIÇÃO => Enquanto for true, o laço continuará iterando.
            Ele irá verificar antes de cada interação
        3) EXPRESSÃO FINAL => O que irá ocorrer a cada vez que o nosso loop rodar

        for ([INICIALIZAÇÃO]; [CONDIÇÃO]; [EXPRESSÃO FINAL]) {
            Seu codigo aqui
            }

exemplo:
for (let i = 40; i >= 20; i--) {
  console.log(i);
}

*/

// users.length => Tamanho do meu array

const users = ['Jonathan', 'Victoria', 'Levi', 'Asafe', 'Isabel'];
for (let i = 0; i < users.length; i++) {
  console.log(users[i]);
}
