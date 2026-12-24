import React from 'react';
import { Container, SubTitle } from './styled';
import { TitleProps } from '../../utils/interfaces';

const TitleComponent: React.FC<TitleProps> = ({ title, subTitle, imgArrow, paragraph }) => {
    return (
        <Container data-cena>
            <div>
                <h2 data-entra>{title}</h2>
                <SubTitle>
                    <p data-entra>{subTitle}</p>
                    <img src={imgArrow} alt="" width={835} height={153} loading="lazy" data-entra="seta" />
                </SubTitle>
            </div>
            <p data-entra>{paragraph}</p>
        </Container>
    );
};

export default TitleComponent;
