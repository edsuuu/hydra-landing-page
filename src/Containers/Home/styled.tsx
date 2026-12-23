import styled from 'styled-components';
import { media } from '../../styles/media';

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
    }

    a {
        width: 13.75rem;
        margin-top: 50px;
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
    width: 100%;
    max-width: 586px;
    min-width: 0;
    padding: 1rem 3rem 3.25rem;

    img {
        display: block;
        width: 100%;
        height: auto;
        border: 1rem solid var(--moldura);
        border-radius: 20%;
        border-end-start-radius: 54%;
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
        margin-top: 2rem;
        border-radius: 3rem;
    }
`;
