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
        <section ref={ref} className="bg-secondary-400 py-14 md:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
                    {stats.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <div
                                key={s.label}
                                className={`flex flex-col items-center text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                    }`}
                                style={{ transitionDelay: `${i * 120}ms` }}
                            >
                                <div className="w-12 h-12 rounded-full bg-primary-950/15 flex items-center justify-center mb-3">
                                    <Icon className="w-5 h-5 text-primary-950" />
                                </div>
                                <div className="text-4xl md:text-5xl font-serif font-bold text-primary-950 mb-1.5">
                                    <CountUp target={s.value} suffix={s.suffix} inView={inView} />
                                </div>
                                <div className="text-primary-950/70 text-xs font-semibold uppercase tracking-widest">
                                    {s.label}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Stats;
