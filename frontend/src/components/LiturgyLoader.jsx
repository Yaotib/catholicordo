export default function LiturgyLoader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">

      {/* Cross skeleton */}
      <div className="relative flex items-center justify-center" style={{ width: 80, height: 100 }}>
        {/* Vertical bar */}
        <div
          className="absolute rounded-full"
          style={{
            width: 14,
            height: 100,
            background: 'linear-gradient(180deg, #FFD54F 0%, #F9A825 60%, #FAF7F0 100%)',
            animation: 'shimmer-v 1.8s ease-in-out infinite',
            opacity: 0.7,
          }}
        />
        {/* Horizontal bar */}
        <div
          className="absolute rounded-full"
          style={{
            width: 80,
            height: 14,
            top: 22,
            background: 'linear-gradient(90deg, #FAF7F0 0%, #F9A825 40%, #FFD54F 60%, #FAF7F0 100%)',
            animation: 'shimmer-h 1.8s ease-in-out infinite',
            opacity: 0.7,
          }}
        />
      </div>

      {/* Skeleton cards below the cross */}
      <div className="w-full max-w-2xl px-4 space-y-4">
        {/* Title skeleton */}
        <div className="flex flex-col items-center gap-2 mb-6">
          <div className="h-3 w-32 rounded-full bg-gold-300 opacity-40" style={{ animation: 'pulse-fade 1.8s ease-in-out infinite' }} />
          <div className="h-7 w-64 rounded-full bg-gray-200 opacity-50" style={{ animation: 'pulse-fade 1.8s ease-in-out infinite 0.1s' }} />
          <div className="h-5 w-40 rounded-full bg-gray-200 opacity-40" style={{ animation: 'pulse-fade 1.8s ease-in-out infinite 0.2s' }} />
        </div>

        {/* Summary card skeleton */}
        <div className="rounded-xl border border-gold-300 p-6 space-y-3" style={{ background: '#F3EDD8', opacity: 0.6 }}>
          <div className="h-3 w-24 rounded-full bg-gold-300 opacity-50" style={{ animation: 'pulse-fade 1.8s ease-in-out infinite 0.1s' }} />
          <div className="h-4 w-full rounded-full bg-gray-300 opacity-40" style={{ animation: 'pulse-fade 1.8s ease-in-out infinite 0.2s' }} />
          <div className="h-4 w-5/6 rounded-full bg-gray-300 opacity-40" style={{ animation: 'pulse-fade 1.8s ease-in-out infinite 0.3s' }} />
          <div className="h-4 w-4/6 rounded-full bg-gray-300 opacity-40" style={{ animation: 'pulse-fade 1.8s ease-in-out infinite 0.4s' }} />
        </div>

        {/* Reading card skeletons */}
        {[0.2, 0.35, 0.5].map((delay, i) => (
          <div key={i} className="rounded-lg border border-gray-200 p-5 space-y-2 bg-white" style={{ opacity: 0.5 }}>
            <div className="h-3 w-20 rounded-full bg-gold-300 opacity-50" style={{ animation: `pulse-fade 1.8s ease-in-out infinite ${delay}s` }} />
            <div className="h-5 w-48 rounded-full bg-gray-200 opacity-60" style={{ animation: `pulse-fade 1.8s ease-in-out infinite ${delay + 0.1}s` }} />
          </div>
        ))}
      </div>

      <p className="font-serif text-gold-500 text-sm tracking-widest uppercase opacity-70"
        style={{ animation: 'pulse-fade 1.8s ease-in-out infinite' }}>
        Preparing today's liturgy…
      </p>

      <style>{`
        @keyframes shimmer-v {
          0%, 100% { opacity: 0.4; transform: scaleY(0.97); }
          50% { opacity: 0.9; transform: scaleY(1); }
        }
        @keyframes shimmer-h {
          0%, 100% { opacity: 0.4; transform: scaleX(0.97); }
          50% { opacity: 0.9; transform: scaleX(1); }
        }
        @keyframes pulse-fade {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}