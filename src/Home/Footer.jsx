const Footer = () => {
    return (
        <footer className="border-t border-[#243B5A]/15 bg-white px-6 py-14 sm:px-10 sm:pt-16 sm:pb-4 lg:px-16">
            <div className="mx-auto max-w-350">
                {/* Main footer columns */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-0">
                    {/* Logo and company */}
                    <div className="border-b border-[#243B5A]/15 pb-10 sm:col-span-2 lg:col-span-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-12">
                        {/* Logo + Name */}
                        <div className="max-w-7xl mx-auto flex items-center justify-center p-3">
                            <a className="flex items-center gap-1 w-80" href="/">
                                <img
                                    className=""
                                    src="/OrigLogo.svg"
                                    alt="Alpha Logo"
                                />
                            </a>
                        </div>
                    </div>

                    {/* Contact information */}
                    <div className="border-b border-[#243B5A]/15 pb-10 sm:border-b-0 sm:pb-0 lg:col-span-4 lg:border-r lg:px-10">
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-[#243B5A]">
                            Contact
                        </h3>

                        <div className="space-y-5 text-[15px] leading-7 text-[#243B5A]/75">
                            <div>
                                <p className="mb-1 font-semibold text-[#243B5A]">
                                    Address
                                </p>
                                <p>C1 Building, 1F SF5843, Ajman Free Zone, Ajman, UAE</p>
                            </div>

                            <div>
                                <p className="mb-1 font-semibold text-[#243B5A]">
                                    Phone
                                </p>
                                <p>
                                    +971544059769
                                    <br />
                                    +971557028068 (WhatsApp)
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 font-semibold text-[#243B5A]">
                                    Email
                                </p>
                                <a
                                    href="mailto:your-email@example.com"
                                    className="transition-colors duration-300 hover:text-[#243B5A]/60"
                                >
                                    info@alphaaccessintl.com
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Quick links */}
                    <div className="lg:col-span-3 lg:pl-10">
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-[#243B5A]">
                            Explore
                        </h3>

                        <nav aria-label="Footer navigation">
                            <ul className="space-y-3 text-[15px] text-[#243B5A] font-msemibold">
                                {[
                                    { label: "Home", href: "/" },
                                    {
                                        label: "Our Products",
                                        href: "/products",
                                    },
                                    { label: "About Us", href: "/about" },
                                    { label: "Our Mission", href: "/mission" },
                                    { label: "Contact Us", href: "/contact" },
                                ].map((link) => (
                                    <li key={link.href}>
                                        <a
                                            href={link.href}
                                            className="transition-colors duration-300 hover:text-[#243B5A]"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-10 border-t border-[#243B5A]/15 pt-6 sm:mt-14">
                    <p className="text-center text-sm leading-6 text-[#243B5A]">
                        © {new Date().getFullYear()} ALPHA Access International
                        FZC. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
