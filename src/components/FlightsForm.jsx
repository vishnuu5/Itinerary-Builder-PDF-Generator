export default function FlightsForm({ data, setData }) {
  const list = data.flights;
  const setList = (v) => setData((d) => ({ ...d, flights: v }));
  const add = () =>
    setList([
      ...list,
      { seg: list.length + 1, from: "", to: "", date: "", time: "", pnr: "" },
    ]);
  const remove = (i) => {
    const c = [...list];
    c.splice(i, 1);
    c.forEach((x, idx) => (x.seg = idx + 1));
    setList(c);
  };
  const setField = (i, f, v) => {
    const c = [...list];
    c[i] = { ...c[i], [f]: v };
    setList(c);
  };

  return (
    <div className="section-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-brand-700 font-semibold text-sm">
          Flights / Transfers
        </h3>
        <button className="btn-outline" onClick={add} type="button">
          Add Segment
        </button>
      </div>
      <div className="space-y-4">
        {list.map((r, i) => (
          <div
            key={i}
            className="rounded-xl border bg-white px-4 py-3 grid grid-cols-2 sm:grid-cols-6 gap-3 items-end"
          >
            <div className="sm:col-span-1">
              <label className="text-xs font-medium text-zinc-600">From</label>
              <input
                className="mt-1 w-full"
                value={r.from}
                onChange={(e) => setField(i, "from", e.target.value)}
              />
            </div>
            <div className="sm:col-span-1">
              <label className="text-xs font-medium text-zinc-600">To</label>
              <input
                className="mt-1 w-full"
                value={r.to}
                onChange={(e) => setField(i, "to", e.target.value)}
              />
            </div>
            <div className="sm:col-span-1">
              <label className="text-xs font-medium text-zinc-600">Date</label>
              <input
                className="mt-1 w-full"
                type="date"
                value={r.date}
                onChange={(e) => setField(i, "date", e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-zinc-600">Time</label>
              <input
                className="mt-1 w-full"
                placeholder="e.g. 02:10 → 10:45"
                value={r.time}
                onChange={(e) => setField(i, "time", e.target.value)}
              />
            </div>
            <div className="sm:col-span-1">
              <label className="text-xs font-medium text-zinc-600">PNR</label>
              <input
                className="mt-1 w-full"
                value={r.pnr}
                onChange={(e) => setField(i, "pnr", e.target.value)}
              />
            </div>
            <div className="sm:col-span-6 flex justify-end">
              <button
                type="button"
                onClick={() => remove(i)}
                className="text-xs text-zinc-600 hover:text-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
