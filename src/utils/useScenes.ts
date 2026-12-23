import { useLayoutEffect } from 'react';

/** Marca cada [data-cena] com data-visivel na primeira vez que entra na janela e com data-fora enquanto está longe dela. */
export function useScenes(): void {
    useLayoutEffect(() => {
        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(({ target, isIntersecting }) => {
                    target.toggleAttribute('data-fora', !isIntersecting);
                    if (isIntersecting) target.setAttribute('data-visivel', '');
                });
            },
            { rootMargin: '0px 0px -100px' },
        );
        document.querySelectorAll('[data-cena]').forEach((scene) => observer.observe(scene));
        /* o CSS só esconde as entradas com esta classe: sem observador, tudo fica à vista */
        document.documentElement.classList.add('movimento');

        return () => {
            observer.disconnect();
            document.documentElement.classList.remove('movimento');
        };
    }, []);
}
