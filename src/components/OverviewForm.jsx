export default function OverviewForm({ data, setData }) {
  const o = data.overview;
  const upd = (patch) =>
    setData((d) => ({ ...d, overview: { ...d.overview, ...patch } }));
  return (
    <div className="section-card">
      <h3 className="text-brand-700 font-semibold text-sm mb-3">
        Tour Overview
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-zinc-600">
            Trip Title
          </label>
          <input
            className="mt-1 w-full"
            value={o.title}
            onChange={(e) => upd({ title: e.target.value })}
          />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600">Subtitle</label>
          <input
            className="mt-1 w-full"
            value={o.subtitle || ""}
            onChange={(e) => upd({ subtitle: e.target.value })}
          />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600">
            Duration (e.g. 5N/6D)
          </label>
          <input
            className="mt-1 w-full"
            value={o.dateRange}
            onChange={(e) => upd({ dateRange: e.target.value })}
          />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600">Travelers</label>
          <input
            className="mt-1 w-full"
            type="number"
            value={o.travelers}
            onChange={(e) => upd({ travelers: e.target.valueAsNumber })}
          />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600">
            Depart City
          </label>
          <input
            className="mt-1 w-full"
            value={o.departCity}
            onChange={(e) => upd({ departCity: e.target.value })}
          />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600">
            Arrive City
          </label>
          <input
            className="mt-1 w-full"
            value={o.arriveCity}
            onChange={(e) => upd({ arriveCity: e.target.value })}
          />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600">
            Start Date
          </label>
          <input
            className="mt-1 w-full"
            type="date"
            value={o.startDate}
            onChange={(e) => upd({ startDate: e.target.value })}
          />
        </div>
        <div>
          <label className="text-xs font-medium text-zinc-600">End Date</label>
          <input
            className="mt-1 w-full"
            type="date"
            value={o.endDate}
            onChange={(e) => upd({ endDate: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
