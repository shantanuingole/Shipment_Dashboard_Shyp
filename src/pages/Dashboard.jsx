
import { useEffect, useState } from "react";
import { fetchShipments } from "../services/shipmentApi";
import Header from "../components/Header";
import FilterBar from "../components/FilterBar";
import ShipmentCard from "../components/ShipmentCard";
import Loader from "../components/Loader";

export default function Dashboard() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("asc");

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchShipments();
        setShipments(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = filter === "All"
    ? shipments
    : shipments.filter(s => s.status === filter);

  const sorted = [...filtered].sort((a, b) => {
    const d1 = new Date(a.estimatedDelivery);
    const d2 = new Date(b.estimatedDelivery);
    return sort === "asc" ? d1 - d2 : d2 - d1;
  });

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-3">
        <p className="text-red-500 font-semibold">⚠️ {error}</p>
        <button
          onClick={() => window.location.reload()}
          className="text-sm text-orange-500 underline"
        >
          Retry
        </button>
      </div>
    );
  }

  const hasResults = sorted.length > 0;

  return (
    <div className="min-h-screen bg-slate-100 p-4 sm:p-6">
      <Header />

      <FilterBar
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
      />

      <p className="text-sm text-slate-500 mb-4">
        Showing {sorted.length} shipments
      </p>

      {hasResults ? (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((shipment) => (
            <ShipmentCard key={shipment.id} shipment={shipment} />
          ))}
        </div>
      ) : (
        <div className="text-center text-slate-500 mt-10">
          No shipments found for selected filter.
        </div>
      )}
    </div>
  );
}
