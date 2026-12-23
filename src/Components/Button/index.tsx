import React from 'react';
import styled from 'styled-components';

import { media } from '../../styles/media';
import { ButtonProps } from '../../utils/interfaces';

const ButtonComponent = styled.button<{ $primary: boolean }>`
    display: inline-block;
    width: 10rem;
    max-width: 100%;
    padding: 1rem;
    border: ${(props) => (props.$primary ? '0.2rem solid var(--texto)' : 'none')};
    border-radius: var(--raio-pilula);
    background: ${(props) => (props.$primary ? 'transparent' : 'linear-gradient(to right, var(--lilas-escuro), var(--lilas-claro))')};
    color: ${(props) => (props.$primary ? 'var(--texto)' : 'var(--tinta-botao)')};
    font-size: 0.833rem;
    font-weight: bold;
    line-height: normal;
    text-align: center;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    transition:
        background-color var(--rapido),
        color var(--rapido),
        filter var(--rapido),
        translate var(--rapido);

    &:hover:not([aria-disabled='true']) {
        background: var(--texto);
        color: var(--tinta-botao);
    }

    &:active:not([aria-disabled='true']) {
        translate: 0 1px;
        filter: brightness(0.9);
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
