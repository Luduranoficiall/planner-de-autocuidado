# Arquitetura: Planner de Autocuidado

## Decisão central

Eu construí HTML, CSS e JavaScript puros, sem framework, sem fonte externa e sem chamada de rede. O produto precisa abrir rápido, funcionar como arquivo estático e continuar fácil de auditar.

## Camadas

1. `assets/core.js` guarda regras puras. Ele funciona no navegador e no Node, o que permite testar a mesma lógica que a tela usa.
2. `assets/app.js` guarda estado, eventos, renderização e persistência.
3. `index.html` guarda estrutura semântica, rótulos, avisos e preço.
4. `assets/styles.css` guarda responsividade, foco visível e impressão.

## Modelo de dados

Cada registro guarda identificador e estes campos: atividade escolhida por você, área, data planejada, horário, minutos reservados, foi feita, minutos que duraram de verdade, nota livre.

## Limite de produto, por desenho

Este produto é somente um organizador. Eu não prescrevo rotina, exercício, dieta ou tratamento, não faço diagnóstico e não prometo saúde nem bem-estar.

Eu deixei de fora, de propósito, qualquer campo ou cálculo que transformasse este registro em avaliação, prescrição ou promessa. O resumo conta somente registros, itens e minutos anotados pela própria pessoa.

## Segurança

A página declara Content Security Policy restritiva em meta. Todo texto da pessoa passa por escape de HTML antes da renderização. O CSV usa aspas, dobra aspas internas, neutraliza campo iniciado por sinal de fórmula e só baixa depois de um aviso de que é texto puro. Não há `eval`, script externo ou envio de dados. A CSP em meta não substitui cabeçalhos do servidor em uma publicação futura.

## Acessibilidade e responsividade

Eu usei rótulo em cada campo, link para pular ao conteúdo, foco visível, mensagens com `aria-live`, contraste forte e uma coluna no celular.

## Persistência

A chave `luduran.planner-autocuidado.v1` guarda os registros no localStorage, sem criptografia própria. Eu digo isso na página, porque localStorage não é cofre. A leitura inválida volta para estado vazio sem quebrar a página. Não há sincronização entre aparelhos.

## Testes

`tests/test.js` usa apenas o módulo `assert` do Node e prova validação, datas, semana, resumo, escape e CSV. A conferência visual e de teclado continua necessária antes de qualquer publicação.
