import { MapPinned, Search, Clock8 } from "lucide-react";
import Button from "../components/PrimaryBtn";
import { useState } from "react";

export default function Location() {
    const [mapLoaded, setMapLoaded] = useState(false);
    return (
        <section className="px-4 py-12">
            <div className="max-w-4xl border border-gray-300 shadow-sm p-4 rounded-lg mx-auto">

                <div className="text-center mb-10">
                    <h2 className="primary-heading mt-2">
                        Location
                    </h2>
                </div>

                {/* Map */}
                <div className="rounded-lg overflow-hidden relative">

                    {/* Skeleton */}
                    {!mapLoaded && (
                        <div className="absolute inset-0 bg-gray-300 animate-pulse rounded-lg" />
                    )}

                    {/* Map */}
                    <iframe
                        title="Store Location Map"
                        src="https://www.google.com/maps?q=Miami,Florida&output=embed"
                        className="w-full h-64 md:h-80 border-0"
                        loading="lazy"
                        onLoad={() => setMapLoaded(true)}
                    ></iframe>

                </div>
            </div>
        </section>
    );
};
