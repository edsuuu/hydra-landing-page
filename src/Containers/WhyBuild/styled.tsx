import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 3rem;

    /* o carrossel recorta o que sai dele: folga para o cartão subir */
    .swiper {
        margin-block: -12px;
        padding-block: 12px;
    }
`;
