export default function Price() {
    const rateCards = [
        {
            badge: "Standard price",
            weekly: "-",
            monthly: "-",
            days: [
                { label: "Sun", price: "$550" },
                { label: "Mo", price: "$550" },
                { label: "Tu", price: "$550" },
                { label: "Wed", price: "$550" },
                { label: "Thu", price: "$550" },
                { label: "Fr", price: "$550" },
                { label: "Sat", price: "$550" },
            ]
        },
        {
            badge: "Lobster mini season",
            weekly: "$7250",
            monthly: "$15000",
            days: [
                { label: "Sun", price: "$800" },
                { label: "Mo", price: "$800" },
                { label: "Tu", price: "$800" },
                { label: "Wed", price: "$800" },
                { label: "Thu", price: "$800" },
                { label: "Fr", price: "$800" },
                { label: "Sat", price: "$800" },
            ]
        },
        {
            badge: "High Season",
            weekly: "-",
            monthly: "-",
            days: [
                { label: "Sun", price: "$750" },
                { label: "Mo", price: "$750" },
                { label: "Tu", price: "$750" },
                { label: "Wed", price: "$750" },
                { label: "Thu", price: "$750" },
                { label: "Fr", price: "$750" },
                { label: "Sat", price: "$750" },
            ]
        },
        {
            badge: "Grouper Season Opener",
            weekly: "$3500",
            monthly: "$14000",
            days: [
                { label: "Sun", price: "$750" },
                { label: "Mo", price: "$550" },
                { label: "Tu", price: "$550" },
                { label: "Wed", price: "$550" },
                { label: "Thu", price: "$550" },
                { label: "Fr", price: "$550" },
                { label: "Sat", price: "$750" },
            ]
        },
        {
            badge: "Mothers Day",
            weekly: "-",
            monthly: "-",
            days: [
                { label: "Sun", price: "$550" },
                { label: "Mo", price: "$550" },
                { label: "Tu", price: "$550" },
                { label: "Wed", price: "$550" },
                { label: "Thu", price: "$550" },
                { label: "Fr", price: "$550" },
                { label: "Sat", price: "$550" },
            ]
        },
        {
            badge: "Memorial Day Weekend",
            weekly: "-",
            monthly: "-",
            days: [
                { label: "Sun", price: "$750" },
                { label: "Mo", price: "$750" },
                { label: "Tu", price: "$750" },
                { label: "Wed", price: "$750" },
                { label: "Thu", price: "$750" },
                { label: "Fr", price: "$750" },
                { label: "Sat", price: "$750" },
            ]
        },
        {
            badge: "Independence day week",
            weekly: "-",
            monthly: "-",
            days: [
                { label: "Sun", price: "$750" },
                { label: "Mo", price: "$750" },
                { label: "Tu", price: "$750" },
                { label: "Wed", price: "$750" },
                { label: "Thu", price: "$750" },
                { label: "Fr", price: "$750" },
                { label: "Sat", price: "$750" },
            ]
        },
        {
            badge: "Lobster Open Season",
            weekly: "-",
            monthly: "-",
            days: [
                { label: "Sun", price: "$800" },
                { label: "Mo", price: "$800" },
                { label: "Tu", price: "$800" },
                { label: "Wed", price: "$800" },
                { label: "Thu", price: "$800" },
                { label: "Fr", price: "$800" },
                { label: "Sat", price: "$800" },
            ]
        },
        {
            badge: "Low Season",
            weekly: "-",
            monthly: "-",
            days: [
                { label: "Sun", price: "$450" },
                { label: "Mo", price: "$450" },
                { label: "Tu", price: "$450" },
                { label: "Wed", price: "$450" },
                { label: "Thu", price: "$450" },
                { label: "Fr", price: "$450" },
                { label: "Sat", price: "$450" },
            ]
        },
        {
            badge: "Shoulder Season",
            weekly: "-",
            monthly: "-",
            days: [
                { label: "Sun", price: "$750" },
                { label: "Mo", price: "$750" },
                { label: "Tu", price: "$750" },
                { label: "Wed", price: "$750" },
                { label: "Thu", price: "$750" },
                { label: "Fr", price: "$750" },
                { label: "Sat", price: "$750" },
            ]
        },
        {
            badge: "Christmas Week",
            weekly: "-",
            monthly: "-",
            days: [
                { label: "Sun", price: "$1000" },
                { label: "Mo", price: "$1000" },
                { label: "Tu", price: "$1000" },
                { label: "Wed", price: "$1000" },
                { label: "Thu", price: "$1000" },
                { label: "Fr", price: "$1000" },
                { label: "Sat", price: "$1000" },
            ]
        },
        {
            badge: "New Years Week",
            weekly: "-",
            monthly: "-",
            days: [
                { label: "Sun", price: "$1250" },
                { label: "Mo", price: "$1250" },
                { label: "Tu", price: "$1250" },
                { label: "Wed", price: "$1250" },
                { label: "Thu", price: "$1250" },
                { label: "Fr", price: "$1250" },
                { label: "Sat", price: "$1250" },
            ]
        }
    ];

    const Card = ({ data }) => (
        <div className="bg-white rounded-xl border border-gray-200 p-5 w-full relative">

            {/* Badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-black text-white text-xs px-2 py-1 rounded-full">
                    {data.badge}
                </span>
            </div>

            {/* Content */}
            <div className="space-y-3 text-sm text-gray-700 mt-3">

                <div className="flex justify-between">
                    <span>Weekly</span>
                    <span>{data.weekly}</span>
                </div>

                <div className="flex justify-between">
                    <span>Monthly</span>
                    <span>{data.monthly}</span>
                </div>

                {data.days.map((item, i) => (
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

            <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">
                {rateCards.map((card, idx) => (
                    <Card key={idx} data={card} />
                ))}
            </div>

        </section>
    );
}