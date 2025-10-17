export default function PaymentsForm({ data, setData }) {
  const plan = data.payments;
  const setPlan = (p) => setData((d) => ({ ...d, payments: p }));
  const add = () =>
    setPlan({
      ...plan,
      installments: [
        ...plan.installments,
        { no: plan.installments.length + 1, due: "", amount: 0 },
      ],
    });
  const remove = (i) => {
    const c = [...plan.installments];
    c.splice(i, 1);
    c.forEach((x, idx) => (x.no = idx + 1));
    setPlan({ ...plan, installments: c });
  };
  const setField = (i, f, v) => {
    const c = [...plan.installments];
    c[i] = { ...c[i], [f]: v };
    setPlan({ ...plan, installments: c });
  };

  return (
    <div className="section-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-brand-700 font-semibold text-sm">Payment Plan</h3>
        <button className="btn-outline" onClick={add} type="button">
          Add Installment
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-3">
        <div className="sm:col-span-1">
          <label className="text-xs font-medium text-zinc-600">Currency</label>
          <input
            className="mt-1 w-full"
            value={plan.currency}
            onChange={(e) => setPlan({ ...plan, currency: e.target.value })}
          />
        </div>
      </div>
      <div className="space-y-3">
        {plan.installments.map((ins, i) => (
          <div
            key={i}
            className="rounded-xl border bg-white px-4 py-3 grid grid-cols-2 sm:grid-cols-6 gap-3 items-end"
          >
            <div>
              <label className="text-xs font-medium text-zinc-600">No.</label>
              <input
                className="mt-1 w-full"
                type="number"
                value={ins.no}
                onChange={(e) => setField(i, "no", e.target.valueAsNumber)}
              />
            </div>
            <div className="sm:col-span-3">
              <label className="text-xs font-medium text-zinc-600">
                Due Date
              </label>
              <input
                className="mt-1 w-full"
                type="date"
                value={ins.due}
                onChange={(e) => setField(i, "due", e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-zinc-600">
                Amount
              </label>
              <input
                className="mt-1 w-full"
                type="number"
                value={ins.amount}
                onChange={(e) => setField(i, "amount", e.target.valueAsNumber)}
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
