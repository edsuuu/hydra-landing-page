/* em, e não px: com a fonte padrão do navegador maior, o layout muda antes de faltar espaço */
export const media = {
    tablet: '@media (max-width: 73.6875em)',
    mobile: '@media (max-width: 47.9375em)',
    narrow: '@media (max-width: 19.9375em)',
    hover: '@media (hover: hover) and (prefers-reduced-motion: no-preference)',
};

/* os breakpoints do Swiper só aceitam px */
export const rootFontScale = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
