import { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import useInView from '../utils/useInView';

const faqs = [
    {
        q: 'Are the plots RERA and DTCP approved?',
        a: 'Yes. 100%. Every plot sold by Pressana Infra carries valid RERA registration and DTCP approval. We provide complete documentation — from EC to patta — before you sign any agreement.',
    },
    {
        q: 'Can I get a bank loan for purchasing a plot?',
        a: 'Absolutely. Our plots are pre-approved by leading nationalized and private banks including SBI, HDFC, ICICI, Axis Bank, and others. Our team assists you through the entire loan application process at no extra charge.',
    },
    {
        q: 'What is the registration and legal process like?',
        a: 'The process is fully guided. We handle the sale agreement, title deed transfer, and registration at the sub-registrar office. Our legal team verifies all encumbrances beforehand, ensuring a zero-risk transaction.',
    },
    {
        q: 'Can NRIs purchase a plot? How does it work?',
        a: 'Yes. NRIs can purchase residential plots under FEMA regulations. We offer power-of-attorney support, video call consultations, and handle all documentation remotely. Our NRI desk is available Monday–Saturday, 9 AM–7 PM IST.',
    },
    {
        q: 'What are the amenities in gated community plots?',
        a: 'Our gated communities include compounded boundary walls, internal road infrastructure, street lights, drainage, water connection, and secured entry. Premium projects like Urban Cloud also feature landscaped green belts and clubhouse access.',
    },
    {
        q: 'How do I schedule a site visit?',
        a: 'Simply fill out the contact form below, call us at +91 63844 44700, or WhatsApp us. Our team will arrange a pickups from select locations and a guided site tour — completely free of charge.',
    },
    {
        q: 'What is the minimum plot size and starting price?',
        a: 'Plot sizes start from 3 cents in Urban Cloud and vary across projects. Pricing depends on location and size. Contact us for current rates as prices are dynamic and we recommend acting quickly in high-demand phases.',
    },
    {
        q: 'Is there a maintenance charge after purchase?',
        a: 'A nominal annual maintenance charge applies for gated community plots to cover security, street lighting, and common area upkeep. This will be clearly stated in your sale agreement upfront.',
    },
];

const FAQItem = ({ faq, index, isOpen, toggle }) => (
    <div
        className={`border rounded-xl overflow-hidden transition-all duration-300 ${isOpen
            ? 'border-secondary-400/40 bg-primary-950/5'
            : 'border-primary-950/10 bg-white hover:border-secondary-400/20'
            }`}
    >
        <button
            onClick={() => toggle(index)}
            className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        >
            <span className={`font-semibold text-base leading-snug transition-colors ${isOpen ? 'text-primary-950' : 'text-primary-950/85'}`}>
                {faq.q}
            </span>
            <span className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? 'bg-secondary-400 text-primary-950' : 'bg-primary-950/8 text-primary-950/50'}`}>
                {isOpen ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
            </span>
        </button>
        <div
            className={`overflow-hidden transition-all duration-400 ${isOpen ? 'max-h-60' : 'max-h-0'}`}
        >
            <p className="px-6 pb-5 text-primary-950/60 text-sm leading-relaxed">{faq.a}</p>
        </div>
    </div>
);

const FAQ = () => {
    const [ref, inView] = useInView();
    const [openIndex, setOpenIndex] = useState(0);

    const toggle = (i) => setOpenIndex(openIndex === i ? -1 : i);

    return (
        <section id="faq" className="bg-gray-50 py-20 md:py-28">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div
                    ref={ref}
                    className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    <span className="inline-block text-gradient-secondary text-sm font-bold tracking-widest uppercase mb-3">
                        FAQs
                    </span>
                    <h2 className="font-serif font-bold text-primary-950 text-4xl md:text-5xl mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-primary-950/55 text-lg max-w-xl mx-auto">
                        Everything you need to know before buying your plot. Still have questions?
                        We're just a WhatsApp away.
                    </p>
                    <div className="w-20 h-0.5 bg-gradient-secondary mx-auto mt-6" />
                </div>

                {/* Accordion */}
                <div
                    className={`space-y-3 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                    style={{ transitionDelay: '200ms' }}
                >
                    {faqs.map((faq, i) => (
                        <FAQItem
                            key={i}
                            faq={faq}
                            index={i}
                            isOpen={openIndex === i}
                            toggle={toggle}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
