import { CSSProperties, MouseEvent, useEffect, useRef, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Header, Logo, Toggle, Panel, Buttons, Links, ParamsLink, LogoText, LogoImg } from './styled';
import Button from '../Button';
import hydraLogo from '../../assets/hydra-logo.svg';
import lettersR from '../../assets/lettersR.svg';
import lettersA from '../../assets/lettersA.svg';
import lettersH from '../../assets/lettersH.svg';
import lettersY from '../../assets/lettersY.svg';
import lettersD from '../../assets/lettersD.svg';

const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Technologies', href: '#technologies' },
    { label: 'How To', href: '#how-to' },
];

const letters = [
    { url: lettersH, width: 12 },
    { url: lettersY, width: 15 },
    { url: lettersD, width: 12 },
    { url: lettersR, width: 12 },
    { url: lettersA, width: 14 },
];

const Menu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isOpen) return;

        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;

            setIsOpen(false);
            toggle.current?.focus();
        };

        document.addEventListener('keydown', closeOnEscape);
        return () => document.removeEventListener('keydown', closeOnEscape);
    }, [isOpen]);

    const closeOnLink = (event: MouseEvent) => {
        if ((event.target as Element).closest('a')) setIsOpen(false);
    };

    return (
        <Header>
            <Logo>
                <LogoImg>
                    <img src={hydraLogo} alt="Hydra" width={114} height={119} />
                </LogoImg>
                <LogoText>
                    {letters.map((letter, index) => (
                        <img key={letter.url} src={letter.url} alt="" width={letter.width} height={46} style={{ '--ordem': index } as CSSProperties} />
                    ))}
                </LogoText>
            </Logo>
            <Toggle ref={toggle} type="button" aria-label="Menu" aria-expanded={isOpen} aria-controls="menu" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
            </Toggle>
            <Panel id="menu" $isOpen={isOpen} onClick={closeOnLink}>
                <Links aria-label="Main">
                    {links.map((link) => (
                        <ParamsLink key={link.href} href={link.href}>
                            {link.label}
                        </ParamsLink>
                    ))}
                </Links>
                <Buttons>
                    <Button primary={true} text="Contact" href="#contact" />
                    <Button primary={false} text="Join Hydra" href="#join" />
                </Buttons>
            </Panel>
        </Header>
    );
};

export default Menu;
