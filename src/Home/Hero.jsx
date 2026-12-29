import { useState, useEffect, useRef } from "react";
import Header from "../Header";

import { hero } from "../data/hero";

const slides = hero;

const TEXT_EXIT_DURATION = 500;
const IMAGE_TRANSITION_DURATION = 1000;
const SLIDE_INTERVAL = 4000;

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [prevSlide, setPrevSlide] = useState(null);
    const [isTextExiting, setIsTextExiting] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    const timers = useRef([]);
    const preloadedImages = useRef(new Set());

    // Preload an image without changing the slide animation.
    const preloadImage = (src) => {
        if (!src || preloadedImages.current.has(src)) {
            return;
        }

        const img = new Image();
        img.decoding = "async";
        img.src = src;

        preloadedImages.current.add(src);
    };

    // Clear any pending animation timers.
    const clearTimers = () => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
    };

    // Clean up timers when component unmounts.
    useEffect(() => {
        return () => clearTimers();
    }, []);

    // Preload the next slide ahead of time.
    useEffect(() => {
        if (slides.length <= 1) return;

        const nextIndex = (currentSlide + 1) % slides.length;

        preloadImage(slides[nextIndex].image);
    }, [currentSlide]);

    // Change slides using the original animation timing.
    const goToSlide = (index) => {
        if (
            index === currentSlide ||
            isAnimating ||
            isTextExiting
        ) {
            return;
        }

        // Preload destination image before transitioning.
        preloadImage(slides[index].image);

        clearTimers();
        setIsTextExiting(true);

        timers.current.push(
            setTimeout(() => {
                setPrevSlide(currentSlide);
                setCurrentSlide(index);
                setIsTextExiting(false);
                setIsAnimating(true);

                timers.current.push(
                    setTimeout(() => {
                        setPrevSlide(null);
                        setIsAnimating(false);
                    }, IMAGE_TRANSITION_DURATION),
                );
            }, TEXT_EXIT_DURATION),
        );
    };

    // Automatically advance the slides.
    useEffect(() => {
        if (isAnimating || isTextExiting || slides.length <= 1) {
            return;
        }

        const interval = setInterval(() => {
            goToSlide((currentSlide + 1) % slides.length);
        }, SLIDE_INTERVAL);

        return () => clearInterval(interval);
    }, [currentSlide, isAnimating, isTextExiting]);

    return (
        <>
            <section className="relative h-[85svh] min-h-130 w-full overflow-hidden sm:h-screen">

                {/* Background images */}
                {slides.map((slide, index) => {
                    const isActive = index === currentSlide;
                    const isExiting = index === prevSlide;

                    let imageClass = "opacity-0 translate-x-1/4";

                    if (isActive) {
                        imageClass = "z-20 translate-x-0 opacity-100";
                    } else if (isExiting) {
                        imageClass = "z-10 -translate-x-1/4 opacity-0";
                    }

                    return (
                        <div
                            key={slide.id}
                            className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out ${imageClass}`}
                            style={{
                                backgroundImage: `url("${slide.image}")`,
                            }}
                        >
                            {/* Dark overlay */}
                            <div className="pointer-events-none absolute inset-0 z-10 bg-black/20" />

                            {/* Slide text - ORIGINAL ANIMATION */}
                            <div
                                className={`absolute bottom-20 left-5 right-5 z-40 text-white text-shadow-sm transition-all duration-500 ease-in-out sm:bottom-24 sm:left-8 md:left-24 md:right-auto ${
                                    isActive && !isTextExiting
                                        ? "translate-y-0 opacity-100 delay-500"
                                        : "translate-y-8 opacity-0 delay-0"
                                }`}
                            >
                                <h1 className="text-3xl font-bold tracking-widest sm:text-4xl md:text-6xl">
                                    {slide.title}
                                </h1>

                                <p className="mt-3 pl-1 text-sm tracking-wide sm:mt-4 sm:text-base md:text-lg">
                                    {slide.subTitle}
                                </p>
                            </div>
                        </div>
                    );
                })}

                {/* Header */}
                <div className="absolute inset-x-0 top-0 z-50">
                    <Header />
                </div>

                {/* Navigation dots */}
                <div className="absolute bottom-20 right-5 z-50 flex gap-2.5 sm:bottom-24 sm:right-8 sm:gap-3">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.id}
                            type="button"
                            className={`h-2.5 w-2.5 rounded-full border border-white transition-colors duration-300 sm:h-3 sm:w-3 ${
                                currentSlide === index
                                    ? "bg-white"
                                    : "bg-white/10 hover:bg-white/50"
                            } ${
                                isAnimating || isTextExiting
                                    ? "cursor-default"
                                    : "cursor-pointer"
                            }`}
                            onClick={() => goToSlide(index)}
                            disabled={isAnimating || isTextExiting}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={
                                currentSlide === index ? "true" : undefined
                            }
                        />
                    ))}
                </div>

            </section>
        </>
    );
};

export default Hero;