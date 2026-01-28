export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
      <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-sm text-slate-500">Loading shipments...</p>
    </div>
  );
}

