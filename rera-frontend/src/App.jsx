import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CourseDetails from "./pages/CourseDetails";
import LoginRegister from "./pages/LoginRegister";
import Payment from "./pages/Payment";
import StudentDashboard from "./pages/StudentDashboard";
import WeekContent from "./pages/WeekContent";
import Assessment from "./pages/Assessment";
import Progress from "./pages/Progress";
import Certificate from "./pages/Certificate";
import AdminPanel from "./pages/AdminPanel";
import { translations } from "./data/translations";

function App() {
  const [language, setLanguage] = useState("en");
  const t = translations[language];

  return (
    <>
      <Navbar language={language} setLanguage={setLanguage} t={t} />

      <Routes>
        <Route path="/" element={<Home t={t} />} />
        <Route path="/course" element={<CourseDetails t={t} />} />
        <Route path="/login" element={<LoginRegister t={t} />} />
        <Route path="/payment" element={<Payment t={t} />} />
        <Route path="/dashboard" element={<StudentDashboard t={t} />} />
        <Route path="/content" element={<WeekContent t={t} />} />
        <Route path="/assessment" element={<Assessment t={t} />} />
        <Route path="/progress" element={<Progress t={t} />} />
        <Route path="/certificate" element={<Certificate t={t} />} />
        <Route path="/admin" element={<AdminPanel t={t} />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
