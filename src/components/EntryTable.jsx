import { useState } from "react";

/**
 * Formats a date string to a readable format.
 */
const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/**
 * Delete Confirmation Modal
 */
const DeleteModal = ({ entry, onConfirm, onCancel }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div
      className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      onClick={onCancel}
    />
    <div className="relative glass-card p-6 max-w-sm w-full border-rose-500/20 animate-pop shadow-2xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-rose-500/15 rounded-xl text-rose-400">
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
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-white text-base">Delete Entry?</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            This action cannot be undone.
          </p>
        </div>
      </div>
      <div className="bg-slate-800/60 rounded-xl p-3 mb-5 text-sm text-slate-300 border border-slate-700">
        <span className="font-semibold text-white">{entry.from}</span>
        <span className="text-slate-500 mx-2">→</span>
        <span className="font-semibold text-white">{entry.to}</span>
        <span className="text-slate-400 ml-2">
          ({entry.distance} km · {formatDate(entry.date)})
        </span>
      </div>
      <div className="flex gap-3">
        <button
          onClick={onConfirm}
          className="flex-1 py-2.5 bg-rose-500 hover:bg-rose-400 text-white font-semibold rounded-xl text-sm transition-all duration-200 active:scale-95"
        >
          Yes, Delete
        </button>
        <button
          onClick={onCancel}
          className="flex-1 btn-secondary justify-center"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
);

const EntryTable = ({ entries, onEdit, onDelete, searchQuery }) => {
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: "date", dir: "desc" });

  const handleDeleteClick = (entry) => setDeleteTarget(entry);
  const handleConfirmDelete = () => {
    if (deleteTarget) {
      onDelete(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  const handleSort = (key) => {
    setSortConfig((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" },
    );
  };

  // Apply search filter
  const filtered = searchQuery
    ? entries.filter(
        (e) =>
          e.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
          e.to.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : entries;

  // Apply sort
  const sorted = [...filtered].sort((a, b) => {
    const { key, dir } = sortConfig;
    let valA = a[key];
    let valB = b[key];
    if (key === "distance") {
      valA = parseFloat(valA);
      valB = parseFloat(valB);
    }
    if (key === "date") {
      valA = new Date(valA);
      valB = new Date(valB);
    }
    if (valA < valB) return dir === "asc" ? -1 : 1;
    if (valA > valB) return dir === "asc" ? 1 : -1;
    return 0;
  });

  const SortIcon = ({ colKey }) => {
    if (sortConfig.key !== colKey)
      return <span className="text-slate-600 ml-1">↕</span>;
    return (
      <span className="text-sky-400 ml-1">
        {sortConfig.dir === "asc" ? "↑" : "↓"}
      </span>
    );
  };

  const thCls =
    "text-xs font-semibold text-slate-400 uppercase tracking-widest py-3.5 px-4 text-left cursor-pointer hover:text-slate-200 transition-colors select-none";

  return (
    <>
      {deleteTarget && (
        <DeleteModal
          entry={deleteTarget}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      <div className="glass-card overflow-hidden animate-fade-in">
        {/* Table Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-sky-500/10 text-sky-400 rounded-xl">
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
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Travel Log</h2>
              <p className="text-xs text-slate-500">
                {sorted.length} {sorted.length === 1 ? "entry" : "entries"}{" "}
                shown
              </p>
            </div>
          </div>
          {searchQuery && (
            <span className="text-xs px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 rounded-full">
              Filtered: "{searchQuery}"
            </span>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {sorted.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-slate-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
              </div>
              <p className="text-slate-400 font-semibold">
                No travel entries found
              </p>
              <p className="text-slate-600 text-sm mt-1">
                {searchQuery
                  ? "Try a different search term"
                  : "Add your first route using the form above"}
              </p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/40">
                  <th className="text-xs font-semibold text-slate-400 uppercase tracking-widest py-3.5 px-4 text-left w-10">
                    #
                  </th>
                  <th className={thCls} onClick={() => handleSort("from")}>
                    From <SortIcon colKey="from" />
                  </th>
                  <th className={thCls} onClick={() => handleSort("to")}>
                    To <SortIcon colKey="to" />
                  </th>
                  <th className={thCls} onClick={() => handleSort("distance")}>
                    Distance <SortIcon colKey="distance" />
                  </th>
                  <th className={thCls} onClick={() => handleSort("date")}>
                    Date <SortIcon colKey="date" />
                  </th>
                  <th className="text-xs font-semibold text-slate-400 uppercase tracking-widest py-3.5 px-4 text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((entry, index) => (
                  <tr
                    key={entry.id}
                    className="entry-row border-b border-slate-800/60 last:border-0"
                  >
                    <td className="py-3.5 px-4">
                      <span className="text-xs text-slate-600 font-mono">
                        {index + 1}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                        <span className="text-sm font-medium text-slate-200">
                          {entry.from}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span className="text-sm font-medium text-slate-200">
                          {entry.to}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 font-mono font-semibold text-sky-400 bg-sky-500/8 px-2.5 py-1 rounded-lg text-xs border border-sky-500/15">
                        {parseFloat(entry.distance).toFixed(1)} km
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-sm text-slate-400">
                        {formatDate(entry.date)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => onEdit(entry)}
                          className="btn-edit"
                          title="Edit entry"
                        >
                          <svg
                            className="w-3 h-3"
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
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteClick(entry)}
                          className="btn-danger"
                          title="Delete entry"
                        >
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default EntryTable;
