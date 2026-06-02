import { useEffect, useState } from "react";
import { getToday } from "../api/liturgy";
import ColorBadge from "../components/ColorBadge";
import LiturgyLoader from "../components/LiturgyLoader";

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getToday()
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => {
        setError("Could not load today's liturgy. Please check your connection.");
        setLoading(false);
      });
  }, []);

  if (loading) return <LiturgyLoader />;

  if (error) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <span className="text-4xl">✝</span>
      <p className="font-serif text-gray-500 text-center max-w-sm">{error}</p>
    </div>
  );

  if (!data || !data.raw) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <span className="text-4xl">✝</span>
      <p className="font-serif text-gray-500 text-center">
        No liturgical data found for today.
      </p>
    </div>
  );

  const { raw, formatted } = data;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 page-enter">

      {/* ── Date & Season Header ── */}
      <div className="text-center mb-10">
        <p className="section-label mb-2">
          {new Date(raw.date).toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <h1 className="text-4xl font-serif text-gray-800 mb-1">
          {raw.feast || raw.liturgical_season}
        </h1>

        {raw.feast && (
          <p className="font-serif text-gray-500 mt-1 text-lg">
            {raw.liturgical_season}
            {raw.liturgical_week ? ` — Week ${raw.liturgical_week}` : ""}
          </p>
        )}

        <div className="mt-4 flex justify-center">
          <ColorBadge color={raw.liturgical_color} />
        </div>

        {/* Gold divider */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-yellow-300 opacity-60" />
          <span className="text-yellow-500 text-xs">✝</span>
          <div className="h-px w-16 bg-yellow-300 opacity-60" />
        </div>
      </div>

      {/* ── Groq Formatted Summary ── */}
      {formatted && (
        <div className="card-parchment mb-8">
          <p className="section-label mb-3">Today's Summary</p>
          <p className="font-serif text-gray-700 leading-relaxed whitespace-pre-line text-lg">
            {formatted}
          </p>
        </div>
      )}

      {/* ── Readings ── */}
      <div className="space-y-4">
        {[
          { label: "First Reading", value: raw.first_reading },
          { label: "Psalm",         value: raw.psalm },
          { label: "Gospel",        value: raw.gospel },
        ]
          .filter(({ value }) => value)
          .map(({ label, value }) => (
            <div
              key={label}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:border-yellow-300 hover:shadow transition-all duration-200"
            >
              <p className="section-label mb-2">{label}</p>
              <p className="font-serif text-gray-800 text-xl">{value}</p>
            </div>
          ))}
      </div>

      {/* ── Footer cross ── */}
      <div className="mt-12 flex flex-col items-center gap-2 opacity-30">
        <div className="h-px w-24 bg-yellow-500" />
        <span className="text-yellow-600 text-lg">✝</span>
        <div className="h-px w-24 bg-yellow-500" />
      </div>

    </div>
  );
}