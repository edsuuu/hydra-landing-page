import styled from 'styled-components';

export const Container = styled.div`
    padding: var(--pagina-x);
    width: 100%;

    &,
    main,
    section,
    footer {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    main {
        gap: var(--secao-y);
    }

    footer {
        margin-top: var(--secao-y);
    }
`;
