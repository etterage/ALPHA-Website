import { products } from "../data/products";
import Header from "../Header2";
import Footer from "../Home/Footer";

import { Link } from "react-router-dom";

import WhatsAppButton from "../WhatsAppButton";

const FoodPackagingPage = () => {
    const category = products.find(
        (cat) => cat.id === "food-packaging-and-disposables"
    );

    if (!category) {
        return <div>Category not found.</div>;
    }

    return (
        <>
            <Header />

            <section className="bg-white px-5 py-7 sm:px-8 sm:py-12 lg:px-16 lg:py-18">
                <div className="mx-auto max-w-350">

                    {/* Breadcrumb */}
                    <div className="mb-8 flex items-center gap-3 text-sm">
                        <Link
                            to="/"
                            className="font-semibold text-[#243B5A]/70 transition-colors hover:text-[#243B5A]"
                        >
                            Home
                        </Link>

                        <span className="font-semibold text-[#243B5A]/50">
                            /
                        </span>

                        <Link
                            to="/home/categories"
                            className="font-semibold text-[#243B5A]/70 transition-colors hover:text-[#243B5A]"
                        >
                            Categories
                        </Link>

                        <span className="font-semibold text-[#243B5A]/50">
                            /
                        </span>

                        <span className="font-semibold text-[#243B5A]">
                            {category.name}
                        </span>
                    </div>

                    {/* Page Heading */}
                    <div className="mb-10 border-b border-[#243B5A]/10 pb-8 sm:mb-12 sm:pb-10">
                        <h1 className="text-3xl leading-tight tracking-tight text-[#243B5A] sm:text-4xl lg:text-[40px]">
                            {category.title.join(" ")}
                        </h1>

                        {category.description && (
                            <p className="mt-3 text-sm leading-relaxed text-[#243B5A]/65 sm:text-base">
                                {category.description}
                            </p>
                        )}
                    </div>

                    {/* Product Count */}
                    <div className="mb-6 flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#243B5A]">
                            {category.items.length} Products
                        </span>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-5 lg:gap-x-6 lg:gap-y-12">
                        {category.items.map((item, index) => {

                            // Support both string and array details
                            const details = Array.isArray(item.detail)
                                ? item.detail
                                : [item.detail];

                            // Remove empty details
                            const validDetails = details.filter(
                                (detail) => detail && detail.trim() !== ""
                            );

                            return (
                                <div
                                    key={`${item.name}-${index}`}
                                    className="group min-w-0"
                                >
                                    {/* Product Image */}
                                    <div className="relative aspect-square overflow-hidden bg-[#084887] shadow-md">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            loading="lazy"
                                            className="
                                                h-full w-full
                                                object-contain
                                                p-1 sm:p-2
                                                transition-transform
                                                duration-700 ease-out
                                                group-hover:scale-105
                                            "
                                        />
                                    </div>

                                    {/* Product Information */}
                                    <div className="pt-4">
                                        <h3 className="text-sm font-semibold leading-snug text-[#243B5A] transition-colors duration-300 sm:text-base">
                                            {item.name}
                                        </h3>

                                        {/* Product Specifications */}
                                        {validDetails.length > 0 && (
                                            <div className="mt-3 flex flex-wrap gap-2 items-center">
                                                {validDetails.map(
                                                    (detail, detailIndex) => (
                                                        <span
                                                            key={detailIndex}
                                                            className="border border-[#084887] px-2.5 py-1 text-[10px] text-[#243B5A]"
                                                        >
                                                            {detail}
                                                        </span>
                                                    )
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <Footer />

            <WhatsAppButton />
        </>
    );
};

export default FoodPackagingPage;