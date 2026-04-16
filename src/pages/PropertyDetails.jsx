import { useState } from "react";
import {
    Dog,
    ParkingCircle,
    Users,
    Wifi,
    Snowflake,
    FileText,
    Bath,
    UtensilsCrossed,
    Clock,
    LogIn,
    LogOut,
} from "lucide-react";

import GalleryCom from "../components/GalleryCom";


const images = [
    "/assets/property-1-1.png",
    "/assets/property-1-2.png",
    "/assets/property-1-3.png",
    "/assets/property-1-4.png",
    "/assets/property-1-5.png",
    "/assets/property-1-6.png",
    "/assets/property-1-7.png",
    "/assets/property-1-8.png",
    "/assets/property-1-9.png",
    "/assets/property-1-10.png",
    "/assets/property-1-11.png",
    "/assets/property-1-12.png",
    "/assets/property-1-13.png",
    "/assets/property-1-14.png",
    "/assets/property-1-15.png",
    "/assets/property-1-16.png",
    "/assets/property-1-17.png",
    "/assets/property-1-18.png",
    "/assets/property-1-19.png",
    "/assets/property-1-20.png",
    "/assets/property-1-21.png",
];

const unitImages = [
    "/assets/property-2-1.png",
    "/assets/property-2-2.png",
    "/assets/property-2-3.png",
    "/assets/property-2-4.png",
    "/assets/property-2-5.png",
    "/assets/property-2-6.png",
    "/assets/property-2-7.png",
    "/assets/property-2-8.png",
    "/assets/property-2-9.png",
    "/assets/property-2-10.png",
    "/assets/property-2-11.png",
    "/assets/property-2-12.png",
    "/assets/property-2-13.png",
    "/assets/property-2-14.png",
    "/assets/property-2-15.png",
    "/assets/property-2-16.png",
    "/assets/property-2-17.png",
    "/assets/property-2-18.png",
];

export default function PropertyDetails() {
    const [activeTab, setActiveTab] = useState("details");

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">

            {/* Tabs */}
            <div className="flex justify-center mb-6">
                <div className="relative flex items-center bg-gray-100 p-1 rounded-full">

                    {/* Sliding background */}
                    <div
                        className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-black transition-all duration-300 ease-out ${activeTab === "another" ? "translate-x-full" : ""
                            }`}
                    />

                    {[
                        { id: "details", label: "Castaway" },
                        { id: "another", label: "Unit Seven" },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`relative z-10 px-5 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${activeTab === tab.id
                                ? "text-white"
                                : "text-gray-600 hover:text-black"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* TAB CONTENT */}
            {activeTab === "details" && (
                <>
                    <div className="max-w-6xl mx-auto px-4 py-8">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            <img
                                src="assets/g-9.jpg"
                                alt="Main Property"
                                className="h-full"
                            />

                            <div className="grid grid-rows-2 gap-4">
                                <img
                                    src="assets/g-8.jpg"
                                    alt=""
                                />
                                <img
                                    src="assets/g-7.jpg"
                                    alt=""
                                />
                            </div>
                        </div>

                        <div className="space-y-4">

                            {/* Left Info */}
                            <div className="md:col-span-2 space-y-3">
                                <h1 className="text-3xl font-bold">
                                    Castaway
                                </h1>

                                <p className="text-gray-800 font-semibold">
                                    6 Guests
                                </p>

                                <div className="space-y-2 text-gray-700">
                                    <p>
                                        Step Into Effortless
                                    </p>
                                    <p>
                                        Waterfront Living
                                    </p>
                                    <p>
                                        <strong>The Home:</strong> A brand-new, two-story modern retreat on the Bayside with 3 beds, 2 baths upstairs and a private 1/1 guest suite below.
                                    </p>
                                    <p>
                                        <strong>The Dock:</strong> Your 60-ft private dock sits on a calm canal, with easy access to open water — ready for your fishing adventures.
                                    </p>
                                    <p>
                                        <strong>The Boat:</strong> Fully reserved, cleaned, and topped with fuel waiting at your dock for your next sunrise run.
                                    </p>
                                    <p>
                                        <strong>The Experience:</strong> From built-in Sonos audio to the resort-style pool and beach area, every element invites you to unwind.
                                    </p>
                                    <p>
                                        Here, the only thing you’ll need to plan is what drink to pour at sunset.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {[
                                    { text: "Parking", icon: ParkingCircle },
                                    { text: "Pets welcome", icon: Dog },
                                    { text: "Wireless Broadband Internet", icon: Wifi },
                                ].map((item, i) => {
                                    const Icon = item.icon;
                                    return (
                                        <span
                                            key={i}
                                            className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full border"
                                        >
                                            <Icon size={16} />
                                            {item.text}
                                        </span>
                                    );
                                })}
                            </div>

                        </div>
                    </div>

                    <div className="max-w-6xl mx-auto p-4">
                        <GalleryCom images={images} />
                    </div>

                    <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">

                        <div>
                            <h2 className="text-xl font-semibold mb-6">Sleeping Arrangements</h2>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold mb-6">Amenities</h2>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">

                                <div>
                                    <h3 className="font-medium flex items-center gap-2 mb-2">
                                        <ParkingCircle size={16} /> Parking & facilities
                                    </h3>
                                    <p className="text-gray-600">Parking</p>
                                </div>

                                <div>
                                    <h3 className="font-medium flex items-center gap-2 mb-2">
                                        <Users size={16} /> Policies
                                    </h3>
                                    <p className="text-gray-600">Children welcome, Pets allowed</p>
                                </div>

                                <div>
                                    <h3 className="font-medium flex items-center gap-2 mb-2">
                                        <Bath size={16} /> Bathroom & laundry
                                    </h3>
                                    <p className="text-gray-600">Essentials, Washing machine</p>
                                </div>

                                <div>
                                    <h3 className="font-medium flex items-center gap-2 mb-2">
                                        <Snowflake size={16} /> Heating & cooling
                                    </h3>
                                    <p className="text-gray-600">Air conditioning, General heating</p>
                                </div>

                                <div>
                                    <h3 className="font-medium flex items-center gap-2 mb-2">
                                        <Wifi size={16} /> Internet & office
                                    </h3>
                                    <p className="text-gray-600">Wireless Broadband Internet</p>
                                </div>

                                <div>
                                    <h3 className="font-medium flex items-center gap-2 mb-2">
                                        <UtensilsCrossed size={16} /> Kitchen & dining
                                    </h3>
                                    <p className="text-gray-600">Kitchen stove, Refrigerator</p>
                                </div>

                            </div>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold mb-6">House Rules</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">

                                <div className="space-y-2 text-gray-700">
                                    <p>Children welcome</p>
                                    <p>Pets welcome</p>
                                </div>

                                <div className="space-y-3 text-gray-700">
                                    <p className="flex items-center gap-2">
                                        <LogIn size={16} /> Check-in: 02:00 PM
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <LogOut size={16} /> Check-out: 12:00 PM (noon)
                                    </p>
                                </div>

                            </div>
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold mb-6">Policy and notes</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">

                                <div>
                                    <h3 className="font-medium mb-2">Payment Schedule</h3>
                                    <p className="text-gray-600">50% due at reservation.</p>
                                    <p className="text-gray-600">Remaining after 7 days before arrival.</p>
                                </div>

                                <div>
                                    <h3 className="font-medium mb-2">Cancellation Policy</h3>
                                    <p className="text-gray-600">All prepaid payments are non-refundable.</p>
                                </div>

                                <div>
                                    <h3 className="font-medium mb-2">Security deposit</h3>
                                    <p className="text-gray-600">No security deposit is due.</p>
                                </div>

                            </div>
                        </div>

                    </div>
                </>
            )}

            {activeTab === "another" && (
                <>
                    <div className="max-w-6xl mx-auto px-4 py-8">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            <img
                                src="assets/property-2-detail-1.jpg"
                                alt="Main Property"
                                className="h-full"
                            />

                            <div className="grid grid-rows-2 gap-4">
                                <img
                                    src="assets/property-2-detail-2.jpg"
                                    alt=""
                                />
                                <img
                                    src="assets/property-2-detail-3.jpg"
                                    alt=""
                                />
                            </div>
                        </div>

                        <div className="space-y-4">

                            {/* Left Info */}
                            <div className="md:col-span-2 space-y-3">
                                <h1 className="text-3xl font-bold">
                                   Unit Seven
                                </h1>

                                <div className="space-y-2 text-gray-700">
                                    <p>
                                        <strong>Peaceful Palms Unit# 7</strong> This beautifully designed unit offers an open living area, a massive garage, and stunning ocean views. Whether for personal use or as a rental property, this home is an excellent opportunity.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="max-w-6xl mx-auto p-4">
                        <GalleryCom images={unitImages} />
                    </div>
                </>
            )}
        </div>
    );
}