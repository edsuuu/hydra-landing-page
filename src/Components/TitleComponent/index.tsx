import React from 'react';
import { Container, SubTitle } from './styled';
import { TitleProps } from '../../utils/interfaces';

const TitleComponent: React.FC<TitleProps> = ({ title, subTitle, imgArrow, paragraph }) => {
    return (
        <Container>
            <div>
                <h2>{title}</h2>
                <SubTitle>
                    <p>{subTitle}</p>
                    <img src={imgArrow} alt="" width={835} height={153} loading="lazy" />
                </SubTitle>
            </div>
            <p>{paragraph}</p>
        </Container>
    );
};

export default TitleComponent;
