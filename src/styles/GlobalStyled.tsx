import styled, { createGlobalStyle } from 'styled-components';
import { media } from './media';
import montserrat from '../assets/fonts/montserrat-latin-wght-normal.woff2';

export const GlobalStyle = createGlobalStyle`
@font-face {
    font-family: 'Montserrat';
    font-style: normal;
    font-weight: 100 900;
    font-display: swap;
    src: url(${montserrat}) format('woff2');
}

:root {
    color-scheme: dark;

    --fundo: #302c42;
    --superficie-centro: #3a3456;
    --superficie-borda: #211e2e;
    --lilas-escuro: #8176af;
    --lilas-claro: #c0b7e8;
    --lilas-medio: #9d90d0;
    --violeta: #b48cf2;
    --luz-lilas: 128 104 204;
    --luz-violeta: 118 62 196;
    --lilas-apagado: #c0b7e866;
    --texto: #ffffff;
    --tinta-botao: #14111d;
    --moldura: #0000002d;
    --moldura-forte: #0000005e;
    --realce: #ffffff14;
    --linha: #bfb6e754;
    --erro: #ffb4ab;
    --foco: 3px solid var(--lilas-claro);

    --raio-pilula: 999px;
    --raio-cartao: 2rem;
    --raio-painel: 40px;

    --pagina-x: clamp(1rem, 4vw, 2rem);
    --secao-y: clamp(3.5rem, 8vw, 6rem);

    --rapido: 150ms ease-out;
    --calmo: 250ms ease-out;
    --entrada: 800ms cubic-bezier(0.16, 1, 0.3, 1);
}

* {
    font-family: 'Montserrat', sans-serif;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    background-color: var(--fundo);
    color: var(--texto);

    ${media.narrow} {
        overflow-wrap: anywhere;
    }
}

/* camada própria para as luzes do fundo ficarem atrás de tudo e na largura da janela */
#root {
    position: relative;
    isolation: isolate;
}

:focus-visible {
    outline: var(--foco);
    outline-offset: 3px;
}

/* o navegador rola só até encostar na borda da janela: a folga deixa o anel de foco inteiro à vista */
a,
button,
input,
textarea,
[role='button'] {
    scroll-margin-block: 1rem;
}

#contact {
    scroll-margin-top: 1rem;
}

section {
    scroll-margin-top: 1rem;
}

/* folga maior que o topo: Home volta ao começo da página */
#home {
    scroll-margin-top: 12rem;
}

@keyframes surgir {
    from {
        opacity: 0;
        translate: 0 24px;
    }
}

@keyframes aparecer {
    from {
        opacity: 0;
    }
}

@keyframes desenhar {
    from {
        clip-path: inset(0 100% 0 0);
    }
    to {
        clip-path: inset(0 0 0 0);
    }
}

@keyframes derivar {
    to {
        transform: translate(12%, -9%) scale(1.15);
    }
}

@media screen and (prefers-reduced-motion: no-preference) {
    .movimento [data-cena]:not([data-visivel])[data-entra],
    .movimento [data-cena]:not([data-visivel]) [data-entra] {
        opacity: 0;
    }

    .movimento [data-visivel][data-entra],
    .movimento [data-visivel] [data-entra] {
        animation: surgir var(--entrada) calc(var(--ordem, 0) * 90ms) backwards;
    }

    /* só opacidade: deslocar o último bloco aumenta a rolagem */
    .movimento footer[data-visivel] {
        animation-name: aparecer;
    }

    .movimento [data-visivel] [data-entra='seta'] {
        animation: desenhar 900ms cubic-bezier(0.65, 0, 0.35, 1) 350ms backwards;
    }

    [data-fora],
    [data-fora] *,
    [data-fora] *::before,
    [data-fora] *::after {
        animation-play-state: paused;
    }
}

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
    }
}
`;

export const Container = styled.div`
    margin: 0px auto 0px auto;
    max-width: 1440px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;
