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

export const Lights = styled.div`
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    pointer-events: none;
`;

export const Light = styled.i<{ $tone: 'lilas' | 'violeta' }>`
    position: absolute;
    width: clamp(36rem, 78vw, 76rem);
    aspect-ratio: 1;
    margin: calc(clamp(36rem, 78vw, 76rem) / -2);
    --luz: var(--luz-${(props) => props.$tone});
    background: radial-gradient(
        closest-side,
        rgb(var(--luz) / 0.42),
        rgb(var(--luz) / 0.31) 25%,
        rgb(var(--luz) / 0.17) 50%,
        rgb(var(--luz) / 0.05) 78%,
        rgb(var(--luz) / 0)
    );
    animation: derivar 18s ease-in-out infinite alternate;

    &:nth-child(even) {
        animation-duration: 23s;
        animation-direction: alternate-reverse;
    }
`;
