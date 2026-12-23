import styled from 'styled-components';
import { media } from '../../styles/media';

export const Container = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 1.5rem 4rem;

    h2 {
        font-size: clamp(1.6rem, 1rem + 2.2vw, 2.6rem);
    }

    p {
        --ordem: 1;
    }

    > p {
        --ordem: 2;
        line-height: 1.6;
    }

    ${media.tablet} {
        grid-template-columns: minmax(0, 42rem);
        justify-content: center;
        text-align: center;
    }
`;

export const SubTitle = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem 2rem;
    margin-top: 0.75rem;

    p {
        font-size: clamp(1.15rem, 0.9rem + 1vw, 1.5rem);
        font-weight: 200;
    }

    img {
        width: clamp(90px, 14vw, 200px);
        height: auto;
    }

    ${media.tablet} {
        justify-content: center;
        gap: 1rem;
    }
`;
