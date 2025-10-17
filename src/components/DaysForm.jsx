export default function DaysForm({ data, setData }) {
  const days = data.days;
  const setDays = (v) => setData((d) => ({ ...d, days: v }));

  const addDay = () =>
    setDays([
      ...days,
      {
        label: `DAY ${days.length + 1}`,
        city: "",
        date: "",
        morning: "",
        afternoon: "",
        evening: "",
        image: "/group-outdoor-activity.png",
      },
    ]);

  const removeDay = (i) => {
    const copy = [...days];
    copy.splice(i, 1);
    copy.forEach((d, idx) => (d.label = `DAY ${idx + 1}`));
    setDays(copy);
  };

  const setField = (i, field, value) => {
    const copy = [...days];
    copy[i] = { ...copy[i], [field]: value };
    setDays(copy);
  };

  return (
    <div className="section-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-brand-700 font-semibold text-sm">
          Daily Activities
        </h3>
        <button type="button" className="btn-outline" onClick={addDay}>
          Add Day
        </button>
      </div>
      <div className="space-y-5">
        {days.map((d, i) => (
          <div key={i} className="rounded-xl border bg-white px-4 py-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-brand-700">{d.label}</p>
              <button
                type="button"
                onClick={() => removeDay(i)}
                className="text-xs text-zinc-600 hover:text-red-600"
              >
                Remove
              </button>
            </div>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-zinc-600">
                  City
                </label>
                <input
                  className="mt-1 w-full"
                  value={d.city}
                  onChange={(e) => setField(i, "city", e.target.value)}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-zinc-600">
                  Date
                </label>
                <input
                  className="mt-1 w-full"
                  type="date"
                  value={d.date}
                  onChange={(e) => setField(i, "date", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-medium text-zinc-600">
                  Morning
                </label>
                <input
                  className="mt-1 w-full"
                  value={d.morning}
                  onChange={(e) => setField(i, "morning", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-medium text-zinc-600">
                  Afternoon
                </label>
                <input
                  className="mt-1 w-full"
                  value={d.afternoon}
                  onChange={(e) => setField(i, "afternoon", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-medium text-zinc-600">
                  Evening
                </label>
                <input
                  className="mt-1 w-full"
                  value={d.evening}
                  onChange={(e) => setField(i, "evening", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-medium text-zinc-600">
                  Image URL
                </label>
                <input
                  className="mt-1 w-full"
                  value={d.image}
                  onChange={(e) => setField(i, "image", e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
