import { useEffect, useRef } from "react";
import { Litepicker } from "litepicker";
import { useBooking } from "../Context/BookingContext";
import Button from "../components/PrimaryBtn";


const bookedDates = [
    ["2026-04-20", "2026-04-25"],
    ["2026-05-02", "2026-05-06"],
    "2026-05-10", // single booked day
];

export default function DatePicker({ setShowPicker }) {
    const { setDates } = useBooking();
    const pickerRef = useRef(null);
    const containerRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Create hidden input element for Litepicker
        const input = document.createElement("input");
        input.type = "text";
        input.style.display = "none";
        inputRef.current = input;
        containerRef.current.appendChild(input);

        // Initialize Litepicker
        const picker = new Litepicker({
            element: input,
            inlineMode: true,
            parentEl: containerRef.current,
            singleMode: false,
            lockDays: bookedDates, // ✅ THIS LINE

            disallowLockDaysInRange: true, // prevents selecting range including booked dates
            numberOfMonths: 2,
            numberOfColumns: 2,
            format: "MMMM D, YYYY",
            lang: "en-US",
            startDate: new Date(),
            endDate: null,
            minDate: new Date(), // Prevent selecting past dates
            maxDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)), // Max 1 year ahead
            tooltipText: {
                one: "day",
                other: "days"
            },
            onSelect: (date1, date2) => {
                if (date1 && date2) {
                    console.log("Date range selected:", {
                        start: date1.format("MMMM D, YYYY"),
                        end: date2.format("MMMM D, YYYY"),
                        nights: Math.ceil((date2.time() - date1.time()) / (1000 * 60 * 60 * 24))
                    });
                } else if (date1) {
                    console.log("Single date selected:", date1.format("MMMM D, YYYY"));
                }
            },
            onError: (error) => {
                console.error("Date picker error:", error);
            },
            setup: (picker) => {
                // Set initial date
                picker.setDate(new Date());

                picker.on("selected", (date1, date2) => {
                    if (date1 && date2) {
                        setDates({
                            checkIn: date1.format("YYYY-MM-DD"),
                            checkOut: date2.format("YYYY-MM-DD"),
                        });
                        setShowPicker(false);
                    }
                });
            },
        });

        pickerRef.current = picker;

        // Cleanup function
        return () => {
            if (pickerRef.current) {
                pickerRef.current.destroy();
            }
            if (inputRef.current && containerRef.current?.contains(inputRef.current)) {
                containerRef.current.removeChild(inputRef.current);
            }
        };
    }, []);

    const handleReset = () => {
        if (pickerRef.current) {
            pickerRef.current.clearSelection();
            // Optionally set a default date after reset
            pickerRef.current.setDate(new Date());
        }
    };

    return (
        <section className="max-w-4xl mx-auto p-2 px-4">



            <div
                ref={containerRef}
                className="flex justify-center p-1 calendar-wrapper"
            />

        </section>
    );
}