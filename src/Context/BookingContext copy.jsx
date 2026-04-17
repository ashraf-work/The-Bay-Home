import { createContext, useContext, useState } from "react";

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
    const [dates, setDates] = useState({
        checkIn: null,
        checkOut: null,
    });

    return (
        <BookingContext.Provider value={{ dates, setDates }}>
            {children}
        </BookingContext.Provider>
    );
};

export const useBooking = () => useContext(BookingContext);