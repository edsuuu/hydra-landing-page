import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
`;

export const TitleNumber = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 182px;
    height: 182px;
    border: 1rem solid var(--moldura-forte);
    border-radius: 50%;
    background: linear-gradient(to right, var(--lilas-escuro), var(--lilas-claro)) padding-box;
    color: var(--fundo);
    font-size: 5rem;
    font-weight: bold;
`;

export const SubText = styled.div`
    display: flex;
    justify-content: center;
    gap: 1rem;
    padding-bottom: 1rem;

    h3 {
        font-size: 1.4rem;
    }
`;
