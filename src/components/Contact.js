import { useState } from 'react';
import { FiArrowRight, FiPhone, FiMail, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import useInView from '../utils/useInView';

const projects = ['Urban Cloud', 'Grand Vista', 'Golden Grove', 'Commercial Plot', 'Not Sure Yet'];
const budgets = ['Under ₹20L', '₹20L – ₹40L', '₹40L – ₹60L', '₹60L – ₹1Cr', 'Above ₹1Cr'];

const Contact = () => {
    const [ref, inView] = useInView();
    const [form, setForm] = useState({
        name: '', phone: '', city: '', budget: '', project: '', message: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Compose WhatsApp message as lead delivery mechanism
        const msg = encodeURIComponent(
            `New Site Visit Enquiry:\n` +
            `Name: ${form.name}\n` +
            `Phone: ${form.phone}\n` +
            `City: ${form.city}\n` +
            `Budget: ${form.budget}\n` +
            `Project: ${form.project}\n` +
            `Message: ${form.message}`
        );
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
            window.open(`https://wa.me/916384444700?text=${msg}`, '_blank', 'noopener,noreferrer');
        }, 600);
    };

    return (
        <section id="contact" className="bg-white py-20 md:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div
                    ref={ref}
                    className={`text-center mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                >
                    <span className="inline-block text-gradient-secondary text-sm font-bold tracking-widest uppercase mb-3">
                        Get in Touch
                    </span>
                    <h2 className="font-serif font-bold text-primary-950 text-4xl md:text-5xl mb-4">
                        Book a Free Site Visit
                    </h2>
                    <p className="text-primary-950/55 text-lg max-w-xl mx-auto">
                        Fill in the details below and our team will call you within 15 minutes to
                        schedule your personalised site visit.
                    </p>
                    <div className="w-20 h-0.5 bg-gradient-secondary mx-auto mt-6" />
                </div>

                <div
                    className={`grid lg:grid-cols-5 gap-12 items-start transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                    style={{ transitionDelay: '150ms' }}
                >
                    {/* Form */}
                    <div className="lg:col-span-3 bg-primary-950 rounded-2xl p-8 md:p-10">
                        {!submitted ? (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-white/70 text-xs font-semibold uppercase tracking-wider mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="Your full name"
                                            className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-secondary-400/60 focus:bg-white/12 transition-all duration-200"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-white/70 text-xs font-semibold uppercase tracking-wider mb-2">
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            required
                                            value={form.phone}
                                            onChange={handleChange}
                                            placeholder="+91 XXXXX XXXXX"
                                            className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-secondary-400/60 focus:bg-white/12 transition-all duration-200"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-white/70 text-xs font-semibold uppercase tracking-wider mb-2">
                                        Your City *
                                    </label>
                                    <input
                                        type="text"
                                        name="city"
                                        required
                                        value={form.city}
                                        onChange={handleChange}
                                        placeholder="Coimbatore / Dubai / Chennai…"
                                        className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-secondary-400/60 focus:bg-white/12 transition-all duration-200"
                                    />
                                </div>

                                <div className="grid sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-white/70 text-xs font-semibold uppercase tracking-wider mb-2">
                                            Interested Project
                                        </label>
                                        <select
                                            name="project"
                                            value={form.project}
                                            onChange={handleChange}
                                            className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-secondary-400/60 transition-all duration-200 appearance-none cursor-pointer"
                                        >
                                            <option value="" className="bg-primary-950">Select project</option>
                                            {projects.map((p) => (
                                                <option key={p} value={p} className="bg-primary-950">{p}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-white/70 text-xs font-semibold uppercase tracking-wider mb-2">
                                            Budget Range
                                        </label>
                                        <select
                                            name="budget"
                                            value={form.budget}
                                            onChange={handleChange}
                                            className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-secondary-400/60 transition-all duration-200 appearance-none cursor-pointer"
                                        >
                                            <option value="" className="bg-primary-950">Select budget</option>
                                            {budgets.map((b) => (
                                                <option key={b} value={b} className="bg-primary-950">{b}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-white/70 text-xs font-semibold uppercase tracking-wider mb-2">
                                        Message (Optional)
                                    </label>
                                    <textarea
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        rows={3}
                                        placeholder="Any specific requirements or questions…"
                                        className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3.5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-secondary-400/60 focus:bg-white/12 transition-all duration-200 resize-none"
                                    />
                                </div>

                                <p className="text-white/35 text-xs">
                                    By submitting, you authorise Pressana Infra to contact you via
                                    call/WhatsApp/SMS/Email. This consent overrides DND/NDNC registration.
                                </p>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="group w-full flex items-center justify-center gap-3 bg-gradient-secondary hover:brightness-110 disabled:opacity-70 text-primary-950 font-bold text-base py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-xl shadow-secondary-400/20"
                                >
                                    {loading ? (
                                        <span className="flex items-center gap-2">
                                            <span className="w-4 h-4 border-2 border-primary-950/30 border-t-primary-950 rounded-full animate-spin" />
                                            Sending…
                                        </span>
                                    ) : (
                                        <>
                                            Book My Site Visit
                                            <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </form>
                        ) : (
                            <div className="flex flex-col items-center text-center py-10">
                                <FiCheckCircle className="text-secondary-400 w-16 h-16 mb-4" />
                                <h3 className="font-serif font-bold text-white text-2xl mb-3">
                                    Thank You!
                                </h3>
                                <p className="text-white/65 text-base max-w-xs">
                                    Our team will reach out within 15 minutes to schedule your site visit.
                                    Check WhatsApp for a confirmation message.
                                </p>
                                <button
                                    onClick={() => setSubmitted(false)}
                                    className="mt-6 text-secondary-400 hover:text-secondary-300 text-sm font-medium underline underline-offset-2"
                                >
                                    Submit another enquiry
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Contact info */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        <div>
                            <h3 className="font-serif font-bold text-primary-950 text-2xl mb-5">
                                Reach Us Directly
                            </h3>
                            <div className="space-y-4">
                                <a
                                    href="tel:+916384444700"
                                    className="flex items-start gap-4 group"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-primary-950 flex items-center justify-center flex-shrink-0">
                                        <FiPhone className="w-5 h-5 text-secondary-400" />
                                    </div>
                                    <div>
                                        <div className="text-primary-950/50 text-xs font-semibold uppercase tracking-wide mb-0.5">Phone</div>
                                        <div className="text-primary-950 font-semibold group-hover:text-secondary-400 transition-colors">
                                            +91 63844 44700
                                        </div>
                                    </div>
                                </a>

                                <a
                                    href="https://wa.me/916384444700"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-4 group"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-primary-950 flex items-center justify-center flex-shrink-0">
                                        <FaWhatsapp className="w-5 h-5 text-secondary-400" />
                                    </div>
                                    <div>
                                        <div className="text-primary-950/50 text-xs font-semibold uppercase tracking-wide mb-0.5">WhatsApp</div>
                                        <div className="text-primary-950 font-semibold group-hover:text-secondary-400 transition-colors">
                                            +91 63844 44700
                                        </div>
                                    </div>
                                </a>

                                <a
                                    href="mailto:info@pressanainfra.com"
                                    className="flex items-start gap-4 group"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-primary-950 flex items-center justify-center flex-shrink-0">
                                        <FiMail className="w-5 h-5 text-secondary-400" />
                                    </div>
                                    <div>
                                        <div className="text-primary-950/50 text-xs font-semibold uppercase tracking-wide mb-0.5">Email</div>
                                        <div className="text-primary-950 font-semibold group-hover:text-secondary-400 transition-colors break-all">
                                            info@pressanainfra.com
                                        </div>
                                    </div>
                                </a>

                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-primary-950 flex items-center justify-center flex-shrink-0">
                                        <FiMapPin className="w-5 h-5 text-secondary-400" />
                                    </div>
                                    <div>
                                        <div className="text-primary-950/50 text-xs font-semibold uppercase tracking-wide mb-0.5">Office</div>
                                        <div className="text-primary-950 font-semibold leading-snug">
                                            730/1, Avinashi Rd, Race Course,<br />
                                            Coimbatore, Tamil Nadu 641018
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* WhatsApp quick CTA */}
                        <a
                            href="https://wa.me/916384444700?text=Hi%2C%20I%27m%20interested%20in%20Pressana%20Infra%20plots.%20Please%20share%20details."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5e] text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-green-500/20 hover:scale-[1.02]"
                        >
                            <FaWhatsapp className="w-6 h-6" />
                            WhatsApp Us for Instant Reply
                        </a>

                        {/* Office hours */}
                        <div className="bg-primary-950/5 border border-primary-950/10 rounded-xl p-5">
                            <div className="text-primary-950/50 text-xs font-bold uppercase tracking-widest mb-3">Office Hours</div>
                            <div className="space-y-1.5 text-sm">
                                <div className="flex justify-between text-primary-950/80">
                                    <span>Monday – Saturday</span>
                                    <span className="font-semibold text-primary-950">9:00 AM – 7:00 PM</span>
                                </div>
                                <div className="flex justify-between text-primary-950/80">
                                    <span>Sunday</span>
                                    <span className="font-semibold text-primary-950">10:00 AM – 5:00 PM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
