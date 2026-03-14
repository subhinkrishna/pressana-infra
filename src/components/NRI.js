import { FiArrowRight } from 'react-icons/fi';
import { MdVerified, MdSecurity, MdSupportAgent } from 'react-icons/md';
import { FaGlobe, FaFileContract, FaUniversity } from 'react-icons/fa';
import useInView from '../utils/useInView';

const nriReasons = [
    { icon: MdSecurity, title: 'Safe & Legal', desc: 'FEMA-compliant transactions. NRI-friendly documentation and power-of-attorney support.' },
    { icon: FaUniversity, title: 'Bank Loan Support', desc: 'Tied up with leading nationalized and private banks for hassle-free NRI loan processing.' },
    { icon: MdSupportAgent, title: 'Remote Management', desc: 'Dedicated NRI desk. WhatsApp and video call consultations in Tamil & English.' },
    { icon: FaFileContract, title: 'End-to-End Assistance', desc: 'Registration, EC, patta — we handle every document while you stay abroad.' },
    { icon: FaGlobe, title: 'Repatriation Ready', desc: 'Profit repatriation upto the original investment amount as per RBI guidelines.' },
    { icon: MdVerified, title: 'High ROI Plots', desc: "Coimbatore's fastest-growing micro-markets. Ideal for long-term appreciation or NRI home-building." },
];

const NRI = () => {
    const [ref, inView] = useInView();

    return (
        <section id="nri" className="bg-primary-950 py-20 md:py-28 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div
                    ref={ref}
                    className="grid lg:grid-cols-2 gap-16 items-center"
                >

                    {/* Left: Text */}
                    <div
                        className={`transition-all duration-800 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                            }`}
                    >
                        <span className="inline-block text-gradient-secondary text-sm font-bold tracking-widest uppercase mb-4">
                            NRI Services
                        </span>
                        <h2 className="font-serif font-bold text-white text-4xl md:text-5xl leading-tight mb-6">
                            Invest in India
                            <span className="block text-gradient-secondary italic">From Anywhere</span>
                            in the World
                        </h2>
                        <p className="text-white/65 text-lg leading-relaxed mb-8">
                            Thousands of NRIs across the Gulf, USA, UK, and Singapore trust Pressana Infra
                            to manage their land investments in Coimbatore. Our dedicated NRI desk ensures
                            your investment is safe, transparent, and rewarding — without a single trip back home.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="https://wa.me/916384444700?text=Hi%2C%20I%27m%20an%20NRI%20interested%20in%20investing%20in%20Pressana%20Infra%20plots.%20Please%20share%20details."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center justify-center gap-3 bg-gradient-secondary hover:brightness-110 text-primary-950 font-bold px-8 py-4 rounded-full transition-all duration-300 hover:scale-[1.03] shadow-xl shadow-secondary-400/20"
                            >
                                NRI Enquiry
                                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="tel:+916384444700"
                                className="inline-flex items-center justify-center gap-3 border border-white/20 hover:border-secondary-400/50 text-white hover:text-secondary-400 font-semibold px-8 py-4 rounded-full transition-all duration-300"
                            >
                                Call Our NRI Desk
                            </a>
                        </div>
                    </div>

                    {/* Right: Reason cards */}
                    <div
                        className={`grid sm:grid-cols-2 gap-4 transition-all duration-800 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                            }`}
                        style={{ transitionDelay: '200ms' }}
                    >
                        {nriReasons.map((r, i) => {
                            const Icon = r.icon;
                            return (
                                <div
                                    key={r.title}
                                    className={`bg-white/5 border border-white/10 rounded-xl p-5 hover:border-secondary-400/30 hover:bg-white/8 transition-all duration-400 group ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                                        }`}
                                    style={{ transitionDelay: `${200 + i * 100}ms` }}
                                >
                                    <div className="w-10 h-10 rounded-lg bg-secondary-400/15 flex items-center justify-center mb-3 group-hover:bg-secondary-400/25 transition-colors">
                                        <Icon className="w-5 h-5 text-secondary-400" />
                                    </div>
                                    <h4 className="font-semibold text-white text-sm mb-1.5">{r.title}</h4>
                                    <p className="text-white/50 text-xs leading-relaxed">{r.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NRI;
