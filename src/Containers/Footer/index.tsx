import { Container, Content, SocialFooter, SocialLinks, LinkArrays, Credits } from './styled';
import Button from '../../Components/Button';
import logoVetor from '../../assets/logo-vetor.png';
import lineVetor from '../../assets/line-vetor.png';
import lineLong from '../../assets/line-long.png';
import facebook from '../../assets/facebook.png';
import twitter from '../../assets/twitter.png';
import linkedin from '../../assets/linkedin.png';
import youtube from '../../assets/youtube.png';
import instagram from '../../assets/instagram.png';
import pinterest from '../../assets/pinterest.png';

const links = [
    { id: 1, name: 'About', to: '#about' },
    { id: 2, name: 'Services', to: '#why' },
    { id: 3, name: 'Technologies', to: '#technologies' },
    { id: 4, name: 'How To', to: '#how-to' },
    { id: 5, name: 'Join Hydra', to: '#join' },
    { id: 6, name: 'F.A.Q', to: '#' },
    { id: 7, name: 'Sitemap', to: '#' },
    { id: 8, name: 'Conditions', to: '#' },
    { id: 9, name: 'Licenses', to: '#' },
];

const socialLinks = [
    { id: 1, image: facebook, imageAlt: 'Facebook', to: '#' },
    { id: 2, image: twitter, imageAlt: 'Twitter', to: '#' },
    { id: 3, image: linkedin, imageAlt: 'LinkedIn', to: '#' },
    { id: 4, image: youtube, imageAlt: 'YouTube', to: '#' },
    { id: 5, image: instagram, imageAlt: 'Instagram', to: '#' },
    { id: 6, image: pinterest, imageAlt: 'Pinterest', to: '#' },
];

export default function Footer() {
    return (
        <Container>
            <Content>
                <img src={logoVetor} alt="Hydra" width={185} height={187} loading="lazy" />
                <img className="line-vetor" src={lineVetor} alt="" width={6} height={197} loading="lazy" />
                <LinkArrays aria-label="Page sections">
                    {links.slice(0, 5).map((link) => (
                        <a key={link.id} href={link.to}>
                            {link.name}
                        </a>
                    ))}
                </LinkArrays>
                <img className="line-vetor" src={lineVetor} alt="" width={6} height={197} loading="lazy" />
                <LinkArrays aria-label="Site information">
                    {links.slice(5).map((link) => (
                        <a key={link.id} href={link.to}>
                            {link.name}
                        </a>
                    ))}
                </LinkArrays>
                <img className="line-vetor" src={lineVetor} alt="" width={6} height={197} loading="lazy" />
                <SocialFooter>
                    <h2>SOCIALIZE WITH HYDRA</h2>
                    <SocialLinks>
                        {socialLinks.map((socialLink) => (
                            <a key={socialLink.id} href={socialLink.to}>
                                <img src={socialLink.image} alt={socialLink.imageAlt} width={32} height={32} loading="lazy" />
                            </a>
                        ))}
                    </SocialLinks>
                    <Button primary={false} text="BUILD YOUR WORLD" href="#join" />
                </SocialFooter>
            </Content>
            <img className="lineLong" src={lineLong} alt="" width={1269} height={2} loading="lazy" />
            <Credits>2024 © HYDRA LANDING PAGE - DEVELOPED BY EDSON - ALL RIGHTS RESERVED</Credits>
        </Container>
    );
}
