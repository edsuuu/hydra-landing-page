import Footer from '../../Containers/Footer';
import Form from '../../Containers/Form';
import Home from '../../Containers/Home';
import HowWeBuild from '../../Containers/HowWeBuild';
import Introduction from '../../Containers/Introduction';
import Technologies from '../../Containers/Technologies';
import WhyBuild from '../../Containers/WhyBuild';
import { Container } from './styled';

export default function HomePage() {
    return (
        <Container>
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
            <footer>
                <Footer />
            </footer>
        </Container>
    );
}
