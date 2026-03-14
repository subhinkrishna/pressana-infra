import { FiClock } from 'react-icons/fi';
import { MdLocalHospital, MdSchool, MdAirplanemodeActive, MdTrain } from 'react-icons/md';
import { FaRoad, FaShoppingBag } from 'react-icons/fa';
import useInView from '../utils/useInView';

const connectivity = [
    { icon: MdAirplanemodeActive, label: 'Coimbatore Airport', distance: '20 min' },
    { icon: MdTrain, label: 'Railway Station', distance: '10 min' },
    { icon: MdSchool, label: 'Top Schools & Colleges', distance: '5 min' },
    { icon: MdLocalHospital, label: 'Hospitals & Clinics', distance: '8 min' },
    { icon: FaShoppingBag, label: 'Malls & Markets', distance: '5 min' },
    { icon: FaRoad, label: 'Avinashi Road (NH)', distance: 'Adjacent' },
];

const Location = () => {
    const [ref, inView] = useInView();

    return (
        <section id="location" className="bg-primary-950 py-20 md:py-28 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div
                    ref={ref}
                    className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    <span className="inline-block text-gradient-secondary text-sm font-bold tracking-widest uppercase mb-3">
                        Location Advantage
                    </span>
                    <h2 className="font-serif font-bold text-white text-4xl md:text-5xl mb-4">
                        Strategically Located
                    </h2>
                    <p className="text-white/55 text-lg max-w-xl mx-auto">
                        Our projects are placed at the growth epicentre of Coimbatore and Pollachi —
                        connected to everything that matters.
                    </p>
                    <div className="w-20 h-0.5 bg-gradient-secondary mx-auto mt-6" />
                </div>

                <div
                    className={`grid lg:grid-cols-3 gap-8 transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                    style={{ transitionDelay: '200ms' }}
                >
                    {/* Connectivity chips */}
                    <div className="lg:col-span-1 flex flex-col justify-center gap-3">
                        {connectivity.map((c, i) => {
                            const Icon = c.icon;
                            return (
                                <div
                                    key={c.label}
                                    className={`flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 hover:border-secondary-400/30 transition-all duration-400 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                                        }`}
                                    style={{ transitionDelay: `${250 + i * 80}ms` }}
                                >
                                    <div className="w-10 h-10 rounded-lg bg-secondary-400/15 flex items-center justify-center flex-shrink-0">
                                        <Icon className="w-5 h-5 text-secondary-400" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-white text-sm font-medium leading-tight">{c.label}</div>
                                    </div>
                                    <div className="flex items-center gap-1 text-secondary-400 text-xs font-bold flex-shrink-0">
                                        <FiClock className="w-3 h-3" />
                                        {c.distance}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Map */}
                    <div
                        className={`lg:col-span-2 rounded-2xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-800 ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                            }`}
                        style={{ transitionDelay: '350ms' }}
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d102130.3025233159!2d76.88162182976089!3d10.993042241469258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sPressana%20Infra!5e1!3m2!1sen!2sus!4v1773425575036!5m2!1sen!2sus"
                            width="100%"
                            height="420"
                            style={{ border: 0, display: 'block' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Pressana Infra Location"
                        />
                    </div>
                </div>

                {/* Address strip */}
                <div
                    className={`mt-10 flex flex-col md:flex-row items-center justify-center gap-4 text-white/50 text-sm transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0'
                        }`}
                    style={{ transitionDelay: '500ms' }}
                >
                    <span className="flex items-center gap-1.5">
                        <span className="text-secondary-400">&#9679;</span>
                        730/1, Avinashi Rd, Race Course, Coimbatore, Tamil Nadu 641018
                    </span>
                    <span className="hidden md:inline text-white/20">|</span>
                    <a href="tel:+916384444700" className="hover:text-secondary-400 transition-colors">
                        +91 63844 44700
                    </a>
                    <span className="hidden md:inline text-white/20">|</span>
                    <a
                        href="mailto:info@pressanainfra.com"
                        className="hover:text-secondary-400 transition-colors"
                    >
                        info@pressanainfra.com
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Location;
