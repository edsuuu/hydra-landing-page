import styled from 'styled-components';
import { media } from '../../styles/media';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2rem;

    .lineLong {
        width: 100%;
        height: 2px;
    }
`;

export const Content = styled.div`
    display: grid;
    grid-template-columns: 1fr auto 1fr auto 1fr auto 1.4fr;
    justify-items: center;
    align-items: center;
    gap: 2.5rem 1rem;

    ${media.tablet} {
        grid-template-columns: 1fr 1fr;

        .line-vetor {
            display: none;
        }
    }

    ${media.mobile} {
        grid-template-columns: minmax(0, 1fr);
        text-align: center;
    }
`;

export const LinkArrays = styled.nav`
    display: flex;
    flex-direction: column;
    font-size: 1.2rem;

    a {
        padding: 0.25rem 0;
        color: var(--texto);
        text-decoration: none;
        text-underline-offset: 0.25em;
        transition: color var(--rapido);
    }

    a:hover {
        color: var(--lilas-claro);
        text-decoration: underline;
    }
`;

export const SocialFooter = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;

    h2 {
        font-size: 1.17rem;
    }

    > a {
        width: 13.75rem;
    }
`;

export const SocialLinks = styled.div`
    display: flex;

    a {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        transition: filter var(--rapido);
    }

    a:hover {
        filter: brightness(1.3);
    }
`;

export const Credits = styled.p`
    font-size: 0.83rem;
    font-weight: bold;
    line-height: 1.6;
    text-align: center;
`;
