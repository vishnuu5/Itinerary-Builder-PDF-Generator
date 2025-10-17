import React from "react";
import { format } from "date-fns";
import {
  Plane,
  Hotel,
  CircleEqual,
  CarTaxiFront,
  ContactRound,
} from "lucide-react";

function Header({ overview }) {
  const start = overview.startDate
    ? format(new Date(overview.startDate), "dd/MM/yyyy")
    : "-";
  const end = overview.endDate
    ? format(new Date(overview.endDate), "dd/MM/yyyy")
    : "-";
  const daysNights = overview.dateRange || "4 Days 3 Nights";
  const greetName = overview.name || " Rahul";
  return (
    <div className="px-8 pt-7">
      <div className="text-center mb-2">
        <img
          src="/vigovia-logo.png"
          alt="vigovia"
          className="h-[52px] mx-auto mb-1"
        />
      </div>
      <div
        className="rounded-2xl px-10 py-7 text-white text-center"
        style={{
          background: "linear-gradient(90deg, #4DA2FF 0%, #7C4DFF 100%)",
        }}
      >
        <p className="text-[20px] font-semibold leading-tight">
          Hi, {greetName}!
        </p>
        <h1 className="text-[26px] font-bold leading-tight mt-1">
          {overview.title || "Singapore Itinerary"}
        </h1>
        <p className="text-[13px] mt-1">{daysNights}</p>

        <div className="mt-2 flex items-center justify-center gap-3 opacity-95">
          <Plane className="w-4 h-4" />
          <Hotel className="w-4 h-4" />
          <CircleEqual className="w-4 h-4" />
          <CarTaxiFront className="w-4 h-4" />
          <ContactRound className="w-4 h-4" />
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-zinc-200 px-5 py-3">
        <div className="grid grid-cols-5 gap-3 text-left">
          <div>
            <p className="text-[10px] uppercase tracking-wide text-zinc-500">
              Departure From :
            </p>
            <p className="text-[12px] font-medium text-zinc-800">
              {overview.departCity || "-"}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-zinc-500">
              Departure :
            </p>
            <p className="text-[12px] font-medium text-zinc-800">{start}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-zinc-500">
              Arrival :
            </p>
            <p className="text-[12px] font-medium text-zinc-800">{end}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-zinc-500">
              Destination :
            </p>
            <p className="text-[12px] font-medium text-zinc-800">
              {overview.arriveCity || overview.destination || "-"}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-zinc-500">
              No. Of Travellers :
            </p>
            <p className="text-[12px] font-medium text-zinc-800">
              {overview.travelers || "-"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Day Item ----------
function DayItem({ d }) {
  const dateLabel = d.date ? format(new Date(d.date), "do MMMM") : "";
  const captionSub = d.caption || d.subtitle || d.citySubtitle || "";

  return (
    <div className="py-6">
      <div className="grid grid-cols-[58px,150px,22px,1fr] items-start gap-6">
        <div className="flex items-center justify-center">
          <div className="bg-[#3b1970] text-white rounded-[22px] w-[42px] h-[180px] flex items-center justify-center">
            <span className="-rotate-90 text-[12px] font-semibold tracking-wide">
              {d.label || "Day"}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <img
            src={
              d.image ||
              "/placeholder.svg?height=120&width=120&query=itinerary circular photo"
            }
            alt={`${d.city || "City"} activity`}
            className="h-[116px] w-[116px] rounded-full object-cover bg-zinc-100"
            crossOrigin="anonymous"
          />
          <div className="mt-3 text-center">
            <p className="text-[12px] font-semibold text-zinc-800">
              {dateLabel || d.captionTitle || "27th November"}
            </p>
            <p className="text-[11px] text-zinc-600 leading-tight">
              {captionSub || `${d.city || ""} ${d.tagline || ""}`.trim()}
            </p>
          </div>
        </div>

        <div className="relative w-[22px] h-[124px] mt-1">
          <div className="absolute left-1/2 -translate-x-1/2 top-[6px] bottom-[6px] w-[3px] bg-[#4C6BFA]/90 rounded-full" />
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute left-1/2 -translate-x-1/2 w-[12px] h-[12px] rounded-full border-[2px] border-[#4C6BFA] bg-white"
              style={{
                top:
                  i === 0
                    ? 0
                    : i === 1
                    ? "calc(50% - 6px)"
                    : "calc(100% - 12px)",
              }}
            />
          ))}
        </div>

        <div className="space-y-4">
          {["morning", "afternoon", "evening"].map((slot) => {
            if (!d[slot]) return null;
            return (
              <div key={slot} className="flex">
                <div className="w-[82px] text-[12px] font-semibold text-zinc-800">
                  {slot.charAt(0).toUpperCase() + slot.slice(1)}
                </div>
                <ul className="list-disc pl-5 text-[12px] leading-[20px] text-zinc-700">
                  {`${d[slot]}`
                    .split("•")
                    .map((t, i) =>
                      t.trim() ? <li key={i}>{t.trim()}</li> : null
                    )}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ---------- Flights ----------
function Flights({ flights }) {
  return (
    <div className="px-8">
      <div className="table-heading">Flight Itinerary</div>
      <div className="grid-table">
        <table className="w-full text-xs">
          <thead className="text-zinc-50 bg-[#3b1970]">
            <tr className="text-left">
              <th className="p-3 font-semibold">#</th>
              <th className="p-3 font-semibold">From</th>
              <th className="p-3 font-semibold">To</th>
              <th className="p-3 font-semibold">Date</th>
              <th className="p-3 font-semibold">Time</th>
              <th className="p-3 font-semibold">PNR</th>
            </tr>
          </thead>
          <tbody>
            {flights.map((f, i) => (
              <tr key={i} className={i % 2 ? "bg-[#f6f0ff]" : "bg-white"}>
                <td className="p-3">{f.seg}</td>
                <td className="p-3">{f.from}</td>
                <td className="p-3">{f.to}</td>
                <td className="p-3">{f.date}</td>
                <td className="p-3">{f.time}</td>
                <td className="p-3">{f.pnr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------- Flight Summary ----------
function FlightSummary({ flights = [] }) {
  return (
    <div className="px-8">
      <div className="flex items-end gap-2 mb-3">
        <h3 className="text-[16px] font-semibold text-zinc-800">Flight</h3>
        <h3 className="text-[16px] font-semibold text-purple-800">Summary</h3>
      </div>

      {/* Flight Rows */}
      <div className="space-y-3">
        {flights.map((f, i) => {
          const dateChip = f.dateLabel || f.date || "Thu 10 Jan’24";
          const airline = f.airline || "Fly Air India";
          const code = f.code || f.pnr ? ` (${f.code || f.pnr})` : "(AX-123)";
          const from = f.from || "Delhi (DEL)";
          const to = f.to || "Singapore (SIN)";

          return (
            <div
              key={i}
              className="flex items-stretch rounded-lg border border-[#4513a3] bg-white overflow-hidden"
              style={{
                boxShadow: "0 0 0 1px #d9c5ff inset",
              }}
            >
              {/* Date Chip with sharper angled arrow */}
              <div
                className="relative px-5 py-3 text-[13px] font-medium text-[#3b1970]
               bg-gradient-to-r from-[#fbf6ff] to-[#f0e9ff]"
                style={{
                  clipPath:
                    "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)",
                }}
              >
                {dateChip}
              </div>

              {/* Flight Info */}
              <div className="flex-1 px-4 py-3 text-[13px] text-zinc-700 flex items-center">
                <span className="font-semibold text-zinc-900">
                  {airline}
                  {code}
                </span>{" "}
                From {from} To {to}.
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-[10px] text-zinc-500">
        Note: All Flights Include Meals, Seat Choice (Excluding XL), And
        20kg/25Kg Checked Baggage.
      </p>
    </div>
  );
}

// ---------- Hotels ----------
function Hotels({ hotels = [], notes = [] }) {
  return (
    <div className="px-8 py-6">
      <h3 className="text-[18px] font-semibold mb-4">
        Hotel <span className="text-[#3b1970]">Bookings</span>
      </h3>

      <div className="grid grid-cols-[1fr_1fr_1fr_1fr_10rem] gap-2">
        {["City", "Check In", "Check Out", "Nights", "Hotel Name"].map(
          (h, i) => (
            <div
              key={i}
              className="bg-[#3b1970] text-white text-sm font-semibold p-3 rounded-t-xl text-center"
            >
              {h}
            </div>
          )
        )}
      </div>

      {hotels.length ? (
        hotels.map((h, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_1fr_1fr_10rem] gap-2">
            <div className="bg-[#f6f0ff] p-3 text-sm text-center">{h.city}</div>
            <div className="bg-[#f6f0ff] p-3 text-sm text-center">
              {h.checkin}
            </div>
            <div className="bg-[#f6f0ff] p-3 text-sm text-center">
              {h.checkout}
            </div>
            <div className="bg-[#f6f0ff] p-3 text-sm text-center">
              {h.nights}
            </div>
            <div className="bg-[#f6f0ff] p-3 text-sm text-center w-[10rem]">
              {h.name}
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500 text-sm mt-4">
          No hotel data available.
        </p>
      )}

      <ol className="mt-5 text-[12px] text-gray-700 space-y-1 list-decimal pl-5 leading-relaxed">
        {(notes.length
          ? notes
          : [
              "All hotels are tentative and can be replaced with similar.",
              "Breakfast included for all hotel stays.",
              "All hotels will be 4* and above category.",
              "A maximum occupancy of 2 people/room is allowed in most hotels.",
            ]
        ).map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ol>
    </div>
  );
}

// ---------- Two Column Blocks (Inclusion Summary + Scope of Services) ----------
function TwoColBlocks({
  titleLeft,
  itemsLeft = [],
  titleRight,
  itemsRight = [],
}) {
  return (
    <div className="px-8 py-6 space-y-8">
      {/* Important Notes Table */}
      <div>
        <h3 className="text-[16px] font-semibold mb-2">
          {titleLeft.split(" ")[0]}{" "}
          <span className="text-[#3b1970]">{titleLeft.split(" ")[1]}</span>
        </h3>

        <table
          className="w-full text-xs border-separate"
          style={{ borderSpacing: "0.5rem 0.25rem" }}
        >
          <thead className="bg-[#3b1970] text-white text-sm font-semibold">
            <tr>
              <th className="p-3 text-center rounded-t-xl">Point</th>
              <th className="p-3 text-center rounded-t-xl">Details</th>
            </tr>
          </thead>
          <tbody>
            {itemsLeft.map((item, i) => {
              const isLast = i === itemsLeft.length - 1;
              return (
                <tr key={i}>
                  <td className="p-3 text-center font-medium text-zinc-700 bg-[#f6f0ff]">
                    {item.point || "-"}
                  </td>
                  <td className="p-3 text-center text-zinc-700 bg-white">
                    {item.detail}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Scope Of Service Table */}
      <div>
        <h3 className="text-[16px] font-semibold mb-2">
          {titleRight.split(" ")[0]}{" "}
          <span className="text-black">{titleRight.split(" ")[1]} </span>
          <span className="text-[#3b1970]">{titleRight.split(" ")[2]}</span>
        </h3>

        <table
          className="w-full text-xs border-separate"
          style={{ borderSpacing: "0.5rem 0" }}
        >
          <thead className="bg-[#3b1970] text-white text-sm font-semibold">
            <tr>
              <th className="p-3 text-center rounded-t-xl">Service</th>
              <th className="p-3 text-center rounded-t-xl">Details</th>
            </tr>
          </thead>
          <tbody>
            {itemsRight.map((item, i) => (
              <tr key={i}>
                <td className="p-3 text-center font-medium text-zinc-700 bg-[#f6f0ff]">
                  {item.service || "-"}
                </td>
                <td className="p-3 text-center text-zinc-700 bg-white">
                  {item.detail}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------- Inclusion Summary Table ----------
function InclusionSummary({ inclusions = [] }) {
  const items = inclusions.length
    ? inclusions
    : [
        {
          category: "Breakfast",
          count: "4",
          details: "Included in hotels",
          status: "Confirmed",
        },
        {
          category: "Transfers",
          count: "3",
          details: "Airport & City Transfers",
          status: "Confirmed",
        },
      ];

  return (
    <div className="px-8 py-6">
      <h3 className="text-[16px] font-semibold mb-2">
        Inclusion <span className="text-[#3b1970]">Summary</span>
      </h3>

      <table
        className="w-full text-xs border-separate"
        style={{ borderSpacing: "8px 0" }}
      >
        <thead className="bg-[#3b1970] text-white text-sm font-semibold">
          <tr>
            <th className="p-3 text-center rounded-t-xl bg-[#3b1970]">
              Category
            </th>
            <th className="p-3 text-center rounded-t-xl bg-[#3b1970]">Count</th>
            <th className="p-3 text-center rounded-t-xl bg-[#3b1970]">
              Details
            </th>
            <th className="p-3 text-center rounded-t-xl bg-[#3b1970]">
              Status / Comments
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((t, i) => {
            const isLast = i === items.length - 1;
            const rowBg = i % 2 ? "bg-[#f6f0ff]" : "bg-white";
            return (
              <tr key={i} className={`${rowBg}`}>
                <td
                  className={`p-3 text-center font-medium text-zinc-700 rounded-bl-2xl`}
                >
                  {t.category || "-"}
                </td>
                <td className="p-3 text-center text-zinc-700">
                  {t.count || "-"}
                </td>
                <td className="p-3 text-center text-zinc-700">
                  {t.details || "-"}
                </td>
                <td
                  className={`p-3 text-center text-zinc-700 ${
                    isLast ? "rounded-br-2xl" : ""
                  }`}
                >
                  {t.status || "-"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="mt-3 text-[10px] text-zinc-600 leading-4">
        <p>
          <span className="font-bold text-black">
            Transfer Policy (Refundable Upon Claim)
          </span>{" "}
          – If Any Transfer Is Delayed Beyond 15 Minutes, Customers May Book An
          App-Based Or Radio Taxi And Claim A Refund For That Specific Leg.
        </p>
      </div>
    </div>
  );
}

// ---------- Activity Table ----------
function ActivityTable() {
  const activities = [
    {
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Nature/Sightseeing",
      time: "2-3 Hours",
    },
    ...Array.from({ length: 14 }, () => ({
      city: "Rio De Janeiro",
      activity: "Sydney Harbour Cruise & Taronga Zoo",
      type: "Airlines Standard",
      time: "2-3 Hours",
    })),
  ];

  return (
    <div className="px-8 py-6">
      <div className="flex items-end gap-2 mb-2">
        <h3 className="text-[16px] font-semibold text-zinc-800">Activity</h3>
        <h3 className="text-[16px] font-semibold text-[#3b1970]">Table</h3>
      </div>

      <table className="w-full text-xs border-separate border-spacing-x-2">
        <thead className="bg-[#3b1970] text-white text-sm font-semibold">
          <tr className="text-left">
            <th className="p-3 rounded-t-xl">City</th>
            <th className="p-3 rounded-t-xl">Activity</th>
            <th className="p-3 rounded-t-xl">Type</th>
            <th className="p-3 rounded-t-xl">Time Required</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((r, i) => (
            <tr key={i} className="bg-[#f9f6ff]">
              <td className="p-3 ">{r.city}</td>
              <td className="p-3">{r.activity}</td>
              <td className="p-3">{r.type}</td>
              <td className="p-3">{r.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- Terms and Conditions ----------
function TermsConditions({ terms = [] }) {
  const items = terms.length
    ? terms
    : [
        "Rates are subject to availability at the time of booking.",
        "Quoted prices are inclusive of GST unless specified.",
        "Any change in taxes, fuel surcharge or government fees may affect pricing.",
        "Cancellations and amendments are subject to supplier policy.",
      ];

  return (
    <div className="px-8">
      <h3 className="text-[16px] font-semibold">
        Terms and <span className="text-[#3b1970]">Conditions</span>
      </h3>
      <ul className="mt-2 list-disc pl-5 text-[11px] leading-5 text-zinc-700">
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

// ---------- Payment Plan ----------
function PaymentPlan({ payments = {} }) {
  const total = payments?.total
    ? payments.total
    : payments?.installments?.reduce((s, x) => s + (+x.amount || 0), 0) || 0;
  const currency = payments?.currency || "₹";
  const tcs = payments?.tcs || "Not Collected";

  const rows = [
    {
      label: "Total Amount",
      value: `${currency} ${total?.toLocaleString?.() ?? total} For ${
        payments?.for || "3 Pax"
      } (Inclusive Of GST)`,
    },
    {
      label: "TCS",
      value: tcs,
    },
  ];

  return (
    <div className="px-8">
      <div className="flex items-end gap-2 mb-3">
        <h3 className="text-[16px] font-semibold text-zinc-800">Payment</h3>
        <h3 className="text-[16px] font-semibold text-[#3b1970]">Plan</h3>
      </div>
      <div className="space-y-3 mb-4">
        {rows.map((r, i) => (
          <div
            key={i}
            className="flex items-stretch rounded-lg border border-[#4513a3] bg-white overflow-hidden"
            style={{
              boxShadow: "0 0 0 1px #d9c5ff inset",
            }}
          >
            {/* Left Arrow Chip */}
            <div
              className="relative px-5 py-3 text-[13px] font-medium text-black
                bg-gradient-to-r from-[#fbf6ff] to-[#f0e9ff]"
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)",
              }}
            >
              {r.label}
            </div>

            {/* Right Text Info */}
            <div className="flex-1 px-4 py-3 text-[13px] text-slate-400 text-center">
              <span className="font-semibold text-black">{r.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 3-column installments card */}
      <div className=" py-6">
        <table className="w-full text-xs border-separate border-spacing-x-2">
          <thead className="bg-[#3b1970] text-white text-sm font-semibold">
            <tr className="text-center">
              <th className="p-3 rounded-t-xl">Installment</th>
              <th className="p-3 rounded-t-xl">Amount</th>
              <th className="p-3 rounded-t-xl">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {(payments?.installments || []).map((ins, i, arr) => (
              <tr key={i} className="text-center">
                <td
                  className={`p-3 ${
                    i === arr.length - 1 ? "rounded-bl-2xl" : ""
                  }`}
                >
                  {ins.label || `Installment ${i + 1}`}
                </td>
                <td className="p-3">
                  {ins.amount?.toLocaleString?.() ?? ins.amount}
                </td>
                <td
                  className={`p-3 ${
                    i === arr.length - 1 ? "rounded-br-2xl" : ""
                  }`}
                >
                  {ins.due}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------- Visa Details ----------
function VisaDetails({ visa }) {
  return (
    <div className="px-8">
      <h3 className="text-[16px] font-semibold mb-2 text-black">
        Visa <span className="text-[#3b1970]">Details</span>
      </h3>
      <div className="rounded-2xl border border-purple-800 px-4 py-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-[12px]">
        <div className="rounded-xl bg-white px-3 py-2">
          <p className="text-black font-bold">Visa Type :</p>
          <p className="font-semibold text-zinc-800">{visa?.type || "-"}</p>
        </div>
        <div className="rounded-xl bg-white px-3 py-2">
          <p className="text-black font-bold">Validity:</p>
          <p className="font-semibold text-zinc-800">
            {visa?.validity || "123456"}
          </p>
        </div>
        <div className="rounded-xl bg-white px-3 py-2">
          <p className="text-black font-bold">Processing Date :</p>
          <p className="font-semibold text-zinc-800">
            {visa?.processing || "-"}
          </p>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return <ContactStrip />;
}

// ---------- CTA Section ----------
function CtaSection() {
  return (
    <div className="px-8 py-8">
      <div className="h-divider mb-6" />
      <p className="text-center text-[22px] font-extrabold tracking-wide text-[#3b1970] mb-4">
        PLAN.PACK.GO!
      </p>
      <div className="flex justify-center">
        <button className="px-8 py-3 rounded-full bg-[#3b1970] text-white text-[14px] font-semibold">
          Book Now
        </button>
      </div>
    </div>
  );
}

// ---------- Contact Strip ----------
function ContactStrip() {
  return (
    <div className="px-8 py-4 text-[12px] text-zinc-700">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-zinc-900">Vigovia Tech Pvt. Ltd</p>
          <p>
            Registered Office: Hd-109 Cinnabar Hills,
            <br />
            Links Business Park, Karnataka, India.
          </p>
        </div>
        <div className="text-zinc-800 leading-5">
          <p>
            <span className="font-semibold">Phone:</span> +91-9504061112
          </p>
          <p>
            <span className="font-semibold">Email ID:</span> Utkarsh@Vigovia.Com
          </p>
          <p>
            <span className="font-semibold">CIN:</span> U79110KA2024PTC191890
          </p>
        </div>
        <div className="flex items-center">
          <img
            src="/vigovia-logo.png"
            alt="vigovia"
            className="h-8 opacity-95"
          />
        </div>
      </div>
    </div>
  );
}

export default function PdfItinerary({ id = "itinerary-pdf", data }) {
  return (
    <div id={id} className="sheet bg-white">
      <Header overview={data.overview} />
      {data.days?.map((d, i) => (
        <React.Fragment key={i}>
          <DayItem d={d} />
          {/* Insert ContactStrip after Day 3 */}
          {i === 2 && <ContactStrip />}
        </React.Fragment>
      ))}
      <FlightSummary flights={data.flights || []} />
      <Hotels hotels={data.hotels} notes={data.hotelNotes} />
      <ContactStrip />
      <TwoColBlocks
        titleLeft="Important Notes"
        itemsLeft={data.notes}
        titleRight="Scope Of Service"
        itemsRight={data.scope}
      />
      <InclusionSummary inclusions={data.inclusions} />
      <ContactStrip />
      <ActivityTable activities={data.activities} days={data.days} />
      <TermsConditions terms={data.terms} />
      <ContactStrip />
      <PaymentPlan payments={data.payments} />
      <VisaDetails visa={data.visa} />
      <CtaSection />
      <Footer />
    </div>
  );
}

export {
  Header,
  PaymentPlan,
  VisaDetails,
  ActivityTable,
  Footer,
  FlightSummary,
};
