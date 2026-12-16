# Sabori — Delivery de Restaurante

Interface web acadêmica e autoral para o Exercício 5 de Sistemas do Dia a Dia. O Sabori transforma o fluxo de delivery em uma comanda viva: o cliente escolhe itens, acompanha o cálculo do frete, testa formas de pagamento e vê o pedido chegar à cozinha.

## Rodar localmente

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

Para executar os testes de regras:

```bash
npm test
```

## Credenciais demonstrativas

- E-mail: `cliente@sabori.com`
- Senha: `sabori123`

## Roteiro de validação

1. Tente entrar com uma senha incorreta e confirme a mensagem “Usuário ou senha inválidos.”.
2. Use a conta demonstrativa para abrir o cardápio.
3. Adicione um item com subtotal abaixo de R$ 50,00 e confirme a taxa de R$ 8,00.
4. Adicione itens até atingir R$ 50,00 e confirme a troca para frete grátis.
5. Abra o checkout e percorra PIX, cartão e dinheiro.
6. Ative “Simular recusa” e confirme “Pagamento não autorizado.” sem perder o carrinho.
7. Desative a recusa, finalize o pedido e confirme o número gerado, a mensagem de sucesso e o status “Na cozinha”.
8. Use “Avançar status” para simular o pedido a caminho.

## Documento acadêmico

O mini documento do exercício está em [`docs/exercicio-5.md`](docs/exercicio-5.md). Ele reúne objetivo, fluxo, regras de negócio, requisitos funcionais, requisitos não funcionais, diagrama de objetos e cardinalidades.

## Estrutura

- `src/main.js`: interface, eventos e fluxo da comanda.
- `src/domain.js`: cardápio e regras puras do domínio.
- `src/styles.css`: identidade visual responsiva.
- `tests/domain.test.mjs`: testes automatizados.
- `public/manus-routes.json`: manifesto de rotas do runtime.
