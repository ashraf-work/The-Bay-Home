

export default function PropertyDetails() {
    return (
        <>
            <div className="max-w-6xl mx-auto px-4 py-8">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <img
                        src="assets/d-1.jpg"
                        alt="Main Property"
                        className="h-full"
                    />

                    <div className="grid grid-rows-2 gap-4">
                        <img
                            src="assets/d-2.jpg"
                            alt=""
                        />
                        <img
                            src="assets/d-3.jpg"
                            alt=""
                        />
                    </div>
                </div>

                <div className="space-y-4">

                    {/* Left Info */}
                    <div className="md:col-span-2 space-y-3">
                        <h1 className="text-3xl font-bold">
                            Castaway
                        </h1>

                        <p className="text-gray-600">
                            • 3 Beds • 2 Baths • 1800 sqft
                        </p>

                        <div className="space-y-2 text-gray-700">
                            <p>
                                Step into effortless waterfront living with a brand-new, two-story modern retreat on the bayside, featuring three bedrooms and two bathrooms upstairs along with a private 1/1 guest suite below. Enjoy your own 60-ft private dock set along a calm canal with easy access to open water, perfect for fishing adventures. A fully reserved boat awaits you at the dock cleaned, fueled, and ready for your next sunrise run. The experience is designed for pure relaxation, from built-in Sonos audio to a resort-style pool and beach area, where every detail invites you to unwind. Here, the only thing you’ll need to plan is what drink to pour at sunset, while enjoying the highlights of this exceptional escape.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2 max-w-md items-center justify-center">
                        {[
                            "Parking",
                            "Air conditioning",
                            "Internet & office",
                            "Kitchen & dining",
                            "Bathroom & laundry",
                            "Children welcome",
                            "Pets allowed"
                        ].map((item, i) => (
                            <span
                                key={i}
                                className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full border"
                            >
                                {item}
                            </span>
                        ))}
                    </div>

                </div>
            </div>

            <section className="max-w-6xl mx-auto py-12 px-4">
                <div className="grid gap-6">

                    {/* Row 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        <img
                            src="assets/g-1.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                        <img
                            src="assets/g-2.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                        <img
                            src="assets/g-3.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        <img
                            src="assets/g-4.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                        <img
                            src="assets/g-5.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                        <img
                            src="assets/g-6.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                    </div>

                </div>
            </section>
        </>
    );
}