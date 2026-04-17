import { useState } from "react";
import { X, Phone, Mail, ChevronDown, Logs, ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const properties = [
  {
    id: "987654321",
    name: "Castaway",
    location: "Miami, Florida",
    image: "/assets/property-1-1.png",
    description: "Waterfront 3BR/3BA with private dock & boat",
  },
  {
    id: "987654333",
    name: "Unit Seven",
    location: "Miami, Florida",
    image: "/assets/property-2-1.png",
    description: "Modern unit with stunning ocean views",
  },
];

// ─── Property Selection Popup ───
function PropertyPopup({ onClose }) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const handleContinue = () => {
    if (!selected) return;
    onClose();
    navigate(`/availability?propertyId=${selected}`);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Box */}
      <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Title */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">Select a Property</h2>
            <p className="text-sm text-gray-500 mt-1">
              Choose a property to check availability
            </p>
          </div>

          {/* Property Options */}
          <div className="flex flex-col gap-3 mb-6">
            {properties.map((property) => (
              <button
                key={property.id}
                onClick={() => setSelected(property.id)}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer w-full ${
                  selected === property.id
                    ? "border-(--primary-color) bg-orange-50"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                {/* Image */}
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&q=80";
                    }}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900">{property.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{property.location}</p>
                  <p className="text-xs text-gray-600 mt-1 truncate">
                    {property.description}
                  </p>
                </div>

                {/* Radio dot */}
                <div
                  className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                    selected === property.id
                      ? "border-(--primary-color) bg-(--primary-color)"
                      : "border-gray-300"
                  }`}
                >
                  {selected === property.id && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            disabled={!selected}
            className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
              selected
                ? "bg-(--primary-color) text-white hover:opacity-90 cursor-pointer"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            Check Availability
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </>
  );
}

// ─── Main Header ───
export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Property", path: "/property" },
    {
      name: "Availability",
      path: "/availability",
      dropdown: [
        { name: "Castaway", path: "/availability?propertyId=987654321" },
        { name: "Unit Seven", path: "/availability?propertyId=987654333" },
      ],
    },
    { name: "Locations", path: "/location" },
    { name: "Gallery", path: "/gallery" },
    { name: "Price", path: "/price" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* ─── Top Bar ─── */}
      <div className="bg-(--primary-color) text-white text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-2">
          <div className="flex items-center gap-6">
            <a
              href="tel:3052656226"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <Phone size={15} />
              <span>305.265.6226</span>
            </a>
            <a
              href="mailto:obregoninsurance@gmail.com"
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <Mail size={15} />
              <span>obregoninsurance@gmail.com</span>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4 text-lg">
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <i className="ri-google-fill"></i>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <i className="ri-facebook-fill"></i>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <i className="ri-linkedin-fill"></i>
            </a>
          </div>
        </div>
      </div>

      {/* ─── Sticky Navbar ─── */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src="/assets/logo.png" alt="Logo" className="h-11 object-contain" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 font-medium text-(--secondary-color)">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.dropdown ? (
                  <Link
                    to={link.path}
                    className="flex items-center gap-1 hover:text-(--primary-color) transition-colors"
                  >
                    {link.name}
                    <ChevronDown
                      size={15}
                      className="group-hover:rotate-180 transition-transform duration-200"
                    />
                  </Link>
                ) : (
                  <Link
                    to={link.path}
                    className="hover:text-(--primary-color) transition-colors"
                  >
                    {link.name}
                  </Link>
                )}

                {link.dropdown && (
                  <div className="absolute left-0 top-full mt-2 hidden group-hover:block bg-white shadow-lg rounded-lg py-2 w-44 z-50 border border-gray-100">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-(--primary-color) transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => setShowPopup(true)}
              className="bg-(--primary-color) text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              Check Availability
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="lg:hidden">
            <button
              onClick={() => setOpen(true)}
              className="p-1 text-gray-700 hover:text-(--primary-color) transition-colors"
              aria-label="Open menu"
            >
              <Logs size={26} />
            </button>
          </div>
        </div>
      </header>

      {/* ─── Mobile Sidebar ─── */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-xl transition-transform duration-300 z-50 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <img src="/assets/logo.png" className="h-9 object-contain" alt="Logo" />
          <button
            onClick={() => setOpen(false)}
            className="p-1 text-gray-600 hover:text-(--primary-color) transition-colors cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex flex-col p-4 gap-1 overflow-y-auto h-[calc(100%-65px)]">
          {navLinks.map((link) => (
            <div key={link.name}>
              <div className="flex items-center justify-between">
                <Link
                  to={link.path}
                  onClick={() => !link.dropdown && setOpen(false)}
                  className="py-2.5 px-2 text-gray-800 font-medium hover:text-(--primary-color) transition-colors flex-1"
                >
                  {link.name}
                </Link>

                {link.dropdown && (
                  <button
                    onClick={() =>
                      setMobileDropdown(
                        mobileDropdown === link.name ? null : link.name
                      )
                    }
                    className="p-2 text-gray-500 cursor-pointer"
                  >
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-200 ${
                        mobileDropdown === link.name ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>

              {link.dropdown && mobileDropdown === link.name && (
                <div className="pl-4 ml-2 border-l-2 border-gray-100 flex flex-col mb-1">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setOpen(false)}
                      className="py-2 px-2 text-sm text-gray-600 hover:text-(--primary-color) transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Mobile CTA */}
          <div className="mt-4">
            <button
              onClick={() => {
                setOpen(false);
                setShowPopup(true);
              }}
              className="w-full bg-(--primary-color) text-white py-3 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              Check Availability
            </button>
          </div>
        </div>
      </div>

      {/* ─── Sidebar Overlay ─── */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ─── Property Popup ─── */}
      {showPopup && <PropertyPopup onClose={() => setShowPopup(false)} />}
    </>
  );
}