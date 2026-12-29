
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { products } from "./data/products";

const categories = products;

const navLinks = [
    { name: "HOME", href: "/" },
    { name: "PRODUCTS", href: "/home/categories" },
    { name: "ABOUT", href: "/home/about-us" },
    { name: "CONTACT", href: "/home/contact-us" },
    { name: "MISSION", href: "/home/mission" },
];

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isProductsOpen, setIsProductsOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            const header = document.getElementById("main-header");

            if (header) {
                setScrolled(header.getBoundingClientRect().bottom <= 0);
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const openProducts = () => {
        setIsProductsOpen(true);
    };

    const closeProducts = () => {
        setIsProductsOpen(false);
        setSelectedCategory(null);
        setSelectedProduct(null);
    };

    const handleNavEnter = (name) => {
        if (name === "PRODUCTS") {
            openProducts();
        } else {
            closeProducts();
        }
    };

    const renderNavLinks = () =>
        navLinks.map((link) => (
            <Link
                key={link.name}
                to={link.href}
                onMouseEnter={() => handleNavEnter(link.name)}
                className="
                    relative py-1 text-[10px] sm:text-xs font-bold tracking-[0.15em]
                    text-[#243B5A]
                    transition-colors duration-300
                    after:absolute after:bottom-0 after:left-0
                    after:h-0.5 after:w-full after:bg-[#084887]
                    after:origin-left after:scale-x-0
                    after:transition-transform after:duration-300
                    hover:after:scale-x-100
                "
            >
                {link.name}
            </Link>
        ));

    const activeCategory =
        selectedCategory !== null ? categories[selectedCategory] : null;

    const activeImage = selectedProduct
        ? selectedProduct.image
        : activeCategory?.image;

    return (
        <div className="relative z-50" onMouseLeave={closeProducts}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Arvo:wght@400;700&display=swap');
            `}</style>

            {/* Main Header */}
            <div
                id="main-header"
                className="group w-full bg-white shadow-sm"
            >
                {/* Logo + Name */}
                <div className="mx-auto flex items-center justify-center p-2 sm:p-3 bg-[#084887]">
                    <Link className="flex items-center gap-1 sm:gap-2" to="/">
                        <img
                            className="h-12 w-12 sm:h-16 sm:w-16 lg:h-18 lg:w-18"
                            src="/logo.svg"
                            alt="Alpha Logo"
                        />

                        <div
                            className="flex flex-col"
                            style={{ fontFamily: "'Arvo', serif" }}
                        >
                            <span className="text-[10px] sm:text-xs lg:text-[15px] font-medium leading-none tracking-widest text-white">
                                ALPHA Access International FZC
                            </span>

                            <span className="mt-1 sm:mt-2 text-[6px] sm:text-[7px] lg:text-[8px] font-medium leading-none tracking-[0.20em] text-white/80">
                                Your Key to Smarter Access
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Main Navigation */}
                <div className="border-t border-[#243B5A]/10">
                    <nav className="flex items-center justify-center gap-4 sm:gap-8 md:gap-12 lg:gap-20 px-2 py-3 sm:py-4">
                        {renderNavLinks()}
                    </nav>
                </div>
            </div>

            {/* Sticky Navigation */}
            <div
                className={`
                    fixed left-0 top-0 z-60 w-full
                    bg-white shadow-sm
                    transition-transform duration-300
                    ${
                        scrolled
                            ? "translate-y-0"
                            : "-translate-y-full"
                    }
                `}
            >
                <div className="border-b border-[#243B5A]/10">
                    <nav className="flex items-center justify-center gap-4 sm:gap-8 md:gap-12 lg:gap-20 px-2 py-3 sm:py-4">
                        {renderNavLinks()}
                    </nav>
                </div>
            </div>

            {/* Products Dropdown */}
            <div
                onMouseEnter={openProducts}
                className={`
                    ${
                        scrolled
                            ? "fixed left-0 top-11 sm:top-14"
                            : "absolute left-0 top-full"
                    }
                    z-55 w-full bg-white shadow-xl
                    transition-all duration-200
                    ${
                        isProductsOpen
                            ? "visible translate-y-0 opacity-100"
                            : "invisible -translate-y-2 opacity-0 pointer-events-none"
                    }
                `}
            >
                <div className="grid h-auto max-h-[75vh] overflow-y-auto grid-cols-1 md:h-[min(530px,65vh)] md:min-h-87.5 md:max-h-none md:overflow-visible md:grid-cols-[26%_34%_40%] border-t border-[#243B5A]/10">

                    {/* Left: Categories */}
                    <div className="max-h-48 overflow-y-auto border-b md:max-h-none md:overflow-y-auto md:border-b-0 md:border-r border-[#243B5A]/10 bg-white">
                        {categories.map((category, index) => (
                            <Link
                                key={category.name}
                                to={`/home/categories/${category.id}`}
                                onMouseEnter={() => {
                                    setSelectedCategory(index);
                                    setSelectedProduct(null);
                                }}
                                onFocus={() => {
                                    setSelectedCategory(index);
                                    setSelectedProduct(null);
                                }}
                                className={`
                                    flex w-full items-center justify-between gap-2 sm:gap-4
                                    border-b border-[#243B5A]/10 px-4 sm:px-6 lg:px-8
                                    py-3 sm:py-4 lg:py-6
                                    text-left text-xs sm:text-sm lg:text-base font-bold
                                    transition-colors duration-200
                                    ${
                                        selectedCategory === index
                                            ? "text-[#084887]"
                                            : "text-[#243B5A] hover:text-[#084887]"
                                    }
                                `}
                            >
                                <span>{category.name}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Middle: Products */}
                    <div className="max-h-48 overflow-y-auto bg-white px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 md:max-h-none">
                        {activeCategory && (
                            <div>
                                <p className="mb-3 sm:mb-4 text-sm sm:text-base font-bold text-[#243B5A]">
                                    {activeCategory.name}
                                </p>

                                <div className="flex flex-col">
                                    {activeCategory.items.map((item) => (
                                        <span
                                            onMouseEnter={() =>
                                                setSelectedProduct(item)
                                            }
                                            onFocus={() =>
                                                setSelectedProduct(item)
                                            }
                                            className={`
                                                border-b border-[#243B5A]/10
                                                py-3 sm:py-4 lg:py-5
                                                text-xs sm:text-sm font-medium
                                                transition-colors duration-200
                                                ${
                                                    selectedProduct?.name === item.name
                                                        ? "text-[#084887]"
                                                        : "text-[#243B5A] hover:text-[#084887]"
                                                }
                                                cursor-pointer
                                            `}
                                        >
                                            {item.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right: Category / Product Image */}
                    <div className="relative hidden md:block overflow-hidden bg-[#084887]">
                        {activeImage && (
                            <>
                                <img
                                    key={activeImage}
                                    src={activeImage}
                                    alt={
                                        selectedProduct?.name ??
                                        activeCategory?.name ??
                                        ""
                                    }
                                    className="absolute inset-0 h-full w-full object-cover"
                                    onError={(event) => {
                                        event.currentTarget.style.display = "none";
                                    }}
                                />

                                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

                                <div className="pointer-events-none absolute bottom-0 left-0 p-4 sm:p-6 lg:p-8 text-white">
                                    <p className="mb-2 text-[10px] sm:text-xs tracking-[0.2em]">
                                        {selectedProduct
                                            ? "PRODUCT"
                                            : "EXPLORE CATEGORY"}
                                    </p>

                                    <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold">
                                        {selectedProduct?.name ??
                                            activeCategory?.name}
                                    </h2>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Header;
