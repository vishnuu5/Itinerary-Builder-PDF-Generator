import { useMemo, useState } from "react";
import OverviewForm from "./components/OverviewForm";
import DaysForm from "./components/DaysForm";
import HotelsForm from "./components/HotelsForm";
import FlightsForm from "./components/FlightsForm";
import PaymentsForm from "./components/PaymentsForm";
import InclusionsExclusionsForm from "./components/InclusionsExclusionsForm";
import PdfItinerary from "./components/PdfItinerary";
import { generateItineraryPdf } from "./utils/pdf";

const defaultData = {
  overview: {
    title: "Singapore Itinerary",
    dateRange: "4 days 3 Nights",
    travelers: 4,
    departCity: "Mumbai",
    arriveCity: "Singapore",
    startDate: "2025-10-31",
    endDate: "2025-11-01",
    subtitle: "Signature Trip",
  },
  days: [
    {
      label: "DAY 1",
      city: "Arrival in Singapore & City Exploration",
      date: "2025-11-27",
      morning: "Arrive in Singapore. Transfer from Airport to Hotel.",
      afternoon:
        "Check into your hotel. Visit Marina Bay Sands Sky Park (2-3 hours). Optional: Stroll along Marina Bay Waterfront Promenade or Helix Bridge.",
      evening:
        "Explore Gardens by the Bay, including Super Tree Grove (3-4 hours).",
      image: "/singapore-skyline-evening.jpg",
    },
    {
      label: "DAY 2",
      city: "Singapore City Excursion",
      date: "2025-11-27",
      morning: "Arrive in Singapore. Transfer from Airport to Hotel.",
      afternoon:
        "Check into your hotel. Visit Marina Bay Sands Sky Park (2-3 hours). Optional: Stroll along Marina Bay Waterfront Promenade or Helix Bridge.",
      evening:
        "Explore Gardens by the Bay, including Super Tree Grove (3-4 hours).",
      image: "/sentosa-island-attractions.jpg",
    },
    {
      label: "DAY 3",
      city: "Gardens by the Bay + Marina Bay",
      date: "2025-11-27",
      morning: "Arrive in Singapore. Transfer from Airport to Hotel.",
      afternoon:
        "Check into your hotel. Visit Marina Bay Sands Sky Park (2-3 hours). Optional: Stroll along Marina Bay Waterfront Promenade or Helix Bridge.",
      evening:
        "Explore Gardens by the Bay, including Super Tree Grove (3-4 hours).",
      image: "/gardens.jpg",
    },
    {
      label: "DAY 4",
      city: "Arrive in Genting and relax",
      date: "2025-11-27",
      morning: "Arrive in Singapore. Transfer from Airport to Hotel.",
      afternoon:
        "Check into your hotel. Visit Marina Bay Sands Sky Park (2-3 hours). Optional: Stroll along Marina Bay Waterfront Promenade or Helix Bridge.",
      evening:
        "Explore Gardens by the Bay, including Super Tree Grove (3-4 hours).",
      image: "/arrived-stay.jpg",
    },
  ],
  flights: [
    {
      seg: 1,
      from: "Delhi (DEL)",
      to: "Singapore (SIN)",
      date: "Thu 10 Jan'24",
      time: "02:10 → 10:45",
      pnr: "AX-123",
    },
    {
      seg: 2,
      from: "Delhi (DEL)",
      to: "Singapore (SIN)",
      date: "Thu 10 Jan'24",
      time: "02:10 → 10:45",
      pnr: "AX-123",
    },
    {
      seg: 3,
      from: "Delhi (DEL)",
      to: "Singapore (SIN)",
      date: "Thu 10 Jan'24",
      time: "02:10 → 10:45",
      pnr: "AX-123",
    },
    {
      seg: 4,
      from: "Delhi (DEL)",
      to: "Singapore (SIN)",
      date: "Thu 10 Jan'24",
      time: "02:10 → 10:45",
      pnr: "AX-123",
    },
  ],
  hotels: [
    {
      city: "Singapore",
      name: "Super Townhouse Oak Vashi formerly Blue Diamond",
      checkin: "2024-02-24",
      checkout: "2024-02-24",
      nights: 2,
      room: "Deluxe",
      meal: "Breakfast",
    },
    {
      city: "Singapore",
      name: "Super Townhouse Oak Vashi formerly Blue Diamond",
      checkin: "2024-02-24",
      checkout: "2024-02-24",
      nights: 2,
      room: "Deluxe",
      meal: "Breakfast",
    },
    {
      city: "Singapore",
      name: "Super Townhouse Oak Vashi formerly Blue Diamond",
      checkin: "2024-02-24",
      checkout: "2024-02-24",
      nights: 2,
      room: "Deluxe",
      meal: "Breakfast",
    },
    {
      city: "Singapore",
      name: "Super Townhouse Oak Vashi formerly Blue Diamond",
      checkin: "2024-02-24",
      checkout: "2024-02-24",
      nights: 2,
      room: "Deluxe",
      meal: "Breakfast",
    },
    {
      city: "Singapore",
      name: "Super Townhouse Oak Vashi formerly Blue Diamond",
      checkin: "2024-02-24",
      checkout: "2024-02-24",
      nights: 2,
      room: "Deluxe",
      meal: "Breakfast",
    },
  ],
  payments: {
    installments: [
      { no: 1, due: "2025-10-10", amount: 450000 },
      { no: 2, due: "2025-10-18", amount: 450000 },
    ],
    currency: "₹",
  },
  inclusions: [
    {
      category: "Flight",
      count: "2",
      details: "All Flights Mentioned",
      status: "Awaiting Confirmation",
    },
    {
      category: "Tourist Tax",
      count: "2",
      details:
        "Yotel (Singapore), Oakwood (Sydney), Mercure (Cairns), Novotel (Gold Coast), Holiday Inn (Melbourne)",
      status: "Awaiting Confirmation",
    },
    {
      category: "Hotel",
      count: "2",
      details: "Airport to Hotel - Hotel to Attractions - Day trips if any",
      status: "Included",
    },
  ],
  exclusions: [
    "Personal expenses",
    "Travel insurance",
    "Any service not mentioned",
  ],
  notes: [
    {
      point: "Airlines Standard Policy",
      detail:
        "In case of visa rejection, visa fees or any other non cancellable component cannot be reimbursed at any cost.",
    },
    {
      point: "Flight/Hotel Cancellation",
      detail:
        "In case of visa rejection, visa fees or any other non cancellable component cannot be reimbursed at any cost.",
    },
    {
      point: "Trip Insurance",
      detail:
        "In case of visa rejection, visa fees or any other non cancellable component cannot be reimbursed at any cost.",
    },
    {
      point: "Hotel Check-In & Check Out",
      detail:
        "In case of visa rejection, visa fees or any other non cancellable component cannot be reimbursed at any cost.",
    },
    {
      point: "Visa Rejection",
      detail:
        "In case of visa rejection, visa fees or any other non cancellable component cannot be reimbursed at any cost.",
    },
  ],
  scope: [
    {
      service: "Flight Tickets And Hotel Vouchers",
      detail: "Delivered 3 Days Post Full Payment",
    },
    {
      service: "Web Check-In",
      detail: "Boarding Pass Delivery Via Email/WhatsApp",
    },
    { service: "Support", detail: "Chat Support – Response Time: 4 Hours" },
    { service: "Cancellation Support", detail: "Provided" },
    { service: "Trip Support", detail: "Response Time: 5 Minutes" },
  ],
  terms: ["Standard cancellation policy applies."],
  visa: {
    type: "123456",
    fee: "₹ 4,500",
    processing: "123456",
  },
};

export default function App() {
  const [data, setData] = useState(defaultData);

  const onGenerate = async () => {
    await generateItineraryPdf(
      "itinerary-pdf",
      data.overview.title || "Itinerary"
    );
  };

  const totalNights = useMemo(
    () => data.hotels.reduce((acc, h) => acc + Number(h.nights || 0), 0),
    [data.hotels]
  );

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-brand-700">
            Itinerary Builder
          </h1>
          <div className="flex items-center gap-3">
            <a href="#preview" className="btn-outline">
              Jump to Preview
            </a>
            <button onClick={onGenerate} className="btn-primary">
              Get Itinerary (PDF)
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="space-y-6">
          <OverviewForm data={data} setData={setData} />
          <DaysForm data={data} setData={setData} />
          <FlightsForm data={data} setData={setData} />
          <HotelsForm data={data} setData={setData} />
          <PaymentsForm data={data} setData={setData} />
          <InclusionsExclusionsForm data={data} setData={setData} />
        </section>

        <section id="preview" className="lg:sticky lg:top-20 self-start">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">
              Live PDF Preview
            </h2>
            <p className="text-xs text-zinc-500">
              Total nights:{" "}
              <span className="font-semibold text-zinc-800">{totalNights}</span>
            </p>
          </div>
          <div className="flex justify-center">
            <PdfItinerary id="itinerary-pdf" data={data} />
          </div>
          <p className="mt-3 text-xs text-zinc-500 text-center">
            The PDF will match this preview as closely as possible.
          </p>
        </section>
      </main>
    </div>
  );
}
