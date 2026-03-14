import { useState, useEffect } from 'react';
import { FiPhone, FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import logo from '../assets/images/pressana logo.png';

const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Projects', href: '#projects' },
    { label: 'About Us', href: '#whyus' },
    { label: 'NRI', href: '#nri' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const navBgClass = scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-xl shadow-black/10 py-2 border-b border-primary-950/10'
        : 'bg-gradient-to-b from-black/50 to-transparent py-5';
    const navLinkClass = scrolled
        ? 'text-primary-950/80 hover:text-primary-950'
        : 'text-white/85 hover-text-gradient-secondary';
    const phoneClass = scrolled
        ? 'text-primary-950 hover:text-primary-900'
        : 'text-secondary-400 hover:text-secondary-300';
    const mobileToggleClass = scrolled
        ? 'text-primary-950 hover:bg-primary-950/5'
        : 'text-white hover:bg-white/10';
    const mobilePanelClass = scrolled
        ? 'bg-white/98 backdrop-blur-md border-t border-primary-950/10'
        : 'bg-primary-950/98 backdrop-blur-md border-t border-white/10';
    const mobileLinkClass = scrolled
        ? 'text-primary-950/85 hover:text-primary-950 hover:bg-primary-950/5'
        : 'text-white/85 hover-text-gradient-secondary hover:bg-white/5';
    const mobilePhoneClass = scrolled
        ? 'text-primary-950/90 hover:text-primary-950'
        : 'text-secondary-400 hover:text-secondary-300';
    const mobileDividerClass = scrolled ? 'border-primary-950/10' : 'border-white/10';

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollTo = (href) => {
        setMenuOpen(false);
        setTimeout(() => {
            document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBgClass}`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo */}
                <button
                    onClick={() => scrollTo('#hero')}
                    className="flex-shrink-0 bg-white/95 rounded-xl px-3 py-1.5 shadow-lg shadow-black/10"
                >
                    <img src={logo} alt="Pressana Infra" className="h-8 md:h-10 w-auto" />
                </button>

                {/* Desktop Links */}
                <ul className="hidden lg:flex items-center gap-7">
                    {navLinks.map((l) => (
                        <li key={l.label}>
                            <button
                                onClick={() => scrollTo(l.href)}
                                className={`${navLinkClass} text-sm font-medium tracking-wide transition-colors duration-200 relative group`}
                            >
                                {l.label}
                                <span className={`absolute -bottom-0.5 left-0 w-0 h-px ${scrolled ? 'bg-primary-950' : 'bg-gradient-to-r from-secondary-400 to-secondary-500'} group-hover:w-full transition-all duration-300`} />
                            </button>
                        </li>
                    ))}
                </ul>

                {/* Desktop CTAs */}
                <div className="hidden lg:flex items-center gap-4">
                    <a
                        href="tel:+916384444700"
                        className={`flex items-center gap-1.5 text-sm font-semibold transition-colors ${phoneClass}`}
                    >
                        <FiPhone className="w-4 h-4" />
                        +91 63844 44700
                    </a>
                    <a
                        href="https://wa.me/916384444700?text=Hi%2C%20I%27m%20interested%20in%20Pressana%20Infra%20plots.%20Please%20share%20details."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-gradient-secondary hover:brightness-110 text-primary-950 font-bold text-sm px-5 py-2.5 rounded-full transition-all duration-300 shadow-lg shadow-secondary-400/25 hover:scale-105"
                    >
                        <FaWhatsapp className="w-4 h-4" />
                        WhatsApp
                    </a>
                </div>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className={`lg:hidden p-2 rounded-lg transition-colors ${mobileToggleClass}`}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            <div
                className={`lg:hidden overflow-hidden transition-all duration-400 ${menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className={`${mobilePanelClass} px-4 pt-4 pb-6`}>
                    <ul className="space-y-1 mb-5">
                        {navLinks.map((l) => (
                            <li key={l.label}>
                                <button
                                    onClick={() => scrollTo(l.href)}
                                    className={`block w-full text-left py-3 px-3 rounded-lg text-base font-medium transition-all ${mobileLinkClass}`}
                                >
                                    {l.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className={`flex flex-col gap-3 pt-4 border-t ${mobileDividerClass}`}>
                        <a
                            href="tel:+916384444700"
                            className={`flex items-center gap-2 font-semibold py-2 transition-colors ${mobilePhoneClass}`}
                        >
                            <FiPhone className="w-4 h-4" />
                            +91 63844 44700
                        </a>
                        <a
                            href="https://wa.me/916384444700?text=Hi%2C%20I%27m%20interested%20in%20Pressana%20Infra%20plots.%20Please%20share%20details."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 bg-gradient-secondary text-primary-950 font-bold py-3.5 rounded-full text-base"
                        >
                            <FaWhatsapp className="w-5 h-5" />
                            WhatsApp Us Now
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
