import { Link } from "react-router-dom";
import Header from "../Header";
import Footer from "../Home/Footer";

import WhatsAppButton from "../WhatsAppButton";

const MissionPage = () => {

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
                            Mission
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
                                Our Purpose
                            </h2>

                            <p className="text-base leading-8 sm:text-lg">
                                At Alpha, we aim to elevate experiences through intelligent, secure,
                                and accessible solutions. We are dedicated to transforming access
                                control with innovative RFID and digital door technologies and
                                delivering high-quality hospitality supplies that enhance comfort,
                                convenience, and guest satisfaction. From hotels and residential
                                communities to schools and office buildings, we empower
                                organizations to operate more efficiently, securely, and
                                sustainably—shaping a future where every entry, stay, and
                                interaction is smart, seamless, and thoughtfully supported.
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

                
            </main>

            <Footer />

            <WhatsAppButton />
        </>
    );

}

export default MissionPage;