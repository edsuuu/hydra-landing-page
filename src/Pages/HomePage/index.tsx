import Footer from '../../Containers/Footer';
import Form from '../../Containers/Form';
import Home from '../../Containers/Home';
import HowWeBuild from '../../Containers/HowWeBuild';
import Introduction from '../../Containers/Introduction';
import Technologies from '../../Containers/Technologies';
import WhyBuild from '../../Containers/WhyBuild';
import { useScenes } from '../../utils/useScenes';
import { Container, Light, Lights } from './styled';

const lights = [
    { x: 88, y: 5, tone: 'violeta' },
    { x: 6, y: 21, tone: 'lilas' },
    { x: 92, y: 36, tone: 'violeta' },
    { x: 12, y: 53, tone: 'violeta' },
    { x: 85, y: 68, tone: 'lilas' },
    { x: 10, y: 84, tone: 'violeta' },
    { x: 80, y: 97, tone: 'lilas' },
] as const;

export default function HomePage() {
    useScenes();

    return (
        <Container>
            <Lights aria-hidden>
                {lights.map((light) => (
                    <Light key={light.y} data-cena $tone={light.tone} style={{ left: `${light.x}%`, top: `${light.y}%` }} />
                ))}
            </Lights>
            <main>
                <section id="home">
                    <Home />
                </section>
                <section id="about">
                    <Introduction />
                </section>
                <section id="why">
                    <WhyBuild />
                </section>
                <section id="technologies">
                    <Technologies />
                </section>
                <section id="how-to">
                    <HowWeBuild />
                </section>
                <section id="join">
                    <Form />
                </section>
            </main>
            <footer data-cena data-entra>
                <Footer />
            </footer>
        </Container>
    );
}
