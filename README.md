# Hydra VR

Landing page de uma empresa fictícia de realidade virtual. Página única em React, TypeScript, Vite e styled-components, com layout para computador, tablet e celular.

![Topo da página](hydra-page.png)

[English version](README.en.md)

## Rodar

Testado com Node 24.

```sh
npm ci
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm run preview  # serve dist/
npm run lint
```

## Conferir

```sh
npm run build
npm run qa
```

O `qa` abre o Chrome sem janela, em `127.0.0.1` nas portas 4510 e 4511, e grava prints da página inteira em `qa/saida` (1440, 768 e 375 px). Ele falha com rolagem horizontal, imagem ou fonte que não carrega, erro no console, pedido para fora da máquina, seção apagada ou formulário fora do esperado. Também confere o endereço com `#secao`, o anel de foco em cada parada do Tab, as setas do teclado nos carrosséis e a fonte padrão do navegador em 32 px.

O Chrome é procurado no caminho padrão do macOS. Em outro sistema, informe o executável:

```sh
CHROME=/caminho/do/chrome npm run qa
```

## Onde mexer

- Cores, espaços e movimento: `src/styles/GlobalStyled.tsx`.
- Pontos de quebra: `src/styles/media.ts`. Estão em `em`, para acompanhar a fonte padrão do navegador; os `breakpoints` de `src/Components/Carousel` usam os mesmos valores, em px.
- Seções: `src/Containers`.

## Limites conhecidos

- O formulário valida os campos, mas o envio é simulado: nada sai do navegador e o aviso diz isso.
- F.A.Q, Sitemap, Conditions, Licenses e os ícones de redes sociais ainda não têm destino.
- A imagem de referência (`hydra-page.png`) mostra só o topo. As outras seções seguem as mesmas cores e formas.
- As fotos originais são pequenas e ficam menos nítidas em telas de alta densidade.
- Conferido somente no Chrome. A entrada das seções ao rolar e o destaque de campo inválido dependem de suporte do navegador; sem ele, o conteúdo aparece parado e a validação nativa continua.

## Licença da fonte

Montserrat, SIL Open Font License 1.1: `src/assets/fonts/OFL.txt`.
