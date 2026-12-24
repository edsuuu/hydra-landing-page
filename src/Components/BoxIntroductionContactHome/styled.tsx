import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    height: 100%;
    min-height: 117px;
    padding: 10px;
    color: var(--texto);

    img {
        flex-shrink: 0;
    }

    div {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    h2 {
        margin: 10px;
        font-size: 1.4rem;
    }

    p {
        margin: 10px;
        font-size: 1rem;
    }
`;
