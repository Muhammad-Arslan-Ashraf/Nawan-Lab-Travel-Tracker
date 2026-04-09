import { useState, useEffect } from "react";

// Icons as inline SVGs for zero dependency
const MapPinIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

const RouteIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
    />
  </svg>
);

const EMPTY_FORM = { from: "", to: "", distance: "", date: "" };

const EntryForm = ({ onAdd, editEntry, onUpdate, onCancelEdit }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Populate form when editEntry changes
  useEffect(() => {
    if (editEntry) {
      setForm({
        from: editEntry.from,
        to: editEntry.to,
        distance: editEntry.distance,
        date: editEntry.date,
      });
      setErrors({});
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editEntry]);

  const validate = () => {
    const newErrors = {};
    if (!form.from.trim()) newErrors.from = "Origin city is required";
    if (!form.to.trim()) newErrors.to = "Destination city is required";
    if (
      !form.distance ||
      isNaN(form.distance) ||
      parseFloat(form.distance) <= 0
    )
      newErrors.distance = "Enter a valid distance > 0";
    if (!form.date) newErrors.date = "Date is required";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 120)); // subtle feedback delay

    const entryData = {
      from: form.from.trim(),
      to: form.to.trim(),
      distance: parseFloat(form.distance),
      date: form.date,
    };

    if (editEntry) {
      onUpdate({ ...editEntry, ...entryData });
    } else {
      onAdd({ id: Date.now(), ...entryData });
    }

    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitting(false);
  };

  const handleCancel = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    onCancelEdit();
  };

  const isEditing = !!editEntry;

  return (
    <div
      className={`glass-card p-6 animate-slide-in ${isEditing ? "border-amber-500/30" : ""}`}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-xl ${isEditing ? "bg-amber-500/15 text-amber-400" : "bg-sky-500/15 text-sky-400"}`}
          >
            <RouteIcon />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">
              {isEditing ? "Edit Travel Entry" : "Log Travel Entry"}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {isEditing
                ? "Update your travel record"
                : "Add a new route to your log"}
            </p>
          </div>
        </div>
        {isEditing && (
          <span className="text-xs px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full font-medium">
            Editing
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* FROM */}
          <div>
            <label className="input-label">
              <span className="flex items-center gap-1.5">
                <MapPinIcon /> From
              </span>
            </label>
            <input
              type="text"
              name="from"
              value={form.from}
              onChange={handleChange}
              placeholder="e.g. Lahore"
              className={`input-field ${errors.from ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20" : ""}`}
            />
            {errors.from && (
              <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                <span>⚠</span> {errors.from}
              </p>
            )}
          </div>

          {/* TO */}
          <div>
            <label className="input-label">
              <span className="flex items-center gap-1.5">
                <MapPinIcon /> To
              </span>
            </label>
            <input
              type="text"
              name="to"
              value={form.to}
              onChange={handleChange}
              placeholder="e.g. Karachi"
              className={`input-field ${errors.to ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20" : ""}`}
            />
            {errors.to && (
              <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                <span>⚠</span> {errors.to}
              </p>
            )}
          </div>

          {/* DISTANCE */}
          <div>
            <label className="input-label">Distance (KM)</label>
            <input
              type="number"
              name="distance"
              value={form.distance}
              onChange={handleChange}
              placeholder="e.g. 125"
              min="0.1"
              step="0.1"
              className={`input-field ${errors.distance ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20" : ""}`}
            />
            {errors.distance && (
              <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                <span>⚠</span> {errors.distance}
              </p>
            )}
          </div>

          {/* DATE */}
          <div>
            <label className="input-label">Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className={`input-field [color-scheme:dark] ${errors.date ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20" : ""}`}
            />
            {errors.date && (
              <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                <span>⚠</span> {errors.date}
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-5 pt-5 border-t border-slate-800">
          <button
            type="submit"
            disabled={submitting}
            className={`btn-primary ${isEditing ? "bg-amber-500 hover:bg-amber-400" : ""} ${submitting ? "opacity-60 cursor-not-allowed" : ""}`}
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
                Saving...
              </span>
            ) : isEditing ? (
              <>✓ Update Entry</>
            ) : (
              <>+ Add Entry</>
            )}
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={handleCancel}
              className="btn-secondary"
            >
              ✕ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default EntryForm;
