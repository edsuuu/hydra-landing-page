import React from 'react';
import styled from 'styled-components';
import { HomeProps } from '../../utils/interfaces';

const Line = styled.span`
    display: block;
`;

const SpanText = styled.span`
    background: linear-gradient(to bottom, var(--lilas-claro), var(--lilas-escuro));
    background-clip: text;
    color: transparent;
    font-size: 1.067em;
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
