import { CSSProperties } from 'react';
import unreal from '../../assets/unreal.svg';
import unity from '../../assets/unity.svg';
import oculus from '../../assets/oculus.svg';
import vive from '../../assets/vive.svg';
import { Card, Container, Title } from './styled';
import { CoverProps } from '../../utils/interfaces';
import CoverImage from '../../Components/CoverImage';

const empress: CoverProps[] = [
    {
        url: unreal,
        alt: 'Unreal Engine',
        width: 174,
    },
    {
        url: unity,
        alt: 'Unity',
        width: 252,
    },
    {
        url: oculus,
        alt: 'Oculus',
        width: 258,
    },
    {
        url: vive,
        alt: 'Vive',
        width: 246,
    },
];

export default function Technologies() {
    return (
        <Container>
            <Title data-cena data-entra>
                <h2>TECHNOLOGIES & HARDWARE</h2>
                <p>USED BY HYDRA VR</p>
            </Title>
            <Card data-cena>
                {empress.map((item, index) => (
                    <div key={item.alt} data-entra style={{ '--ordem': index } as CSSProperties}>
                        <CoverImage {...item} height={160} loading="lazy" />
                    </div>
                ))}
            </Card>
        </Container>
    );
}
