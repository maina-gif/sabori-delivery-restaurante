# Requisitos do Sabori

## Objetivo

Permitir que uma pessoa faça um pedido de delivery usando uma interface autoral de restaurante, com login demonstrativo, cardápio, carrinho, pagamento simulado e acompanhamento do pedido.

## Requisitos funcionais

- RF01 — Exibir uma tela de login com e-mail e senha.
- RF02 — Validar a credencial demonstrativa `cliente@sabori.com` / `sabori123`.
- RF03 — Exibir “Usuário ou senha inválidos.” quando o login falhar.
- RF04 — Exibir o cardápio por categorias e busca.
- RF05 — Permitir adicionar, remover e alterar a quantidade de produtos.
- RF06 — Calcular subtotal, taxa de entrega e total em tempo real.
- RF07 — Cobrar R$ 8,00 quando o subtotal for menor que R$ 50,00.
- RF08 — Aplicar frete grátis quando o subtotal for igual ou maior que R$ 50,00.
- RF09 — Permitir pagamento por PIX, cartão ou dinheiro.
- RF10 — Simular pagamento recusado e exibir “Pagamento não autorizado.”.
- RF11 — Gerar número de pedido após aprovação.
- RF12 — Registrar a comanda em memória e exibir confirmação.
- RF13 — Enviar o pedido para a cozinha e exibir atualização de status.
- RF14 — Exibir “Pedido realizado com sucesso.” após aprovação.
- RF15 — Permitir avançar a simulação de status até “A caminho”.

## Requisitos não funcionais

- RNF01 — Interface responsiva para desktop e telas estreitas.
- RNF02 — Linguagem e mensagens em português do Brasil.
- RNF03 — Navegação acessível por teclado, com rótulos e estados textuais.
- RNF04 — Regras de negócio isoladas em funções puras e cobertas por testes.
- RNF05 — Bundle estático gerado por Vite e servido pelo runtime padrão.
- RNF06 — Não depender de serviços externos para o fluxo demonstrativo principal.
- RNF07 — Não alterar ou reutilizar o projeto anterior Estaciona Fácil/Park-easy.

## Critérios de aceite

O fluxo principal passa quando o usuário acessa a aplicação, entra com a conta demonstrativa, adiciona produtos, observa o frete correto, escolhe uma forma de pagamento, aprova o checkout e vê o número da comanda com o status “Na cozinha”. O fluxo alternativo passa quando a opção de recusa é ativada e a mensagem “Pagamento não autorizado.” aparece sem apagar o carrinho.
