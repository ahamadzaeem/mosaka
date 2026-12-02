export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-[#0a0a09] text-stone-200 pt-28 pb-24 px-6 sm:px-10 lg:px-14 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 animate-pulse">
        <div className="lg:col-span-7 aspect-[4/3] rounded bg-[#141312] border border-white/10" />
        <div className="lg:col-span-5 space-y-5 pt-4">
          <div className="h-3 w-28 bg-white/10 rounded" />
          <div className="h-10 w-3/4 bg-white/10 rounded" />
          <div className="h-6 w-32 bg-white/10 rounded" />
          <div className="h-24 w-full bg-white/5 rounded" />
          <div className="h-12 w-full bg-white/10 rounded" />
        </div>
      </div>
    </div>
  );
}

