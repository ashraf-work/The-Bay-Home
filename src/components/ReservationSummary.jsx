export default function ReservationSummary({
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