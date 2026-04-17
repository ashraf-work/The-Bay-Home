import { Link } from "react-router-dom";
import { useState } from "react";

// ─── Shared Data ────────────────────────────────────────────────────────────
const PROPERTY = {
  name: "Castaway",
  image:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=120&q=80",
  rental: 4000,
  fees: 250,
};

export const ADDONS = [
  {
    id: "fishing",
    title: "Inshore or offshore Fishing 26' Yellow fin Hybrid",
    price: 1200,
    description:
      "Enjoy a 4–5 hour morning trip, dependent on weather conditions. Captain included. Perfect for beginners and experienced anglers alike.",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&q=80",
    label: "single charge, per stay",
  },
  {
    id: "chef",
    title: "Seafood chef",
    price: 550,
    description:
      "Choose to include a private chef who will prepare your fresh catch and any seafood dishes you desire. Full kitchen service included.",
    image: null,
    label: "single charge, per stay",
  },
];

export const COUNTRIES = [
  "Pakistan",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Japan",
  "India",
  "UAE",
  "Saudi Arabia",
  "Turkey",
  "Netherlands",
  "Brazil",
  "Mexico",
];

 export const COUNTRY_CODES = {
  Pakistan: { code: "+92", flag: "🇵🇰" },
  "United States": { code: "+1", flag: "🇺🇸" },
  "United Kingdom": { code: "+44", flag: "🇬🇧" },
  Canada: { code: "+1", flag: "🇨🇦" },
  Australia: { code: "+61", flag: "🇦🇺" },
  Germany: { code: "+49", flag: "🇩🇪" },
  France: { code: "+33", flag: "🇫🇷" },
  Italy: { code: "+39", flag: "🇮🇹" },
  Spain: { code: "+34", flag: "🇪🇸" },
  Japan: { code: "+81", flag: "🇯🇵" },
  India: { code: "+91", flag: "🇮🇳" },
  UAE: { code: "+971", flag: "🇦🇪" },
  "Saudi Arabia": { code: "+966", flag: "🇸🇦" },
  Turkey: { code: "+90", flag: "🇹🇷" },
  Netherlands: { code: "+31", flag: "🇳🇱" },
  Brazil: { code: "+55", flag: "🇧🇷" },
  Mexico: { code: "+52", flag: "🇲🇽" },
};

// ─── Utility ────────────────────────────────────────────────────────────────
export function fmt(n) {
  return `$ ${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}
export function fmtDate(d) {
  if (!d) return "";
  return d.toLocaleDateString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
  });
}
export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}
export function formatShort(d) {
  if (!d) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// ─── Stepper ────────────────────────────────────────────────────────────────
const STEPS = ["Dates", "Add-ons", "Contact", "Payment"];

export function Stepper({ current }) {
  return (
    <nav className="flex items-center gap-1 text-sm font-medium mb-8">
      {STEPS.map((s, i) => {
        const active = i === current;
        const done = i < current;
        return (
          <span key={s} className="flex items-center gap-1">
            <span
              className={`${
                active
                  ? "text-gray-900 font-semibold border-b-2 border-gray-900 pb-0.5"
                  : done
                    ? "text-gray-400"
                    : "text-gray-400"
              }`}
            >
              {s}
            </span>
            {i < STEPS.length - 1 && (
              <svg
                className="w-3 h-3 text-gray-300 mx-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            )}
          </span>
        );
      })}
    </nav>
  );
}

// ─── Reservation Summary Sidebar ────────────────────────────────────────────
export function ReservationSummary({
  checkin,
  checkout,
  guests,
  selectedAddons,
  showDates = false,
}) {
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [scheduleOpen, setScheduleOpen] = useState(true);

  const addonTotal = selectedAddons.reduce((sum, id) => {
    const a = ADDONS.find((x) => x.id === id);
    return sum + (a ? a.price : 0);
  }, 0);
  const total = PROPERTY.rental + PROPERTY.fees + addonTotal;
  const payment1 = total / 2;
  const payment2 = total / 2;

  const payment2Date = checkin ? addDays(checkin, -7) : null;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm w-full">
      <h2 className="text-base font-semibold text-gray-900 mb-4">
        Reservation summary
      </h2>
      <div className="flex items-center gap-3 mb-4">
        <img
          src={PROPERTY.image}
          alt={PROPERTY.name}
          className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
        />
        <span className="font-medium text-gray-900 flex-1">
          {PROPERTY.name}
        </span>
        <button className="text-xs border border-gray-300 rounded-md px-3 py-1.5 text-gray-600 hover:bg-gray-50 transition">
          More details
        </button>
      </div>

      {showDates && checkin && checkout && (
        <div className="mb-4 pb-4 border-b border-gray-100">
          <div className="text-sm text-gray-500 mb-1">Dates</div>
          <div className="text-sm text-gray-800 font-medium">
            {formatShort(checkin)} – {formatShort(checkout)}
          </div>
          <div className="text-sm text-gray-600 mt-0.5">
            {guests} adult{guests > 1 ? "s" : ""}
          </div>
        </div>
      )}

      {/* Promo */}
      <div className="border-t border-gray-100 pt-4 mb-4">
        <button
          className="flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900 transition"
          onClick={() => setPromoOpen(!promoOpen)}
        >
          Add a promo code
          <svg
            className={`w-4 h-4 transition-transform ${promoOpen ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        {promoOpen && (
          <div className="mt-2 flex gap-2">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Enter promo code"
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <button className="bg-teal-700 text-white text-sm px-4 py-2 rounded-lg hover:bg-teal-800 transition">
              Apply
            </button>
          </div>
        )}
      </div>

      {/* Costs */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-sm">
          <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900">
            Rental
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <span className="text-gray-800">{fmt(PROPERTY.rental)}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900">
            Fees
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <span className="bg-yellow-100 text-gray-800 rounded px-2 py-0.5 text-xs font-medium">
            {fmt(PROPERTY.fees)}
          </span>
        </div>
        {selectedAddons.length > 0 && addonTotal > 0 && (
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-700">Add-ons</span>
            <span className="text-gray-800">{fmt(addonTotal)}</span>
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 mt-4 pt-4">
        <div className="flex justify-between items-center">
          <span className="font-bold text-gray-900">Total (USD)</span>
          <span className="font-bold text-gray-900 text-lg">{fmt(total)}</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">Taxes included</p>
      </div>

      {/* Payment Schedule */}
      <div className="border-t border-gray-100 mt-4 pt-4">
        <button
          className="flex items-center gap-2 text-sm font-medium text-gray-800 w-full"
          onClick={() => setScheduleOpen(!scheduleOpen)}
        >
          <span>Payment schedule</span>
          <svg
            className={`w-4 h-4 transition-transform ${scheduleOpen ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
          <span className="ml-auto flex items-center gap-1 text-gray-400 font-normal">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            (2 payments)
          </span>
        </button>

        {scheduleOpen && (
          <div className="mt-3 space-y-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Payment 1</span>
                <div className="flex items-center gap-2">
                  <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded font-medium">
                    Due today
                  </span>
                  <span className="text-sm font-medium text-gray-800">
                    {fmt(payment1)}
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-0.5 ml-0">On agreement</p>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Payment 2</span>
                <div className="flex items-center gap-2">
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded font-medium">
                    Scheduled
                  </span>
                  <span className="text-sm font-medium text-gray-800">
                    {fmt(payment2)}
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                {payment2Date
                  ? payment2Date.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "Apr 25 2026"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Mini Date Picker ────────────────────────────────────────────────────────
export function DatePicker({ label, value, onChange, minDate }) {
  const [open, setOpen] = useState(false);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const min = minDate || today;

  const [viewYear, setViewYear] = useState(
    value ? value.getFullYear() : today.getFullYear(),
  );
  const [viewMonth, setViewMonth] = useState(
    value ? value.getMonth() : today.getMonth(),
  );

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();

  const monthName = new Date(viewYear, viewMonth).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  }

  return (
    <div className="relative">
      <div
        className="border border-gray-300 rounded-lg px-3 py-2 cursor-pointer hover:border-gray-400 transition bg-white"
        onClick={() => setOpen(!open)}
      >
        <div className="text-xs text-gray-500 mb-0.5">{label}</div>
        <div className="text-sm font-medium text-gray-900">
          {value ? (
            fmtDate(value)
          ) : (
            <span className="text-gray-400">Select date</span>
          )}
        </div>
      </div>

      {open && (
        <div className="absolute z-50 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl p-4 w-72">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={prevMonth}
              className="p-1 hover:bg-gray-100 rounded-lg transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <span className="text-sm font-semibold text-gray-800">
              {monthName}
            </span>
            <button
              onClick={nextMonth}
              className="p-1 hover:bg-gray-100 rounded-lg transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <div
                key={d}
                className="text-center text-xs text-gray-400 font-medium"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array(firstDay)
              .fill(null)
              .map((_, i) => (
                <div key={`e${i}`} />
              ))}
            {Array(daysInMonth)
              .fill(null)
              .map((_, i) => {
                const day = i + 1;
                const date = new Date(viewYear, viewMonth, day);
                date.setHours(0, 0, 0, 0);
                const isDisabled = date < min;
                const isSelected =
                  value && date.toDateString() === value.toDateString();
                return (
                  <button
                    key={day}
                    disabled={isDisabled}
                    onClick={() => {
                      onChange(date);
                      setOpen(false);
                    }}
                    className={`w-8 h-8 text-xs rounded-full flex items-center justify-center transition font-medium
                    ${isSelected ? "bg-teal-700 text-white" : ""}
                    ${!isSelected && !isDisabled ? "hover:bg-gray-100 text-gray-800" : ""}
                    ${isDisabled ? "text-gray-300 cursor-not-allowed" : "cursor-pointer"}
                  `}
                  >
                    {day}
                  </button>
                );
              })}
          </div>
        </div>
      )}
      {open && (
        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
      )}
    </div>
  );
}

// ─── PAGE 1: Dates ───────────────────────────────────────────────────────────
function DatesPage({ data, setData, onNext }) {
  const [error, setError] = useState("");

  function handleNext() {
    if (!data.checkin || !data.checkout) {
      setError("Please select both check-in and check-out dates.");
      return;
    }
    if (data.checkout <= data.checkin) {
      setError("Check-out must be after check-in.");
      return;
    }
    setError("");
    onNext();
  }

  return (
    <div>
      <Stepper current={0} />
      <div className="flex gap-8 items-start">
        {/* Left */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Dates</h1>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex-1 min-w-[160px]">
              <DatePicker
                label="Check-in"
                value={data.checkin}
                onChange={(d) => {
                  setData((prev) => ({
                    ...prev,
                    checkin: d,
                    checkout:
                      prev.checkout && prev.checkout <= d
                        ? null
                        : prev.checkout,
                  }));
                  setError("");
                }}
              />
            </div>

            {/* Clear + checkout */}
            <div className="flex-1 min-w-[160px] relative">
              <DatePicker
                label="Check-out"
                value={data.checkout}
                minDate={data.checkin ? addDays(data.checkin, 1) : new Date()}
                onChange={(d) => {
                  setData((prev) => ({ ...prev, checkout: d }));
                  setError("");
                }}
              />
              {data.checkout && (
                <button
                  onClick={() =>
                    setData((prev) => ({ ...prev, checkout: null }))
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 z-10 bg-white"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>

            {/* Guests */}
            <div className="flex-1 min-w-[160px]">
              <div className="border border-gray-300 rounded-lg px-3 py-2 bg-white flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-500 mb-0.5">Guests</div>
                  <select
                    value={data.guests}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        guests: Number(e.target.value),
                      }))
                    }
                    className="text-sm font-medium text-gray-900 bg-transparent focus:outline-none cursor-pointer pr-6 appearance-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} adult{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
        </div>

        {/* Sidebar */}
        <div className="w-80 flex-shrink-0">
          <ReservationSummary
            checkin={data.checkin}
            checkout={data.checkout}
            guests={data.guests}
            selectedAddons={data.selectedAddons}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-8 py-4 flex justify-end">
        <button
          onClick={handleNext}
          className="bg-teal-800 hover:bg-teal-900 text-white font-medium px-10 py-3 rounded-lg transition text-sm"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// ─── PAGE 2: Add-ons ─────────────────────────────────────────────────────────
function AddonsPage({ data, setData, onNext, onBack }) {
  const [expanded, setExpanded] = useState({});

  function toggleAddon(id) {
    setData((prev) => ({
      ...prev,
      selectedAddons: prev.selectedAddons.includes(id)
        ? prev.selectedAddons.filter((x) => x !== id)
        : [...prev.selectedAddons, id],
    }));
  }

  return (
    <div>
      <Stepper current={1} />
      <div className="flex gap-8 items-start">
        {/* Left */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Add-ons</h1>
          <p className="text-gray-500 text-sm mb-6">
            Enjoy an exceptional stay by adding extras.
          </p>

          <div className="space-y-4">
            {ADDONS.map((addon) => {
              const selected = data.selectedAddons.includes(addon.id);
              const exp = expanded[addon.id];
              return (
                <div
                  key={addon.id}
                  className={`border rounded-xl overflow-hidden transition ${
                    selected
                      ? "border-teal-500 ring-1 ring-teal-500"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex">
                    {/* Image */}
                    <div className="w-44 h-36 flex-shrink-0 bg-gray-100">
                      {addon.image ? (
                        <img
                          src={addon.image}
                          alt={addon.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg
                            className="w-10 h-10 text-gray-300"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                    {/* Content */}
                    <div className="flex-1 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <h3 className="text-sm font-semibold text-gray-900 leading-snug pr-2">
                              {addon.title}
                            </h3>
                            <span className="text-sm font-semibold text-gray-900 flex-shrink-0">
                              $ {addon.price.toLocaleString()}.00
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {exp
                              ? addon.description
                              : `${addon.description.slice(0, 80)}....`}
                          </p>
                          <button
                            onClick={() =>
                              setExpanded((prev) => ({
                                ...prev,
                                [addon.id]: !prev[addon.id],
                              }))
                            }
                            className="text-xs text-teal-700 hover:text-teal-900 mt-1 font-medium"
                          >
                            {exp ? "View less" : "View more"}
                          </button>
                          <p className="text-xs text-gray-400 mt-2">
                            $ {addon.price.toLocaleString()}.00 ({addon.label})
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* Add button */}
                    <div className="flex items-end p-4">
                      <button
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition font-bold text-lg
                          ${
                            selected
                              ? "bg-teal-700 text-white hover:bg-red-500"
                              : "bg-teal-700 text-white hover:bg-teal-800"
                          }`}
                      >
                        {selected ? "−" : "+"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 flex-shrink-0">
          <ReservationSummary
            checkin={data.checkin}
            checkout={data.checkout}
            guests={data.guests}
            selectedAddons={data.selectedAddons}
            showDates
          />
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-8 py-4 flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-lg hover:bg-gray-50 transition text-sm"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Return to Dates
        </button>
        <button
          onClick={onNext}
          className="bg-teal-800 hover:bg-teal-900 text-white font-medium px-10 py-3 rounded-lg transition text-sm"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// ─── PAGE 3: Contact ─────────────────────────────────────────────────────────
function ContactPage({ data, setData, onNext, onBack }) {
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!data.contact.email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(data.contact.email))
      e.email = "Invalid email";
    if (!data.contact.firstName) e.firstName = "First name is required";
    if (!data.contact.lastName) e.lastName = "Last name is required";
    if (!data.contact.phone) e.phone = "Phone number is required";
    return e;
  }

  function handleNext() {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setErrors({});
    onNext();
  }

  function update(field, val) {
    setData((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: val },
    }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  const cc = COUNTRY_CODES[data.contact.country] || { code: "+92", flag: "🇵🇰" };

  return (
    <div>
      <Stepper current={2} />
      <div className="flex gap-8 items-start">
        {/* Left */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Your contact details
          </h1>

          <div className="space-y-4">
            {/* Email */}
            <div>
              <div
                className={`border rounded-lg px-3 py-2 ${errors.email ? "border-red-400" : "border-gray-300"} focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition`}
              >
                <label className="text-xs text-gray-500">Email</label>
                <input
                  type="email"
                  value={data.contact.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="block w-full text-sm text-gray-900 focus:outline-none mt-0.5 bg-transparent"
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">{errors.email}</p>
              )}
            </div>

            {/* First + Last name */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div
                  className={`border rounded-lg px-3 py-2 ${errors.firstName ? "border-red-400" : "border-gray-300"} focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition`}
                >
                  <label className="text-xs text-gray-500">First name</label>
                  <input
                    type="text"
                    value={data.contact.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                    className="block w-full text-sm text-gray-900 focus:outline-none mt-0.5 bg-transparent"
                    placeholder="John"
                  />
                </div>
                {errors.firstName && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div>
                <div
                  className={`border rounded-lg px-3 py-2 ${errors.lastName ? "border-red-400" : "border-gray-300"} focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition`}
                >
                  <label className="text-xs text-gray-500">Last name</label>
                  <input
                    type="text"
                    value={data.contact.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                    className="block w-full text-sm text-gray-900 focus:outline-none mt-0.5 bg-transparent"
                    placeholder="Doe"
                  />
                </div>
                {errors.lastName && (
                  <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>
                )}
              </div>
            </div>

            {/* Country + Phone */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="border border-gray-300 rounded-lg px-3 py-2 focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition">
                  <label className="text-xs text-gray-500">Country</label>
                  <select
                    value={data.contact.country}
                    onChange={(e) => update("country", e.target.value)}
                    className="block w-full text-sm text-gray-900 focus:outline-none mt-0.5 bg-transparent cursor-pointer"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <div
                  className={`border rounded-lg px-3 py-2 flex items-center gap-2 ${errors.phone ? "border-red-400" : "border-gray-300"} focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition`}
                >
                  <div className="flex-shrink-0">
                    <label className="text-xs text-gray-500 block">
                      Phone number
                    </label>
                    <span className="text-sm text-gray-700">
                      {cc.flag} {cc.code}
                    </span>
                  </div>
                  <input
                    type="tel"
                    value={data.contact.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className="flex-1 text-sm text-gray-900 focus:outline-none bg-transparent mt-0.5 min-w-0"
                    placeholder="3001234567"
                  />
                </div>
                {errors.phone && (
                  <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Comments */}
            <div className="border border-gray-300 rounded-lg px-3 py-2 focus-within:border-teal-500 focus-within:ring-1 focus-within:ring-teal-500 transition">
              <label className="text-xs text-gray-500">
                Comments (optional)
              </label>
              <textarea
                value={data.contact.comments}
                onChange={(e) => update("comments", e.target.value)}
                rows={4}
                className="block w-full text-sm text-gray-900 focus:outline-none mt-0.5 bg-transparent resize-none"
                placeholder="Write any additional questions or let us know about anything else you may need here."
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 flex-shrink-0">
          <ReservationSummary
            checkin={data.checkin}
            checkout={data.checkout}
            guests={data.guests}
            selectedAddons={data.selectedAddons}
            showDates
          />
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-8 py-4 flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-lg hover:bg-gray-50 transition text-sm"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Return to Add-ons
        </button>
        <button
          onClick={handleNext}
          className="bg-teal-800 hover:bg-teal-900 text-white font-medium px-10 py-3 rounded-lg transition text-sm"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// ─── PAGE 4: Payment (Success) ───────────────────────────────────────────────
function PaymentPage({ data, onRestart }) {
  const addonTotal = data.selectedAddons.reduce((sum, id) => {
    const a = ADDONS.find((x) => x.id === id);
    return sum + (a ? a.price : 0);
  }, 0);
  const total = PROPERTY.rental + PROPERTY.fees + addonTotal;

  return (
    <div>
      <Stepper current={3} />
      <div className="flex gap-8 items-start">
        <div className="flex-1">
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-gray-900">
                Booking Confirmed!
              </h2>
            </div>
            <p className="text-gray-600 text-sm">
              Thank you, <strong>{data.contact.firstName}</strong>! Your
              reservation for <strong>{PROPERTY.name}</strong> has been
              received. A confirmation has been sent to{" "}
              <strong>{data.contact.email}</strong>.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              Booking Summary
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Property</span>
                <span className="font-medium">{PROPERTY.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Check-in</span>
                <span className="font-medium">{fmtDate(data.checkin)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Check-out</span>
                <span className="font-medium">{fmtDate(data.checkout)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Guests</span>
                <span className="font-medium">
                  {data.guests} adult{data.guests > 1 ? "s" : ""}
                </span>
              </div>
              {data.selectedAddons.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Add-ons</span>
                  <span className="font-medium">
                    {data.selectedAddons
                      .map((id) =>
                        ADDONS.find((a) => a.id === id)
                          ?.title.split(" ")
                          .slice(0, 3)
                          .join(" "),
                      )
                      .join(", ")}
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-gray-100">
                <span className="font-semibold">Total</span>
                <span className="font-bold">{fmt(total)}</span>
              </div>
            </div>
          </div>

          <button
            onClick={onRestart}
            className="bg-teal-800 hover:bg-teal-900 text-white font-medium px-8 py-3 rounded-lg transition text-sm"
          >
            Make Another Booking
          </button>
        </div>
        <div className="w-80 flex-shrink-0">
          <ReservationSummary
            checkin={data.checkin}
            checkout={data.checkout}
            guests={data.guests}
            selectedAddons={data.selectedAddons}
            showDates
          />
        </div>
      </div>
    </div>
  );
}

// ─── App Root ────────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    checkin: new Date(2026, 4, 2), // May 2
    checkout: new Date(2026, 4, 10), // May 10
    guests: 1,
    selectedAddons: [],
    contact: {
      email: "",
      firstName: "",
      lastName: "",
      country: "Pakistan",
      phone: "",
      comments: "",
    },
  });

  function restart() {
    setStep(0);
    setData({
      checkin: null,
      checkout: null,
      guests: 1,
      selectedAddons: [],
      contact: {
        email: "",
        firstName: "",
        lastName: "",
        country: "Pakistan",
        phone: "",
        comments: "",
      },
    });
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Top Nav */}
      {/* <header className="border-b border-gray-200 px-8 py-3 flex items-center justify-end gap-3">
        <button className="flex items-center gap-1 text-sm text-gray-600 border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition">
          USD - $
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        <button className="flex items-center gap-1 text-sm text-gray-600 border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition">
          EN
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </header> */}
        <div className="bg-white shadow-sm py-4 flex justify-center">
          <Link to="/">
            <img src="assets/logo.png" alt="logo" />
          </Link>
        </div>

      <main className="max-w-6xl mx-auto px-8 pt-8 pb-28">
        {step === 0 && (
          <DatesPage data={data} setData={setData} onNext={() => setStep(1)} />
        )}
        {step === 1 && (
          <AddonsPage
            data={data}
            setData={setData}
            onNext={() => setStep(2)}
            onBack={() => setStep(0)}
          />
        )}
        {step === 2 && (
          <ContactPage
            data={data}
            setData={setData}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && <PaymentPage data={data} onRestart={restart} />}
      </main>
    </div>
  );
}
