 
import { useState } from "react";

const statusColors = {
  Delivered: "text-green-600",
  "In Transit": "text-orange-500",
  Pending: "text-red-500",
  Cancelled: "text-gray-400",
};

export default function ShipmentCard({ shipment }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-4 
                transition transform hover:-translate-y-1 hover:shadow-lg">

      {/* Status */}
      <div className="flex justify-between items-center">
        <span className={`font-semibold ${statusColors[shipment.status]}`}>
          ● {shipment.status}
        </span>
        <button
          onClick={() => setOpen(!open)}
          className="text-sm text-orange-500 hover:underline"
        >
          View Details
        </button>
      </div>

      {/* Tracking */}
      <h2 className="font-mono text-lg font-bold">
        {shipment.trackingNumber}
      </h2>

      {/* Info */}
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="bg-slate-50 p-3 rounded-lg">
          <p className="text-slate-500">Est. Delivery</p>
          <p className="font-medium">{shipment.estimatedDelivery}</p>
        </div>
        <div className="bg-slate-50 p-3 rounded-lg">
          <p className="text-slate-500">Last Location</p>
          <p className="font-medium">{shipment.lastLocation}</p>
        </div>
      </div>

      {/* Expand */}
      {open && (
        <div className="text-sm border-t pt-3">
          <p><b>Sender:</b> {shipment.sender}</p>
          <p><b>Receiver:</b> {shipment.receiver}</p>
        </div>
      )}
    </div>
  );
}
