import { FiArrowRight, FiMapPin } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import { FaRulerCombined, FaTree } from 'react-icons/fa';
import useInView from '../utils/useInView';
import urbanCloudImg from '../assets/images/Urban cloud.jpg';
import grandVistaImg from '../assets/images/Grand Vista.avif';

const projects = [
    {
        name: 'Urban Cloud',
        tagline: 'Luxury Villa Plots · City Living Redefined',
        location: 'Near Avinashi Road, Coimbatore',
        image: urbanCloudImg,
        badge: 'Phase 3 Open',
        badgeColor: 'bg-green-500',
        area: '5.6 Acres',
        units: '80 Villa Plots',
        size: '3 – 6 Cents',
        highlights: ['Within city limits', 'Premium gated community', 'High appreciation zone'],
        approval: ['DTCP', 'RERA'],
        href: '#contact',
    },
    {
        name: 'Grand Vista',
        tagline: 'Premium Secured Community',
        location: 'Pollachi, Coimbatore District',
        image: grandVistaImg,
        badge: 'Limited Plots',
        badgeColor: 'bg-gradient-secondary',
        area: 'Premium Layout',
        units: 'Villa Plots',
        size: 'Customisable',
        highlights: ['Luxury gated township', 'Eco-friendly green belt', 'Superb connectivity'],
        approval: ['DTCP', 'RERA'],
        href: '#contact',
    },
    {
        name: 'Golden Grove',
        tagline: 'DTCP Approved Plots · Nanjundapuram',
        location: 'Nanjundapuram, Coimbatore',
        image: 'https://pressanainfra.com/wp-content/uploads/2025/10/500x500-px-Nanjundapuram-Website-Banner-2.jpg',
        badge: 'New Launch',
        badgeColor: 'bg-gradient-secondary',
        area: 'Prime Layout',
        units: 'Residential Plots',
        size: 'Multiple Sizes',
        highlights: ['Approved layout', 'Clear title', 'Investment-grade location'],
        approval: ['DTCP'],
        href: '#contact',
    },
];

const Projects = () => {
    const [ref, inView] = useInView();

    return (
        <section id="projects" ref={ref} className="bg-primary-950 py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section header */}
                <div
                    className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    <span className="inline-block text-gradient-secondary text-sm font-bold tracking-widest uppercase mb-3">
                        Our Ventures
                    </span>
                    <h2 className="font-serif font-bold text-white text-4xl md:text-5xl mb-4">
                        Premium Projects
                    </h2>
                    <p className="text-white/55 text-lg max-w-2xl mx-auto">
                        Every plot is a promise — legally sound, strategically located, and built
                        for tomorrow's value.
                    </p>
                    <div className="w-20 h-0.5 bg-gradient-secondary mx-auto mt-6" />
                </div>

                {/* Cards grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((p, i) => (
                        <div
                            key={p.name}
                            className={`group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-secondary-400/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-secondary-400/10 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                }`}
                            style={{ transitionDelay: `${i * 150}ms` }}
                        >
                            {/* Image */}
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={p.image}
                                    alt={p.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-primary-950/20 to-transparent" />

                                {/* Badge */}
                                <span
                                    className={`absolute top-4 left-4 ${p.badgeColor} text-primary-950 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide`}
                                >
                                    {p.badge}
                                </span>

                                {/* Approvals */}
                                <div className="absolute top-4 right-4 flex gap-1.5">
                                    {p.approval.map((a) => (
                                        <span
                                            key={a}
                                            className="flex items-center gap-1 bg-primary-950/80 backdrop-blur-sm border border-secondary-400/50 text-secondary-400 text-[10px] font-bold px-2 py-1 rounded-full"
                                        >
                                            <MdVerified className="w-3 h-3" />
                                            {a}
                                        </span>
                                    ))}
                                </div>

                                {/* Location on image */}
                                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white/80 text-xs">
                                    <FiMapPin className="w-3.5 h-3.5 text-secondary-400 flex-shrink-0" />
                                    {p.location}
                                </div>
                            </div>

                            {/* Body */}
                            <div className="p-6">
                                <h3 className="font-serif font-bold text-white text-2xl mb-1">{p.name}</h3>
                                <p className="text-gradient-secondary text-sm font-medium mb-4">{p.tagline}</p>

                                {/* Plot specs */}
                                <div className="grid grid-cols-3 gap-3 mb-5 p-3 bg-white/5 rounded-xl">
                                    <div className="text-center">
                                        <FaTree className="w-4 h-4 text-secondary-400 mx-auto mb-1" />
                                        <div className="text-white text-xs font-semibold">{p.area}</div>
                                        <div className="text-white/40 text-[10px]">Total Area</div>
                                    </div>
                                    <div className="text-center border-x border-white/10">
                                        <FaRulerCombined className="w-4 h-4 text-secondary-400 mx-auto mb-1" />
                                        <div className="text-white text-xs font-semibold">{p.size}</div>
                                        <div className="text-white/40 text-[10px]">Plot Size</div>
                                    </div>
                                    <div className="text-center">
                                        <MdVerified className="w-4 h-4 text-secondary-400 mx-auto mb-1" />
                                        <div className="text-white text-xs font-semibold">{p.units}</div>
                                        <div className="text-white/40 text-[10px]">Units</div>
                                    </div>
                                </div>

                                {/* Highlights */}
                                <ul className="space-y-1.5 mb-6">
                                    {p.highlights.map((h) => (
                                        <li key={h} className="flex items-center gap-2 text-white/65 text-sm">
                                            <span className="w-1.5 h-1.5 rounded-full bg-secondary-400 flex-shrink-0" />
                                            {h}
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <button
                                    onClick={() => document.querySelector(p.href)?.scrollIntoView({ behavior: 'smooth' })}
                                    className="group/btn w-full flex items-center justify-center gap-2 border border-secondary-400/50 hover:bg-secondary-400 text-secondary-400 hover:text-primary-950 font-semibold text-sm py-3 rounded-xl transition-all duration-300"
                                >
                                    Enquire About {p.name}
                                    <FiArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
