import { useEffect, useState } from "react";
import { getCalendar } from "../api/liturgy";
import ColorBadge from "../components/ColorBadge";
import { useNavigate } from "react-router-dom";

const colorDot = {
  Green: "bg-green-400", Purple: "bg-purple-400", Red: "bg-red-400",
  White: "bg-gray-200", Rose: "bg-pink-300", Black: "bg-gray-800",
};

export default function Calendar() {
  const [days, setDays] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split("T")[0];
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split("T")[0];
    getCalendar(start, end).then(setDays);
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-serif text-gray-800 mb-6 text-center">Liturgical Calendar</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {days.map(day => (
          <button
            key={day.date}
            onClick={() => navigate(`/readings/${day.date}`)}
            className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-4 hover:border-gold-500 hover:shadow transition text-left"
          >
            <div className={`w-3 h-3 rounded-full flex-shrink-0 ${colorDot[day.liturgical_color] || "bg-gray-300"}`} />
            <div>
              <p className="text-sm font-sans text-gray-500">{day.date}</p>
              <p className="font-serif text-gray-800">{day.feast || day.liturgical_season}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}