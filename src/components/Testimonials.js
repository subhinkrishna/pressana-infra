import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { FiMapPin } from 'react-icons/fi';
import useInView from '../utils/useInView';

const testimonials = [
    {
        name: 'Karthikeyan R.',
        location: 'Coimbatore',
        rating: 5,
        role: 'Bought a plot in Urban Cloud',
        text: 'I was skeptical about investing in real estate but the team at Pressana Infra made the entire process transparent and smooth. The DTCP and RERA approvals gave me complete confidence. Highly recommend Urban Cloud!',
        initial: 'K',
    },
    {
        name: 'Priya S.',
        location: 'Dubai, UAE',
        rating: 5,
        role: 'NRI investor · Golden Grove',
        text: "As an NRI it's hard to trust anyone with a land investment back home. Pressana Infra's dedicated NRI team managed everything — documents, registration, even site photos. Could not have asked for better service.",
        initial: 'P',
    },
    {
        name: 'Murugan V.',
        location: 'Pollachi',
        rating: 5,
        role: 'Invested in Grand Vista',
        text: 'The location of Grand Vista is excellent. Clear title, proper drainage and road infrastructure, and a very professional team. The value of my plot has already appreciated significantly. Worth every rupee.',
        initial: 'M',
    },
    {
        name: 'Suganya T.',
        location: 'Chennai',
        rating: 5,
        role: 'Purchased at Urban Cloud',
        text: "My family was looking for a safe investment near Coimbatore. Pressana Infra guided us patiently, showed us the actual site, explained every document clearly. The team's honesty is what set them apart.",
        initial: 'S',
    },
    {
        name: 'Rajan K.',
        location: 'Erode',
        rating: 5,
        role: 'Commercial plot buyer',
        text: 'I purchased a commercial plot in Coimbatore and the connectivity is excellent — near railway station and bus stand. Pressana Infra made the whole transaction in under 3 weeks. Exceptional efficiency.',
        initial: 'R',
    },
    {
        name: 'Lakshmi M.',
        location: 'Singapore',
        rating: 5,
        role: 'NRI investor · Grand Vista',
        text: 'The video call site tours and WhatsApp updates kept me in the loop at every step. My plot is registered and the returns are looking great already. Pressana Infra is truly a world-class team.',
        initial: 'L',
    },
];

const StarRating = ({ count }) => (
    <div className="flex items-center gap-0.5">
        {Array.from({ length: count }).map((_, i) => (
            <FaStar key={i} className="w-3.5 h-3.5 text-secondary-400" />
        ))}
    </div>
);

const Testimonials = () => {
    const [ref, inView] = useInView();

    return (
        <section id="testimonials" className="bg-gray-50 py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div
                    ref={ref}
                    className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    <span className="inline-block text-gradient-secondary text-sm font-bold tracking-widest uppercase mb-3">
                        Customer Stories
                    </span>
                    <h2 className="font-serif font-bold text-primary-950 text-4xl md:text-5xl mb-4">
                        Trusted by Hundreds <br className="hidden md:block" />of Families
                    </h2>
                    <p className="text-primary-950/55 text-lg max-w-xl mx-auto">
                        Real words from real plot owners — across Coimbatore, Pollachi, and the globe.
                    </p>
                    <div className="w-20 h-0.5 bg-gradient-secondary mx-auto mt-6" />
                </div>

                {/* Testimonials grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <div
                            key={t.name}
                            className={`relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                }`}
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            {/* Quote icon */}
                            <FaQuoteLeft className="absolute top-5 right-5 w-8 h-8 text-secondary-400/15 group-hover:text-secondary-400/25 transition-colors" />

                            {/* Stars */}
                            <StarRating count={t.rating} />

                            {/* Text */}
                            <p className="text-primary-950/70 text-sm leading-relaxed mt-4 mb-5">
                                "{t.text}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                                <div className="w-11 h-11 rounded-full bg-primary-950 flex items-center justify-center text-secondary-400 font-bold font-serif text-lg flex-shrink-0">
                                    {t.initial}
                                </div>
                                <div>
                                    <div className="font-semibold text-primary-950 text-sm">{t.name}</div>
                                    <div className="text-gradient-secondary text-xs font-medium">{t.role}</div>
                                    <div className="flex items-center gap-1 text-primary-950/40 text-xs mt-0.5">
                                        <FiMapPin className="w-3 h-3" />
                                        {t.location}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Overall rating bar */}
                <div
                    className={`mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0'
                        }`}
                    style={{ transitionDelay: '600ms' }}
                >
                    <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-primary-950 text-5xl">5.0</span>
                        <div>
                            <StarRating count={5} />
                            <div className="text-primary-950/50 text-xs mt-1">Overall Rating</div>
                        </div>
                    </div>
                    <div className="hidden sm:block w-px h-12 bg-primary-950/15" />
                    <div className="text-center sm:text-left">
                        <div className="font-semibold text-primary-950 text-lg">850+ Happy Families</div>
                        <div className="text-primary-950/50 text-sm">across Coimbatore, Pollachi & beyond</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
