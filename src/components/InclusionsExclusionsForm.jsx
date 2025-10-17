import { useState } from "react";

function Pill({ text, onRemove }) {
  return (
    <span className="inline-flex items-center gap-2 bg-white border rounded-full px-3 py-1 text-xs">
      {text}
      <button
        type="button"
        onClick={onRemove}
        className="text-zinc-500 hover:text-red-600"
      >
        ×
      </button>
    </span>
  );
}

export default function InclusionsExclusionsForm({ data, setData }) {
  const [incCategory, setIncCategory] = useState("");
  const [incDetails, setIncDetails] = useState("");
  const [incStatus, setIncStatus] = useState("");

  const [excInput, setExcInput] = useState("");
  const [noteInput, setNoteInput] = useState("");

  const [scopeService, setScopeService] = useState("");
  const [scopeDetail, setScopeDetail] = useState("");

  const addItem = (key, value) => {
    if (!value) return;
    setData((d) => ({ ...d, [key]: [...d[key], value] }));
  };

  const removeItem = (key, idx) =>
    setData((d) => ({ ...d, [key]: d[key].filter((_, i) => i !== idx) }));

  const handleAddInclusion = () => {
    if (!incCategory.trim() && !incDetails.trim() && !incStatus.trim()) return;
    addItem("inclusions", {
      category: incCategory.trim(),
      details: incDetails.trim(),
      status: incStatus.trim() || "Included",
    });
    setIncCategory("");
    setIncDetails("");
    setIncStatus("");
  };

  const handleAddScope = () => {
    if (!scopeService.trim() && !scopeDetail.trim()) return;
    addItem("scope", {
      service: scopeService.trim(),
      detail: scopeDetail.trim(),
    });
    setScopeService("");
    setScopeDetail("");
  };

  return (
    <div className="section-card">
      <h3 className="text-brand-700 font-semibold text-sm mb-3">
        Inclusions, Exclusions & Notes
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inclusions */}
        <div>
          <label className="text-xs font-medium text-zinc-600">
            Inclusions
          </label>
          <div className="mt-1 flex flex-col gap-2">
            <input
              className="w-full"
              value={incCategory}
              onChange={(e) => setIncCategory(e.target.value)}
              placeholder="Category (e.g., Flight)"
            />
            <input
              className="w-full"
              value={incDetails}
              onChange={(e) => setIncDetails(e.target.value)}
              placeholder="Details"
            />
            <input
              className="w-full"
              value={incStatus}
              onChange={(e) => setIncStatus(e.target.value)}
              placeholder="Status (default: Included)"
            />
            <button
              type="button"
              className="btn-outline"
              onClick={handleAddInclusion}
            >
              Add Inclusion
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {data.inclusions.map((inc, i) => (
              <Pill
                key={i}
                text={`${inc.category}: ${inc.details} (${inc.status})`}
                onRemove={() => removeItem("inclusions", i)}
              />
            ))}
          </div>
        </div>

        {/* Exclusions */}
        <div>
          <label className="text-xs font-medium text-zinc-600">
            Exclusions
          </label>
          <div className="mt-1 flex gap-2">
            <input
              className="w-full"
              value={excInput}
              onChange={(e) => setExcInput(e.target.value)}
              placeholder="Add exclusion..."
            />
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                if (!excInput.trim()) return;
                addItem("exclusions", excInput.trim());
                setExcInput("");
              }}
            >
              Add
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {data.exclusions.map((t, i) => (
              <Pill
                key={i}
                text={t}
                onRemove={() => removeItem("exclusions", i)}
              />
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="text-xs font-medium text-zinc-600">
            Important Notes
          </label>
          <div className="mt-1 flex gap-2">
            <input
              className="w-full"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Add note..."
            />
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                if (!noteInput.trim()) return;
                addItem("notes", { point: noteInput.trim(), detail: "" });
                setNoteInput("");
              }}
            >
              Add
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {data.notes.map((t, i) => (
              <Pill
                key={i}
                text={t.point || t}
                onRemove={() => removeItem("notes", i)}
              />
            ))}
          </div>
        </div>

        {/* Scope */}
        <div>
          <label className="text-xs font-medium text-zinc-600">
            Scope of Service
          </label>
          <div className="mt-1 flex flex-col gap-2">
            <input
              className="w-full"
              value={scopeService}
              onChange={(e) => setScopeService(e.target.value)}
              placeholder="Service"
            />
            <input
              className="w-full"
              value={scopeDetail}
              onChange={(e) => setScopeDetail(e.target.value)}
              placeholder="Detail"
            />
            <button
              type="button"
              className="btn-outline"
              onClick={handleAddScope}
            >
              Add Scope Item
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {data.scope.map((s, i) => (
              <Pill
                key={i}
                text={`${s.service}: ${s.detail}`}
                onRemove={() => removeItem("scope", i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
