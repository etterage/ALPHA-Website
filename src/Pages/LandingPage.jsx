import Hero from "../Home/Hero";
import Categories from "../Home/Categories";
import AboutUs from "../Home/AboutUs";
import WhyChooseUs from "../Home/WhyChooseUs";
import Contact from "../Home/Contact";
import Footer from "../Home/Footer";
import WhatsAppButton from "../WhatsAppButton";
import OurClients from "../Home/OurClients";

const LandingPage = () => {
    return (
        <>
            <Hero />

            <div
                className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed"
                style={{
                    backgroundImage: "url('/images/Hero/hero1.webp')",
                    backgroundSize: "cover",
                }}
            >
                <Categories />
                <AboutUs />
                <OurClients />
                <WhyChooseUs />
                <Contact /> 
            </div>

            <Footer />
            <WhatsAppButton />
        </>
    );
};

export default LandingPage;