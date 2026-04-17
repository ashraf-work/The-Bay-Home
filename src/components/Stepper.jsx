const STEPS = ["Dates", "Add-ons", "Contact", "Payment"];

export default function Stepper({ current }) {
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