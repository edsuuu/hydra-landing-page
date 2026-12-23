import styled from 'styled-components';
import { gradientBorder } from '../../styles/gradientBorder';
import { media } from '../../styles/media';

export const CardContainer = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    padding: 2rem 1.25rem;
    border-radius: var(--raio-cartao);
    background: radial-gradient(circle, var(--superficie-centro), var(--superficie-borda));
    text-align: center;
    transition:
        translate var(--calmo),
        box-shadow var(--calmo);

    &::before {
        ${gradientBorder}
    }

    &:hover::before,
    &:focus-within::before {
        opacity: 1;
    }

    /* no toque não há ponteiro: o cartão da vez fica aceso */
    @media (hover: none) {
        .swiper-slide-active &::before {
            opacity: 0.8;
        }
    }

    img {
        transition: scale 500ms cubic-bezier(0.16, 1, 0.3, 1);
    }

    ${media.hover} {
        &:hover {
            translate: 0 -8px;
            box-shadow: 0 14px 18px -14px rgb(var(--luz-violeta) / 0.9);
        }

        &:hover img[alt]:not([alt='']) {
            scale: 1.12;
        }
    }
`;

export const ImageContainer = styled.div`
    overflow: hidden;
    width: 224px;
    max-width: 100%;
    border: 1rem solid var(--moldura-forte);
    border-radius: 50%;

    img {
        display: block;
        width: 100%;
        height: auto;
        border-radius: 50%;
    }
`;

export const TitleContainer = styled.div`
    margin-top: 1rem;

    h3 {
        font-size: clamp(1.6rem, 2.2vw, 2rem);
    }
`;

export const LineContainer = styled.div`
    margin: 0.5rem 0 1rem;

    img {
        display: block;
    }
`;

export const ParagraphContainer = styled.div`
    max-width: 22rem;

    p {
        line-height: 1.6;
        text-wrap: balance;
    }
`;

export const ButtonContainer = styled.div`
    margin-top: auto;
    padding-top: 1.5rem;
`;
