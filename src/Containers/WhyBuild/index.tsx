import { Container } from './styled';
import simulation from '../../assets/simulation.png';
import education from '../../assets/education.png';
import selfCare from '../../assets/selfcare.png';
import outdoor from '../../assets/outdoor.png';
import arrowLong from '../../assets/arrow-from-right-long.png';
import TitleComponent from '../../Components/TitleComponent';
import { TitleProps, LineObjProps } from '../../utils/interfaces';
import CardBuildComponent from '../../Components/CardBuildComponent';
import lineHorizont from '../../assets/line-horizont-card.png';
import Carousel from '../../Components/Carousel';

const lineObj: LineObjProps[] = [
    {
        url: lineHorizont,
        alt: '',
    },
];

const card = [
    {
        image: simulation,
        imageAlt: 'Man playing with a headset and controllers',
        name: 'SIMULATION',
        paragraph: 'Vitae sapien pellentesque habitant morbi nunc. Viverra aliquet  porttitor rhoncus libero justo laoreet sit amet vitae.',
    },
    {
        image: education,
        imageAlt: 'Smiling person wearing a headset',
        name: 'EDUCATION',
        paragraph: 'Vitae sapien pellentesque habitant morbi nunc. Viverra aliquet  porttitor rhoncus libero justo laoreet sit amet vitae.',
    },
    {
        image: selfCare,
        imageAlt: 'Woman meditating with a headset on',
        name: 'SELF-CARE',
        paragraph: 'Vitae sapien pellentesque habitant morbi nunc. Viverra aliquet  porttitor rhoncus libero justo laoreet sit amet vitae.',
    },
    {
        image: outdoor,
        imageAlt: 'Man exploring with a headset on',
        name: 'OUTDOOR',
        paragraph: 'Vitae sapien pellentesque habitant morbi nunc. Viverra aliquet  porttitor rhoncus libero justo laoreet sit amet vitae.',
    },
];

const titleObj: TitleProps[] = [
    {
        title: 'WHY BUILD',
        subTitle: 'WITH HYDRA?',
        paragraph:
            'Vitae sapien pellentesque habitant morbi tristique senectus et netus et. Feugiat nibh sed pulvinar proin gravida hendrerit lectus. Mi sit amet mauris commodo quis imperdiet massa tincidunt nunc. Viverra aliquet eget sit amet tellus. Ornare lectus sit amet est placerat in. Lectus magna fringilla urna porttitor rhoncus vitae.',
        imgArrow: arrowLong,
    },
];

export default function WhyBuild() {
    const title: TitleProps = titleObj[0];
    const line: LineObjProps = lineObj[0];

    return (
        <Container>
            <TitleComponent title={title.title} subTitle={title.subTitle} paragraph={title.paragraph} imgArrow={title.imgArrow} />
            <Carousel perView={[1, 2, 4]} gap={20}>
                {card.map((item) => (
                    <CardBuildComponent key={item.name} title={item.name} image={item.image} imageAlt={item.imageAlt} url2={line.url} alt2={line.alt} paragraph={item.paragraph} />
                ))}
            </Carousel>
        </Container>
    );
}
