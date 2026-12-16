# Arquitetura do Sabori

## Opções de direção visual

- Cantina editorial: uma comanda viva com serifas de menu, cores de cerâmica e navegação de balcão. Probabilidade: 0,04.
- Neon de esquina: contraste escuro, letreiros ácidos e uma experiência rápida de pedido noturno. Probabilidade: 0,07.
- Mercado solar: blocos claros, ilustrações botânicas e um cardápio organizado por feira. Probabilidade: 0,05.

A direção escolhida é a **cantina editorial**.

## Design movement

A interface combina editorial gastronômico brasileiro com sinalização de pequenos restaurantes de bairro. A comanda é tratada como objeto central da experiência.

## Core principles

- O pedido aparece sempre ao lado do cardápio.
- Cada regra de negócio é visível antes do pagamento.
- A linguagem tem calor humano, sem simular um backoffice.
- A interface usa espaços assimétricos e pequenos marcadores de cozinha.

## Color philosophy

O fundo marfim lembra papel de menu. O coral queimado dá o tom de assinatura e sinaliza ação. Verde folha representa frescor e o azul petróleo cria pontos de confiança para pagamento e status. O amarelo açafrão aparece em detalhes de destaque, como etiquetas e medalhas.

## Layout paradigm

A tela usa um trilho lateral estreito, um palco de boas-vindas que se abre em diagonal e uma coluna de comanda fixa. No celular, o trilho vira uma barra superior e a comanda fica abaixo do cardápio.

## Signature elements

- A marca usa um semicírculo de vapor em vez de um ícone genérico de delivery.
- Produtos aparecem em cartões com um selo tipográfico, cor de ingrediente e glifo abstrato.
- O acompanhamento do pedido é uma linha de cozinha com marcos de status.

## Interaction philosophy

Toda ação tem uma resposta curta e legível. Adicionar um item atualiza quantidade, subtotal e regra de frete sem esconder o cálculo. O fluxo aceita uma recusa simulada para demonstrar o caminho de erro exigido pelo exercício.

## Animation

As entradas usam deslocamento vertical de poucos pixels e opacidade. Os cartões respondem com uma elevação curta. A animação não carrega informação essencial; o estado também é transmitido por texto, cor e posição.

## Typography system

A marca e os títulos usam uma serifada de alto contraste, com Georgia como fallback. Textos de interface usam uma sans humanista com system-ui. Preços são grandes, alinhados à direita e sempre acompanhados de centavos.

## Brand essence

Sabori é uma cozinha de bairro que transforma o pedido online em uma comanda clara, próxima e gostosa de acompanhar. Personalidade: calorosa, cuidadosa, curiosa.

## Brand voice

- Headline: “Seu almoço, com ritmo.”
- Microcopy: “A cozinha já recebeu a sua comanda.”

## Wordmark & logo

O wordmark “Sabori” é acompanhado por um símbolo de duas ondas, como vapor saindo de um prato. O símbolo aparece em coral sobre um disco marfim.

## Signature brand color

Coral brasa `#d95d39`.

## Arquitetura técnica

O projeto é um frontend Vite sem backend, adequado ao escopo acadêmico e ao modo demonstrativo. O estado de login, carrinho, checkout e acompanhamento vive em memória no navegador. As regras puras ficam em `src/domain.js` e são exercitadas por testes Node em `tests/domain.test.mjs`. O runtime público serve o bundle estático gerado em `dist`.
