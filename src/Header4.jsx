const Header = () => {
    const navLinks = [
        { name: "HOME", href: "#", active: true },
        { name: "PRODUCTS", href: "#", active: false },
        { name: "ABOUT", href: "#", active: false },
        { name: "CONTACT", href: "#", active: false },
        { name: "MISSION", href: "#", active: false },
    ];

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Arvo:wght@400;700&display=swap');
            `}</style>

            <nav className="w-full bg-white py-3 px-4 shadow-sm flex flex-col items-center justify-between">
                <div className="max-w-7xl flex flex-row items-center justify-between w-full">

                    {/* Logo + Name */}
                    <div className="flex items-center gap-1">
                        {/* Logo */}
                        <span className="w-18 h-18">
                            <img src="/logo.svg" alt="" />
                        </span>

                        {/* Name */}
                        <div
                            className="flex flex-col"
                            style={{ fontFamily: "'Arvo', serif" }}
                        >
                            <span className="text-[15px] font-medium leading-none tracking-[0.30em] -mr[-0.30em] text-slate-900">
                                ALPHA
                            </span>

                            <span className="mt-1.5 h-px w-full bg-slate-200" />

                            <span className="mt-2 text-[10px] font-medium leading-none tracking-[0.22em] -mr[-0.22em] text-slate-600">
                                Access International FCZ
                            </span>
                        </div>
                    </div>

                    {/* Nav Links */}
                    <div className="flex items-center gap-10">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`text-xs font-bold tracking-[0.15em] transition-colors ${
                                    link.active
                                        ? "text-[#b8656e]"
                                        : "text-gray-900 hover:text-[#b8656e]"
                                }`}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                </div>
            </nav>
        </>
    );
};

export default Header;