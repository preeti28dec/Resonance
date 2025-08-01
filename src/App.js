import { BrowserRouter, Routes, Route } from "react-router-dom";
import TechSpecs from "./components/techspecs/indext";
import Compare from "./components/Compare/index";
import Home from "./components/home/index";
import Footer from "./components/footer/index";
import Header from "./components/header/index";
export default function App() {
  return (
    <>
      <Header />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tech-specs" element={<TechSpecs />} />
          <Route path="/compare" element={<Compare />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  );
}
