const colorMap = {
  Green:  "bg-green-100 text-green-800 border-green-300",
  Purple: "bg-purple-100 text-purple-800 border-purple-300",
  Red:    "bg-red-100 text-red-800 border-red-300",
  White:  "bg-gray-50 text-gray-800 border-gray-300",
  Rose:   "bg-pink-100 text-pink-800 border-pink-300",
  Black:  "bg-gray-800 text-white border-gray-900",
};

export default function ColorBadge({ color }) {
  return (
    <span className={`px-3 py-1 rounded-full border text-sm font-medium ${colorMap[color] || "bg-gray-100 text-gray-700"}`}>
      ● {color}
    </span>
  );
}