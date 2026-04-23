import { useEffect, useState } from "react";
import axios from "axios";

function Tagihan() {
    const [data, setData] = useState([]);
    const [filter, setFilter] = useState("semua");

    // 🔹 Ambil data
    const getData = () => {
        axios.get("http://127.0.0.1:8000/api/tagihan")
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    };

    useEffect(() => {
        getData();
    }, []);

    // 🔥 BAYAR (FINAL)
    const handleBayar = async (id) => {
        if (!window.confirm("Yakin ingin bayar?")) return;

        try {
            await axios.put(`http://127.0.0.1:8000/api/tagihan/${id}`, {
                status: "lunas"
            });

            alert("Pembayaran berhasil");

            // 🧾 buka struk
            window.open(`/struk/${id}`, "_blank");

            // 🔄 refresh data
            getData();

        } catch (err) {
            console.log(err);
            alert(err.response?.data?.message || "Gagal bayar");
        }
    };

    // 🔹 FILTER + SORT (belum bayar di atas)
    const filteredData = [...data]
        .sort((a, b) => {
            if (a.status === "belum_bayar" && b.status !== "belum_bayar") return -1;
            if (a.status !== "belum_bayar" && b.status === "belum_bayar") return 1;
            return 0;
        })
        .filter(item => {
            if (filter === "belum") return item.status === "belum_bayar";
            if (filter === "lunas") return item.status === "lunas";
            return true;
        });

    return (
        <div className="container mt-4">
            <div className="card shadow">
                <div className="card-header bg-dark text-white">
                    <h5>Data Tagihan</h5>
                </div>

                <div className="card-body">

                    {/* 🔽 FILTER */}
                    <div className="mb-3">
                        <select
                            className="form-control w-25"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="semua">Semua</option>
                            <option value="belum">Belum Bayar</option>
                            <option value="lunas">Lunas</option>
                        </select>
                    </div>

                    {/* 📊 TABLE */}
                    <table className="table table-bordered table-striped">
                        <thead className="table-dark">
                            <tr>
                                <th>No</th>
                                <th>Pelanggan</th>
                                <th>Periode</th>
                                <th>Pemakaian</th>
                                <th>Biaya Air</th>
                                <th>Listrik</th>
                                <th>Kebersihan</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((item, index) => (
                                <tr key={item.id}>
                                    <td>{index + 1}</td>
                                    <td>{item.pelanggan?.nama}</td>

                                    {/* ✅ PERIODE FIX */}
                                    <td>
                                        {item.meter_air
                                            ? `${item.meter_air.bulan}/${item.meter_air.tahun}`
                                            : "-"}
                                    </td>

                                    <td>{item.total_pemakaian}</td>

                                    {/* ✅ FIX BIAYA AIR */}
                                    <td>Rp {parseInt(item.tarif).toLocaleString()}</td>

                                    <td>Rp {parseInt(item.biaya_listrik).toLocaleString()}</td>
                                    <td>Rp {parseInt(item.biaya_kebersihan).toLocaleString()}</td>

                                    <td>
                                        <b>Rp {parseInt(item.total_bayar).toLocaleString()}</b>
                                    </td>

                                    {/* STATUS */}
                                    <td>
                                        {item.status === "belum_bayar" ? (
                                            <span className="badge bg-danger">Belum Bayar</span>
                                        ) : (
                                            <span className="badge bg-success">Lunas</span>
                                        )}
                                    </td>

                                    {/* AKSI */}
                                    <td>
                                        {item.status === "belum_bayar" ? (
                                            <button
                                                className="btn btn-success btn-sm"
                                                onClick={() => handleBayar(item.id)}
                                            >
                                                Bayar
                                            </button>
                                        ) : (
                                            <span className="text-muted">-</span>
                                        )}
                                    </td>
                                </tr>
                            ))}

                            {filteredData.length === 0 && (
                                <tr>
                                    <td colSpan="10" className="text-center">
                                        Tidak ada data
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                </div>
            </div>
        </div>
    );
}

export default Tagihan;