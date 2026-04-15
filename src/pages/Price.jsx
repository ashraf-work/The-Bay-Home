export default function Price() {
    const days = [
        { label: "Sun", price: "$500" },
        { label: "Mo", price: "$500" },
        { label: "Tu", price: "$500" },
        { label: "Wed", price: "$500" },
        { label: "Thu", price: "$500" },
        { label: "Fr", price: "$500" },
        { label: "St", price: "$500" },
    ];

    const Card = () => (
        <div className="bg-white rounded-xl border border-gray-200 p-5 w-full max-w-65 relative">

            {/* Badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-black text-white text-xs px-3 py-1 rounded-full">
                    Standard price
                </span>
            </div>

            {/* Content */}
            <div className="space-y-3 text-sm text-gray-700 mt-3">

                <div className="flex justify-between">
                    <span>Weekly</span>
                    <span>-</span>
                </div>

                <div className="flex justify-between">
                    <span>Monthly</span>
                    <span>-</span>
                </div>

                {days.map((item, i) => (
                    <div key={i} className="flex justify-between">
                        <span>{item.label}</span>
                        <span className="font-semibold text-gray-900">
                            {item.price}
                        </span>
                    </div>
                ))}

            </div>
        </div>
    );

    return (
        <section className="py-12">

            <h2 className="primary-heading text-center mb-10">
                Rates
            </h2>

            <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center">
                <Card />
                <Card />
                <Card />
            </div>

        </section>
    );
}