
import { Link } from "react-router-dom";
import { products } from "../data/products";

const categories = products;

const Categories = () => {
    return (
        <section className="bg-[#F5F2EF] px-5 py-12 sm:px-8 sm:py-24 lg:px-16 lg:py-28">
            <div className="mx-auto max-w-350">
                {/* Section heading and Explore All Products link */}
                <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
                    <div className="max-w-2xl">
                        <span className="mb-3 sm:mb-5 inline-flex items-center gap-3 pl-2 text-[11px] sm:text-[14px] font-medium uppercase tracking-wider text-[#243B5A]">
                            What we offer
                        </span>

                        <h2 className="text-2xl leading-tight tracking-tight text-[#243B5A] sm:text-4xl lg:text-5xl">
                            Our Product
                            <br className="hidden sm:block" />
                            Categories
                        </h2>
                    </div>

                    <div
                        className="
                            group inline-flex w-fit shrink-0
                            pb-2 text-xs sm:text-sm lg:text-lg font-bold tracking-wider
                            text-[#243B5A]"
                    >
                        <Link to={"/home/categories"}>
                            <span className="relative">
                                Explore All Products
                                <span
                                    className="
                                        absolute -bottom-1 left-0 h-0.5 w-full
                                        origin-left scale-x-0 bg-[#243B5A]
                                        transition-transform duration-300 ease-out
                                        group-hover:scale-x-100
                                    "
                                />
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Category image grid */}
                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-7">
                    {categories.map((cat, index) => {
                        const isWide = index === categories.length - 1;

                        return (
                            <Link
                                key={cat.id}
                                to={`/home/categories/${cat.id}`}
                                aria-label={`Explore ${cat.title.join(" ")}`}
                                className={`
                                    group relative isolate block overflow-hidden
                                    bg-[#DDD6D0]
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-4
                                    focus-visible:outline-[#243B5A]
                                    ${
                                        isWide
                                            ? "md:col-span-2 min-h-72 sm:min-h-110 lg:min-h-120"
                                            : "min-h-80 sm:min-h-112.5 lg:min-h-145"
                                    }
                                `}
                            >

                                {/* Background image */}
                                <img
                                    src={cat.image}
                                    alt=""
                                    loading={index < 2 ? "eager" : "lazy"}
                                    className="
                                        absolute inset-0 h-full w-full object-cover
                                        transition-transform duration-1000 ease-out
                                        group-hover:scale-[1.04]
                                        motion-reduce:transform-none
                                    "
                                />

                                {/* Image gradient overlay */}
                                <div
                                    className="
                                        absolute inset-0
                                        bg-linear-to-t
                                        from-[#00254b] via-[#00254b]/20 to-[#00254b]/5
                                        transition-opacity duration-500
                                        group-hover:from-[#00254b]/85
                                    "
                                />

                                {/* Category text */}
                                <div
                                    className={`
                                        absolute inset-x-0 bottom-0
                                        flex items-end justify-between gap-3 sm:gap-5
                                        p-5 sm:p-10 lg:p-12
                                        ${isWide ? "lg:px-14 lg:py-12" : ""}
                                    `}
                                >

                                    <div className="max-w-xl">
                                        {/* <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.25em] text-white/75">
                                            0{index + 1} / 05
                                        </span> */}

                                        <h3 className="text-2xl leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                                            {cat.title[0]}
                                            <br />
                                            {cat.title[1]}
                                        </h3>

                                        {/* Discover More button */}
                                        <span
                                            className="
                                                mt-4 sm:mt-6 inline-flex items-center justify-center
                                                border-2 border-white/90 bg-transparent
                                                px-5 py-3 sm:px-8 sm:py-4
                                                text-[10px] sm:text-[12.5px] font-semibold uppercase tracking-[0.15em]
                                                text-white
                                                transition-all duration-300
                                                group-hover:border-white
                                                group-hover:bg-white
                                                group-hover:text-[#243B5A]"
                                        >
                                            Discover More
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Categories;
