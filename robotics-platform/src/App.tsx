
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Fleet from "./pages/Fleet";
import Console from "./pages/Console";
import Systems from "./pages/Systems";
import Deploy from "./pages/Deploy";

function App() {
  return (
    <BrowserRouter>
      <div>
        <ScrollToTop />

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/console" element={<Console />} />
          <Route path="/systems" element={<Systems />} />
          <Route path="/deploy" element={<Deploy />} />
        </Routes>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;

