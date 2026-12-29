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

            <center className="bg-blue-900 shadow-sm">
                <div className="flex flex-col items-center justify-between p-3
                     max-w-7xl">

                    {/* Logo + Name */}
                    <a className="flex items-center justify-between" href="#">
                        
                        {/* Logo */}
                        <span>
                            <img className="w-18 h-18" src="/logo.svg" alt="" />
                        </span>

                        {/* Name */}
                        <div className="flex flex-col"
                             style={{ fontFamily: "'Arvo', serif" }} >
                            
                            <span className="text-[15px] font-medium leading-none tracking-[0.40em] -mr[-0.30em] 
                                  text-slate-50 flex">
                                ALPHA
                            </span>

                            <span className="mt-1.5 h-px w-full bg-blue-800" />

                            <span className="mt-2 text-[10px] font-medium leading-none tracking-[0.22em] -mr[-0.22em] 
                                  text-blue-200">
                                Access International FCZ
                            </span>

                        </div>
                    </a>
                
                </div>
            </center>

            {/* Navigation */}
            <div className="bg-white border-t border-gray-100 shadow-sm">
                <nav className="flex justify-center items-center gap-20 py-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`text-xs font-bold tracking-[0.15em] transition-colors ${
                                link.active
                                    ? "text-blue-700"
                                    : "text-gray-900 hover:text-blue-700"
                            }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>
            </div>
                

        </>
    );
};

export default Header;