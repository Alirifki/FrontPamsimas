import { useEffect, useState } from "react";
import api from "../services/api";

function Pembayaran() {
  const [form, setForm] = useState({
    tagihan_id: "",
    jumlah_bayar: ""
  });

  const [tagihan, setTagihan] = useState([]);

  useEffect(() => {
    api.get("/tagihan").then(res => {
      setTagihan(res.data);
    });
  }, []);

  const bayar = async () => {
    await api.post("/pembayaran", form);
    alert("Pembayaran berhasil");
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header bg-success text-white">
          Pembayaran
        </div>

        <div className="card-body">

          {/* DROPDOWN TAGIHAN */}
          <select
            className="form-select mb-3"
            onChange={e => setForm({...form, tagihan_id: e.target.value})}
          >
            <option value="">-- Pilih Tagihan --</option>
            {tagihan.map(t => (
              <option key={t.id} value={t.id}>
                {t.pelanggan?.nama} - Rp {t.total_bayar} ({t.status})
              </option>
            ))}
          </select>

          <input
            className="form-control mb-2"
            placeholder="Jumlah Bayar"
            onChange={e => setForm({...form, jumlah_bayar: e.target.value})}
          />

          <button className="btn btn-success" onClick={bayar}>
            Bayar
          </button>

        </div>
      </div>
    </div>
  );
}

export default Pembayaran;