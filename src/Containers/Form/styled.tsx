import styled from 'styled-components';
import { media } from '../../styles/media';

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

    input,
    textarea {
        display: block;
        width: 100%;
        height: 50px;
        padding: 0 25px;
        border: 3px solid var(--texto);
        border-radius: var(--raio-cartao);
        background: transparent;
        color: var(--texto);
        font-size: 1.05rem;
        transition:
            background-color var(--rapido),
            border-color var(--rapido);

        &:hover {
            background: var(--realce);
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
        padding: 14px 25px;
        line-height: 1.6;
        resize: none;
    }

    label {
        position: absolute;
        top: 15px;
        left: 28px;
        transform-origin: left top;
        pointer-events: none;
        transition:
            translate var(--rapido),
            scale var(--rapido);
    }

    :focus ~ label,
    :not(:placeholder-shown) ~ label {
        translate: 0 -38px;
        scale: 0.8125;
    }

    span {
        position: absolute;
        top: -23px;
        right: 20px;
        color: var(--erro);
        font-size: 0.8125rem;
        visibility: hidden;
    }

    :user-invalid ~ span {
        visibility: visible;
    }
`;

export const ButtonContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;

    button {
        width: 220px;
    }

    p {
        min-height: 1.6em;
        line-height: 1.6;
        text-align: center;
    }
`;
