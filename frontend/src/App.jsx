import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Calendar from "./pages/Calendar";
import Readings from "./pages/Readings";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-ivory">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/readings/:date" element={<Readings />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}