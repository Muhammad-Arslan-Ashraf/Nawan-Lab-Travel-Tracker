import { useState } from "react";

// ── Rep Name Editor (inline) ──────────────────────────────────────────
function RepNameEditor({ current, onSave, onCancel }) {
  const [val, setVal] = useState(current);
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <input
        autoFocus
        type="text"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") onSave(val);
          if (e.key === "Escape") onCancel();
        }}
        placeholder="Your name"
        className="px-3 py-1.5 bg-slate-800 border border-sky-500/50 rounded-xl text-sm text-white focus:outline-none w-36"
      />
      <button
        onClick={() => onSave(val)}
        className="text-xs px-3 py-1.5 bg-sky-500 text-white rounded-xl hover:bg-sky-400 transition-all"
      >
        Save
      </button>
      <button
        onClick={onCancel}
        className="text-xs px-2 py-1.5 text-slate-400 hover:text-white transition-all"
      >
        ✕
      </button>
    </div>
  );
}

const Navbar = ({ repName, areaName, areaAdmin, onSaveProfile }) => {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ repName, areaName, areaAdmin });

  const handleOpen = () => {
    setForm({ repName, areaName, areaAdmin });
    setEditing(true);
  };

  const handleSave = () => {
    onSaveProfile({
      repName: form.repName.trim(),
      areaName: form.areaName.trim(),
      areaAdmin: form.areaAdmin.trim(),
    });
    setEditing(false);
  };

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 flex-wrap">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-sky-500 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/30 shrink-0">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-white leading-tight">
                Nawan-Lab Travel Tracker
              </h1>
              <p className="text-xs text-slate-500 leading-tight">
                Field Sales Distance Manager
              </p>
            </div>
          </div>

          {/* Profile Info Display */}
          <button
            onClick={handleOpen}
            className="flex items-center gap-3 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-sm text-slate-300 transition-all group"
          >
            {/* Avatar */}
            <div className="w-7 h-7 bg-sky-500/20 text-sky-400 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border border-sky-500/30">
              {repName ? repName[0].toUpperCase() : "?"}
            </div>

            <div className="text-left hidden sm:block">
              <p className="text-xs font-semibold text-white leading-tight max-w-28 truncate">
                {repName || "Set Profile"}
              </p>
              {(areaName || areaAdmin) && (
                <p className="text-xs text-slate-500 leading-tight max-w-40 truncate">
                  {[areaName, areaAdmin].filter(Boolean).join(" · ")}
                </p>
              )}
            </div>

            {/* Edit icon */}
            <svg
              className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* ── Profile Edit Modal ───────────────────────────────────── */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setEditing(false)}
          />
          <div className="relative glass-card p-6 max-w-md w-full border-sky-500/20 animate-pop shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-sky-500/15 rounded-xl text-sky-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-white text-base">
                  Profile Settings
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  This information will be displayed in the PDF.
                </p>
              </div>
            </div>

            {/* Fields */}
            <div className="space-y-4">
              {/* Rep Name */}
              <div>
                <label className="input-label">
                  <span className="flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Sales Rep Name
                  </span>
                </label>
                <input
                  type="text"
                  value={form.repName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, repName: e.target.value }))
                  }
                  placeholder="e.g. Ali Hassan"
                  className="input-field"
                />
              </div>

              {/* Area Name */}
              <div>
                <label className="input-label">
                  <span className="flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-3.5"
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
                    </svg>
                    Area Name
                  </span>
                </label>
                <input
                  type="text"
                  value={form.areaName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, areaName: e.target.value }))
                  }
                  placeholder="e.g. Lahore Central"
                  className="input-field"
                />
              </div>

              {/* Area Admin */}
              <div>
                <label className="input-label">
                  <span className="flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                    Area Admin Name
                  </span>
                </label>
                <input
                  type="text"
                  value={form.areaAdmin}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, areaAdmin: e.target.value }))
                  }
                  placeholder="e.g. Dr. Farhan Ahmed"
                  className="input-field"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6 pt-5 border-t border-slate-800">
              <button
                onClick={handleSave}
                className="btn-primary flex-1 justify-center"
              >
                ✓ Save Profile
              </button>
              <button
                onClick={() => setEditing(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
