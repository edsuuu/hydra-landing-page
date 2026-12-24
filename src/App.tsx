import { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { GlobalStyle, Container } from './styles/GlobalStyled';
import AppRoutes from './Router';
import Navigation from './Components/Menu/index.tsx';

export default function App(): JSX.Element {
    /* o navegador procura o id do endereço antes de o React montar a página; ao recarregar ou voltar, ele mesmo devolve a rolagem */
    useEffect(() => {
        const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
        if (entry?.type !== 'navigate') return;

        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }, []);

    return (
        <Container>
            <Router>
                <Navigation />
                <AppRoutes />
                <GlobalStyle />
                {/* <Footer /> */}
            </Router>
        </Container>
    );
}
