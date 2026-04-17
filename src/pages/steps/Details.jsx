import { useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useBooking } from "../../Context/BookingContext";

import Button from "../../components/PrimaryBtn";


export default function Details() {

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
                    <button className="px-4 py-1 bg-(--primary-color) text-white rounded-md text-md font-medium">
                        Contact
                    </button>
                    <button className="px-4 py-1 bg-gray-200 text-gray-500 rounded-md text-sm">
                        Payment
                    </button>
                </div>

                <div className="text-center mt-12">
                    <h2 className="text-3xl font-bold">Contact Details</h2>
                </div>

                {/* MAIN CONTENT */}
                <div className="max-w-6xl mx-auto w-full px-6 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* LEFT SIDE */}
                    <div className="lg:col-span-2 space-y-4">

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                // handle submit here
                                console.log("Form submitted");
                            }}
                            className=""
                        >

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    className="border border-gray-300 rounded-md px-3 py-2 text-sm outline-none"
                                />
                                <input
                                    type="text"
                                    placeholder="Last Name"
                                    className="border border-gray-300 rounded-md px-3 py-2 text-sm outline-none"
                                />
                            </div>

                            <div className="mb-4">
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <input
                                    type="text"
                                    placeholder="Guests"
                                    className="border border-gray-300 rounded-md px-3 py-2 text-sm outline-none"
                                />
                                <input
                                    type="text"
                                    placeholder="Phone"
                                    className="border border-gray-300 rounded-md px-3 py-2 text-sm outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <input
                                    type="text"
                                    value={dates?.checkIn ?? ""}
                                    readOnly
                                    className="border border-gray-300 rounded-md px-3 py-2 text-sm outline-none"
                                />
                                <input
                                    type="text"
                                    value={dates?.checkOut ?? ""}
                                    readOnly
                                    className="border border-gray-300 rounded-md px-3 py-2 text-sm outline-none"
                                />
                            </div>

                            <div>
                                <textarea
                                    rows="5"
                                    placeholder="Massage"
                                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none resize-none"
                                ></textarea>
                            </div>

                        </form>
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
                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none"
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

                            <div className="flex justify-between font-medium">
                                <span>AddOns</span>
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
                    <Button to="/addOns" text="Back" />
                    <Button text="Continue" />
                </div>
            </div>
        </>
    );
}