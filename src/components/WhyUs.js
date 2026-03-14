import { MdVerified, MdSupportAgent, MdLocationOn } from 'react-icons/md';
import { FaFileContract, FaHandshake, FaAward, FaSeedling } from 'react-icons/fa';
import { FiCheckCircle } from 'react-icons/fi';
import useInView from '../utils/useInView';

const steps = [
    {
        num: '01',
        icon: MdLocationOn,
        title: 'Choose Your Plot',
        desc: 'Browse our curated residential and commercial plots across Coimbatore and Pollachi — all hand-picked for growth potential.',
    },
    {
        num: '02',
        icon: MdVerified,
        title: 'Legal Verification',
        desc: 'Every plot comes with full DTCP/RERA approval, clear title, and encumbrance certificates. Zero legal risk, guaranteed.',
    },
    {
        num: '03',
        icon: FaFileContract,
        title: 'Transparent Booking',
        desc: 'Straightforward pricing, no hidden charges. We walk you through every document before you sign a single paper.',
    },
    {
        num: '04',
        icon: FaHandshake,
        title: 'Post-Sale Support',
        desc: 'Registration assistance, bank loan coordination, and on-ground support — we stay with you long after the sale.',
    },
];

const reasons = [
    { icon: FaAward, title: '31+ Years of Trust', desc: 'Three decades of real estate expertise across Kongu Nadu with a spotless track record.' },
    { icon: FaFileContract, title: 'Zero Legal Risk', desc: '100% RERA & DTCP approved plots. Every title is clean, every document is verified.' },
    { icon: FaSeedling, title: 'Prime Locations', desc: 'Strategically positioned plots near major highways, IT corridors, hospitals, and schools.' },
    { icon: MdSupportAgent, title: 'Dedicated Advisors', desc: 'Personal relationship managers who speak Tamil and English — no call centre runaround.' },
];

const WhyUs = () => {
    const [headerRef, headerInView] = useInView();
    const [stepsRef, stepsInView] = useInView();
    const [reasonsRef, reasonsInView] = useInView();

    return (
        <section id="whyus" className="bg-white py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section header */}
                <div
                    ref={headerRef}
                    className={`text-center mb-16 transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    <span className="inline-block text-gradient-secondary text-sm font-bold tracking-widest uppercase mb-3">
                        Why Pressana Infra
                    </span>
                    <h2 className="font-serif font-bold text-primary-950 text-4xl md:text-5xl mb-4">
                        Built on Decades of Integrity
                    </h2>
                    <p className="text-primary-950/55 text-lg max-w-2xl mx-auto">
                        We don't just sell plots — we deliver peace of mind, legal clarity, and
                        long-term value appreciation.
                    </p>
                    <div className="w-20 h-0.5 bg-gradient-secondary mx-auto mt-6" />
                </div>

                {/* Process steps */}
                <div
                    ref={stepsRef}
                    className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
                >
                    {steps.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <div
                                key={s.num}
                                className={`relative bg-primary-950/4 border border-primary-950/8 rounded-2xl p-6 hover:border-secondary-400/40 hover:shadow-xl transition-all duration-500 group ${stepsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                    }`}
                                style={{ transitionDelay: `${i * 120}ms` }}
                            >
                                {/* Step number */}
                                <div className="text-6xl font-serif font-bold text-secondary-400/15 absolute top-3 right-4 select-none leading-none">
                                    {s.num}
                                </div>
                                {/* Icon */}
                                <div className="w-12 h-12 rounded-xl bg-primary-950 flex items-center justify-center mb-4 group-hover:bg-secondary-400 transition-colors duration-300">
                                    <Icon className="w-5 h-5 text-secondary-400 group-hover:text-primary-950 transition-colors duration-300" />
                                </div>
                                <h3 className="font-serif font-bold text-primary-950 text-lg mb-2">{s.title}</h3>
                                <p className="text-primary-950/60 text-sm leading-relaxed">{s.desc}</p>

                                {/* Connector line (desktop) */}
                                {i < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-secondary-400/40" />
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Reasons grid */}
                <div
                    ref={reasonsRef}
                    className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {reasons.map((r, i) => {
                        const Icon = r.icon;
                        return (
                            <div
                                key={r.title}
                                className={`text-center p-6 transition-all duration-700 ${reasonsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                                    }`}
                                style={{ transitionDelay: `${i * 120}ms` }}
                            >
                                <div className="w-16 h-16 rounded-full bg-secondary-400/15 flex items-center justify-center mx-auto mb-4">
                                    <Icon className="w-6 h-6 text-secondary-400" />
                                </div>
                                <h4 className="font-serif font-bold text-primary-950 text-lg mb-2">{r.title}</h4>
                                <p className="text-primary-950/55 text-sm leading-relaxed">{r.desc}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom trust bar */}
                <div
                    className={`mt-16 flex flex-wrap justify-center gap-4 transition-all duration-700 ${reasonsInView ? 'opacity-100' : 'opacity-0'
                        }`}
                    style={{ transitionDelay: '400ms' }}
                >
                    {['RERA Registered', 'DTCP Approved', 'Bank Loan Eligible', 'Clear Title', 'Gated Community', 'Award Winning Builder'].map((t) => (
                        <span
                            key={t}
                            className="flex items-center gap-1.5 bg-primary-950/5 border border-primary-950/15 rounded-full px-4 py-2 text-primary-950 text-xs font-semibold"
                        >
                            <FiCheckCircle className="text-secondary-400 w-3.5 h-3.5" />
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
