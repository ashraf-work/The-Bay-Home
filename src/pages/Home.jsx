import { useState } from "react";
import {
  Anchor,
  Waves,
  Wifi,
  Users,
  BedDouble,
  Star,
  Pencil,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  PersonStanding,
  Ship,
  Fish,
  Sunrise,
  LockKeyhole,
  Headphones,
  ShieldCheck,
  BadgeCheck,
} from "lucide-react";

// ─── Hero Section ─────────────────────────────────────────────────────────────
const Hero = () => (
  <section className="relative min-h-[90vh] flex items-center">
    {/* Background image */}
    <div className="absolute inset-0">
      <img
        src="/assets/h-2.jpg"
        alt="Luxury waterfront home"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex flex-col lg:flex-row items-start lg:items-center gap-10">
      {/* Left: Copy */}
      <div className="flex-1">
        <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-3">
          No Planning. No Stress.
          <br />
          Just Paradise.
        </h1>
        <p className="text-white/85 text-lg sm:text-xl mb-8">
          Minutes to the famous sandbar
        </p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-6 lg:gap-12 text-white mb-8">
          {[
            { icon: <Anchor size={24} />, label: "Private Dock" },
            { icon: <Waves size={24} />, label: "Ocean Access" },
            { icon: <Wifi size={24} />, label: "Wifi" },
            { icon: <Users size={24} />, label: "Sleeps" },
            { icon: <BedDouble size={24} />, label: "4 Bedroom" },
          ].map(({ icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1.5 text-sm">
              {icon}
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* <button className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold text-sm hover:bg-gray-100 transition-colors shadow-md">
          View Photos
        </button> */}
        
      </div>

      {/* Right: Booking Card */}
      <div className="bg-white rounded-2xl shadow-2xl p-5 w-full max-w-xs sm:max-w-sm flex-shrink-0">
        {/* Dates */}
        <div className="flex gap-3 mb-3">
          <div className="flex-1 border border-gray-200 rounded-lg px-3 py-2">
            <div className="text-xs text-gray-400 mb-0.5">Check-in</div>
            <div className="text-sm font-medium text-gray-900">4/16/2026</div>
          </div>
          <div className="flex-1 border border-gray-200 rounded-lg px-3 py-2 flex items-start justify-between">
            <div>
              <div className="text-xs text-gray-400 mb-0.5">Check-out</div>
              <div className="text-sm font-medium text-gray-900">5/16/2026</div>
            </div>
            <Pencil size={14} className="text-gray-400 mt-1" />
          </div>
        </div>

        {/* Guests */}
        <div className="border border-gray-200 rounded-lg px-3 py-2 mb-5 flex items-center justify-between">
          <div>
            <div className="text-xs text-gray-400 mb-0.5">Guests</div>
            <div className="text-sm font-medium text-gray-900">2 adults, 1 child, 1 infant</div>
          </div>
          <ChevronDown size={16} className="text-gray-400" />
        </div>

        {/* Price */}
        <div className="mb-1">
          <span className="text-3xl font-bold text-gray-900">$899</span>
          <span className="text-gray-500 text-sm">/night</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[1, 2, 3, 4].map((i) => (
            <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
          ))}
          <Star size={15} className="fill-amber-200 text-amber-200" />
          <span className="text-sm text-gray-600 ml-1">4.96</span>
        </div>

        <button className="w-full bg-[#191919] text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-700 transition-colors">
          Check Availability
        </button>
      </div>
    </div>
  </section>
);

// ─── Feature Strip ────────────────────────────────────────────────────────────
const FeatureStrip = () => (
  <div className="bg-[#FFAA0047] border-y border-[#FFAA0047] py-5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 justify-items-center grid grid-cols-2 md:grid-cols-4 gap-6">
      {[
        { icon: <PersonStanding size={32} />, bold: "3 MINUTES", sub: "TO THE SANDBAR" },
        { icon: <Ship size={32} />, bold: "PRIVATE DOCK", sub: "DRIVE YOUR BOAT" },
        { icon: <Fish size={32} />, bold: "WORLD CLASS", sub: "FISHING & DRIVING" },
        { icon: <Sunrise size={32} />, bold: "BREATHTKING", sub: "SUNRISE" },
      ].map(({ icon, bold, sub }) => (
        <div key={bold} className="flex items-center gap-3">
          <div className="text-gray-700 flex-shrink-0">{icon}</div>
          <div>
            <div className=" font-bold text-gray-900">{bold}</div>
            <div className="text-xs text-gray-500">{sub}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─── Content Section ──────────────────────────────────────────────────────────
const ContentSection = () => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div className="flex flex-col lg:flex-row gap-12 items-start">
      {/* Text */}
      <div className="flex-1 max-w-[45%]">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-6">
          Step Into Effortless
          <br />
          Waterfront Living
        </h2>
        <p className="font-bold text-gray-900 mb-2">
          Want a private chef to prepare your fresh catch? Already arranged.
        </p>
        <p className="font-bold text-gray-900 mb-5">
          Need your fridge stocked before arrival? Consider it done.
        </p>
        <p className="text-gray-600 text-sm leading-relaxed mb-8">
          Every stay includes personalized concierge service that curates your
          perfect Keys experience fishing charters, family outings, private
          beach dinners, and more.
        </p>
        <button className="bg-[#191919] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gray-700 transition-colors">
          Read more about HOME
        </button>
      </div>

      {/* Photo Grid */}
      <div className="flex-1 grid grid-cols-2 gap-3">
        {[
          "/assets/property-1-1.png",
          "/assets/property-1-2.png",
          "/assets/property-1-3.png",
          "/assets/property-1-4.png",
        ].map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Property view ${i + 1}`}
            className="w-full h-44 object-cover rounded-xl"
          />
        ))}
      </div>
    </div>
  </section>
);

// ─── Attractions + Review ─────────────────────────────────────────────────────
const AttractionsSection = () => {
  const attractions = [
    {
      img: "/assets/property-1-5.png",
      title: "Robber's Marina",
      sub: "5 minutes drive",
    },
    {
      img: "/assets/property-1-9.png",
      title: "World Class Fishing",
      sub: "Right at your doorstep",
    },
    {
      img: "/assets/property-1-8.png",
      title: "Islamorada Sandbar",
      sub: "3 minutes by boat",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div className="flex flex-col lg:flex-row gap-8 items-center">
        {/* Cards */}
        <div className="flex gap-4 lg:gap-8 overflow-x-auto pb-2 flex-1 w-full">
          {attractions.map(({ img, title, sub }) => (
            <div key={title} className="flex-shrink-0 w-48 md:w-56">
              <img
                src={img}
                alt={title}
                className="w-full h-46 object-cover rounded-2xl mb-2"
              />
              <div className="font-semibold text-gray-900">{title}</div>
              <div className="text-sm text-gray-500">{sub}</div>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className="lg:max-w-98 flex-shrink-0 relative px-6">
          <button className="absolute -left-5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <ChevronLeft size={16} />
          </button>

          <div>
            <div className="flex gap-0.5 mb-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={15} className="fill-blue-600 text-blue-400" />
              ))}
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua quis
              nostrud exercitation ullamcoLorem ipsum dolor sit amet,
              consectetur adipiscing elit, sed do
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#191919] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                MW
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">Maxin Will</div>
                <div className="text-xs text-gray-600">Product Manager</div>
              </div>
            </div>
          </div>

          <button className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

// ─── Trust Strip ──────────────────────────────────────────────────────────────
const TrustStrip = () => (
  <div className="bg-[#191919] text-white py-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
      {[
        { icon: <LockKeyhole size={32} />, bold: "EASY CHECK-IN", sub: "Self check-in with key" },
        { icon: <Headphones size={32} />, bold: "24/7 SUPPORT", sub: "We're here to help anything" },
        { icon: <ShieldCheck size={32} />, bold: "CLEAN & SAFE", sub: "Professionally clean for your safety" },
        { icon: <BadgeCheck size={32} />, bold: "BOOK WITH CONFIDENCE", sub: "Secure booking and instant confirmation" },
      ].map(({ icon, bold, sub }) => (
        <div key={bold} className="flex items-start gap-4">
          <div className="text-white opacity-80 flex-shrink-0">{icon}</div>
          <div>
            <div className=" font-bold leading-snug">{bold}</div>
            <div className="text-sm text-gray-400 mt-1">{sub}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// ─── Main Home Component ──────────────────────────────────────────────────────
export default function Home() {
  return (
    <main className="bg-white">
      <Hero />
      <FeatureStrip />
      <ContentSection />
      <AttractionsSection />
      <TrustStrip />
    </main>
  );
}