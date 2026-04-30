import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Pelanggan from "./pages/pelanggan";
import Meter from "./pages/meter";
import Tagihan from "./pages/tagihan";
import Navbar from "./components/Navbar";
import Struk from "./pages/struk";
import DetailPelanggan from "./pages/detailpelanggan";
import Kas from "./pages/kas";
import Login from "./pages/login";
import PrivateRoute from "./components/PrivateRoute";


function Layout() {
    const location = useLocation();

    // ❌ jangan tampilkan navbar di login
    const hideNavbar = location.pathname === "/login";

    return (
        <>
            {!hideNavbar && <Navbar />}

            <Routes>
                {/* 🔓 PUBLIC */}
                <Route path="/login" element={<Login />} />

                {/* 🔐 PRIVATE */}
                <Route path="/" element={
                    <PrivateRoute>
                        <Pelanggan />
                    </PrivateRoute>
                } />

                <Route path="/meter" element={
                    <PrivateRoute>
                        <Meter />
                    </PrivateRoute>
                } />

                <Route path="/tagihan" element={
                    <PrivateRoute>
                        <Tagihan />
                    </PrivateRoute>
                } />

                <Route path="/kas" element={
                    <PrivateRoute>
                        <Kas />
                    </PrivateRoute>
                } />

                <Route path="/struk/:id" element={
                    <PrivateRoute>
                        <Struk />
                    </PrivateRoute>
                } />

                <Route path="/pelanggan/:id" element={
                    <PrivateRoute>
                        <DetailPelanggan />
                    </PrivateRoute>
                } />
            </Routes>
        </>
    );
}

// 🔥 APP UTAMA
function App() {
    return (
        <BrowserRouter>
            <Layout />
        </BrowserRouter>
    );
}

export default App;