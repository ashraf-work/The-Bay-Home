import { useState } from "react";
import { X, Phone, Mail, ChevronDown, Logs } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./PrimaryBtn";

export default function Header() {
    const [open, setOpen] = useState(false);
    const [mobileDropdown, setMobileDropdown] = useState(null);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Properties", path: "/property" },
        // {
        //     name: "Availability",
        //     path: "/availability",
        //     dropdown: [
        //         { name: "Castaway", path: "/availability" },
        //         { name: "Unit Seven", path: "/availability" },
        //     ],
        // },
        { name: "Locations", path: "/location" },
        { name: "Gallery", path: "/gallery" },
        { name: "Price", path: "/price" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <>
            {/* ─── Top Bar (scrolls away) ─── */}
            <div className="bg-(--primary-color) text-white text-sm">
                <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-2">
                    {/* Left: Contact Info */}
                    <div className="flex items-center gap-6">
                        <a
                            href="tel:3052656226"
                            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                        >
                            <Phone size={15} />
                            <span>305.265.6226</span>
                        </a>
                        <a
                            href="mailto:obregoninsurance@gmail.com"
                            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                        >
                            <Mail size={15} />
                            <span>obregoninsurance@gmail.com</span>
                        </a>
                    </div>

                    {/* Right: Social Icons */}
                    <div className="hidden md:flex items-center gap-4 text-lg">
                        <a href="#" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                            <i className="ri-google-fill"></i>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                            <i className="ri-facebook-fill"></i>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                            <i className="ri-linkedin-fill"></i>
                        </a>
                    </div>
                </div>
            </div>

            {/* ─── Sticky Navbar ─── */}
            <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

                    {/* Logo */}
                    <Link to="/" className="flex items-center">
                        <img
                            src="/assets/logo.png"
                            alt="Logo"
                            className="h-11 object-contain"
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-8 font-medium text-(--secondary-color)">
                        {navLinks.map((link) => (
                            <div key={link.name} className="relative group">

                                {link.dropdown ? (
                                    <Link
                                        to={link.path}
                                        className="flex items-center gap-1 hover:text-(--primary-color) transition-colors"
                                    >
                                        {link.name}
                                        <ChevronDown size={15} className="group-hover:rotate-180 transition-transform duration-200" />
                                    </Link>
                                ) : (
                                    <Link
                                        to={link.path}
                                        className="hover:text-(--primary-color) transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                )}

                                {/* Dropdown Menu */}
                                {link.dropdown && (
                                    <div className="absolute left-0 top-full mt-2 hidden group-hover:block bg-white shadow-lg rounded-lg py-2 w-44 z-50 border border-gray-100">
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.name}
                                                to={item.path}
                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-(--primary-color) transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Desktop CTA Button */}
                    <div className="hidden lg:flex items-center">
                        <Button to="/login" text="Login" />
                    </div>

                    {/* Mobile Hamburger */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setOpen(true)}
                            className="p-1 text-gray-700 hover:text-(--primary-color) transition-colors"
                            aria-label="Open menu"
                        >
                            <Logs size={26} />
                        </button>
                    </div>
                </div>
            </header>

            {/* ─── Mobile Sidebar ─── */}
            <div
                className={`fixed top-0 right-0 h-full w-72 bg-white shadow-xl transition-transform duration-300 z-50 ${
                    open ? "translate-x-0" : "translate-x-full"
                }`}
            >
                {/* Sidebar Header */}
                <div className="flex justify-between items-center p-4 border-b border-gray-200">
                    <img src="/assets/logo.png" className="h-9 object-contain" alt="Logo" />
                    <button
                        onClick={() => setOpen(false)}
                        className="p-1 text-gray-600 hover:text-(--primary-color) transition-colors"
                        aria-label="Close menu"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Sidebar Links */}
                <div className="flex flex-col p-4 gap-1 overflow-y-auto h-[calc(100%-65px)]">
                    {navLinks.map((link) => (
                        <div key={link.name}>
                            <div className="flex items-center justify-between">
                                <Link
                                    to={link.path}
                                    onClick={() => !link.dropdown && setOpen(false)}
                                    className="py-2.5 px-2 text-gray-800 font-medium hover:text-(--primary-color) transition-colors flex-1"
                                >
                                    {link.name}
                                </Link>

                                {/* Toggle dropdown arrow for mobile */}
                                {link.dropdown && (
                                    <button
                                        onClick={() =>
                                            setMobileDropdown(
                                                mobileDropdown === link.name ? null : link.name
                                            )
                                        }
                                        className="p-2 text-gray-500"
                                    >
                                        <ChevronDown
                                            size={16}
                                            className={`transition-transform duration-200 ${
                                                mobileDropdown === link.name ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>
                                )}
                            </div>

                            {/* Mobile Dropdown */}
                            {link.dropdown && mobileDropdown === link.name && (
                                <div className="pl-4 ml-2 border-l-2 border-gray-100 flex flex-col mb-1">
                                    {link.dropdown.map((item) => (
                                        <Link
                                            key={item.name}
                                            to={item.path}
                                            onClick={() => setOpen(false)}
                                            className="py-2 px-2 text-sm text-gray-600 hover:text-(--primary-color) transition-colors"
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Sidebar CTA */}
                    <div className="mt-4" onClick={() => setOpen(false)}>
                        <Button to="/login" text="Login" />
                    </div>
                </div>
            </div>

            {/* ─── Overlay ─── */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 z-40"
                    onClick={() => setOpen(false)}
                />
            )}
        </>
    );
}