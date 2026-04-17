import { Phone, Mail } from "lucide-react";

export default function Contact() {
    return (
        <main className="max-w-6xl mx-auto">

            <section className="py-12 flex flex-col items-center justify-center px-4">

                {/* Heading */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-(--primary-color)">
                        Booking inquiry
                    </h2>
                </div>

                {/* Form */}
                <div className="w-full max-w-125">
                    <form className="space-y-4">

                        <input
                            type="text"
                            placeholder="Name*"
                            className="w-full border border-gray-300 bg-white rounded-md px-4 py-3 focus:outline-none"
                        />

                        <input
                            type="email"
                            placeholder="Email*"
                            className="w-full border border-gray-300 bg-white rounded-md px-4 py-3 focus:outline-none"
                        />

                        <input
                            type="text"
                            placeholder="Website*"
                            className="w-full border border-gray-300 bg-white rounded-md px-4 py-3 focus:outline-none"
                        />

                        <textarea
                            placeholder="Message"
                            rows="5"
                            className="w-full border border-gray-300 bg-white rounded-md px-4 py-3 focus:outline-none"
                        />

                        <button
                            type="submit"
                            className="w-full border border-gray-300 rounded-full py-3 hover:bg-gray-100 transition"
                        >
                            Submit
                        </button>

                    </form>
                </div>

                <div className="flex flex-row gap-6 items-center justify-center">
                    <div className="mt-8 flex items-center gap-2 text-gray-600 text-sm">
                        <Phone size={18} />
                        <span>+92 300 1234567</span>
                    </div>
                    <div className="mt-8 flex items-center gap-2 text-gray-600 text-sm">
                        <Mail size={18} />
                        <span>cfonte7@icloud.com</span>
                    </div>
                </div>

            </section>

        </main>
    );
}