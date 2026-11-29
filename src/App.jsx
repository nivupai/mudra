import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Archive from "./pages/Archive.jsx";
import MudraDetail from "./pages/MudraDetail.jsx";
import Flashcards from "./pages/Flashcards.jsx";
import Quiz from "./pages/Quiz.jsx";
import Recognize from "./pages/Recognize.jsx";
import NatyaShastra from "./pages/NatyaShastra.jsx";
import Abhinaya from "./pages/Abhinaya.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/archive/:slug" element={<MudraDetail />} />
          <Route path="/abhinaya" element={<Abhinaya />} />
          <Route path="/flashcards" element={<Flashcards />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/recognize" element={<Recognize />} />
          <Route path="/natyashastra" element={<NatyaShastra />} />
        </Routes>
      </main>
    </>
  );
}
