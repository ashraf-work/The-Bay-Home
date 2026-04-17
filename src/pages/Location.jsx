import { MapPinned } from "lucide-react";
import { useState } from "react";

export default function Location() {
    const [active, setActive] = useState("castaway");
    const [mapLoaded, setMapLoaded] = useState(false);

    const locations = {
        castaway: {
            name: "Castaway",
            url: "https://www.google.com/maps?q=Miami,Florida&output=embed",
        },
        unitSeven: {
            name: "Unit Seven",
            url: "https://www.google.com/maps?q=Dubai,UAE&output=embed",
        },
    };

    const current = locations[active];

    return (
        <section className="px-4 py-12">
            <div className="max-w-4xl mx-auto border border-gray-200 shadow-sm p-4 md:p-6 rounded-xl">

                {/* Heading */}
                <div className="text-center mb-6">
                    <h2 className="text-2xl md:text-3xl font-bold">
                        Location
                    </h2>
                </div>

                {/* Tabs */}
                <div className="flex justify-center mb-6">
                    <div className="relative flex items-center bg-gray-100 p-1 rounded-full">

                        {/* Sliding background */}
                        <div
                            className={`absolute top-1 bottom-1 left-1 rounded-full bg-black transition-all duration-300 ease-out`}
                            style={{
                                width: `${100 / Object.keys(locations).length}%`,
                                transform: `translateX(${Object.keys(locations).indexOf(active) * 100
                                    }%)`,
                            }}
                        />

                        {Object.entries(locations).map(([key, loc]) => (
                            <button
                                key={key}
                                onClick={() => {
                                    setActive(key);
                                    setMapLoaded(false);
                                }}
                                className={`relative z-10 px-4 py-2 text-sm md:text-base rounded-full transition-colors duration-300 ${active === key
                                        ? "text-white"
                                        : "text-gray-600 hover:text-black"
                                    }`}
                            >
                                {loc.name.split(",")[0]}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Map */}
                <div className="relative rounded-xl overflow-hidden">

                    {/* Skeleton */}
                    {!mapLoaded && (
                        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                    )}

                    <iframe
                        title="Map"
                        src={current.url}
                        className="w-full h-64 md:h-80 border-0"
                        loading="lazy"
                        onLoad={() => setMapLoaded(true)}
                    />
                </div>
            </div>
        </section>
    );
}