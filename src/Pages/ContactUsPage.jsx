import Header from "../Header2";
import Footer from "../Home/Footer";

import WhatsAppButton from "../WhatsAppButton";

const ContactUsPage = () => {
    const handleSubmit = (event) => {
        event.preventDefault();

        // Connect your form to EmailJS or your backend here.
    };

    return (
        <>
            <Header />
            <section
                id="contact"
                className="bg-[#FAF8F5] px-6 py-18 sm:px-10 sm:py-32 lg:py-24"
            >
                <div className="mx-auto max-w-4xl">
                    {/* Heading */}
                    <div className="mb-14 text-center sm:mb-16">
                        <span className="mb-5 inline-block text-sm font-medium uppercase tracking-wider text-[#243B5A]">
                            Get in touch
                        </span>

                        <h2 className="text-4xl tracking-tight text-[#243B5A] sm:text-5xl">
                            Let's talk.
                        </h2>

                        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#243B5A] sm:text-base">
                            Have a question or need a quote? Tell us what your
                            business needs, we will be happy to assist.
                        </p>
                    </div>

                    {/* Contact form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* First name and last name */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="firstName"
                                    className="mb-2 block text-[17px] font-medium text-[#243B5A]"
                                >
                                    First name <span>*</span>
                                </label>

                                <input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    autoComplete="given-name"
                                    placeholder="Your first name"
                                    required
                                    className="w-full border border-[#243B5A]/25 bg-white/60 px-5 py-2 text-[15px] text-[#243B5A] placeholder:text-[#243B5A]/50 outline-none transition-colors duration-300 focus:border-[#243B5A] focus:bg-white"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="lastName"
                                    className="mb-2 block text-[17px] font-medium text-[#243B5A]"
                                >
                                    Last name <span>*</span>
                                </label>

                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    autoComplete="family-name"
                                    placeholder="Your last name"
                                    required
                                    className="w-full border border-[#243B5A]/25 bg-white/60 px-5 py-2 text-[15px] text-[#243B5A] placeholder:text-[#243B5A]/50 outline-none transition-colors duration-300 focus:border-[#243B5A] focus:bg-white"
                                />
                            </div>
                        </div>

                        {/* Company */}
                        <div>
                            <label
                                htmlFor="company"
                                className="mb-2 block text-[17px] font-medium text-[#243B5A]"
                            >
                                Company name
                            </label>

                            <input
                                id="company"
                                name="company"
                                type="text"
                                autoComplete="organization"
                                placeholder="Your hotel or business"
                                className="w-full border border-[#243B5A]/25 bg-white/60 px-5 py-2 text-[15px] text-[#243B5A] placeholder:text-[#243B5A]/50 outline-none transition-colors duration-300 focus:border-[#243B5A] focus:bg-white"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-[17px] font-medium text-[#243B5A]"
                            >
                                Business email <span>*</span>
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@company.com"
                                required
                                className="w-full border border-[#243B5A]/25 bg-white/60 px-5 py-2 text-[15px] text-[#243B5A] placeholder:text-[#243B5A]/50 outline-none transition-colors duration-300 focus:border-[#243B5A] focus:bg-white"
                            />
                        </div>

                        {/* Inquiry */}
                        <div>
                            <label
                                htmlFor="message"
                                className="mb-2 block text-[17px] font-medium text-[#243B5A]"
                            >
                                How can we help? <span>*</span>
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                required
                                placeholder="Tell us about the products or solutions you're looking for..."
                                className="w-full resize-y border border-[#243B5A]/25 bg-white/60 px-5 py-2 text-[15px] leading-7 text-[#243B5A] placeholder:text-[#243B5A]/50 outline-none transition-colors duration-300 focus:border-[#243B5A] focus:bg-white"
                            />
                        </div>

                        {/* Submit button */}
                        <div className="pt-3">
                            <button
                                type="submit"
                                className="group inline-flex items-center justify-center border border-[#243B5A] bg-transparent px-8 py-3 text-sm font-semibold uppercase tracking-wider text-[#243B5A] transition-all duration-300 hover:bg-[#243B5A] hover:text-white"
                            >
                                Send inquiry
                                <span
                                    aria-hidden="true"
                                    className="ml-4 text-base transition-transform duration-300 group-hover:translate-x-1"
                                >
                                    →
                                </span>
                            </button>
                        </div>
                    </form>
                </div>
            </section>
            <Footer />

            <WhatsAppButton />
        </>
    );
};

export default ContactUsPage;
