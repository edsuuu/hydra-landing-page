import { css } from 'styled-components';

/** Anel em degradê por dentro da borda do pai, que precisa de position. Nasce apagado; acenda com opacity. */
export const gradientBorder = css`
    content: '';
    position: absolute;
    inset: 0;
    padding: var(--anel, 2px);
    border-radius: inherit;
    background: linear-gradient(120deg, var(--lilas-claro), var(--violeta), var(--lilas-escuro));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--calmo);
`;
