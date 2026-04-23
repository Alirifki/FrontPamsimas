import { useEffect, useState } from "react";
import axios from "axios";

function MeterAir() {
    const [pelanggan, setPelanggan] = useState([]);
    const [meterList, setMeterList] = useState([]);
    const [form, setForm] = useState({
        pelanggan_id: "",
        meter_awal: 0,
        meter_akhir: 0
    });
    const [loading, setLoading] = useState(false);

    const bulanSekarang = new Date().getMonth() + 1;
    const tahunSekarang = new Date().getFullYear();

    // 🔹 Load data awal
    useEffect(() => {
        getPelanggan();
        getMeter();
    }, []);

    const getPelanggan = () => {
        axios.get("http://127.0.0.1:8000/api/pelanggan")
            .then(res => setPelanggan(res.data))
            .catch(err => console.log(err));
    };

    const getMeter = () => {
        axios.get("http://127.0.0.1:8000/api/meter")
            .then(res => setMeterList(res.data))
            .catch(err => console.log(err));
    };

    // 🔹 Cek apakah pelanggan sudah input bulan ini
    const isSudahInput = (pelangganId) => {
            return meterList.some(m =>
                m.pelanggan_id === pelangganId &&
                Number(m.bulan) === bulanSekarang &&
                Number(m.tahun) === tahunSekarang
            );
        };

    // 🔹 Ambil meter terakhir
    const getLastMeter = (pelanggan_id) => {
        const dataPelanggan = meterList
            .filter(m => m.pelanggan_id == pelanggan_id)
            .sort((a, b) => {
                if (a.tahun !== b.tahun) return b.tahun - a.tahun;
                return b.bulan - a.bulan;
            });

        if (dataPelanggan.length > 0) {
            setForm(prev => ({
                ...prev,
                meter_awal: dataPelanggan[0].meter_akhir
            }));
        } else {
            setForm(prev => ({
                ...prev,
                meter_awal: 0
            }));
        }
    };

    // 🔹 Handle input
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });

        if (name === "pelanggan_id") {
            getLastMeter(value);
        }
    };

    // 🔹 Perhitungan
    const pemakaian = form.meter_akhir - form.meter_awal;
    const biaya_air = pemakaian > 0 ? pemakaian * 2000 : 0;
    const listrik = 5000;
    const kebersihan = 5000;
    const total = biaya_air + listrik + kebersihan;

    // 🔹 Submit
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.pelanggan_id) {
            alert("❌ Pilih pelanggan dulu!");
            return;
        }

        if (isSudahInput(form.pelanggan_id)) {
            alert("❌ Pelanggan sudah input bulan ini!");
            return;
        }

        if (form.meter_akhir < form.meter_awal) {
            alert("❌ Meter akhir tidak boleh lebih kecil!");
            return;
        }

        setLoading(true);

        axios.post("http://127.0.0.1:8000/api/meter", form)
            .then(() => {
                alert("✅ Berhasil simpan");

                setForm({
                    pelanggan_id: "",
                    meter_awal: 0,
                    meter_akhir: 0
                });

                getMeter(); // refresh data
            })
            .catch(err => {
                alert(err.response?.data?.message || "Gagal simpan");
            })
            .finally(() => setLoading(false));
    };

    const handlePelangganChange = async (e) => {
        const id = e.target.value;

        setForm({
            ...form,
            pelanggan_id: id,
            meter_awal: 0,
            meter_akhir: 0
        });

        if (!id) return;

        try {
            const res = await axios.get(
            `http://127.0.0.1:8000/api/meter-last/${id}`
            );

            setForm(prev => ({
            ...prev,
            pelanggan_id: id,
            meter_awal: res.data.meter_awal
            }));

        } catch (err) {
            console.log(err);
        }
        };

    return (
        <div className="container mt-4">
            <div className="card shadow">
                <div className="card-header bg-primary text-white">
                    <h5>Input Meter Air</h5>
                </div>

                <div className="card-body">

                    {/* PERIODE */}
                    <div className="alert alert-info">
                        Periode:
                        <b>
                            {" "}
                            {new Date().toLocaleString("id-ID", {
                                month: "long",
                                year: "numeric"
                            })}
                        </b>
                    </div>

                    <form onSubmit={handleSubmit}>

                        {/* DROPDOWN PELANGGAN */}
                        <div className="mb-3">
                            <label>Pelanggan</label>
                            <select
                                name="pelanggan_id"
                                className="form-control"
                                value={form.pelanggan_id}
                                onChange={handleChange}
                            >
                                <select
                            className="form-control"
                            value={form.pelanggan_id}
                            onChange={handlePelangganChange}
                            ></select>
                            <option value="">-- Pilih Pelanggan --</option>
                                {pelanggan.map(p => (
                                <option
                                    key={p.id}
                                    value={p.id}
                                    disabled={isSudahInput(p.id)}
                                >
                                    {p.nama}
                                    {isSudahInput(p.id) ? " (sudah input bulan ini)" : ""}
                                </option>
                                ))}
                            </select>
                        </div>

                        {/* METER AWAL */}
                        <div className="mb-3">
                            <label>Meter Awal</label>
                            <input
                                type="number"
                                name="meter_awal"
                                className="form-control"
                                value={form.meter_awal}
                                readOnly
                            />
                        </div>

                        {/* METER AKHIR */}
                        <div className="mb-3">
                            <label>Meter Akhir</label>
                            <input
                                type="number"
                                name="meter_akhir"
                                className="form-control"
                                value={form.meter_akhir}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* PERHITUNGAN */}
                        <div className="card p-3 mb-3 bg-light">
                            <p>Pemakaian: <b>{pemakaian > 0 ? pemakaian : 0} m³</b></p>
                            <p>Biaya Air: Rp {biaya_air}</p>
                            <p>Listrik: Rp {listrik}</p>
                            <p>Kebersihan: Rp {kebersihan}</p>
                            <h5>Total: Rp {total}</h5>
                        </div>

                        {/* BUTTON */}
                        <button
                            type="submit"
                            className="btn btn-success w-100"
                            disabled={loading}
                        >
                            {loading ? "Menyimpan..." : "Simpan"}
                        </button>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default MeterAir;