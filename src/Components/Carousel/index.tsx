import { CSSProperties, Children, KeyboardEvent, ReactNode, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import type { Swiper as SwiperInstance } from 'swiper';
import { A11y, Keyboard, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { rootFontScale } from '../../styles/media';
import { Arrow, Bullets, Controls, Root } from './styled';

interface CarouselProps {
    /** slides por vez em celular, tablet e computador */
    perView: [number, number, number];
    gap?: number;
    children: ReactNode;
}

export default function Carousel({ perView: [mobile, tablet, desktop], gap, children }: CarouselProps) {
    const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
    const [edge, setEdge] = useState({ isBeginning: true, isEnd: false });
    const [bullets, setBullets] = useState<HTMLDivElement | null>(null);

    const updateEdge = ({ isBeginning, isEnd }: SwiperInstance) => setEdge({ isBeginning, isEnd });

    const pressBullet = (event: KeyboardEvent) => {
        if (!['Enter', ' '].includes(event.key)) return;

        event.preventDefault();
        (event.target as HTMLElement).click();
    };

    return (
        <Root data-cena onFocus={() => swiper?.keyboard.enable()} onBlur={() => swiper?.keyboard.disable()}>
            <Swiper
                modules={[A11y, Keyboard, Pagination]}
                onSwiper={setSwiper}
                onToEdge={updateEdge}
                onFromEdge={updateEdge}
                onLock={updateEdge}
                onUnlock={updateEdge}
                spaceBetween={gap}
                breakpoints={{ 0: { slidesPerView: mobile }, [768 * rootFontScale]: { slidesPerView: tablet }, [1180 * rootFontScale]: { slidesPerView: desktop } }}
                pagination={{ el: bullets, clickable: true }}
                keyboard={{ enabled: false, pageUpDown: false }}
            >
                {Children.map(children, (child, index) => (
                    <SwiperSlide style={{ '--ordem': index } as CSSProperties}>{child}</SwiperSlide>
                ))}
            </Swiper>
            <Controls>
                <Arrow type="button" aria-label="Previous slide" aria-disabled={edge.isBeginning} onClick={() => swiper?.slidePrev()}>
                    <FiChevronLeft aria-hidden />
                </Arrow>
                <Bullets ref={setBullets} onKeyDown={pressBullet} />
                <Arrow type="button" aria-label="Next slide" aria-disabled={edge.isEnd} onClick={() => swiper?.slideNext()}>
                    <FiChevronRight aria-hidden />
                </Arrow>
            </Controls>
        </Root>
    );
}
