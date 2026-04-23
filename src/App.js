import { BrowserRouter, Routes, Route } from "react-router-dom";
import Pelanggan from "./pages/pelanggan";
import Meter from "./pages/meter";
import Tagihan from "./pages/tagihan";
import Navbar from "./components/Navbar";
import Struk from "./pages/struk";
import DetailPelanggan from "./pages/detailpelanggan";
import Kas from "./pages/kas";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Pelanggan />} />
        <Route path="/meter" element={<Meter />} />
        <Route path="/tagihan" element={<Tagihan />} />
        <Route path="/struk/:id" element={<Struk />} />
        <Route path="/pelanggan/:id" element={<DetailPelanggan />} />
        <Route path="/kas" element={<Kas />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;