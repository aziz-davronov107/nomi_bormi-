import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Course from "./pages/Course";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Navbar from "./components/Header";


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="min-h-screen transition-colors
                 bg-[var(--mui-palette-background-default)]
                 text-[var(--mui-palette-text-primary)]">


        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kurslar" element={<Course />} />
          <Route path="/biz-haqimizda" element={<About />} />
          <Route path="/boglanish" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
