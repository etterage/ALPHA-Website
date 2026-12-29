import { Link } from "react-router-dom";
import Header from "../Header";
import Footer from "../Home/Footer";

import WhatsAppButton from "../WhatsAppButton";

const AboutUsPage = () => {
    
    return (
        <>
            <main className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed">
                    
                {/* Hero Section */}
                <section className="relative flex h-[70vh] min-h-100 max-h-187.5 items-center justify-center overflow-hidden bg-[#243B5A]">
                    {/* Background Image */}
                    <img
                        src="/images/Hero/hero0.webp"
                        alt="Alpha Access International"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/45" />

                    {/* Transparent Header */}
                    <div className="absolute inset-x-0 top-0 z-30">
                        <Header />
                    </div>

                    {/* Page Heading */}
                    <div className="absolute z-10 px-5 text-center bottom-20">
                        <h1 className="text-4xl tracking-tight text-white sm:text-5xl lg:text-6xl">
                            About Us
                        </h1>
                    </div>
                </section>

                {/* Breadcrumb */}
                <section className="pl-17 py-8 bg-white">
                    <div className="">
                        <div className="flex items-center gap-3 text-sm">
                            <Link
                                to="/"
                                className="font-semibold text-[#243B5A]/70 transition-colors hover:text-[#243B5A]"
                            >
                                Home
                            </Link>

                            <span className="font-semibold text-[#243B5A]/50">
                                /
                            </span>

                            <span className="font-semibold text-[#243B5A]">
                                About Us
                            </span>
                        </div>
                    </div>
                </section>

                {/* Company Description */}
                <section className="bg-[#e7e7e7] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
                    <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

                        {/* Left: Company Information */}
                        <div className="text-[#243B5A]">
                            <h2 className="mb-10 text-3xl leading-tight tracking-tight text-[#243B5A] sm:text-4xl lg:text-4xl">
                                Who we are
                            </h2>

                            <p className="text-base leading-8 sm:text-lg">
                                Alpha is redefining access control for the modern
                                world. As a visionary startup, we deliver secure,
                                intelligent RFID keycards and digital door access
                                systems that simplify operations, enhance safety,
                                and elevate user experiences across diverse
                                environments.
                            </p>

                            <p className="mt-6 text-base leading-8 sm:text-lg">
                                Rooted in the hospitality sector — supporting
                                everything from boutique hotels to full-scale
                                resorts — we've expanded our capabilities to serve
                                residential communities, educational institutions,
                                and commercial office buildings, making smart access
                                accessible to all.
                            </p>
                        </div>

                        {/* Right: Company Image */}
                        <div className="relative overflow-hidden">
                            <img
                                src="/images/Hero/hero0.webp"
                                alt="Alpha Access International hospitality solutions"
                                className="aspect-4/3 w-full object-cover"
                            />
                        </div>

                    </div>
                </section>


                {/* Meet the Team */}
                <section className="bg-white px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
                    <div className="mx-auto max-w-7xl">

                        {/* Section Heading */}
                        <div className="mb-10 text-center">
                            <h2 className="text-3xl leading-tight tracking-tight text-[#243B5A] sm:text-4xl lg:text-4xl">
                                Meet the Team
                            </h2>

                            <p className="mt-3 text-base text-[#243B5A]/70">
                                The people behind Alpha Access International FZC.
                            </p>
                        </div>

                        {/* Team Members */}
                        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-1 sm:grid-cols-2">

                            {/* Team Member 1 */}
                            <div className="text-center">
                                <img
                                    src="/images/default-profile.webp"
                                    alt="Team member"
                                    className="mx-auto aspect-square w-full max-w-55 object-cover"
                                />
                                <h3 className="mt-4 font-semibold text-[#243B5A]">
                                    Ivmarie Palya
                                </h3>
                                <p className="mt-1 text-sm text-[#243B5A]/65">
                                    Founder
                                </p>
                            </div>

                            {/* Team Member 2 */}
                            <div className="text-center">
                                <img
                                    src="/images/default-profile.webp"
                                    alt="Team member"
                                    className="mx-auto aspect-square w-full max-w-55 object-cover"
                                />
                                <h3 className="mt-4 font-semibold text-[#243B5A]">
                                    Maricar Acurin
                                </h3>
                                <p className="mt-1 text-sm text-[#243B5A]/65">
                                    Client Solutions Director
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                
            </main>

            <Footer />

            <WhatsAppButton />
        </>
    );
};

export default AboutUsPage;
