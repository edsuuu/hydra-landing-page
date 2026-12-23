import { CSSProperties, Children, ReactNode, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Arrow, Bullets, Controls, Root } from './styled';

interface CarouselProps {
    /** slides por vez em celular, tablet e computador */
    perView: [number, number, number];
    gap?: number;
    children: ReactNode;
}

export default function Carousel({ perView: [mobile, tablet, desktop], gap, children }: CarouselProps) {
    const [previousButton, setPreviousButton] = useState<HTMLButtonElement | null>(null);
    const [nextButton, setNextButton] = useState<HTMLButtonElement | null>(null);
    const [bullets, setBullets] = useState<HTMLDivElement | null>(null);

    return (
        <Root data-cena>
            {/* ponytail: o teclado do Swiper escuta o document, então dois carrosséis visíveis andam juntos; se incomodar, tratar as setas só com foco dentro do Carousel */}
            <Swiper
                modules={[A11y, Keyboard, Navigation, Pagination]}
                spaceBetween={gap}
                breakpoints={{ 0: { slidesPerView: mobile }, 768: { slidesPerView: tablet }, 1180: { slidesPerView: desktop } }}
                navigation={{ prevEl: previousButton, nextEl: nextButton }}
                pagination={{ el: bullets, clickable: true }}
                keyboard={{ enabled: true, pageUpDown: false }}
            >
                {Children.map(children, (child, index) => (
                    <SwiperSlide style={{ '--ordem': index } as CSSProperties}>{child}</SwiperSlide>
                ))}
            </Swiper>
            <Controls>
                <Arrow ref={setPreviousButton} type="button" aria-label="Previous slide">
                    <FiChevronLeft aria-hidden />
                </Arrow>
                <Bullets ref={setBullets} />
                <Arrow ref={setNextButton} type="button" aria-label="Next slide">
                    <FiChevronRight aria-hidden />
                </Arrow>
            </Controls>
        </Root>
    );
}
