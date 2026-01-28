 
import { Truck } from "lucide-react";

export default function Header() {
  return (
    <div className="flex items-center justify-between mb-8">
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="bg-orange-500 p-2 rounded-xl text-white">
          <Truck size={24} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Shipment Dashboard
          </h1>
          <p className="text-sm text-slate-500">
            Track and manage all your deliveries
          </p>
        </div>
      </div>
    </div>
  );
}
