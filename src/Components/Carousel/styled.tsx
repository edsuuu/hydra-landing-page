import styled from 'styled-components';

export const Root = styled.div`
    width: 100%;
    min-width: 0;

    .swiper-slide {
        height: auto;
    }
`;

export const Controls = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    padding-top: 0.5rem;

    /* o Swiper trava setas e marcadores quando tudo cabe */
    &:has(.swiper-button-lock) {
        display: none;
    }
`;

export const Arrow = styled.button`
    display: inline-flex;
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    width: 44px;
    height: 44px;
    border: 2px solid var(--lilas-claro);
    border-radius: 50%;
    background: transparent;
    color: var(--lilas-claro);
    font-size: 1.25rem;
    cursor: pointer;
    transition:
        background-color var(--rapido),
        color var(--rapido),
        opacity var(--rapido);

    &:hover:not(.swiper-button-disabled) {
        background: var(--lilas-claro);
        color: var(--tinta-botao);
    }

    &.swiper-button-disabled {
        opacity: 0.4;
        cursor: default;
    }
`;

export const Bullets = styled.div`
    display: flex;
    justify-content: center;

    &&& {
        width: auto;
    }

    .swiper-pagination-bullet {
        display: inline-flex;
        justify-content: center;
        align-items: center;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        cursor: pointer;

        &::before {
            content: '';
            width: 10px;
            height: 10px;
            border: 2px solid var(--lilas-claro);
            border-radius: 50%;
            transition: background-color var(--rapido);
        }
    }

    .swiper-pagination-bullet-active::before {
        background: var(--lilas-claro);
    }
`;
