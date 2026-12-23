import React from 'react';
import { AboutProps } from '../../utils/interfaces';

const AboutComponent: React.FC<AboutProps> = ({ title, subTitle, paragraph }) => {
    return (
        <>
            <h3>{title}</h3>
            <p className="subTitle">{subTitle}</p>
            <p>{paragraph}</p>
        </>
    );
};

export default AboutComponent;
