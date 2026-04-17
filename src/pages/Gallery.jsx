import { useState } from "react";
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

export default function Gallery() {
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

            {/* tab content */}
            {activeTab === "details" && (

                <div className="max-w-6xl mx-auto p-4">
                    <GalleryCom images={images} />
                </div>

            )}

            {activeTab === "another" && (

                <div className="max-w-6xl mx-auto p-4">
                    <GalleryCom images={unitImages} />
                </div>
            )}
        </div>
    );
}