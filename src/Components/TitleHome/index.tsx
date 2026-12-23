import React from 'react';
import styled, { keyframes } from 'styled-components';
import { HomeProps } from '../../utils/interfaces';

const reveal = keyframes`
    from {
        translate: 0 100%;
        clip-path: inset(0 0 100% 0);
    }
    to {
        clip-path: inset(0 0 -20% 0);
    }
`;

const flow = keyframes`
    to {
        background-position: -200% 0;
    }
`;

const Line = styled.span`
    display: block;
    animation: ${reveal} 900ms cubic-bezier(0.16, 1, 0.3, 1) 200ms backwards;

    & + & {
        animation-delay: 320ms;
    }
`;

const SpanText = styled.span`
    background: linear-gradient(100deg, var(--lilas-claro), var(--violeta) 33%, var(--lilas-medio) 66%, var(--lilas-claro)) 0 0 / 200% 100%;
    background-clip: text;
    color: transparent;
    font-size: 1.067em;
    animation: ${flow} 9s linear infinite;
`;

const TitleHome: React.FC<HomeProps> = ({ primaryTitleText, primaryColorText, secondaryTitleText, secondaryColorText, paragraphText }) => {
    return (
        <>
            <h1>
                <Line>
                    <SpanText>{primaryColorText}</SpanText> {primaryTitleText}
                </Line>{' '}
                <Line>
                    {secondaryTitleText} <SpanText>{secondaryColorText}</SpanText>
                </Line>
            </h1>
            <p>{paragraphText}</p>
        </>
    );
};

export default TitleHome;
