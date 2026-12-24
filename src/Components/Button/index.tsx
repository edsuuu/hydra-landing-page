import React from 'react';
import styled from 'styled-components';

import { media } from '../../styles/media';
import { ButtonProps } from '../../utils/interfaces';

const ButtonComponent = styled.button<{ $primary: boolean }>`
    position: relative;
    isolation: isolate;
    overflow: hidden;
    display: inline-block;
    width: 10rem;
    max-width: 100%;
    padding: 1rem;
    border: ${(props) => (props.$primary ? '0.2rem solid var(--texto)' : 'none')};
    border-radius: var(--raio-pilula);
    background: ${(props) => (props.$primary ? 'transparent' : 'linear-gradient(to right, var(--lilas-escuro), var(--lilas-claro) 50%, var(--violeta) 75%, var(--lilas-claro)) 0 0 / 200% 100%')};
    color: ${(props) => (props.$primary ? 'var(--texto)' : 'var(--tinta-botao)')};
    font-size: 0.833rem;
    font-weight: bold;
    line-height: normal;
    text-align: center;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    transition:
        background-position 450ms cubic-bezier(0.16, 1, 0.3, 1),
        color var(--rapido),
        scale var(--calmo);

    /* preenchimento do botão vazado */
    &::before {
        content: ${(props) => (props.$primary ? "''" : 'none')};
        position: absolute;
        inset: -0.2rem;
        z-index: -1;
        background: linear-gradient(to right, var(--lilas-claro), var(--violeta));
        scale: 0 1;
        transform-origin: left;
        transition: scale 350ms cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* clarão do clique: acende na hora e apaga devagar */
    &::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;
        background: radial-gradient(closest-side, #ffffff, #ffffff00);
        opacity: 0;
        transition: opacity 500ms ease-out;
    }

    &:hover:not([aria-disabled='true']) {
        background-position: 100% 0;
        color: var(--tinta-botao);

        &::before {
            scale: 1;
        }
    }

    &:active:not([aria-disabled='true']) {
        scale: 0.96;
        transition-duration: 80ms;

        &::after {
            opacity: 0.8;
            transition-duration: 0s;
        }
    }

    &[aria-disabled='true'] {
        opacity: 0.5;
        cursor: not-allowed;
    }

    /* vence a largura que cada seção dá ao botão */
    ${media.narrow} {
        &&& {
            width: auto;
        }
    }
`;

const Button: React.FC<ButtonProps> = ({ text, primary, href, onClick, disabled }) => {
    if (href) {
        return (
            <ButtonComponent as="a" href={href} $primary={primary} onClick={onClick}>
                {text}
            </ButtonComponent>
        );
    }

    return (
        <ButtonComponent $primary={primary} onClick={onClick} aria-disabled={disabled}>
            {text}
        </ButtonComponent>
    );
};

export default Button;
