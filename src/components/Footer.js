import { FiPhone, FiMail, FiMapPin, FiInstagram, FiFacebook } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';
import logo from '../assets/images/pressana logo.png';

const quickLinks = [
    { label: 'Overview', href: '#hero' },
    { label: 'Projects', href: '#projects' },
    { label: 'Why Us', href: '#whyus' },
    { label: 'NRI Services', href: '#nri' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
    { label: 'FAQ', href: '#faq' },
];

const projects = [
    { label: 'Urban Cloud – Coimbatore', href: '#projects' },
    { label: 'Grand Vista – Pollachi', href: '#projects' },
    { label: 'Golden Grove – Coimbatore', href: '#projects' },
    { label: 'Commercial Plots', href: '#projects' },
];

const trustBadges = ['RERA Registered', 'DTCP Approved', 'Clear Title', 'Bank Loan Eligible'];

const Footer = () => {
    const scrollTo = (href) =>
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

    return (
        <footer className="bg-primary-950">
            {/* Gold top accent */}
            <div className="h-0.5 bg-gradient-to-r from-transparent via-secondary-400 to-secondary-500" />

            {/* Main footer body */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                    {/* Brand column */}
                    <div className="lg:col-span-1">
                        <img src={logo} alt="Pressana Infra" className="h-12 w-auto mb-5" />
                        <p className="text-white/50 text-sm leading-relaxed mb-5">
                            Coimbatore's trusted real estate partner for 31+ years. RERA & DTCP approved
                            residential and commercial plots across Kongu Nadu.
                        </p>
                        <div className="flex flex-wrap gap-1.5 mb-6">
                            {trustBadges.map((b) => (
                                <span
                                    key={b}
                                    className="flex items-center gap-1 bg-white/8 border border-white/10 rounded-full px-2.5 py-1 text-white/60 text-[10px] font-medium"
                                >
                                    <MdVerified className="text-secondary-400 w-3 h-3" />
                                    {b}
                                </span>
                            ))}
                        </div>
                        {/* Socials */}
                        <div className="flex items-center gap-3">
                            <a
                                href="https://www.instagram.com/pressanainfra/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-white/8 border border-white/10 hover:bg-secondary-400/20 hover:border-secondary-400/40 flex items-center justify-center text-white/60 hover:text-secondary-400 transition-all duration-200"
                                aria-label="Instagram"
                            >
                                <FiInstagram className="w-4 h-4" />
                            </a>
                            <a
                                href="https://www.facebook.com/urbancloudbypressana/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-white/8 border border-white/10 hover:bg-secondary-400/20 hover:border-secondary-400/40 flex items-center justify-center text-white/60 hover:text-secondary-400 transition-all duration-200"
                                aria-label="Facebook"
                            >
                                <FiFacebook className="w-4 h-4" />
                            </a>
                            <a
                                href="https://wa.me/916384444700"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-white/8 border border-white/10 hover:bg-secondary-400/20 hover:border-secondary-400/40 flex items-center justify-center text-white/60 hover:text-secondary-400 transition-all duration-200"
                                aria-label="WhatsApp"
                            >
                                <FaWhatsapp className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5">
                            {quickLinks.map((l) => (
                                <li key={l.label}>
                                    <button
                                        onClick={() => scrollTo(l.href)}
                                        className="text-white/50 hover-text-gradient-secondary text-sm transition-colors duration-200 text-left"
                                    >
                                        {l.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Projects */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
                            Our Projects
                        </h4>
                        <ul className="space-y-2.5">
                            {projects.map((p) => (
                                <li key={p.label}>
                                    <button
                                        onClick={() => scrollTo(p.href)}
                                        className="text-white/50 hover-text-gradient-secondary text-sm transition-colors duration-200 text-left"
                                    >
                                        {p.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
                            Contact Us
                        </h4>
                        <div className="space-y-4">
                            <a href="tel:+916384444700" className="flex items-start gap-3 group">
                                <FiPhone className="w-4 h-4 text-secondary-400 mt-0.5 flex-shrink-0" />
                                <span className="text-white/55 group-hover:text-secondary-400 text-sm transition-colors">
                                    +91 63844 44700
                                </span>
                            </a>
                            <a href="mailto:info@pressanainfra.com" className="flex items-start gap-3 group">
                                <FiMail className="w-4 h-4 text-secondary-400 mt-0.5 flex-shrink-0" />
                                <span className="text-white/55 group-hover:text-secondary-400 text-sm transition-colors break-all">
                                    info@pressanainfra.com
                                </span>
                            </a>
                            <div className="flex items-start gap-3">
                                <FiMapPin className="w-4 h-4 text-secondary-400 mt-0.5 flex-shrink-0" />
                                <span className="text-white/55 text-sm leading-relaxed">
                                    730/1, Avinashi Rd, Race Course,<br />
                                    Coimbatore, Tamil Nadu 641018
                                </span>
                            </div>
                        </div>

                        {/* Final CTA */}
                        <a
                            href="https://wa.me/916384444700?text=Hi%2C%20I%27m%20interested%20in%20Pressana%20Infra%20plots."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 flex items-center justify-center gap-2 bg-gradient-secondary hover:brightness-110 text-primary-950 font-bold text-sm py-3 rounded-full transition-all duration-300 hover:scale-[1.03]"
                        >
                            <FaWhatsapp className="w-4 h-4" />
                            WhatsApp for Enquiry
                        </a>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-white/35 text-xs text-center sm:text-left">
                        © {new Date().getFullYear()} Pressana Infra. All Rights Reserved.
                        RERA & DTCP Approved Projects.
                    </p>
                    <div className="flex items-center gap-5">
                        <button
                            onClick={() => scrollTo('#hero')}
                            className="text-white/35 hover-text-gradient-secondary text-xs transition-colors"
                        >
                            Privacy Policy
                        </button>
                        <button
                            onClick={() => scrollTo('#hero')}
                            className="text-white/35 hover-text-gradient-secondary text-xs transition-colors"
                        >
                            Terms & Conditions
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
