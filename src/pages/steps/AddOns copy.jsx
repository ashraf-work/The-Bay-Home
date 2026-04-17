import { useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useBooking } from "../../Context/BookingContext";

import Button from "../../components/PrimaryBtn";


export default function AddOns() {

    const { dates } = useBooking();

    return (

        <>
            <div className="flex flex-col overflow-y-auto mb-28">

                <div className="bg-white shadow-sm py-4 flex justify-center">
                    <Link to="/">
                        <img src="assets/logo.png" alt="logo" />
                    </Link>
                </div>

                <div className="flex justify-center gap-3 mt-12">
                    <button className="px-4 py-1 bg-(--primary-color) text-white rounded-md text-md font-medium">
                        Dates
                    </button>
                    <button className="px-4 py-1 bg-(--primary-color) text-white rounded-md text-md font-medium">
                        Add-ons
                    </button>
                    <button className="px-4 py-1 bg-gray-200 text-gray-500 rounded-md text-sm">
                        Contact
                    </button>
                    <button className="px-4 py-1 bg-gray-200 text-gray-500 rounded-md text-sm">
                        Payment
                    </button>
                </div>

                <div className="text-center mt-12">
                    <h2 className="text-3xl font-bold">Add-ons</h2>
                </div>

                {/* MAIN CONTENT */}
                <div className="max-w-6xl mx-auto w-full px-6 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* LEFT SIDE */}
                    <div className="lg:col-span-2 space-y-4">

                        <div className="flex flex-col sm:flex-row items-start justify-between border border-gray-300 p-3 rounded-lg gap-3">

                            <div className="flex flex-col sm:flex-row gap-3 w-full">

                                <img
                                    src="assets/g-1.jpg"
                                    alt=""
                                    className="md:w-62 h-30 w-full rounded object-cover"
                                />

                                <div className="space-y-2">
                                    <h2 className="text-md font-semibold leading-snug">
                                        Inshore or offshore Fishing 26' Yellow fin Hybrid
                                    </h2>

                                    <p className="text-sm text-gray-700">
                                        Enjoy a 4–5 hour morning trip, dependent on weather conditions. Captain included.
                                    </p>

                                    <p className="text-md font-bold text-gray-900">
                                        $1,200.00{" "}
                                        <span className="text-sm font-normal text-gray-500">
                                            (single charge, per stay)
                                        </span>
                                    </p>
                                </div>

                            </div>

                            <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100 self-end sm:self-auto">
                                <Plus size={16} />
                            </button>
                        </div>
                    </div>

                    {/* RIGHT SIDE - SUMMARY */}
                    <div className="border border-gray-300 rounded-lg p-5 shadow-sm space-y-3">

                        <h3 className="text-lg font-bold">
                            Reservation Summary
                        </h3>

                        <hr className="border-gray-300" />

                        <div className="flex items-center justify-between gap-3 py-1.5">
                            <div className="flex items-center gap-3">
                                <img
                                    src="/assets/g-1.jpg"
                                    alt="room"
                                    className="w-14 h-14 rounded object-cover"
                                />
                                <p className="text-sm text-gray-600 font-medium">
                                    Blue Origin Farms
                                </p>
                            </div>

                            <button className="text-xs text-gray-600 border px-3 py-1 rounded hover:bg-gray-100">
                                More Detail
                            </button>
                        </div>

                        <hr className="border-gray-300" />

                        <div className="text-sm space-y-2">
                            <div className="flex flex-col">
                                <h5 className="font-medium">Date</h5>
                                <span className="text-gray-400">
                                    {dates.checkIn} - {dates.checkOut}
                                </span>
                            </div>
                        </div>

                        <hr className="border-gray-300" />

                        <input
                            type="text"
                            placeholder="Add a promo code"
                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none "
                        />

                        <div className="text-sm space-y-2 pt-1">
                            <div className="flex justify-between font-medium">
                                <span>Rental</span>
                                <span>$0.00</span>
                            </div>

                            <div className="flex justify-between font-medium">
                                <span>Fees</span>
                                <span>$0.00</span>
                            </div>

                            <hr className="border-gray-300" />

                            <div className="flex justify-between text-lg font-bold">
                                <span>Total</span>
                                <span>$0.00</span>
                            </div>

                            <p className="text-xs text-gray-500">
                                Tax included
                            </p>
                        </div>

                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 w-full border-t bg-white border-gray-300 shadow-[0_-10px_20px_rgba(0,0,0,0.1)] p-4 z-50">
                <div className="max-w-6xl mx-auto flex justify-between">
                    <Button to="/dates" text="Back" />
                    <Button to="/details" text="Continue" />
                </div>
            </div>
        </>
    );
}