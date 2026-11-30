# Gerador paramétrico para impressão 3D

Uma ferramenta web livre para planejar trajetórias de filamento e transformá-las em modelos 3D exportáveis. Ela permite testar diferentes formatos, adaptar o caminho à área útil de cada mesa de impressão, visualizar o resultado em 2D e 3D e exportar um STL.

O diâmetro considerado pelo gerador é de **1,75 mm**. O comprimento é informado em **metros**; as dimensões da mesa, a folga entre voltas e o STL usam **milímetros**.

## Como utilizar

### 1. Escolha o formato do filamento

A ferramenta oferece três perfis:

- **Redonda** — uma espiral contínua, adequada para um filamento enrolado de maneira uniforme.
- **Quadrada** — uma espiral com cantos ajustáveis, útil para criar uma seção com aparência mais geométrica.
- **Cobrinha** — uma trajetória de ida e volta, aproveitando a largura da mesa com linhas paralelas.

### 2. Informe o tamanho útil da mesa

Preencha a **largura** e a **profundidade** úteis da sua mesa em milímetros. Não use apenas a medida total anunciada pela impressora: desconte a área que não pode receber material, como bordas, grampos ou regiões fora do alcance do bico.

O gerador recalcula o caminho com base nessas duas medidas. Mesas retangulares também são suportadas — por exemplo, `300 × 250 mm` — e não é necessário manter largura e profundidade iguais.

### 3. Ajuste o comprimento e a ocupação

- **Comprimento desejado**: define quantos metros de trajetória serão gerados.
- **Folga entre voltas**: aumenta ou reduz o espaço entre as linhas do caminho. Folgas menores aproveitam mais a mesa, mas exigem atenção à separação entre os trechos.
- **Distância da borda**: cria uma margem de segurança entre o filamento e a borda útil da mesa.
- **Espaço livre no centro**: pula o início da trajetória em uma distância definida, deixando uma região central livre.
- **Arredondamento dos cantos**: controla o quanto os cantos dos perfis ficam suaves ou marcados. O ajuste tem efeito especialmente visível nos formatos quadrado e cobrinha.

A área de prévia mostra o comprimento que a configuração realmente comporta. Se a mesa não tiver espaço para o comprimento solicitado, a ferramenta avisa antes da geração do modelo e impede uma exportação incompleta.

### 4. Confira a prévia e exporte

1. Revise o caminho 2D, as réguas e as medidas apresentadas.
2. Clique em **Pré-visualizar** para gerar o modelo 3D.
3. Gire o modelo com o mouse, use a roda para aproximar ou afastar e confira se a forma atende ao objetivo.
4. Clique em **Exportar STL** para salvar o modelo e levá-lo ao fatiador.

Se qualquer parâmetro for alterado durante a visualização 3D, a ferramenta retorna ao caminho 2D para evitar que um STL desatualizado seja exportado.

## Adaptando a geração para cada mesa

O tamanho da mesa muda diretamente a quantidade de filamento que pode ser acomodada e a forma como a trajetória se distribui. Um fluxo simples para encontrar uma configuração segura é:

1. Consulte a área útil real da mesa no manual ou no fatiador.
2. Reduza essa área com uma margem usando **Distância da borda**.
3. Comece com uma **Folga entre voltas** maior e diminua aos poucos.
4. Aumente o **Comprimento desejado** somente enquanto a prévia continuar cabendo.
5. Confirme no 3D a posição dos extremos e os cantos antes de exportar.

Para uma mesa pequena, a trajetória cobrinha pode distribuir o material de forma mais direta. Para uma mesa maior, a espiral redonda ou quadrada pode acomodar comprimentos maiores sem exigir tantas mudanças de direção. A escolha depende também do efeito físico que você quer obter no filamento.

## O que diferencia a ferramenta

- **Parâmetros físicos visíveis**: a prévia mostra largura, profundidade, comprimento e área ocupada, em vez de esconder as dimensões atrás de uma configuração abstrata.
- **Adaptação à mesa real**: o mesmo perfil pode ser recalculado para mesas quadradas ou retangulares de tamanhos diferentes.
- **Três comportamentos geométricos**: espiral redonda, espiral quadrada e trajetória cobrinha permitem explorar densidades e acabamentos distintos.
- **Comprimento controlado em metros**: a unidade corresponde ao modo como o filamento costuma ser comprado, planejado e comparado.
- **Validação antes do STL**: a geração avisa quando o caminho não cabe na mesa ou não alcança o comprimento pedido.
- **Dois níveis de conferência**: o caminho 2D facilita a leitura das medidas; a visualização 3D ajuda a conferir a geometria antes da exportação.
- **Saída compatível com o fluxo de impressão 3D**: o STL é exportado em coordenadas de milímetros, como esperado pela maioria dos fatiadores.
- **Acessibilidade integrada**: há tema claro/escuro, alto contraste, ajuste do tamanho do texto, controles de zoom e suporte a navegação por teclado.

## Filamentos misturados, novos tons e efeitos

A ferramenta foi feita para explorar a **geometria** do filamento. Ela ainda não simula cores, mistura materiais nem grava informações de cor no STL. Portanto, o arquivo exportado representa uma malha única; a cor e a composição final dependem do processo físico e do fatiador.

Mesmo assim, a parametrização pode ajudar a planejar experiências com filamentos misturados:

- gere trajetórias com o mesmo tamanho de mesa e compare diferentes folgas para observar como a densidade altera a aparência;
- use perfis redondos, quadrados e cobrinha como bases diferentes para combinar materiais ou cores;
- produza componentes com comprimentos semelhantes e teste a combinação deles no processo de extrusão ou de impressão;
- use uma margem e um espaço central controlados para criar regiões com mais ou menos material;
- experimente materiais translúcidos, opacos, metalizados ou com partículas para investigar efeitos visuais sem alterar a geometria;
- registre a configuração usada em cada teste — mesa, perfil, comprimento, folga, margem e arredondamento — para conseguir repetir um resultado.

Para criar **novos tons**, a etapa de cor precisa acontecer fora do STL, por exemplo durante a preparação do material, em uma troca de filamento ou em um processo de mistura compatível com o equipamento utilizado. Para criar **efeitos**, a geometria gerada pode ser combinada com materiais diferentes, mas a ferramenta não garante sozinha um resultado de cor ou textura.

Esse limite também aponta oportunidades para contribuições futuras, como perfis de cor, exportação por camadas, trajetórias com mais de um material ou uma biblioteca de receitas para efeitos visuais.

## Imagens da ferramenta

As capturas reais da aplicação ficam em `docs/imagens/`.

| Prévia 2D — espiral redonda | Prévia 2D — quadrada | Prévia 2D — cobrinha |
|---|---|---|
| ![Prévia 2D da espiral redonda](docs/imagens/preview-2d-espiral.png) | ![Prévia 2D do formato quadrado](docs/imagens/preview-2d-quadrado.png) | ![Prévia 2D do formato cobrinha](docs/imagens/preview-2d-cobrinha.png) |

| Prévia 3D | Configuração em uma mesa retangular | Exportação no fatiador |
|---|---|---|
| ![Prévia 3D](docs/imagens/preview-3d.png) | _Imagem a adicionar em_ `docs/imagens/mesa-retangular.png` | _Imagem a adicionar em_ `docs/imagens/exportacao-stl.png` |

As capturas atuais foram geradas automaticamente em uma janela de 1440 × 960 px, usando uma mesa de 220 × 220 mm, 10 m de comprimento e 1,2 mm de folga entre voltas. Ao adicionar novas imagens, vale manter o mesmo enquadramento e incluir a configuração relevante na legenda.

## Acessibilidade

A interface oferece alternância de tema claro/escuro, alto contraste e controles para ajustar o tamanho do texto entre 12 e 24 px. As preferências ficam armazenadas localmente no navegador. A prévia inclui réguas de largura e profundidade, controles de zoom e uma área 3D contida no mesmo espaço da visualização 2D.

## Tecnologias

- Vite
- JavaScript vanilla
- CSS
- Three.js
- Vitest

## Como contribuir

Este é um projeto de software livre, distribuído sob a licença MIT. Contribuições de código, documentação, testes, acessibilidade, novas geometrias e imagens da ferramenta são bem-vindas.

### Preparar o projeto localmente

Requisitos:

- Node.js 20.19+ ou 22.12+
- npm

Instale as dependências e inicie o servidor de desenvolvimento:

```sh
npm install
npm run dev
```

Abra o endereço local informado pelo Vite, normalmente `http://127.0.0.1:5173`.

### Validar uma alteração

```sh
npm test
npm run build
npm run preview
```

Antes de enviar uma contribuição de interface, confira também o comportamento em larguras de aproximadamente 320, 768 e 1440 px. Para uma contribuição de geometria, inclua ou atualize testes que cubram o novo comportamento.

### Sugestões para contribuições

- abrir uma issue descrevendo o problema ou a melhoria;
- explicar como reproduzir o comportamento atual;
- manter a interface e a documentação em português;
- evitar adicionar métricas ou controles que não ajudem a configurar ou validar o filamento;
- incluir capturas reais quando a alteração tiver impacto visual;
- enviar um pull request pequeno e com a validação executada descrita.

## Licença

Este projeto é distribuído sob a [licença MIT](LICENSE).

## Contato

- Email: [samueldsa03032005@gmail.com](mailto:samueldsa03032005@gmail.com)
- GitHub: [github.com/samueldesaa](https://github.com/samueldesaa)
- Instagram: [instagram.com/samueldesaa](https://instagram.com/samueldesaa)
