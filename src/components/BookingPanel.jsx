import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAYS_SHORT = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const CLEANING_FEE = 25;
const SERVICE_FEE_RATE = 0.12;

function fmt(d) {
  if (!d) return "Add date";
  return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
}

function fmtMonth(d) {
  if (!d) return "";
  return `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
}

function isSameDay(a, b) {
  return a && b && a.toDateString() === b.toDateString();
}

function CalendarMonth({
  year, month, startDate, endDate, hoverDate,
  onSelect, onHover, showPrev, showNext, onNavigate,
}) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(new Date(year, month, d));

  return (
    <div className="flex-1">
      <div className="flex justify-between items-center mb-4">
        {showPrev ? (
          <button onClick={() => onNavigate(-1)} className="bg-transparent border-none cursor-pointer text-[20px] text-gray-600 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
            &#8249;
          </button>
        ) : <span className="w-8" />}
        <span className="text-sm font-semibold text-gray-900">
          {MONTHS[month]} {year}
        </span>
        {showNext ? (
          <button onClick={() => onNavigate(1)} className="bg-transparent border-none cursor-pointer text-[20px] text-gray-600 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors">
            &#8250;
          </button>
        ) : <span className="w-8" />}
      </div>

      <div className="grid grid-cols-7 gap-[2px]">
        {DAYS_SHORT.map((d) => (
          <div key={d} className="text-center text-[11px] text-gray-400 font-semibold py-1">
            {d}
          </div>
        ))}
        {days.map((date, idx) => {
          if (!date) return <div key={`empty-${idx}`} />;
          const isPast = date < today;
          const isStart = isSameDay(date, startDate);
          const isEnd = isSameDay(date, endDate);
          const effectiveEnd = endDate || hoverDate;
          const inRange = startDate && effectiveEnd && date > startDate && date < effectiveEnd;
          const isHoverEnd = !endDate && hoverDate && startDate && isSameDay(date, hoverDate) && date > startDate;
          const isToday = isSameDay(date, today);

          let bg = "transparent";
          let textColor = isPast ? "text-gray-300" : "text-gray-900";
          let borderRadius = "rounded-full";
          let cursor = isPast ? "cursor-not-allowed" : "cursor-pointer";

          if (isStart || isEnd) { bg = "bg-gray-800"; textColor = "text-white"; }
          else if (isHoverEnd) { bg = "bg-gray-500"; textColor = "text-white"; }
          else if (inRange) { bg = "bg-gray-100"; textColor = "text-gray-900"; borderRadius = "rounded-none"; }

          if (isStart && inRange) borderRadius = "rounded-l-full";
          if (isEnd && inRange) borderRadius = "rounded-r-full";

          return (
            <div
              key={date.toISOString()}
              onClick={() => !isPast && onSelect(date)}
              onMouseEnter={() => !isPast && onHover(date)}
              className={`
                text-center text-[13px] py-[7px] transition-colors duration-100
                ${bg} ${textColor} ${borderRadius} ${cursor}
                ${isToday && !isStart && !isEnd ? "font-bold" : "font-normal"}
              `}
            >
              {date.getDate()}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function BookingPanel({ price = 84, maxGuests = 6 }) {
  const navigateTo = useNavigate();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  // Guest state
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);
  const totalPersons = adults + children;
  
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [calOpen, setCalOpen] = useState(false);
  const [guestDropdownOpen, setGuestDropdownOpen] = useState(false);
  const [selectingMode, setSelectingMode] = useState("checkin");
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const wrapperRef = useRef(null);
  const guestDropdownRef = useRef(null);

  const nextMonth = viewMonth === 11 ? 0 : viewMonth + 1;
  const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;

  // Close calendar on outside click
  useEffect(() => {
    function handleClick(e) {
      if (calOpen && wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setCalOpen(false);
      }
      if (guestDropdownOpen && guestDropdownRef.current && !guestDropdownRef.current.contains(e.target)) {
        setGuestDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [calOpen, guestDropdownOpen]);

  function openCal(mode) {
    setSelectingMode(mode);
    setCalOpen(true);
    setGuestDropdownOpen(false);
  }

  function toggleGuestDropdown() {
    setGuestDropdownOpen(!guestDropdownOpen);
    setCalOpen(false);
  }

  function handleSelect(date) {
    if (selectingMode === "checkin" || !startDate || (startDate && endDate) || date <= startDate) {
      setStartDate(date);
      setEndDate(null);
      setSelectingMode("checkout");
    } else {
      setEndDate(date);
      setCalOpen(false);
    }
  }

  function navigate(dir) {
    let m = viewMonth + dir;
    let y = viewYear;
    if (m > 11) { m = 0; y++; }
    if (m < 0) { m = 11; y--; }
    setViewMonth(m);
    setViewYear(y);
  }

  function clearDates() {
    setStartDate(null);
    setEndDate(null);
    setSelectingMode("checkin");
  }

  // Guest handlers
  function incrementAdults() {
    if (adults + 1 + children <= maxGuests) {
      setAdults(adults + 1);
    }
  }
  function decrementAdults() {
    if (adults > 1) setAdults(adults - 1);
  }
  function incrementChildren() {
    if (adults + children + 1 <= maxGuests) {
      setChildren(children + 1);
    }
  }
  function decrementChildren() {
    if (children > 0) setChildren(children - 1);
  }
  function incrementPets() {
    if (pets < 2) {
      setPets(pets + 1);
    }
  }
  function decrementPets() {
    if (pets > 0) setPets(pets - 1);
  }

  const nights = startDate && endDate ? Math.round((endDate - startDate) / 86400000) : 0;
  const nightCost = price * nights;
  const serviceFee = Math.round(nightCost * SERVICE_FEE_RATE);
  const total = nightCost + CLEANING_FEE + serviceFee;
  const cancelDate = startDate ? new Date(startDate.getTime() - 86400000) : null;

  return (
    <div className="w-[360px] sticky top-6">
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.08)]">
        {/* Price */}
        <div className="flex items-baseline gap-1.5 mb-5">
          <span className="text-[22px] font-bold text-gray-900">
            ${price}
          </span>
          <span className="text-sm text-gray-600">/ night</span>
        </div>

        {/* Date + Guests Input */}
        <div ref={wrapperRef} className="relative">
          {/* Date Row */}
          <div className="grid grid-cols-2 border border-gray-300 rounded-t-lg overflow-hidden">
            <div
              onClick={() => openCal("checkin")}
              className={`
                p-2.5 cursor-pointer transition-colors duration-150
                border-r border-gray-300
                ${selectingMode === "checkin" && calOpen ? "bg-gray-50" : "bg-white"}
              `}
            >
              <div className="text-[10px] font-bold text-gray-600 uppercase tracking-wide mb-0.5">Check-in</div>
              <div className={`text-sm ${startDate ? "text-gray-900" : "text-gray-400"}`}>
                {startDate ? fmt(startDate) : "Add date"}
              </div>
            </div>
            <div
              onClick={() => openCal("checkout")}
              className={`
                p-2.5 cursor-pointer transition-colors duration-150
                ${selectingMode === "checkout" && calOpen ? "bg-gray-50" : "bg-white"}
              `}
            >
              <div className="text-[10px] font-bold text-gray-600 uppercase tracking-wide mb-0.5">Checkout</div>
              <div className={`text-sm ${endDate ? "text-gray-900" : "text-gray-400"}`}>
                {endDate ? fmt(endDate) : "Add date"}
              </div>
            </div>
          </div>

          {/* Guests Row - Clickable to open dropdown */}
          <div
            ref={guestDropdownRef}
            onClick={toggleGuestDropdown}
            className="border border-gray-300 border-t-0 rounded-b-lg p-2.5 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <div>
              <div className="text-[10px] font-bold text-gray-600 uppercase tracking-wide mb-0.5">Guests</div>
              <div className="text-sm text-gray-900">
                {totalPersons} {totalPersons === 1 ? "guest" : "guests"}
                {pets > 0 && `, ${pets} ${pets === 1 ? "pet" : "pets"}`}
              </div>
            </div>
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* Guest Dropdown */}
          {guestDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-30 p-4" onMouseDown={(e) => e.stopPropagation()}>
              {/* Adults */}
              <div className="flex justify-between items-center mb-4">
                <div>
                  <div className="font-medium text-gray-900">Adults</div>
                  <div className="text-xs text-gray-500">Age 13+</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => { e.stopPropagation(); decrementAdults(); }}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={adults <= 1}
                  >−</button>
                  <span className="w-6 text-center">{adults}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); incrementAdults(); }}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={adults + children >= maxGuests}
                  >+</button>
                </div>
              </div>
              {/* Children */}
              <div className="flex justify-between items-center mb-4">
                <div>
                  <div className="font-medium text-gray-900">Children</div>
                  <div className="text-xs text-gray-500">Ages 2–12</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => { e.stopPropagation(); decrementChildren(); }}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={children <= 0}
                  >−</button>
                  <span className="w-6 text-center">{children}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); incrementChildren(); }}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={adults + children >= maxGuests}
                  >+</button>
                </div>
              </div>
              {/* Pets */}
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium text-gray-900">Pets</div>
                  <div className="text-xs text-gray-500">Service animals always welcome</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => { e.stopPropagation(); decrementPets(); }}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={pets <= 0}
                  >−</button>
                  <span className="w-6 text-center">{pets}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); incrementPets(); }}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={pets >= 2}
                  >+</button>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 text-right">
                <button
                  onClick={() => setGuestDropdownOpen(false)}
                  className="px-4 py-1.5 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-700"
                >
                  Done
                </button>
              </div>
            </div>
          )}

          {/* Calendar Popup (unchanged) */}
          {calOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white border border-gray-200 rounded-2xl p-5 z-[200] shadow-xl w-[660px]">
              <div className="flex gap-7 mb-4">
                <CalendarMonth
                  year={viewYear} month={viewMonth}
                  startDate={startDate} endDate={endDate} hoverDate={hoverDate}
                  onSelect={handleSelect} onHover={setHoverDate}
                  showPrev={true} showNext={false} onNavigate={navigate}
                />
                <div className="w-px bg-gray-100" />
                <CalendarMonth
                  year={nextYear} month={nextMonth}
                  startDate={startDate} endDate={endDate} hoverDate={hoverDate}
                  onSelect={handleSelect} onHover={setHoverDate}
                  showPrev={false} showNext={true} onNavigate={navigate}
                />
              </div>
              <div className="flex justify-between items-center border-t border-gray-100 pt-3.5">
                {startDate && endDate ? (
                  <span className="text-[13px] text-gray-600">
                    {nights} night{nights > 1 ? "s" : ""} · {fmtMonth(startDate)} – {fmtMonth(endDate)}
                  </span>
                ) : (
                  <span className="text-[13px] text-gray-400">
                    {!startDate ? "Select check-in date" : "Select checkout date"}
                  </span>
                )}
                <div className="flex gap-2.5">
                  <button
                    onClick={clearDates}
                    className="bg-transparent border-none cursor-pointer text-[13px] text-gray-600 underline"
                  >Clear dates</button>
                  <button
                    onClick={() => setCalOpen(false)}
                    className="bg-gray-800 text-white border-none py-2 px-5 rounded-lg cursor-pointer text-[13px]"
                  >Close</button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Reserve Button */}
        <button
          onClick={() => { 

            if (!startDate || !endDate) openCal("checkin") 
              else if(startDate && endDate) navigateTo('/dates');
           }}
          className="w-full py-3.5 text-white border-none rounded-lg text-base font-semibold cursor-pointer mt-4 tracking-wide bg-gray-800 hover:bg-gray-700 transition-colors"
        >
          {startDate && endDate ? "Reserve" : "Check availability"}
        </button>

        {/* Free cancellation */}
        {startDate && cancelDate && (
          <p className="text-center text-[13px] text-gray-700 mt-2.5">
            Free cancellation before{" "}
            <strong>{fmtMonth(cancelDate)}</strong>
          </p>
        )}
        <p className="text-center text-[13px] text-gray-400 mt-1">
          You won't be charged yet
        </p>

        {/* Price Breakdown */}
        {startDate && endDate && (
          <div className="mt-5 border-t border-gray-100 pt-4">
            <div className="flex justify-between text-sm text-gray-700 mb-2.5">
              <span className="underline">${price} × {nights} night{nights > 1 ? "s" : ""}</span>
              <span>${nightCost}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-700 mb-2.5">
              <span className="underline">Cleaning fee</span>
              <span>${CLEANING_FEE}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-700 mb-2.5">
              <span className="underline">Service fee</span>
              <span>${serviceFee}</span>
            </div>
            <div className="flex justify-between text-[15px] font-bold text-gray-900 border-t border-gray-100 pt-3.5 mt-1">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}