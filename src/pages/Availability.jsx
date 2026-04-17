import { useState } from "react";
import { useBooking } from "../Context/BookingContext";
import Button from "../components/PrimaryBtn";
import DatePicker from "../components/DatePicker";

export default function Availability() {
    const { setDates } = useBooking();
    const [showPicker, setShowPicker] = useState(true);

    const handleDateSelect = (dates) => {
        setDates(dates);
    };

    const handleReset = () => {
        setDates({ checkIn: null, checkOut: null });
    };

    return (
        <section className="max-w-4xl mx-auto p-2 px-4 py-18">
            <div className="bg-white rounded-lg shadow-xl p-4 md:p-6">
                <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
                    Check Availability
                </h2>

                <p className="text-center text-gray-600 mb-6">
                    Select your check-in and check-out dates
                </p>

                <DatePicker
                    onDateSelect={handleDateSelect}
                    setShowPicker={setShowPicker}
                />

                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6 md:mt-8">
                    <button
                        onClick={handleReset}
                        className="px-4 py-2 md:px-6 md:py-3 bg-red-500 text-white rounded-full hover:bg-red-600 cursor-pointer"
                        aria-label="Reset selected dates"
                    >
                        Reset Dates
                    </button>
                    <Button to="/dates" text="Booking" />
                </div>
            </div>
        </section>
    );
}