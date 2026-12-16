# Exercício 5 — Sistema de Delivery de Restaurante

## Objetivo

O Sabori permite que um cliente faça um pedido de delivery de forma guiada. O sistema cobre login demonstrativo, consulta ao cardápio, montagem do carrinho, cálculo do frete, pagamento simulado, registro e acompanhamento da comanda.

A implementação usa um frontend estático para demonstrar o comportamento da história de usuário. Os dados ficam em memória durante a sessão.

## Fluxo principal

1. O cliente informa e-mail e senha.
2. O sistema valida a credencial demonstrativa.
3. Com o login aprovado, o cliente visualiza o cardápio.
4. O cliente adiciona produtos e ajusta suas quantidades.
5. O sistema calcula subtotal, entrega e total.
6. O cliente escolhe PIX, cartão ou dinheiro.
7. O sistema aprova ou recusa a simulação de pagamento.
8. Com o pagamento aprovado, o sistema gera o número do pedido.
9. O pedido é registrado e enviado para a cozinha.
10. O sistema atualiza o status e exibe a mensagem de sucesso.

## Credenciais demonstrativas

- **E-mail:** `cliente@sabori.com`
- **Senha:** `sabori123`

Quando os dados estão incorretos, a aplicação mostra: **“Usuário ou senha inválidos.”**

## Regras de negócio

| Código | Regra |
| --- | --- |
| RN01 | O login só é aprovado com a credencial demonstrativa cadastrada. |
| RN02 | Pedido sem produto não pode avançar para o checkout. |
| RN03 | Subtotal inferior a R$ 50,00 recebe taxa de entrega de R$ 8,00. |
| RN04 | Subtotal igual ou superior a R$ 50,00 recebe frete grátis. |
| RN05 | As formas de pagamento disponíveis são PIX, cartão e dinheiro. |
| RN06 | Pagamento recusado exibe “Pagamento não autorizado.” e preserva o carrinho. |
| RN07 | Pagamento aprovado gera um número de pedido único na sessão. |
| RN08 | Pedido aprovado é registrado e enviado para a cozinha. |
| RN09 | A confirmação exibe “Pedido realizado com sucesso.”. |

## Requisitos funcionais

- **RF01:** realizar login com e-mail e senha.
- **RF02:** validar credenciais e informar erro de autenticação.
- **RF03:** consultar cardápio por categoria e busca.
- **RF04:** selecionar produtos e quantidades.
- **RF05:** calcular subtotal, taxa e total.
- **RF06:** escolher PIX, cartão ou dinheiro.
- **RF07:** simular pagamento recusado.
- **RF08:** gerar número do pedido após aprovação.
- **RF09:** registrar o pedido e enviá-lo para a cozinha.
- **RF10:** atualizar status e exibir a mensagem de sucesso.

## Requisitos não funcionais

- **RNF01:** a interface deve ser responsiva para desktop e celular.
- **RNF02:** a interface deve usar português do Brasil.
- **RNF03:** os controles devem ter rótulos textuais e foco visível.
- **RNF04:** as regras de cálculo devem ser testáveis sem depender do DOM.
- **RNF05:** o sistema deve funcionar sem integração externa no fluxo demonstrativo.
- **RNF06:** o novo projeto deve ser independente do Estaciona Fácil/Park-easy.

## Diagrama de objetos com cardinalidades

O cliente pode registrar vários pedidos. Cada pedido pertence a um cliente e possui um ou mais itens. Cada item aponta para um produto do cardápio. Um pedido possui exatamente um pagamento e um pagamento usa uma forma de pagamento. O pedido também percorre vários registros de status durante o atendimento.

```mermaid
classDiagram
    class Cliente {
      +id: string
      +nome: string
      +email: string
    }
    class Pedido {
      +numero: string
      +subtotal: number
      +taxaEntrega: number
      +total: number
      +status: StatusPedido
    }
    class ItemPedido {
      +quantidade: number
      +precoUnitario: number
    }
    class Produto {
      +id: string
      +nome: string
      +preco: number
      +categoria: string
    }
    class Pagamento {
      +id: string
      +valor: number
      +situacao: SituacaoPagamento
    }
    class FormaPagamento {
      +tipo: PIX|CARTAO|DINHEIRO
    }
    class RegistroStatus {
      +dataHora: datetime
      +status: StatusPedido
    }

    Cliente "1" --> "0..*" Pedido : realiza
    Pedido "1" *-- "1..*" ItemPedido : possui
    ItemPedido "0..*" --> "1" Produto : referencia
    Pedido "1" *-- "1" Pagamento : recebe
    Pagamento "0..*" --> "1" FormaPagamento : usa
    Pedido "1" *-- "1..*" RegistroStatus : acompanha
```

### Tabela de cardinalidades

| Objeto de origem | Relacionamento | Objeto de destino | Cardinalidade |
| --- | --- | --- | --- |
| Cliente | realiza | Pedido | 1:N |
| Pedido | possui | ItemPedido | 1:N |
| ItemPedido | referencia | Produto | N:1 |
| Pedido | recebe | Pagamento | 1:1 |
| Pagamento | usa | FormaPagamento | N:1 |
| Pedido | acompanha | RegistroStatus | 1:N |

## Evidência de execução

O projeto contém testes automatizados em `tests/domain.test.mjs`. Eles cobrem credenciais, frete grátis, taxa de entrega, total, número do pedido e progressão de status. O roteiro manual recomendado está no `README.md`.
