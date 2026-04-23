import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Kas() {
    const [data, setData] = useState([]);

    const [bulan, setBulan] = useState(new Date().getMonth() + 1);
    const [tahun, setTahun] = useState(new Date().getFullYear());

    const [form, setForm] = useState({
        keterangan: "",
        nominal: "",
        jenis: "pemasukan"
    });

    const [loading, setLoading] = useState(false);

    // 🔹 Ambil data
    const getKas = () => {
        axios.get("http://127.0.0.1:8000/api/kas")
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    };

    useEffect(() => {
        getKas();
    }, []);

    // 🔹 FILTER DATA
    const filteredData = data.filter(item => {
        if (!item.tanggal) return false;

        const tgl = new Date(item.tanggal);

        return (
            tgl.getMonth() + 1 === Number(bulan) &&
            tgl.getFullYear() === Number(tahun)
        );
    });

    // 🔹 HITUNG SALDO
    const totalKas = filteredData.reduce((acc, item) => {
        const nominal = Number(item.nominal ?? 0);

        if (item.jenis === "pemasukan") {
            return acc + nominal;
        } else {
            return acc - nominal;
        }
    }, 0);

    // 🔹 SUBMIT
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.keterangan || !form.nominal) {
            alert("Isi semua field!");
            return;
        }

        setLoading(true);

        try {
            await axios.post("http://127.0.0.1:8000/api/kas", {
                ...form,
                nominal: Number(form.nominal),
                tanggal: new Date().toISOString().slice(0, 10)
            });

            setForm({
                keterangan: "",
                nominal: "",
                jenis: "pemasukan"
            });

            getKas();
            alert("Berhasil disimpan");

        } catch (err) {
            alert("Gagal");
        }

        setLoading(false);
    };

    // 🔥 EXPORT PDF
    const handleExportPDF = () => {
        const doc = new jsPDF();

        const namaBulan = [
            "Januari","Februari","Maret","April","Mei","Juni",
            "Juli","Agustus","September","Oktober","November","Desember"
        ];

        doc.text("LAPORAN KAS", 14, 15);
        doc.text(`Periode: ${namaBulan[bulan-1]} ${tahun}`, 14, 25);

        const tableData = filteredData.map((item, index) => [
            index + 1,
            new Date(item.tanggal).toLocaleDateString("id-ID"),
            item.jenis === "pemasukan" ? "Masuk" : "Keluar",
            item.keterangan || "-",
            `${item.jenis === "pengeluaran" ? "- " : "+ "}Rp ${Number(item.nominal).toLocaleString("id-ID")}`
        ]);

        autoTable(doc, {
            startY: 30,
            head: [["No", "Tanggal", "Jenis", "Keterangan", "Nominal"]],
            body: tableData
        });

        doc.text(
            `Total Saldo: Rp ${totalKas.toLocaleString("id-ID")}`,
            14,
            doc.lastAutoTable.finalY + 10
        );

        doc.save(`kas-${bulan}-${tahun}.pdf`);
    };

    return (
        <div className="container mt-4">

            {/* 💰 SALDO */}
            <div className="card mb-3 shadow text-center">
                <div className="card-body">
                    <h5>Saldo Kas</h5>
                    <h3 className={totalKas >= 0 ? "text-success" : "text-danger"}>
                        Rp {totalKas.toLocaleString("id-ID")}
                    </h3>
                </div>
            </div>

            {/* 🔍 FILTER */}
            <div className="row mb-3">
                <div className="col-md-3">
                    <select
                        className="form-control"
                        value={bulan}
                        onChange={(e) => setBulan(e.target.value)}
                    >
                        {[
                            "Januari","Februari","Maret","April","Mei","Juni",
                            "Juli","Agustus","September","Oktober","November","Desember"
                        ].map((b, i) => (
                            <option key={i+1} value={i+1}>{b}</option>
                        ))}
                    </select>
                </div>

                <div className="col-md-3">
                    <input
                        type="number"
                        className="form-control"
                        value={tahun}
                        onChange={(e) => setTahun(e.target.value)}
                    />
                </div>

                <div className="col-md-3">
                    <button
                        className="btn btn-danger w-100"
                        onClick={handleExportPDF}
                    >
                        Export PDF
                    </button>
                </div>
            </div>

            <div className="row">

                {/* FORM */}
                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            Input Kas
                        </div>
                        <div className="card-body">

                            <form onSubmit={handleSubmit}>

                                <div className="mb-2">
                                    <select
                                        className="form-control"
                                        value={form.jenis}
                                        onChange={(e) =>
                                            setForm({ ...form, jenis: e.target.value })
                                        }
                                    >
                                        <option value="pemasukan">Pemasukan</option>
                                        <option value="pengeluaran">Pengeluaran</option>
                                    </select>
                                </div>

                                <div className="mb-2">
                                    <input
                                        type="text"
                                        placeholder="Keterangan"
                                        className="form-control"
                                        value={form.keterangan}
                                        onChange={(e) =>
                                            setForm({ ...form, keterangan: e.target.value })
                                        }
                                    />
                                </div>

                                <div className="mb-2">
                                    <input
                                        type="number"
                                        placeholder="Nominal"
                                        className="form-control"
                                        value={form.nominal}
                                        onChange={(e) =>
                                            setForm({ ...form, nominal: e.target.value })
                                        }
                                    />
                                </div>

                                <button className="btn btn-success w-100">
                                    {loading ? "Menyimpan..." : "Simpan"}
                                </button>

                            </form>

                        </div>
                    </div>
                </div>

                {/* TABLE */}
                <div className="col-md-8">
                    <div className="card shadow">
                        <div className="card-header bg-dark text-white">
                            Data Kas
                        </div>

                        <div className="card-body">
                            <table className="table table-bordered">
                                <thead className="table-dark">
                                    <tr>
                                        <th>No</th>
                                        <th>Tanggal</th>
                                        <th>Jenis</th>
                                        <th>Keterangan</th>
                                        <th>Nominal</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredData.map((item, index) => (
                                        <tr key={item.id}>
                                            <td>{index + 1}</td>
                                            <td>{new Date(item.tanggal).toLocaleDateString("id-ID")}</td>

                                            <td>
                                                {item.jenis === "pemasukan" ? (
                                                    <span className="badge bg-success">Masuk</span>
                                                ) : (
                                                    <span className="badge bg-danger">Keluar</span>
                                                )}
                                            </td>

                                            <td>{item.keterangan}</td>

                                            <td className={item.jenis === "pemasukan" ? "text-success" : "text-danger"}>
                                                {item.jenis === "pengeluaran" ? "- " : "+ "}
                                                Rp {Number(item.nominal ?? 0).toLocaleString("id-ID")}
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredData.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="text-center">
                                                Tidak ada data
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Kas;