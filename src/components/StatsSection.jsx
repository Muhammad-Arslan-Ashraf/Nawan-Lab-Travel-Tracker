import SummaryCard from './SummaryCard';

// ── Icons ────────────────────────────────────────────────────────────
const RouteIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
  </svg>
);
const CalIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);
const ListIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
  </svg>
);
const PinIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
  </svg>
);

const formatMonthLabel = (monthStr) => {
  if (!monthStr) return 'Monthly KM';
  const [year, month] = monthStr.split('-');
  const d = new Date(year, parseInt(month) - 1);
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

/**
 * StatsSection Component
 * Shows 4 summary stat cards in a grid.
 *
 * Props:
 * - totalKm         → all-time total
 * - monthlyKm       → filtered month total
 * - totalEntries    → total entries count
 * - uniqueCities    → unique city count
 * - selectedMonth   → 'YYYY-MM' or ''
 * - filteredCount   → number of entries in selected month
 */
const StatsSection = ({
  totalKm,
  monthlyKm,
  totalEntries,
  uniqueCities,
  selectedMonth,
  filteredCount,
}) => {
  return (
    <section className="no-print grid grid-cols-2 lg:grid-cols-4 gap-4">
      <SummaryCard
        label="Total Distance"
        value={`${totalKm.toFixed(1)} km`}
        sub="all-time distance logged"
        accent="sky"
        trend="All time"
        icon={<RouteIcon />}
      />
      <SummaryCard
        label={formatMonthLabel(selectedMonth)}
        value={`${monthlyKm.toFixed(1)} km`}
        sub={selectedMonth ? 'km this period' : 'select month to filter'}
        accent="emerald"
        trend={selectedMonth ? `${filteredCount} trips` : undefined}
        icon={<CalIcon />}
      />
      <SummaryCard
        label="Total Entries"
        value={totalEntries}
        sub="individual routes logged"
        accent="violet"
        icon={<ListIcon />}
      />
      <SummaryCard
        label="Unique Cities"
        value={uniqueCities}
        sub="cities visited"
        accent="amber"
        icon={<PinIcon />}
      />
    </section>
  );
};

export default StatsSection;
