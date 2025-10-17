export default function HotelsForm({ data, setData }) {
  const list = data.hotels;
  const setList = (v) => setData((d) => ({ ...d, hotels: v }));
  const add = () =>
    setList([
      ...list,
      {
        city: "",
        name: "",
        checkin: "",
        checkout: "",
        nights: 1,
        room: "",
        meal: "",
      },
    ]);
  const remove = (i) => {
    const c = [...list];
    c.splice(i, 1);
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
        <h3 className="text-brand-700 font-semibold text-sm">Hotel Stays</h3>
        <button className="btn-outline" onClick={add} type="button">
          Add Hotel
        </button>
      </div>
      <div className="space-y-4">
        {list.map((r, i) => (
          <div
            key={i}
            className="rounded-xl border bg-white px-4 py-3 grid grid-cols-2 sm:grid-cols-6 gap-3 items-end"
          >
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-zinc-600">
                Hotel Name
              </label>
              <input
                className="mt-1 w-full"
                value={r.name}
                onChange={(e) => setField(i, "name", e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-600">City</label>
              <input
                className="mt-1 w-full"
                value={r.city}
                onChange={(e) => setField(i, "city", e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-600">
                Check-in
              </label>
              <input
                className="mt-1 w-full"
                type="date"
                value={r.checkin}
                onChange={(e) => setField(i, "checkin", e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-600">
                Check-out
              </label>
              <input
                className="mt-1 w-full"
                type="date"
                value={r.checkout}
                onChange={(e) => setField(i, "checkout", e.target.value)}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-600">
                Nights
              </label>
              <input
                className="mt-1 w-full"
                type="number"
                value={r.nights}
                onChange={(e) => setField(i, "nights", e.target.valueAsNumber)}
              />
            </div>
            <div className="sm:col-span-3">
              <label className="text-xs font-medium text-zinc-600">Room</label>
              <input
                className="mt-1 w-full"
                value={r.room}
                onChange={(e) => setField(i, "room", e.target.value)}
              />
            </div>
            <div className="sm:col-span-3">
              <label className="text-xs font-medium text-zinc-600">
                Meal Plan
              </label>
              <input
                className="mt-1 w-full"
                value={r.meal}
                onChange={(e) => setField(i, "meal", e.target.value)}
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
