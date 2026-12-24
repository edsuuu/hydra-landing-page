import styled, { keyframes } from 'styled-components';
import { media } from '../../styles/media';

const arrive = keyframes`
    from {
        opacity: 0;
        scale: 0.88;
    }
`;

const float = keyframes`
    to {
        translate: 0 -14px;
    }
`;

const follow = 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
`;

export const ConteudoMain = styled.div`
    display: flex;
    justify-content: space-between;

    ${media.tablet} {
        flex-direction: column-reverse;
        align-items: center;
    }
`;

export const Texts = styled.div`
    margin-top: 2rem;
    max-width: 600px;
    width: 100%;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    color: var(--texto);

    h1 {
        font-size: clamp(1.75rem, 1rem + 3.2vw, 3rem);
    }

    p {
        max-width: 450px;
        margin-top: 40px;
        font-size: 1rem;
        animation: surgir var(--entrada) 550ms backwards;
    }

    a {
        width: 13.75rem;
        margin-top: 50px;
        animation: surgir var(--entrada) 680ms backwards;
    }

    ${media.tablet} {
        margin-top: 0;
        gap: 0;
        text-align: center;

        p {
            margin: 1.5rem auto 0;
        }

        a {
            margin-top: 2rem;
        }
    }
`;

export const ImageCover = styled.div`
    position: relative;
    width: 100%;
    max-width: 586px;
    min-width: 0;
    padding: 1rem 3rem 3.25rem;

    /* as laterais param antes da borda da página: brilho maior criaria rolagem horizontal */
    &::before {
        content: '';
        position: absolute;
        inset: -14% calc(0.75rem - var(--pagina-x)) -8%;
        background: radial-gradient(closest-side, rgb(var(--luz-violeta) / 0.95) 35%, rgb(var(--luz-lilas) / 0.5) 68%, rgb(var(--luz-lilas) / 0));
        animation: ${arrive} 1400ms ease-out 300ms backwards;
    }

    img {
        position: relative;
        display: block;
        width: 100%;
        height: auto;
        border: 1rem solid var(--moldura);
        background: var(--fundo);
        border-radius: 20%;
        border-end-start-radius: 54%;
        animation:
            ${arrive} 1100ms cubic-bezier(0.16, 1, 0.3, 1) 250ms backwards,
            ${float} 4.5s cubic-bezier(0.45, 0, 0.55, 1) 1.3s infinite alternate;
    }

    ${media.hover} {
        &::before {
            transform: translate(calc(var(--x, 0) * -16px), calc(var(--y, 0) * -24px));
            transition: ${follow};
        }

        img {
            transform: perspective(60rem) rotateY(calc(var(--x, 0) * 14deg)) rotateX(calc(var(--y, 0) * -10deg)) translate(calc(var(--x, 0) * 18px), calc(var(--y, 0) * 14px));
            transition: ${follow};
        }
    }

    ${media.tablet} {
        padding-top: 0;
        padding-bottom: 2rem;
    }

    ${media.mobile} {
        padding: 0 0.5rem 1.5rem;
    }
`;

export const IntroductionContactHome = styled.div`
    --ordem: 5;
    width: 100%;
    margin-top: 3rem;
    padding: 1rem 0;
    border-radius: 5rem;
    background: radial-gradient(circle, var(--superficie-centro), var(--superficie-borda));

    .swiper-slide:not(.swiper-slide-active)::before {
        content: '';
        position: absolute;
        inset: 0 auto 0 0;
        width: 1px;
        background: var(--linha);
    }

    ${media.tablet} {
        --ordem: 0;
        margin-top: 2rem;
        border-radius: 3rem;
    }
`;
