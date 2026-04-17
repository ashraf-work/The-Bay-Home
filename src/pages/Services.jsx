export default function Services() {
  const services = [
    {
      id: 1,
      title: "Inshore or offshore Fishing 26' Yellow fin Hybrid",
      price: "$ 1,200.00",
      description:
        "Enjoy a 4–5 hour morning trip, dependent on weather conditions. Captain included...",
      note: "$ 1,200.00 (single charge, per stay)",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", // replace with your image
    },
    {
      id: 2,
      title: "Seafood chef",
      price: "$ 550.00",
      description:
        "Choose to include a private chef who will prepare your fresh catch and any seafood dishes you desire...",
      note: "$ 550.00 (single charge, per stay)",
      image: null,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-4 py-14 space-y-6">
      {services.map((service) => (
        <div
          key={service.id}
          className="flex flex-col md:flex-row gap-4 bg-white border border-gray-200 rounded-xl p-4 shadow-sm"
        >
          {/* Image */}
          <div className="w-full md:w-64 h-40 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
            {service.image ? (
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-gray-400 text-sm">No Image</span>
            )}
          </div>

          {/* Content */}
          <div className="flex-1">
            {/* Title + Price */}
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-semibold text-gray-800 max-w-[70%]">
                {service.title}
              </h3>
              <span className="text-lg font-semibold text-gray-800">
                {service.price}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-500 mt-2">
              {service.description}
            </p>

            {/* View more */}
            <button className="text-sm text-black underline mt-1">
              View more
            </button>

            {/* Note */}
            <p className="text-xs text-gray-400 mt-3">{service.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}