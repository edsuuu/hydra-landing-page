import styled from 'styled-components';
import { media } from '../../styles/media';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3rem;
`;

export const IntroductionAbout = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 2.5rem 4rem;

    img {
        display: block;
        width: 100%;
        max-width: 480px;
        height: auto;
        border-radius: 45% 15%;
    }

    ${media.tablet} {
        grid-template-columns: minmax(0, 42rem);
        justify-content: center;
        justify-items: center;
    }
`;

export const AboutText = styled.div`
    --ordem: 2;

    h3 {
        font-size: clamp(1.75rem, 1rem + 3.2vw, 3rem);
    }

    p {
        margin-top: 1.5rem;
        line-height: 1.6;
    }

    .subTitle {
        margin-top: 0.25rem;
        font-size: clamp(1.15rem, 0.9rem + 1vw, 1.5rem);
        font-weight: 200;
    }

    a {
        width: 13.75rem;
        margin-top: 2rem;
    }

    ${media.tablet} {
        text-align: center;
    }
`;
