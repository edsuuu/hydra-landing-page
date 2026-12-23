import styled, { keyframes } from 'styled-components';

const stretch = keyframes`
    from {
        scale: 0 1;
    }
`;

const pop = keyframes`
    from {
        opacity: 0;
        scale: 0.8;
    }
`;

/* cada etapa espera a linha que vem da anterior terminar */
export const Container = styled.div`
    --espera: calc(var(--ordem) * 380ms);
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;

    .swiper-slide:not(:first-child) &::before {
        content: '';
        position: absolute;
        top: 90px;
        left: calc(91px - 50%);
        width: calc(100% - 182px);
        height: 2px;
        background: linear-gradient(to right, var(--lilas-claro), var(--violeta), var(--lilas-escuro));
        transform-origin: left;
    }

    @media screen and (prefers-reduced-motion: no-preference) {
        .movimento [data-cena]:not([data-visivel]) &::before,
        .movimento [data-cena]:not([data-visivel]) & > div {
            opacity: 0;
        }

        .movimento [data-visivel] &::before {
            animation: ${stretch} 380ms cubic-bezier(0.65, 0, 0.35, 1) calc(var(--espera) - 300ms) backwards;
        }

        .movimento [data-visivel] & > :first-child {
            animation: ${pop} 600ms cubic-bezier(0.34, 1.4, 0.64, 1) var(--espera) backwards;
        }

        .movimento [data-visivel] & > :last-child {
            animation-delay: calc(var(--espera) + 150ms);
        }
    }
`;

export const TitleNumber = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 182px;
    height: 182px;
    border: 1rem solid var(--moldura-forte);
    border-radius: 50%;
    background: linear-gradient(to right, var(--lilas-escuro), var(--lilas-claro)) padding-box;
    color: var(--fundo);
    font-size: 5rem;
    font-weight: bold;
`;

export const SubText = styled.div`
    display: flex;
    justify-content: center;
    gap: 1rem;
    padding-bottom: 1rem;

    h3 {
        font-size: 1.4rem;
    }
`;
