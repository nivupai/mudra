import { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { startReveal } from "./reveal.js";
import Navbar from "./components/Navbar.jsx";
import Garland from "./components/Garland.jsx";
import Home from "./pages/Home.jsx";
import Learn from "./pages/Learn.jsx";
import Archive from "./pages/Archive.jsx";
import MudraDetail from "./pages/MudraDetail.jsx";
import Flashcards from "./pages/Flashcards.jsx";
import Quiz from "./pages/Quiz.jsx";
import Recognize from "./pages/Recognize.jsx";
import NatyaShastra from "./pages/NatyaShastra.jsx";
import NatyaContents from "./pages/NatyaContents.jsx";
import NatyaChapter from "./pages/NatyaChapter.jsx";

// The landing page, the study hub and the archive hang a jasmine garland
// across the top; the working pages keep the header close to the top instead.
const GARLAND = ["/", "/learn", "/archive"];

export default function App() {
  const { pathname } = useLocation();
  const garland = GARLAND.includes(pathname) || pathname.startsWith("/archive/s/");
  const home = pathname === "/";
  // slow fade-in of each section as it is scrolled to; set up before first paint
  useLayoutEffect(() => startReveal(), []);
  return (
    <div className={"app" + (garland ? " has-garland" : "") + (home ? " is-home" : "")}>
      {garland && <Garland wide={home} />}
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/archive/s/:section" element={<Archive />} />
          <Route path="/archive/:slug" element={<MudraDetail />} />
          <Route path="/flashcards" element={<Flashcards />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/recognize" element={<Recognize />} />
          <Route path="/natyashastra" element={<NatyaContents />} />
          <Route path="/natyashastra/search" element={<NatyaShastra />} />
          <Route path="/natyashastra/:chapter" element={<NatyaChapter />} />
        </Routes>
      </main>
    </div>
  );
}
