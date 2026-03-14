import { useEffect, useState } from 'react';
import { FaHome, FaBuilding, FaStar, FaUsers } from 'react-icons/fa';
import useInView from '../utils/useInView';

const stats = [
    { value: 31, suffix: '+', label: 'Years of Excellence', icon: FaStar },
    { value: 500, suffix: '+', label: 'Plots Delivered', icon: FaHome },
    { value: 3, suffix: '', label: 'Active Projects', icon: FaBuilding },
    { value: 850, suffix: '+', label: 'Happy Families', icon: FaUsers },
];

const CountUp = ({ target, suffix, inView }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let cur = 0;
        let step = 0;
        const timer = setInterval(() => {
            step++;
            cur = Math.min(Math.round(increment * step), target);
            setCount(cur);
            if (step >= steps) clearInterval(timer);
        }, duration / steps);
        return () => clearInterval(timer);
    }, [inView, target]);

    return (
        <span>
            {count}
            {suffix}
        </span>
    );
};

const Stats = () => {
    const [ref, inView] = useInView();

    return (
        <section ref={ref} className="relative overflow-hidden bg-primary-950 py-16 md:py-20">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(215,172,72,0.18),transparent_42%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.08),transparent_35%)]" />
            <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary-400/70 to-transparent" />
            <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-secondary-400/45 to-transparent" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-12">
                    <p className="text-gradient-secondary text-xs md:text-sm font-bold uppercase tracking-[0.22em] mb-3">
                        Pressana by Numbers
                    </p>
                    <h2 className="font-serif text-white text-3xl md:text-4xl font-bold">
                        Proven Track Record. Trusted Outcomes.
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                    {stats.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <div
                                key={s.label}
                                className={`relative group flex flex-col items-center text-center rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-sm px-6 py-7 md:py-8 transition-all duration-700 hover:-translate-y-1 hover:border-secondary-400/50 hover:shadow-2xl hover:shadow-black/20 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                    }`}
                                style={{ transitionDelay: `${i * 120}ms` }}
                            >
                                <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-secondary-400/70 to-transparent opacity-70" />

                                <div className="w-14 h-14 rounded-2xl bg-secondary-400/15 border border-secondary-400/40 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                                    <Icon className="w-5 h-5 text-secondary-400" />
                                </div>

                                <div className="text-4xl md:text-5xl font-serif font-bold text-white mb-1.5">
                                    <CountUp target={s.value} suffix={s.suffix} inView={inView} />
                                </div>

                                <div className="text-gradient-secondary text-[11px] font-semibold uppercase tracking-[0.16em] mb-2">
                                    {s.label}
                                </div>

                                <div className="w-10 h-px bg-secondary-400/55" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Stats;
