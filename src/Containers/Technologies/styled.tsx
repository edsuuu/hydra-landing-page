import styled from 'styled-components';
import pexels from '../../assets/pexels.webp';
import { media } from '../../styles/media';

export const Container = styled.div``;

export const Title = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    min-height: 300px;
    padding: 2rem;
    border-radius: 10rem;
    background: url(${pexels}) 30% top / cover no-repeat;
    text-align: center;

    h2 {
        font-size: clamp(1.4rem, 1rem + 1.7vw, 2.2rem);
    }

    ${media.tablet} {
        min-height: 200px;
        border-radius: 3rem;
    }
`;

export const Card = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    justify-items: center;
    gap: 1.5rem 10px;
    margin-top: 3rem;

    img {
        width: auto;
        height: clamp(84px, 12.2vw, 160px);
    }

    ${media.mobile} {
        grid-template-columns: repeat(2, 1fr);
    }
`;
