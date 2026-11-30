# Gerador paramétrico para impressão 3D

Ferramenta web livre para criar trajetórias de filamento, visualizar o resultado em 2D e 3D e exportar um STL.

- Diâmetro considerado: **1,75 mm**
- Comprimento: **metros**
- Mesa, folgas e STL: **milímetros**

## Como utilizar

1. Escolha um formato:
   - **Redonda** — espiral contínua.
   - **Quadrada** — espiral com cantos ajustáveis.
   - **Cobrinha** — linhas paralelas de ida e volta.
2. Informe a largura e a profundidade úteis da mesa.
3. Ajuste comprimento, folga entre voltas, margem da borda, espaço livre no centro e arredondamento.
4. Confira a prévia 2D, clique em **Pré-visualizar** e depois em **Exportar STL**.

A ferramenta valida se o caminho cabe na mesa e retorna ao 2D quando um parâmetro é alterado durante a visualização 3D.

## Mesas retangulares

Mesas quadradas e retangulares são suportadas. Informe a área útil real, por exemplo `300 × 200 mm`, desconte as bordas sem uso e aumente o comprimento apenas enquanto a prévia continuar cabendo.

## Filamentos misturados e efeitos

O gerador controla a geometria, não as cores ou a mistura de materiais. Para experimentar:

- compare formatos e folgas diferentes;
- combine materiais, tons e texturas no processo físico;
- registre mesa, formato, comprimento, folga e arredondamento para repetir resultados.

O STL exportado é uma malha única. Novos tons, mistura e efeitos dependem do extrusor, do material e do fatiador.

## Imagens

As capturas foram geradas automaticamente com Playwright em uma janela de `1440 × 960 px`.

### Mesa quadrada — 220 × 220 mm

| Espiral redonda | Quadrada | Cobrinha |
|---|---|---|
| ![Espiral redonda](docs/imagens/preview-2d-espiral.png) | ![Quadrada](docs/imagens/preview-2d-quadrado.png) | ![Cobrinha](docs/imagens/preview-2d-cobrinha.png) |

![Prévia 3D em mesa quadrada](docs/imagens/preview-3d.png)

### Mesa retangular — 300 × 200 mm

| Espiral redonda | Quadrada | Cobrinha |
|---|---|---|
| ![Espiral redonda em mesa retangular](docs/imagens/preview-2d-espiral-retangular.png) | ![Quadrada em mesa retangular](docs/imagens/preview-2d-quadrado-retangular.png) | ![Cobrinha em mesa retangular](docs/imagens/preview-2d-cobrinha-retangular.png) |

![Prévia 3D em mesa retangular](docs/imagens/preview-3d-retangular.png)

## Acessibilidade

Inclui tema claro/escuro, alto contraste, ajuste do texto entre 12 e 24 px, zoom e navegação por teclado.

## Tecnologias

Vite, JavaScript, CSS, Three.js e Vitest.

## Como contribuir

Este projeto é software livre sob a [licença MIT](LICENSE). Contribuições de código, documentação, testes, acessibilidade, geometrias e imagens são bem-vindas.

### Preparar e validar

Requisitos: Node.js 20.19+ ou 22.12+ e npm.

```sh
npm install
npm run dev
```

Para validar uma alteração:

```sh
npm test
npm run build
```

Para atualizar as imagens:

```sh
npm run screenshots
```

Antes de enviar uma alteração visual, confira as larguras de 320, 768 e 1440 px. Para novas geometrias, inclua testes.

## Contato

- [Email](mailto:samueldsa03032005@gmail.com)
- [GitHub](https://github.com/samueldesaa)
- [Instagram](https://instagram.com/samueldesaa)
