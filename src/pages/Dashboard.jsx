 
import { useEffect, useState } from "react";
import { fetchShipments } from "../services/shipmentApi";

export default function Dashboard() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadShipments() {
      try {
        const data = await fetchShipments();
        setShipments(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    loadShipments();
  }, []);

  if (loading) return <p className="p-8">Loading shipments...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Shipment Dashboard</h1>

      <pre className="mt-4 bg-gray-100 p-4 rounded">
        {JSON.stringify(shipments, null, 2)}
      </pre>
    </div>
  );
}
