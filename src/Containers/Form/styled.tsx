import styled, { keyframes } from 'styled-components';
import { gradientBorder } from '../../styles/gradientBorder';
import { media } from '../../styles/media';

const spin = keyframes`
    to {
        rotate: 1turn;
    }
`;

const pop = keyframes`
    from {
        opacity: 0;
        scale: 0.6;
    }
`;

export const FormMainContact = styled.div`
    padding: clamp(2.5rem, 5vw, 4rem) clamp(1.25rem, 5.5vw, 5rem);
    border-radius: var(--raio-painel);
    background: radial-gradient(circle, var(--superficie-centro), var(--superficie-borda));
`;

export const TitleFormContact = styled.div`
    margin-bottom: 2.5rem;

    h2 {
        font-size: clamp(1.6rem, 1rem + 1.7vw, 2.2rem);
    }

    p {
        margin-top: 0.25rem;
        font-size: 1.1rem;
        line-height: 1.6;
    }
`;

export const FormContact = styled.form`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem 20px;

    /* assunto, mensagem e envio ocupam a linha toda */
    > :nth-child(n + 5) {
        grid-column: 1 / -1;
    }

    ${media.mobile} {
        grid-template-columns: minmax(0, 1fr);
    }
`;

/* o rótulo e o erro ficam no vão acima do campo: não precisam de fundo próprio sobre o degradê */
export const FormsContactGroup = styled.div`
    position: relative;
    border-radius: var(--raio-cartao);

    &::after {
        --anel: 3px;
        ${gradientBorder}
    }

    &:focus-within:not(:has(:user-invalid))::after {
        opacity: 1;
    }

    input,
    textarea {
        display: block;
        width: 100%;
        height: 3.125rem;
        padding: 0 25px;
        border: 3px solid var(--texto);
        border-radius: var(--raio-cartao);
        background: transparent;
        color: var(--texto);
        font-size: 1.05rem;
        transition:
            background-color var(--rapido),
            border-color var(--rapido),
            box-shadow var(--calmo);

        &:hover {
            background: var(--realce);
        }

        &:focus {
            box-shadow: 0 0 26px rgb(var(--luz-violeta) / 0.7);
        }

        &:not(:placeholder-shown) {
            border-color: var(--lilas-claro);
        }

        &:autofill {
            box-shadow: inset 0 0 0 100px var(--superficie-centro);
            -webkit-text-fill-color: var(--texto);
        }

        &:user-invalid {
            border-color: var(--erro);
        }
    }

    textarea {
        height: 270px;
        padding: 0.875rem 25px;
        line-height: 1.6;
        resize: none;
    }

    label {
        position: absolute;
        top: 0.9375rem;
        left: 28px;
        transform-origin: left top;
        pointer-events: none;
        transition:
            translate var(--rapido),
            scale var(--rapido);
    }

    :focus ~ label,
    :not(:placeholder-shown) ~ label {
        translate: 0 -2.375rem;
        scale: 0.8125;
    }

    span {
        position: absolute;
        top: -1.4375rem;
        right: 20px;
        color: var(--erro);
        font-size: 0.8125rem;
        visibility: hidden;
    }

    :user-invalid ~ span {
        visibility: visible;
    }

    /* sem largura para rótulo e erro lado a lado: um em cima e o outro embaixo do campo */
    ${media.narrow} {
        display: flex;
        flex-direction: column;

        /* o anel cobriria também o rótulo */
        &::after {
            display: none;
        }

        && label {
            position: static;
            order: -1;
            translate: none;
            scale: none;
        }

        span {
            position: static;
        }
    }
`;

export const ButtonContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;

    button {
        width: 13.75rem;
    }

    p {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.75rem;
        min-height: 3.2rem;
        padding: 0.8rem 1.5rem;
        border-radius: var(--raio-cartao);
        line-height: 1.6;
        text-align: center;
    }

    [data-status='sent'] {
        background: linear-gradient(100deg, rgb(var(--luz-lilas) / 0.45), rgb(var(--luz-violeta) / 0.45));
        animation: surgir var(--entrada);
    }

    svg {
        flex-shrink: 0;
        color: var(--lilas-claro);
        font-size: 1.5rem;
    }

    [data-status='sending'] svg {
        animation: ${spin} 900ms linear infinite;
    }

    [data-status='sent'] svg {
        animation: ${pop} 500ms cubic-bezier(0.34, 1.4, 0.64, 1) 200ms backwards;
    }
`;
