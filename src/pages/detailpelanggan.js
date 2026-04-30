import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
// import axios from "axios";
import api from "../services/api";

function DetailPelanggan() {
    const { id } = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        api.get(`/pelanggan/${id}/detail`)
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    }, [id]);

    if (!data) return <div className="container mt-4">Loading...</div>;

    return (
        <div className="container mt-4">

            {/* INFO PELANGGAN */}
            <div className="card mb-3 shadow">
                <div className="card-header bg-dark text-white">
                    <h5>Detail Pelanggan</h5>
                </div>
                <div className="card-body">
                    <p><b>Nama:</b> {data.nama}</p>
                    <p><b>Alamat:</b> {data.alamat}</p>
                    <p><b>No HP:</b> {data.no_hp}</p>
                </div>
            </div>

            {/* RIWAYAT METER */}
            <div className="card mb-3 shadow">
                <div className="card-header bg-primary text-white">
                    <h6>Riwayat Pemakaian Air</h6>
                </div>
                <div className="card-body">
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Bulan</th>
                                <th>Tahun</th>
                                <th>Awal</th>
                                <th>Akhir</th>
                                <th>Pemakaian</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.meter_air.map((m, i) => (
                                <tr key={i}>
                                    <td>{m.bulan}</td>
                                    <td>{m.tahun}</td>
                                    <td>{m.meter_awal}</td>
                                    <td>{m.meter_akhir}</td>
                                    <td>{m.meter_akhir - m.meter_awal}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* RIWAYAT TAGIHAN */}
            <div className="card shadow">
                <div className="card-header bg-success text-white">
                    <h6>Riwayat Tagihan</h6>
                </div>
                <div className="card-body">
                    <table className="table table-striped">
                        <thead>
                            <tr>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Tanggal</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.tagihan.map((t, i) => (
                                <tr key={i}>
                                    <td>Rp {t.total_bayar}</td>
                                    <td>
                                        {t.status === "lunas"
                                            ? <span className="badge bg-success">Lunas</span>
                                            : <span className="badge bg-danger">Belum</span>
                                        }
                                    </td>
                                    <td>{t.created_at}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

export default DetailPelanggan;