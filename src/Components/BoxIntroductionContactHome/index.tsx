import { BoxIntroductionContactHomeProps } from '../../utils/interfaces';
import { Container } from './styled';

const BoxIntroductionContactHome = ({ icon, title, text }: BoxIntroductionContactHomeProps) => {
    return (
        <Container>
            <img src={icon} alt="" width={50} height={54} />
            <div>
                <h2>{title}</h2>
                <p>{text}</p>
            </div>
        </Container>
    );
};

export default BoxIntroductionContactHome;
