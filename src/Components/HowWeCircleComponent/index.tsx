import { CardProps, CoverProps } from '../../utils/interfaces';
import CoverImage from '../CoverImage';
import { Container, TitleNumber, SubText } from './styled';

type CombineProps = CoverProps & CardProps;

const HowWeCircleComponent = ({ title, textOne, textTwo, url, alt }: CombineProps) => {
    return (
        <Container>
            <TitleNumber>{title}</TitleNumber>
            <SubText data-entra>
                <CoverImage url={url} alt={alt} width={33} height={27} loading="lazy" />
                <h3>
                    {textOne}
                    <br />
                    {textTwo}
                </h3>
            </SubText>
        </Container>
    );
};

export default HowWeCircleComponent;
