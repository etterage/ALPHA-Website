
import { Link } from "react-router-dom";
import { products } from "../data/products";
import Header from "../Header2";
import Footer from "../Home/Footer";

import WhatsAppButton from "../WhatsAppButton";

const CategoriesPage = () => {
    return (
        <>
            <Header />

            <section className="bg-white px-5 py-7 sm:px-8 sm:py-12 lg:px-16 lg:py-18">
                <div className="mx-auto max-w-350">

                    {/* Breadcrumb */}
                    <div className="mb-8 flex items-center gap-3 text-sm">
                        <Link
                            to="/"
                            className="text-[#243B5A]/70 font-semibold transition-colors hover:text-[#243B5A]"
                        >
                            Home
                        </Link>

                        <span className="text-[#243B5A]/50 font-semibold">
                            /
                        </span>

                        <span className="font-semibold text-[#243B5A]">
                            Categories
                        </span>
                    </div>

                    {/* Page Heading */}
                    <div className="mb-10 sm:mb-14">
                        <h1 className="text-3xl leading-tight tracking-tight text-[#243B5A] sm:text-4xl lg:text-[40px]">
                            All Categories
                        </h1>
                    </div>

                    {/* Category Grid */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                        {products.map((cat) => (
                            <Link
                                key={cat.id}
                                to={`/home/categories/${cat.id}`}
                                aria-label={`Explore ${cat.title.join(" ")}`}
                                className="
                                    group relative isolate block
                                    min-h-95 overflow-hidden
                                    bg-[#DDD6D0]
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-4
                                    focus-visible:outline-[#243B5A]
                                    sm:min-h-100
                                    lg:min-h-107.5 ">

                                {/* Background Image */}
                                <img
                                    src={cat.image}
                                    alt=""
                                    loading="lazy"
                                    className="
                                        absolute inset-0 h-full w-full
                                        object-cover
                                        transition-transform duration-1000 ease-out
                                        group-hover:scale-[1.05]
                                        motion-reduce:transform-none
                                    "
                                />

                                {/* Gradient Overlay */}
                                <div
                                    className="
                                        absolute inset-0
                                        bg-linear-to-t
                                        from-[#00254b]/75 via-[#00254b]/20 to-[#00254b]/5
                                        transition-all duration-500
                                        group-hover:from-[#00254b]/85 " />

                                {/* Category Content */}
                                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 lg:p-9">

                                    <h2 className="text-2xl leading-tight tracking-tight text-white sm:text-3xl">
                                        {cat.title[0]}
                                        <br />
                                        {cat.title[1]}
                                    </h2>

                                    {/* Discover More */}
                                    <span
                                        className="
                                            mt-5 inline-flex items-center
                                            border-2 border-white/70
                                            bg-transparent px-6 py-3
                                            text-[10px] font-semibold uppercase
                                            tracking-[0.15em] text-white
                                            transition-all duration-300
                                            group-hover:border-white
                                            group-hover:bg-white
                                            group-hover:text-[#243B5A]" >
                                        Discover More

                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />

            <WhatsAppButton />
        </>
    );
};

export default CategoriesPage;
