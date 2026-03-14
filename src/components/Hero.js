import { FiArrowRight, FiCalendar, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';
import heroBg from '../assets/images/Urban cloud.jpg';
import projectCardImg from '../assets/images/Grand Vista.avif';

const trustBadges = [
    'RERA Approved',
    'DTCP Certified',
    'Clear Title Guarantee',
    'Bank Loan Ready',
    'Gated Community',
];

const Hero = () => {
    const scrollTo = (id) =>
        document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background image */}
            <div
                className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[10s] ease-out"
                style={{ backgroundImage: `url(${heroBg})` }}
            />

            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-950/80 to-primary-950/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/20 to-transparent" />

            {/* Decorative gold line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary-400 to-secondary-500" />

            {/* Main content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 w-full">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">

                    <div className="lg:col-span-7 max-w-3xl">

                        {/* Eyebrow badge */}
                        <div className="inline-flex items-center gap-2 bg-secondary-400/15 border border-secondary-400/30 rounded-full px-5 py-2 mb-8 animate-fadeIn">
                            <MdVerified className="text-secondary-400 w-4 h-4 flex-shrink-0" />
                            <span className="text-gradient-secondary text-sm font-semibold tracking-wide">
                                31+ Years of Excellence · Kongu Nadu's Trusted Name
                            </span>
                        </div>

                        {/* Headline */}
                        <h1 className="font-serif font-bold text-white leading-[1.1] mb-6 animate-slideUp">
                            <span className="block text-5xl sm:text-6xl lg:text-7xl">Secure Your</span>
                            <span className="block text-5xl sm:text-6xl lg:text-7xl text-gradient-secondary italic">
                                Dream Plot
                            </span>
                            <span className="block text-4xl sm:text-5xl lg:text-6xl">in Coimbatore</span>
                        </h1>

                        {/* Sub-headline */}
                        <p
                            className="text-lg sm:text-xl text-white/75 max-w-2xl mb-10 leading-relaxed font-light animate-fadeIn"
                            style={{ animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards' }}
                        >
                            Premium RERA & DTCP approved residential and commercial plots across Coimbatore
                            and Pollachi. Transparent process, clear titles, and unmatched connectivity —
                            built on three decades of trust.
                        </p>

                        {/* Trust chips */}
                        <div
                            className="flex flex-wrap gap-2.5 mb-10 animate-fadeIn"
                            style={{ animationDelay: '0.5s', opacity: 0, animationFillMode: 'forwards' }}
                        >
                            {trustBadges.map((b) => (
                                <span
                                    key={b}
                                    className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-3.5 py-1.5 text-white text-xs font-medium"
                                >
                                    <MdVerified className="text-secondary-400 w-3.5 h-3.5 flex-shrink-0" />
                                    {b}
                                </span>
                            ))}
                        </div>

                        {/* CTA buttons */}
                        <div
                            className="flex flex-col sm:flex-row gap-4 animate-slideUp"
                            style={{ animationDelay: '0.65s', opacity: 0, animationFillMode: 'forwards' }}
                        >
                            <button
                                onClick={() => scrollTo('#contact')}
                                className="group flex items-center justify-center gap-3 bg-gradient-secondary hover:brightness-110 text-primary-950 font-bold text-base px-8 py-4 rounded-full transition-all duration-300 shadow-2xl shadow-secondary-400/30 hover:shadow-secondary-400/50 hover:scale-[1.03]"
                            >
                                <FiCalendar className="w-5 h-5" />
                                Book Free Site Visit
                                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                            </button>

                            <a
                                href="https://wa.me/916384444700?text=Hi%2C%20I%27m%20interested%20in%20Pressana%20Infra%20plots.%20Please%20share%20details."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 hover:border-white/50 text-white font-bold text-base px-8 py-4 rounded-full transition-all duration-300"
                            >
                                <FaWhatsapp className="w-5 h-5 text-green-400" />
                                WhatsApp Us Now
                            </a>
                        </div>
                    </div>

                    {/* Hero spotlight card */}
                    <div
                        className="lg:col-span-5 animate-scaleIn"
                        style={{ animationDelay: '0.7s', opacity: 0, animationFillMode: 'forwards' }}
                    >
                        <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden shadow-2xl shadow-black/40">
                            <div className="relative h-52 sm:h-64">
                                <img
                                    src={projectCardImg}
                                    alt="Grand Vista by Pressana Infra"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-950/10 to-transparent" />
                                <span className="absolute top-4 left-4 bg-gradient-secondary text-primary-950 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                                    Limited Plots
                                </span>
                                <span className="absolute top-4 right-4 bg-primary-950/80 border border-secondary-400/50 text-secondary-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                                    DTCP + RERA
                                </span>
                                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                                    <div>
                                        <p className="text-white/75 text-xs uppercase tracking-widest mb-1">Featured Project</p>
                                        <h3 className="font-serif text-white text-2xl font-bold">Grand Vista</h3>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-white/60 text-[11px]">Starting From</p>
                                        <p className="text-gradient-secondary font-bold text-lg">Premium Range</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 sm:p-6">
                                <div className="flex items-center gap-2 text-white/75 text-sm mb-4">
                                    <FiMapPin className="w-4 h-4 text-secondary-400" />
                                    Pollachi, Coimbatore District
                                </div>

                                <div className="grid grid-cols-3 gap-2 mb-5">
                                    <div className="bg-white/10 rounded-xl p-3 text-center">
                                        <p className="text-white text-xs font-semibold">Premium</p>
                                        <p className="text-white/50 text-[10px] mt-0.5">Positioning</p>
                                    </div>
                                    <div className="bg-white/10 rounded-xl p-3 text-center">
                                        <p className="text-white text-xs font-semibold">Secured</p>
                                        <p className="text-white/50 text-[10px] mt-0.5">Community</p>
                                    </div>
                                    <div className="bg-white/10 rounded-xl p-3 text-center">
                                        <p className="text-white text-xs font-semibold">High</p>
                                        <p className="text-white/50 text-[10px] mt-0.5">Appreciation</p>
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-3">
                                    <button
                                        onClick={() => scrollTo('#projects')}
                                        className="group flex-1 flex items-center justify-center gap-2 bg-gradient-secondary hover:brightness-110 text-primary-950 font-bold text-sm px-4 py-3 rounded-full transition-all duration-300"
                                    >
                                        View All Projects
                                        <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                    <a
                                        href="https://wa.me/916384444700?text=Hi%2C%20I%20want%20details%20for%20Grand%20Vista.%20Please%20share%20availability."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 border border-white/30 hover:border-secondary-400/50 text-white hover:text-secondary-400 font-semibold text-sm px-4 py-3 rounded-full transition-all duration-300"
                                    >
                                        <FaWhatsapp className="w-4 h-4" />
                                        Enquire
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
                <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase">Explore</span>
                <div className="w-px h-10 bg-gradient-to-b from-secondary-400/60 to-transparent" />
            </div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary-950 to-transparent" />
        </section>
    );
};

export default Hero;
