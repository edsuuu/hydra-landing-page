import React from 'react';
import { CoverProps } from '../../utils/interfaces';

const CoverImage: React.FC<CoverProps> = ({ alt, url, width, height, loading }) => {
    return <img src={url} alt={alt} width={width} height={height} loading={loading} />;
};

export default CoverImage;
