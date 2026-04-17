import { ADDONS } from "../../data/addons";
import { useBooking } from "../../Context/BookingContext";
import { useNavigate } from "react-router-dom";

export default function AddOns() {
  const { data, setData } = useBooking();
  const navigate = useNavigate();

  function toggle(id) {
    const exists = data.selectedAddons.includes(id);

    setData({
      ...data,
      selectedAddons: exists
        ? data.selectedAddons.filter((x) => x !== id)
        : [...data.selectedAddons, id],
    });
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
