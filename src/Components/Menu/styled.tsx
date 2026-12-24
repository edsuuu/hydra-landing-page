import styled, { keyframes } from 'styled-components';
import { media } from '../../styles/media';

const turn = keyframes`
    from {
        opacity: 0;
        rotate: -120deg;
        scale: 0.7;
    }
`;

const rise = keyframes`
    from {
        opacity: 0;
        translate: 0 60%;
    }
`;

/* 13px em cima deixa o topo com os 148px da referência */
export const Header = styled.header`
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 13px 2rem 1rem;

    ${media.tablet} {
        flex-wrap: wrap;
        padding: 1rem var(--pagina-x);
    }
`;

export const Logo = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1.5rem;

    ${media.mobile} {
        gap: 0.75rem;
    }
`;

export const LogoImg = styled.div`
    display: flex;
    animation: ${turn} 1100ms cubic-bezier(0.16, 1, 0.3, 1) backwards;

    ${media.mobile} {
        img {
            width: 57px;
            height: auto;
        }
    }
`;

export const LogoText = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;

    img {
        width: auto;
        height: 76px;
        animation: ${rise} 700ms cubic-bezier(0.16, 1, 0.3, 1) calc(150ms + var(--ordem) * 60ms) backwards;
    }

    ${media.mobile} {
        gap: 0.25rem;

        img {
            height: 38px;
        }
    }
`;

export const Toggle = styled.button`
    display: none;
    justify-content: center;
    align-items: center;
    width: 48px;
    height: 48px;
    border: 2px solid var(--lilas-claro);
    border-radius: 50%;
    background: transparent;
    color: var(--texto);
    font-size: 1.5rem;
    cursor: pointer;
    transition: background-color var(--rapido);

    &:hover {
        background: var(--superficie-centro);
    }

    ${media.tablet} {
        display: inline-flex;
    }
`;

export const Panel = styled.div<{ $isOpen: boolean }>`
    display: contents;

    ${media.tablet} {
        display: ${(props) => (props.$isOpen ? 'flex' : 'none')};
        flex-basis: 100%;
        flex-direction: column;
        align-items: center;
        gap: 1.5rem;
        padding: 1.5rem 1rem;
        border-radius: var(--raio-cartao);
        background: radial-gradient(circle, var(--superficie-centro), var(--superficie-borda));
        animation: surgir var(--calmo);
    }

    ${media.narrow} {
        padding-inline: 0;
    }
`;

export const Links = styled.nav`
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    /* 3rem na referência (1440); aperta perto de 1180 para o menu não encostar no logo */
    gap: clamp(1.5rem, 9vw - 5rem, 3rem);
    animation: aparecer 700ms ease-out 350ms backwards;

    ${media.tablet} {
        flex-direction: column;
        gap: 0;
        animation: none;
    }
`;

export const ParamsLink = styled.a`
    color: var(--texto);
    font-weight: bold;
    text-transform: uppercase;
    text-decoration: none;
    white-space: nowrap;

    &:hover {
        text-decoration: underline;
    }

    ${media.tablet} {
        padding: 0.75rem 1rem;
    }

    ${media.narrow} {
        padding-inline: 0;
        text-align: center;
        white-space: normal;
    }
`;

export const Buttons = styled.div`
    display: flex;
    align-items: center;
    gap: clamp(1rem, 6vw - 3rem, 2rem);
    animation: aparecer 700ms ease-out 450ms backwards;

    ${media.tablet} {
        flex-wrap: wrap;
        justify-content: center;
        gap: 1rem;
        animation: none;
    }
`;
