import { PointerEvent } from 'react';
import { Container, ConteudoMain, Texts, ImageCover, IntroductionContactHome } from './styled';
import { BoxIntroductionContactHomeProps, CoverProps, HomeProps } from '../../utils/interfaces';
import CoverImage from '../../Components/CoverImage';
import TitleHome from '../../Components/TitleHome';
import Button from '../../Components/Button';
import Carousel from '../../Components/Carousel';
import imgHomePage from '../../assets/vr-img-1.webp';
import location from '../../assets/location.svg';
import phoneCall from '../../assets/phone.svg';
import emailImg from '../../assets/mail.svg';
import BoxIntroductionContactHome from '../../Components/BoxIntroductionContactHome';

const image: CoverProps = {
    alt: 'Person in profile wearing a virtual reality headset',
    url: imgHomePage,
    width: 498,
    height: 434,
};

const title: HomeProps = {
    primaryColorText: 'Dive',
    primaryTitleText: 'Into The Depths',
    secondaryTitleText: 'Of',
    secondaryColorText: 'Virtual Reality',
    paragraphText: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore nisl tincidunt eget. Lectus mauris eros in vitae',
};

const contactObj: BoxIntroductionContactHomeProps[] = [
    {
        icon: location,
        title: 'Pay Us a Visit',
        text: 'Union St, Seattle, WA 98101, United States',
    },
    {
        icon: phoneCall,
        title: 'Give Us a Call',
        text: '(110) 1111-1010',
    },
    {
        icon: emailImg,
        title: 'Send Us a Message',
        text: 'Contact@HydraTech.com',
    },
];

const followPointer = ({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLElement>) => {
    if (pointerType !== 'mouse') return;

    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--x', ((clientX - left) / width - 0.5).toFixed(3));
    currentTarget.style.setProperty('--y', ((clientY - top) / height - 0.5).toFixed(3));
};

const releasePointer = ({ currentTarget }: PointerEvent<HTMLElement>) => {
    currentTarget.style.removeProperty('--x');
    currentTarget.style.removeProperty('--y');
};

const Home: React.FC = () => {
    return (
        <Container>
            <ConteudoMain data-cena onPointerMove={followPointer} onPointerLeave={releasePointer}>
                <Texts>
                    <div>
                        <TitleHome {...title} />
                    </div>
                    <div>
                        <Button primary={false} text="BUILD YOUR WORLD" href="#join" />
                    </div>
                </Texts>
                <ImageCover>
                    <CoverImage {...image} />
                </ImageCover>
            </ConteudoMain>

            <IntroductionContactHome id="contact" data-cena data-entra>
                <Carousel perView={[1, 2, 3]}>
                    {contactObj.map((contact) => (
                        <BoxIntroductionContactHome key={contact.title} {...contact} />
                    ))}
                </Carousel>
            </IntroductionContactHome>
        </Container>
    );
};

export default Home;
