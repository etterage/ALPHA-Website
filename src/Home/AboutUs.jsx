
import { Link } from "react-router-dom";

const AboutUs = () => {
    return (
        <section className="bg-white py-12 px-5 sm:px-8 sm:py-24 lg:px-16 lg:py-28">
            <div className="mx-auto max-w-4xl text-center">
                {/* Main statement */}
                <p className="mx-auto max-w-4xl font-sans text-base font-normal leading-normal tracking-[-0.01em] text-[#243B5A] sm:text-2xl lg:text-[28px]">
                    At Alpha, we provide smart access control solutions and quality hospitality supplies designed to enhance security, comfort, and convenience for every space.
                </p>

                {/* About Us button */}
                <Link
                    to={"/home/about-us"}
                    className="
                        group mt-6 sm:mt-8 inline-flex items-center gap-3 border-2 border-[#29448B]/90 bg-transparent 
                        px-5 py-3 sm:px-8 sm:py-4 text-[10px] sm:text-[13px] font-bold uppercase tracking-[0.15em] text-[#29448B] transition-all duration-300 
                        hover:bg-[#29448B] hover:text-white text-shadow-2xs"
                >
                    LEARN MORE ABOUT US
                </Link>
                
            </div>
        </section>
    );
};

export default AboutUs;
