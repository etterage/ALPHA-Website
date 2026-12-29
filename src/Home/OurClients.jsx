
import { client } from "../data/clients";

const OurClients = () => {

    const clients = client;

    return (
        <>
            <section className="overflow-hidden bg-[#F5F2EF] px-5 py-12 sm:px-8 sm:py-24 lg:px-16 lg:py-28">
                {/* Heading */}
                <div className="mb-8 sm:mb-14 text-center">
                    <h2 className="text-2xl leading-tight tracking-tight text-[#243B5A] sm:text-4xl lg:text-5xl">
                        Our Clients
                    </h2>
                </div>

                {/* Carousel */}
                <div className="mt-10 sm:mt-20 group w-full overflow-hidden">
                    <div className="flex w-max animate-client-scroll group-hover:[animation-play-state:paused]">

                        {[0, 1].map((group) => (
                            <div
                                key={group}
                                className="flex shrink-0 gap-4 pr-4 sm:gap-7 sm:pr-7"
                                aria-hidden={group === 1}
                            >
                                {clients.map((client, index) => (
                                    <div
                                        key={`${group}-${index}`}
                                        className="group/card relative h-64 w-48 sm:h-80 sm:w-60 lg:h-87.5 lg:w-67.5 shrink-0 overflow-hidden bg-gray-100"
                                    >
                                        <img
                                            src={client.image}
                                            alt={group === 0 ? client.name : ""}
                                            loading="lazy"
                                            draggable="false"
                                            className="h-full w-full object-cover grayscale-25 transition-all duration-700 group-hover/card:scale-105 group-hover/card:grayscale-0"
                                        />

                                        {/* Image overlay */}
                                        <div className="absolute inset-0 bg-linear-to-t from-[#00254b]/90 via-transparent to-transparent" />

                                        {/* Client name */}
                                        <h3 className="absolute bottom-4 sm:bottom-6 left-3 right-3 text-center text-xs sm:text-sm font-medium tracking-widest text-white text-shadow-xs">
                                            {client.name}
                                        </h3>
                                    </div>
                                ))}
                            </div>
                        ))}

                    </div>
                </div>
            </section>
        </>
    );

};

export default OurClients;
