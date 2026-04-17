import { useState } from "react";
import { useNavigate } from "react-router-dom";

const properties = [
  {
    id: "987654321",
    name: "Castaway",
    location: "Miami, Florida",
    rating: 4.96,
    price: 1500,
    badge: "Beach Access",
    mainImage: "/assets/property-1-1.png",
    thumbs: [
      "/assets/property-1-2.png",
      "/assets/property-1-3.png",
      "/assets/property-1-4.png",
    ],
    amenities: [
      "Parking & facilities",
      "Policies",
      "Bathroom & laundry",
      "Heating & cooling",
      "Internet & office",
      "Kitchen & dining",
    ],
  },
  {
    id: "987654333",
    name: "Unit Seven",
    location: "Miami, Florida",
    rating: 4.96,
    price: 1500,
    badge: null,
    mainImage: "/assets/property-2-detail-1.jpg",
    thumbs: [
      "/assets/property-2-detail-2.jpg",
      "/assets/property-2-detail-3.jpg",
      "/assets/property-2-4.png",
    ],
    amenities: [
      "Parking & facilities",
      "Policies",
      "Bathroom & laundry",
      "Heating & cooling",
      "Internet & office",
      "Kitchen & dining",
    ],
  },
];

function StarIcon() {
  return (
    <svg className="w-4 h-4 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function PropertyCard({ property }) {
  const navigate = useNavigate();
  const [activeThumb, setActiveThumb] = useState(null);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col p-3 py-4 ">
      {/* Main Image */}
      <div className="relative w-full h-62 rounded-lg overflow-hidden">
        <img
          src={activeThumb || property.mainImage}
          alt={property.name}
          className="w-full h-full object-cover transition-all duration-500"
        />
        {property.badge && (
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-md font-serif italic">
            {property.badge}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-3 gap-1.5 pt-3">
        {property.thumbs.map((thumb, i) => (
          <div
            key={i}
            className="relative h-24 rounded-lg overflow-hidden cursor-pointer group"
            onMouseEnter={() => setActiveThumb(thumb)}
            onMouseLeave={() => setActiveThumb(null)}
          >
            <img
              src={thumb}
              alt=""
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-200 rounded-lg" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="px-4 pt-4 pb-5 flex flex-col flex-1 gap-3">
        {/* Title & Rating */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            {property.name}
          </h2>
          <div className="flex items-center gap-1">
            <StarIcon />
            <span className="text-sm font-semibold text-gray-700">
              {property.rating}
            </span>
          </div>
        </div>

        {/* Location */}
        <p className="text-sm text-gray-500 -mt-2">{property.location}</p>

        {/* Amenities */}
        <div>
          <p className="text-sm font-semibold text-gray-800 mb-2">Amenities</p>
          <div className="flex flex-wrap gap-2">
            {property.amenities.map((amenity, i) => (
              <span
                key={i}
                className="text-xs text-gray-600 border border-gray-200 rounded-full px-3 py-1 hover:bg-gray-50 transition-colors cursor-default"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between gap-1">
          <button
            onClick={() => navigate(`/propertydetails?propertyId=${property.id}`)}
            className="hover:underline cursor-pointer text-sm text-(primary-color)"
          >
            See Details
          </button>
          <div className="flex gap-2 items-center">
            <span className="text-sm text-gray-500">Starting From</span>
            <span className="text-2xl font-bold text-(--primary-color)">
              ${property.price.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PropertyListing() {
  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </div>
  );
}
