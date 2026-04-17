import { useEffect, useRef } from "react";
import { Litepicker } from "litepicker";
import { useBooking } from "../Context/BookingContext";

const bookedDates = [
    ["2026-04-20", "2026-04-25"],
    ["2026-05-02", "2026-05-06"],
    "2026-05-10",
];

export default function DatePicker({ setShowPicker }) {
    const { setDates } = useBooking();
    const pickerRef = useRef(null);
    const containerRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const input = document.createElement("input");
        input.type = "text";
        input.style.display = "none";
        inputRef.current = input;
        containerRef.current.appendChild(input);

        const isMobile = window.innerWidth < 768;

        const picker = new Litepicker({
            element: input,
            inlineMode: true,
            parentEl: containerRef.current,
            singleMode: false,
            lockDays: bookedDates,
            disallowLockDaysInRange: true,
            numberOfMonths: isMobile ? 1 : 2,
            numberOfColumns: isMobile ? 1 : 2,
            format: "MMMM D, YYYY",
            lang: "en-US",
            startDate: new Date(),
            endDate: null,
            minDate: new Date(),
            maxDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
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

        const handleResize = () => {
            if (pickerRef.current) {
                const isMobileNow = window.innerWidth < 768;
                const currentSelection = pickerRef.current.getDateRange();

                pickerRef.current.destroy();

                const newPicker = new Litepicker({
                    element: input,
                    inlineMode: true,
                    parentEl: containerRef.current,
                    singleMode: false,
                    lockDays: bookedDates,
                    disallowLockDaysInRange: true,
                    numberOfMonths: isMobileNow ? 1 : 2,
                    numberOfColumns: isMobileNow ? 1 : 2,
                    format: "MMMM D, YYYY",
                    lang: "en-US",
                    startDate: currentSelection ? currentSelection[0] : new Date(),
                    minDate: new Date(),
                    maxDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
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
                        }
                    },
                    setup: (picker) => {
                        if (currentSelection && currentSelection[0] && currentSelection[1]) {
                            picker.setDateRange(currentSelection[0], currentSelection[1]);
                        }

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

                pickerRef.current = newPicker;
            }
        };

        window.addEventListener('resize', handleResize);

        return () => {
            if (pickerRef.current) {
                pickerRef.current.destroy();
            }
            if (inputRef.current && containerRef.current?.contains(inputRef.current)) {
                containerRef.current.removeChild(inputRef.current);
            }
            window.removeEventListener('resize', handleResize);
        };
    }, [setDates, setShowPicker]);

    const handleReset = () => {
        if (pickerRef.current) {
            pickerRef.current.clearSelection();
            pickerRef.current.setDate(new Date());
        }
    };

    return (
        <div className="w-full">
            <div
                ref={containerRef}
                className="calendar-wrapper flex justify-center w-full"
            />

            <style>{`
                .calendar-wrapper :global(.litepicker) {
                    --litepicker-font-size: 14px;
                    --litepicker-day-width: 40px;
                    --litepicker-day-height: 40px;
                    background: transparent !important;
                    width: 100% !important;
                }

                .calendar-wrapper :global(.container__months) {
                    display: flex !important;
                    flex-wrap: wrap !important;
                    justify-content: center;
                    gap: 20px !important;
                    width: 100% !important;
                }

                .calendar-wrapper :global(.month-item) {
                    padding: 15px !important;
                    background: white !important;
                    border-radius: 8px !important;
                    flex: 1 !important;
                    min-width: 280px !important;
                }

                .calendar-wrapper :global(.month-item-name) {
                    font-size: 16px !important;
                    font-weight: 600 !important;
                    color: #333 !important;
                }

                .calendar-wrapper :global(.day-item) {
                    font-size: 13px !important;
                    font-weight: 500 !important;
                    border-radius: 6px !important;
                    transition: all 0.2s !important;
                    cursor: pointer !important;
                }

                .calendar-wrapper :global(.day-item:hover) {
                    background: #e0e7ff !important;
                }

                .calendar-wrapper :global(.day-item.is-start-date),
                .calendar-wrapper :global(.day-item.is-end-date) {
                    background: #3b82f6 !important;
                    color: white !important;
                }

                .calendar-wrapper :global(.day-item.is-in-range) {
                    background: #eff6ff !important;
                }

                .calendar-wrapper :global(.day-item.is-locked) {
                    color: #cbd5e1 !important;
                    text-decoration: line-through !important;
                    cursor: not-allowed !important;
                }

                .calendar-wrapper :global(.button-previous-month),
                .calendar-wrapper :global(.button-next-month) {
                    background: #f3f4f6 !important;
                    border-radius: 6px !important;
                    padding: 5px 10px !important;
                    cursor: pointer !important;
                }

                .calendar-wrapper :global(.button-previous-month:hover),
                .calendar-wrapper :global(.button-next-month:hover) {
                    background: #e5e7eb !important;
                }

                /* Mobile */
                @media (max-width: 768px) {
                    .calendar-wrapper :global(.litepicker) {
                        --litepicker-day-width: 35px;
                        --litepicker-day-height: 35px;
                    }

                    .calendar-wrapper :global(.month-item) {
                        min-width: 100% !important;
                        padding: 10px !important;
                    }

                    .calendar-wrapper :global(.day-item) {
                        font-size: 12px !important;
                    }

                    .calendar-wrapper :global(.container__months) {
                        gap: 10px !important;
                    }
                }
            `}</style>
        </div>
    );
}