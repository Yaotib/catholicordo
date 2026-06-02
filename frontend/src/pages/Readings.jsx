import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getReadings } from "../api/liturgy";
import ColorBadge from "../components/ColorBadge";

export default function Readings() {
  const { date } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    getReadings(date).then(setData);
  }, [date]);

  if (!data) return <p className="text-center py-20 text-gray-400 font-serif">Loading readings…</p>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <p className="text-sm uppercase tracking-widest text-gold-500 font-sans">{data.date}</p>
        <h1 className="text-2xl font-serif text-gray-800 mt-1">{data.feast || data.liturgical_season}</h1>
        <div className="mt-2 flex justify-center"><ColorBadge color={data.liturgical_color} /></div>
      </div>

      <div className="space-y-5">
        {[
          { label: "First Reading", value: data.first_reading },
          { label: "Psalm", value: data.psalm },
          { label: "Gospel", value: data.gospel },
        ].map(({ label, value }) => value && (
          <div key={label} className="bg-ivory border border-gold-100 rounded-xl p-6 shadow-sm">
            <p className="text-xs uppercase tracking-widest text-gold-500 mb-2 font-sans">{label}</p>
            <p className="font-serif text-gray-800 text-lg leading-relaxed">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}