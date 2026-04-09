import { useState, useEffect, useMemo } from "react";

// ── Components ────────────────────────────────────────────────────────
import Navbar from "./components/Navbar";
import StatsSection from "./components/StatsSection";
import EntryForm from "./components/EntryForm";
import FilterBar from "./components/FilterBar";
import EntryTable from "./components/EntryTable";
import Toast from "./components/Toast";

// ── Utils ─────────────────────────────────────────────────────────────
import { generatePDF } from "./utils/pdfGenerator";

// ── LocalStorage Keys ─────────────────────────────────────────────────
const STORAGE_KEY = "pharma_travel_entries";
const PROFILE_KEY = "pharma_user_profile";

// ── Helpers ───────────────────────────────────────────────────────────
const getMonthKey = (dateStr) => dateStr?.slice(0, 7) ?? "";

const getMonthOptions = (entries) => {
  const months = [
    ...new Set(entries.map((e) => getMonthKey(e.date)).filter(Boolean)),
  ];
  return months.sort().reverse();
};

// ── App ───────────────────────────────────────────────────────────────
function App() {
  // ── State: Entries ──────────────────────────────────────────────────
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // ── State: User Profile (Rep Name, Area, Admin) ──────────────────────
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      return saved
        ? JSON.parse(saved)
        : { repName: "", areaName: "", areaAdmin: "" };
    } catch {
      return { repName: "", areaName: "", areaAdmin: "" };
    }
  });

  // ── State: UI Controls ───────────────────────────────────────────────
  const [editEntry, setEditEntry] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);

  // ── Persist entries to localStorage ─────────────────────────────────
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  // ── Persist profile to localStorage ─────────────────────────────────
  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [profile]);

  // ── Computed / Derived Values ────────────────────────────────────────
  const monthOptions = useMemo(() => getMonthOptions(entries), [entries]);

  // Filter entries by selected month
  const filteredByMonth = useMemo(
    () =>
      selectedMonth
        ? entries.filter((e) => getMonthKey(e.date) === selectedMonth)
        : entries,
    [entries, selectedMonth],
  );

  // All-time total KM
  const totalKm = useMemo(
    () => entries.reduce((sum, e) => sum + parseFloat(e.distance || 0), 0),
    [entries],
  );

  // Monthly / filtered total KM
  const monthlyKm = useMemo(
    () =>
      filteredByMonth.reduce((sum, e) => sum + parseFloat(e.distance || 0), 0),
    [filteredByMonth],
  );

  // Unique cities count
  const uniqueCities = useMemo(() => {
    const cities = new Set();
    entries.forEach((e) => {
      cities.add(e.from);
      cities.add(e.to);
    });
    return cities.size;
  }, [entries]);

  // ── Toast Helper ─────────────────────────────────────────────────────
  const showToast = (message, type = "success") => setToast({ message, type });

  // ── Entry Handlers ───────────────────────────────────────────────────
  const handleAdd = (entry) => {
    setEntries((prev) => [entry, ...prev]);
    showToast("✓ Travel entry added!");
  };

  const handleUpdate = (updated) => {
    setEntries((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
    setEditEntry(null);
    showToast("✓ Entry updated!", "info");
  };

  const handleDelete = (id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    showToast("Entry deleted.", "error");
  };

  const handleEdit = (entry) => {
    setEditEntry(entry);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => setEditEntry(null);

  // Profile Handler function
  const handleSaveProfile = ({ repName, areaName, areaAdmin }) => {
    setProfile({ repName, areaName, areaAdmin });
    showToast("✓ Profile saved!");
  };

  //TODO:  PDF Export function
  const handleExportPDF = () => {
    const exportEntries = selectedMonth
      ? entries.filter((e) => e.date && e.date.slice(0, 7) === selectedMonth)
      : entries;

    const exportTotal = exportEntries.reduce(
      (sum, e) => sum + parseFloat(e.distance || 0),
      0,
    );

    if (exportEntries.length === 0) {
      showToast("Nothing here to export!", "error");
      return;
    }

    generatePDF(
      exportEntries,
      exportTotal,
      selectedMonth,
      profile.repName,
      profile.areaName,
      profile.areaAdmin,
    );
    showToast("📄 PDF downloading...!");
  };

  // ---- Render ----
  return (
    <div className="min-h-screen font-sans">
      <div className="mesh-bg" />

      {/* ── Navbar */}
      <Navbar
        repName={profile.repName}
        areaName={profile.areaName}
        areaAdmin={profile.areaAdmin}
        onSaveProfile={handleSaveProfile}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Cards */}
        <StatsSection
          totalKm={totalKm}
          monthlyKm={monthlyKm}
          totalEntries={entries.length}
          uniqueCities={uniqueCities}
          selectedMonth={selectedMonth}
          filteredCount={filteredByMonth.length}
        />

        {/* Entry Form (Add / Edit) */}
        <section className="no-print">
          <EntryForm
            onAdd={handleAdd}
            editEntry={editEntry}
            onUpdate={handleUpdate}
            onCancelEdit={handleCancelEdit}
          />
        </section>

        {/* Search + Filter + Export Buttons */}
        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
          monthOptions={monthOptions}
          onExportPDF={handleExportPDF}
          profile={profile}
          showToast={showToast}
          // onPrint={handlePrint}
        />

        {/* Entries Table */}
        <EntryTable
          entries={filteredByMonth}
          onEdit={handleEdit}
          onDelete={handleDelete}
          searchQuery={searchQuery}
        />

        {/* Footer */}
        <footer className="no-print text-center py-6 border-t border-slate-800/60">
          <p className="text-xs text-slate-600">
            Nawan-Lab Travel Tracker · Field Sales Distance Management · Data
            stored locally in your browser
          </p>
        </footer>
      </main>

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;
