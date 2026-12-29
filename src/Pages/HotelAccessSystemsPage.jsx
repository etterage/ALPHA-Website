import { Link } from "react-router-dom";
import Header from "../Header2";
import Footer from "../Home/Footer";
import { products } from "../data/products";
import { useState } from "react";

import WhatsAppButton from "../WhatsAppButton";

const HotelAccessSystemsPage = () => {
    const [selectedItem, setSelectedItem] = useState(null);

    const category = products.find(
        (cat) => cat.id === "hotel-access-systems"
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
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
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
                                <article
                                    key={`${item.name}-${index}`}
                                    className="
                                        group grid h-full min-w-0 overflow-hidden
                                        border border-[#243B5A]/15
                                        bg-white transition-all duration-300
                                        hover:border-[#084887]/40
                                        hover:shadow-lg hover:shadow-[#243B5A]/5
                                        sm:grid-cols-2
                                    "
                                >
                                    {/* Product Image */}
                                    <div className="
                                        relative flex aspect-square
                                        items-center justify-center
                                        overflow-hidden bg-[#084887]
                                        sm:aspect-auto sm:min-h-80
                                    ">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            loading="lazy"
                                            className="
                                                h-full w-full object-cover p-2
                                                transition-transform duration-700
                                                ease-out group-hover:scale-105
                                            "
                                        />
                                    </div>

                                    {/* Product Information */}
                                    <div className="
                                        flex h-full flex-col items-start
                                        justify-start bg-[#F5F7FA]
                                        pt-6 pb-3 sm:pt-7 sm:pb-4 lg:pt-8 lg:pb-5 px-5 sm:px-6 lg:px-7 ">

                                        {/* Product Name */}
                                        <h2 className="
                                            text-xl font-semibold leading-tight
                                            tracking-tight text-[#243B5A]
                                            sm:text-2xl
                                        ">
                                            {item.name}
                                        </h2>

                                        {/* Description Preview */}
                                        {item.description && (
                                            <div className="mt-3 w-full">
                                                <p className="
                                                    line-clamp-3 min-h-18
                                                    text-sm leading-6
                                                    text-[#243B5A]/75 sm:text-base
                                                ">
                                                    {item.description}
                                                </p>

                                                {/* See More */}
                                                {item.description.length > 100 && (
                                                    <button
                                                        onClick={() => setSelectedItem(item)}
                                                        className="
                                                            mt-2 text-xs font-semibold
                                                            text-[#084887]
                                                            underline underline-offset-4
                                                            transition-colors
                                                            hover:text-[#243B5A] hover:cursor-pointer ">

                                                        See more
                                                    </button>
                                                )}
                                            </div>
                                        )}

                                        {/* Product Details */}
                                        {validDetails.length > 0 && (
                                            <div className="
                                                mt-auto pt-5 w-full
                                                max-h-20 overflow-hidden
                                                flex flex-wrap items-start gap-2
                                            ">
                                                {validDetails.map((detail, detailIndex) => (
                                                    <span
                                                        key={detailIndex}
                                                        className="
                                                            border border-[#084887]
                                                            px-2.5 py-1 text-[10px]
                                                            leading-4 text-[#243B5A]
                                                        "
                                                    >
                                                        {detail}
                                                    </span>
                                                ))}
                                            </div>
                                        )}

                                    </div>
                                    
                                </article>
                            );
                        })}

                        {/* Product Details Modal */}
                        {selectedItem && (
                            <div
                                className="
                                    fixed inset-0 z-100
                                    flex items-center justify-center
                                    bg-[#243B5A]/60
                                    p-4 backdrop-blur-sm
                                "
                                onClick={() => setSelectedItem(null)}
                            >
                                <div
                                    className="
                                        relative w-full max-w-xl
                                        max-h-[85vh] overflow-y-auto
                                        bg-white shadow-2xl
                                    "
                                    onClick={(e) => e.stopPropagation()}
                                >

                                    {/* Modal Header */}
                                    <div className="
                                        flex items-start justify-between
                                        border-b border-[#243B5A]/10
                                        p-6 sm:p-8
                                    ">
                                        <div className="pr-6">

                                            {selectedItem.subtitle && (
                                                <span className="
                                                    text-[10px] font-bold
                                                    uppercase tracking-[0.16em]
                                                    text-[#084887]/75
                                                ">
                                                    {selectedItem.subtitle}
                                                </span>
                                            )}

                                            <h2 className="
                                                mt-2 text-xl font-semibold
                                                leading-tight text-[#243B5A]
                                                sm:text-2xl
                                            ">
                                                {selectedItem.name}
                                            </h2>

                                        </div>

                                        {/* Close Button */}
                                        <button
                                            onClick={() => setSelectedItem(null)}
                                            aria-label="Close product details"
                                            className="
                                                shrink-0 text-2xl
                                                text-[#243B5A]/50
                                                transition-colors
                                                hover:text-[#084887]
                                                hover: cursor-pointer
                                            "
                                        >
                                            &times;
                                        </button>
                                    </div>

                                    {/* Modal Content */}
                                    <div className="p-6 sm:p-8">

                                        {/* Full Description */}
                                        {selectedItem.description && (
                                            <div>
                                                <h3 
                                                    className="mb-5 inline-flex items-center gap-3 text-xs
                                                    font-semibold uppercase tracking-wider text-[#243B5A]">

                                                    Product Overview
                                                </h3>

                                                <p className="
                                                    text-sm leading-7
                                                    text-[#243B5A]/80
                                                ">
                                                    {selectedItem.description}
                                                </p>
                                            </div>
                                        )}

                                        {/* All Product Details */}
                                        {(() => {
                                            const modalDetails = Array.isArray(selectedItem.detail)
                                                ? selectedItem.detail
                                                : selectedItem.detail
                                                    ? [selectedItem.detail]
                                                    : [];

                                            const validModalDetails = modalDetails.filter(
                                                detail => typeof detail === "string" && detail.trim() !== ""
                                            );

                                            return validModalDetails.length > 0 && (
                                                <div className="mt-7">

                                                    <h3 className="mb-5 inline-flex items-center gap-3 text-xs
                                                            font-semibold uppercase tracking-wider text-[#243B5A]" >
                                                        Product Details
                                                    </h3>

                                                    <div className="flex flex-wrap gap-2">
                                                        {validModalDetails.map((detail, index) => (
                                                            <span
                                                                key={index}
                                                                className="border border-[#084887] px-2.5 py-1 text-[10px] text-[#243B5A]"
                                                            >
                                                                {detail}
                                                            </span>
                                                        ))}
                                                    </div>

                                                </div>
                                            );
                                        })()}

                                    </div>

                                    {/* Modal Footer */}
                                    <div className="
                                        border-t border-[#243B5A]/10
                                        bg-[#F5F7FA] px-6 py-4
                                        sm:px-8
                                    ">
                                        <button
                                            onClick={() => setSelectedItem(null)}
                                            className="
                                                text-xs font-semibold
                                                uppercase tracking-wider
                                                text-[#084887]
                                                hover:text-[#243B5A]
                                                hover: cursor-pointer
                                            "
                                        >
                                            Close
                                        </button>
                                    </div>

                                </div>
                            </div>
                        )}

                    </div>

                </div>
            </section>

            <Footer />

            <WhatsAppButton />
        </>
    );
}

export default HotelAccessSystemsPage;
