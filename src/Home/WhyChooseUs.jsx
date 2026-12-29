const benefits = [
    {
        number: "01",
        title: "Cost-Efficient by Design",
        description:
            "Alpha delivers enterprise-grade performance without enterprise-level costs. Our systems are designed for high impact at a low total cost of ownership, featuring minimal maintenance, cloud-based management, and compatibility with existing infrastructure.",
    },
    {
        number: "02",
        title: "Scalable & Flexible",
        description:
            "Our solutions grow with your business—from single-site deployments to multi-location ecosystems—with flexible configurations for any building type or operational model.",
    },
    {
        number: "03",
        title: "Secure & Smart",
        description:
            "Real-time control, encrypted credentials, and audit trails help protect what matters most—while giving administrators peace of mind and control from anywhere.",
    },
];

const WhyChooseUs = () => {
    return (
        <section className="bg-transparent px-5 py-12 sm:px-8 sm:py-20 lg:px-16 lg:py-24">
            <div className="mx-auto max-w-350 rounded-2xl bg-white p-6 shadow-2xl sm:p-10 md:p-14 lg:p-20">
                {/* Section heading */}
                <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 lg:mb-20">
                    <h2 className="text-3xl leading-tight tracking-tight text-[#243B5A] sm:text-4xl md:text-5xl lg:text-6xl">
                        Why choose us?
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#243B5A] sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
                        We offer a comprehensive range of smart and
                        environmentally friendly hospitality supplies designed
                        to enhance the guest experience, improve operational
                        efficiency, and elevate brand image. Our solutions are
                        tailor-made for hotels, resorts, serviced apartments,
                        and boutique properties.
                    </p>
                </div>

                {/* Benefits */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-12">
                    {benefits.map((benefit, index) => (
                        <article
                            key={benefit.number}
                            className={`
                                flex flex-col
                                ${
                                    index > 0
                                        ? "border-t border-[#243B5A]/20 pt-7 md:border-l md:border-t-0 md:pt-0 md:pl-6 lg:pl-12"
                                        : ""
                                }
                            `}
                        >
                            {/* Number */}
                            <div className="mb-5 sm:mb-8">
                                <span className="text-xl font-medium text-[#243B5A] sm:text-2xl">
                                    {benefit.number}
                                </span>
                            </div>

                            {/* Benefit title */}
                            <h3 className="text-xl font-semibold leading-snug text-[#243B5A] sm:text-2xl lg:text-3xl">
                                {benefit.title}
                            </h3>

                            {/* Benefit description */}
                            <p className="mt-4 text-sm leading-7 text-[#243B5A] sm:mt-5 sm:text-base sm:leading-8">
                                {benefit.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;