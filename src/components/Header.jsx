import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Phone, Mail, Search } from "lucide-react";

export default function Header() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const location = useLocation();

    const linkClass = ({ isActive }) =>
        `relative pb-1 transition-all duration-300
        ${isActive ? "text-black font-semibold" : "text-gray-700"}
        after:content-[''] after:absolute after:left-0 after:bottom-0 
        after:h-[2px] after:bg-black after:transition-all after:duration-300
        ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`;

    const mobileLinkClass = ({ isActive }) =>
        `block px-3 py-2 rounded-lg transition
        ${isActive ? "bg-black text-white" : "text-gray-700 hover:bg-gray-100"}`;

    useEffect(() => {
        setOpen(false);
    }, [location]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* TOP BAR */}
            <div
                className={`w-full bg-(--primary-color) text-white text-sm transition-all  duration-300
                ${scrolled ? "h-0 opacity-0 overflow-hidden" : "h-10 opacity-100"}`}
            >
                <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-full">
                    <div className="flex gap-6 items-center">
                        <span className="flex items-center gap-2">
                            <Phone size={14} /> 305-265-6226
                        </span>
                        <span className="flex items-center gap-2">
                            <Mail size={14} /> info@gmail.com
                        </span>
                    </div>
                </div>
            </div>

            {/* HEADER */}
            <header className="sticky top-0 z-50 w-full bg-white">

                {/* MAIN ROW */}
                <div className="h-16 flex items-center">
                    <div className="max-w-7xl mx-auto px-4 flex items-center justify-between w-full ">

                        {/* LOGO */}
                        <Link to="/" className="flex items-center h-16">
                            <img
                                src="/assets/logo.png"
                                alt="logo"
                                className={`object-contain h-14 transition-all duration-300 origin-left
                                ${scrolled ? "scale-75" : "scale-100"}`}
                            />
                        </Link>

                        {/* NAV LINKS (desktop only) */}
                        <nav
                            className={`hidden md:flex gap-8 font-medium transition-all duration-300
                            ${scrolled ? "opacity-0 -translate-y-4 pointer-events-none" : "opacity-100"}`}
                        >
                            <NavLink to="/" className={linkClass}>Home</NavLink>
                            <NavLink to="/propertyDetails" className={linkClass}>Property Details</NavLink>
                            <NavLink to="/location" className={linkClass}>Map</NavLink>
                            <NavLink to="/gallery" className={linkClass}>Gallery</NavLink>
                            <NavLink to="/Price" className={linkClass}>Rate</NavLink>
                            <NavLink to="/availability" className={linkClass}>Availability</NavLink>
                            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
                        </nav>

                        {/* RIGHT */}
                        <div className="flex items-center gap-3">
                            <button className="hidden md:block bg-black text-white px-5 py-2 rounded-full">
                                Book Now
                            </button>

                            <button
                                className="md:hidden text-2xl"
                                onClick={() => setOpen(true)}
                            >
                                ☰
                            </button>
                        </div>
                    </div>
                </div>

                {/* SEARCH / SELECTION BAR */}
                <div
                    className={`transition-all duration-500 border-b border-gray-300
                    ${scrolled ? "-translate-y-16 opacity-100" : "translate-y-0 opacity-100"}`}
                >
                    <div className="flex justify-center py-3">
                        <div className="bg-white shadow-lg border rounded-full flex items-center overflow-hidden transition-all duration-300">

                            <div className="px-6 py-2 hover:bg-gray-100 cursor-pointer">
                                <p className="text-xs text-gray-500">Check-in</p>
                                <p className="text-sm font-medium">Add date</p>
                            </div>

                            <div className="w-px h-6 bg-gray-300"></div>

                            <div className="px-6 py-2 hover:bg-gray-100 cursor-pointer">
                                <p className="text-xs text-gray-500">Check-out</p>
                                <p className="text-sm font-medium">Add date</p>
                            </div>

                            <div className="w-px h-6 bg-gray-300"></div>

                            <div className="px-6 py-2 hover:bg-gray-100 cursor-pointer">
                                <p className="text-xs text-gray-500">Guests</p>
                                <p className="text-sm font-medium">Add guests</p>
                            </div>

                            <button className="bg-black text-white p-3 m-1 rounded-full">
                                <Search size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* MOBILE MENU */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/50 z-40"
                    onClick={() => setOpen(false)}
                />
            )}

            <div
                className={`fixed top-0 left-0 h-full w-72 z-50 bg-white shadow-2xl
                transform transition-transform duration-300
                ${open ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className="flex items-center justify-between p-4 border-b">
                    <img src="/assets/logo.png" className="h-8" />
                    <button onClick={() => setOpen(false)}>✕</button>
                </div>

                <div className="flex flex-col p-4 space-y-2">
                    <NavLink to="/" className={mobileLinkClass}>Home</NavLink>
                    <NavLink to="/details" className={mobileLinkClass}>Property Details</NavLink>
                    <NavLink to="/map" className={mobileLinkClass}>Map</NavLink>
                    <NavLink to="/gallery" className={mobileLinkClass}>Gallery</NavLink>
                    <NavLink to="/rate" className={mobileLinkClass}>Rate</NavLink>
                    <NavLink to="/availability" className={mobileLinkClass}>Availability</NavLink>
                    <NavLink to="/contact" className={mobileLinkClass}>Contact</NavLink>
                </div>

                <div className="p-4 border-t">
                    <button className="w-full bg-black text-white py-3 rounded-full">
                        Book Now
                    </button>
                </div>
            </div>
        </>
    );
}