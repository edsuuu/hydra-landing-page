import { WhyBuildProps, WhyBuildImageProps } from '../../utils/interfaces';
import Button from '../Button';
import CoverImage from '../CoverImage';
import { ButtonContainer, CardContainer, ImageContainer, LineContainer, ParagraphContainer, TitleContainer } from './styled';

type CombinedProps = WhyBuildProps & WhyBuildImageProps;

const CardBuildComponent = ({ title, paragraph, image, imageAlt, url2, alt2 }: CombinedProps) => {
    return (
        <CardContainer data-entra>
            <ImageContainer>
                <CoverImage url={image} alt={imageAlt} width={192} height={192} loading="lazy" />
            </ImageContainer>
            <TitleContainer>
                <h3>{title}</h3>
            </TitleContainer>
            <LineContainer>
                <CoverImage url={url2} alt={alt2} width={155} height={1} loading="lazy" />
            </LineContainer>
            <ParagraphContainer>
                <p>{paragraph}</p>
            </ParagraphContainer>
            <ButtonContainer>
                <Button primary={false} text="TRY IT NOW" href="#join" />
            </ButtonContainer>
        </CardContainer>
    );
};

export default CardBuildComponent;
