import styled, { keyframes } from 'styled-components';
import pexels from '../../assets/pexels.webp';
import { media } from '../../styles/media';

const cross = keyframes`
    from {
        transform: translateX(-100%) skewX(-20deg);
    }
    45%,
    to {
        transform: translateX(420%) skewX(-20deg);
    }
`;

const lightUp = keyframes`
    30% {
        opacity: 1;
    }
`;

export const Container = styled.div``;

export const Title = styled.div`
    position: relative;
    isolation: isolate;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    min-height: 300px;
    padding: 2rem;
    border-radius: 10rem;
    /* a foto é em tons de cinza: multiplicada, ela só dá forma ao degradê */
    background:
        url(${pexels}) 30% top / cover no-repeat,
        linear-gradient(105deg, #2f2360, #5f3aa8 45%, #8460d4 78%, #9d84e0);
    background-blend-mode: multiply;
    text-align: center;

    &::after {
        content: '';
        position: absolute;
        inset: 0 auto 0 0;
        z-index: -1;
        width: 30%;
        background: linear-gradient(to right, #ffffff00, rgb(192 183 232 / 0.38), #ffffff00);
        transform: translateX(-140%);
        animation: ${cross} 7s cubic-bezier(0.45, 0, 0.55, 1) 600ms infinite backwards;
    }

    h2 {
        font-size: clamp(1.4rem, 1rem + 1.7vw, 2.2rem);
    }

    ${media.tablet} {
        min-height: 200px;
        border-radius: 3rem;
    }
`;

export const Card = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    justify-items: center;
    gap: 1.5rem 10px;
    margin-top: 3rem;

    img {
        width: auto;
        height: clamp(84px, 12.2vw, 160px);
        max-width: 100%;
        opacity: 0.36;
        transition:
            opacity var(--calmo),
            translate var(--calmo),
            filter var(--calmo);

        &:hover {
            opacity: 1;
            filter: drop-shadow(0 6px 18px var(--violeta));
        }
    }

    [data-visivel]& img {
        animation: ${lightUp} 1400ms ease-out calc(400ms + var(--ordem) * 220ms);
    }

    ${media.hover} {
        img:hover {
            translate: 0 -6px;
        }
    }

    ${media.mobile} {
        grid-template-columns: repeat(2, 1fr);
    }
`;
