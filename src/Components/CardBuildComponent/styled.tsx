import styled from 'styled-components';

export const CardContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    padding: 2rem 1.25rem;
    border-radius: var(--raio-cartao);
    background: radial-gradient(circle, var(--superficie-centro), var(--superficie-borda));
    text-align: center;
`;

export const ImageContainer = styled.div`
    img {
        display: block;
        width: 224px;
        max-width: 100%;
        height: auto;
        border: 1rem solid var(--moldura-forte);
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
