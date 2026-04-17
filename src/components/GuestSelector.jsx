import { useState, useRef, useEffect } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";

export default function GuestSelector() {
    const [open, setOpen] = useState(false);

    const [guests, setGuests] = useState({
        adults: 2,
        children: 1,
        infants: 0,
        pets: 0,
    });

    const dropdownRef = useRef();

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const updateCount = (type, value) => {
        setGuests((prev) => ({
            ...prev,
            [type]: Math.max(0, prev[type] + value),
        }));
    };

    const totalLabel = `${guests.adults} adults, ${guests.children} child`;

    return (
        <div className="relative w-full max-w-md" ref={dropdownRef}>

            {/* INPUT */}
            <div
                onClick={() => setOpen(!open)}
                className="w-full border border-gray-300 rounded-md px-3 py-3 bg-white flex items-center justify-between"
            >
                <div>
                    <p className="text-xs text-gray-500">Guests</p>
                    <p className="text-sm font-medium">{totalLabel}</p>
                </div>
                <ChevronDown size={18} />
            </div>

            {/* DROPDOWN */}
            {open && (
                <div className="absolute mt-2 w-full bg-white border border-gray-300 rounded-md shadow-lg p-4 z-50">

                    {[
                        { key: "adults", label: "adults", desc: "Ages 13 or above" },
                        { key: "children", label: "children", desc: "Ages 2-12" },
                        { key: "infants", label: "infants", desc: "Under 2" },
                        { key: "pets", label: "pets", desc: "" },
                    ].map((item) => (
                        <div key={item.key} className="flex justify-between items-center mb-4">

                            <div>
                                <p className="text-sm capitalize">{item.label}</p>
                                {item.desc && (
                                    <p className="text-xs text-gray-500">{item.desc}</p>
                                )}
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => updateCount(item.key, -1)}
                                    className="w-8 h-8 border border-gray-300 rounded-md flex items-center justify-center"
                                >
                                    <Minus size={14} />
                                </button>

                                <span className="w-4 text-center text-sm">
                                    {guests[item.key]}
                                </span>

                                <button
                                    onClick={() => updateCount(item.key, 1)}
                                    className="w-8 h-8 border border-gray-300 rounded-md flex items-center justify-center"
                                >
                                 <Plus size={14} />
                                </button>
                            </div>
                        </div>
                    ))}

                    {/* DONE BUTTON
                    <button
                        onClick={() => setOpen(false)}
                        className="w-full border rounded-lg py-2 text-sm mt-2"
                    >
                        Done
                    </button> */}
                </div>
            )}
        </div>
    );
}