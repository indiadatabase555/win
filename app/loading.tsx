// app/loading.tsx — Global loading UI (shown during page transitions)
export default function GlobalLoading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-50">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-brand-100" />
          <div className="absolute inset-0 rounded-full border-4 border-brand-600 border-t-transparent animate-spin" />
          <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
            <span className="text-brand-600 font-display font-bold text-sm">D</span>
          </div>
        </div>
        <p className="text-sm text-gray-500 font-medium animate-pulse">Loading…</p>
      </div>
    </div>
  );
}
