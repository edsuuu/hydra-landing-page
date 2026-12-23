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

/* 1rem de folga mais os 24px do deslocamento de entrada, que o navegador soma ao destino */
section {
    scroll-margin-top: 2.5rem;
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

@supports (animation-timeline: view()) {
    main > section:not(#home) {
        animation: surgir linear both;
        animation-timeline: view();
        animation-range: entry 0% entry min(100%, 12rem);
    }

    /* só opacidade: deslocar o último bloco aumenta a rolagem */
    footer {
        animation: aparecer linear both;
        animation-timeline: view();
        animation-range: entry 0% entry min(100%, 12rem);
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
