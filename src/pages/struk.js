import React, { useEffect, useRef, useState } from "react";
// import axios from "axios";
import { useParams } from "react-router-dom";
import api from "../services/api";

function Struk() {
  const { id } = useParams(); // ✅ FIX
  const [tagihan, setTagihan] = useState(null);
  const [loading, setLoading] = useState(true);
  const printRef = useRef();


  const formatTanggal = () => {
    const now = new Date();

    const tgl = now.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    const jam = now.toLocaleTimeString("id-ID");

        return `${tgl} ${jam}`;
    };

  useEffect(() => {
    if (!id) return; // 🚫 cegah undefined

    api.get(`/tagihan/${id}`)
      .then(res => {
        console.log("DATA:", res.data); // 🔍 debug
        setTagihan(res.data);
      })
      .catch(err => {
        console.log("ERROR:", err);
      })
      .finally(() => {
        setLoading(false); // ✅ stop loading
        setTimeout(() => window.print(), 500);
      });

  }, [id]);

  const namaBulan = (bulan) => {
    const list = [
      "Januari","Februari","Maret","April","Mei","Juni",
      "Juli","Agustus","September","Oktober","November","Desember"
    ];
    return list[bulan - 1];
  };

  if (loading) return <p className="text-center mt-5">Loading...</p>;
  if (!tagihan) return <p className="text-center mt-5">Data tidak ditemukan</p>;

  return (
    <div className="container mt-3" ref={printRef}>
      <div className="card p-3" style={{ maxWidth: "300px", margin: "auto" }}>
        
        <h5 className="text-center">PAM DESA</h5>
        <p className="text-center mb-1">Struk Pembayaran</p>

        <p className="text-center small">
        {formatTanggal()}
        </p>

        <hr />

        <p><strong>Nama:</strong> {tagihan.pelanggan?.nama}</p>

       <p>
        <strong>Periode:</strong>{" "}
        {tagihan?.meter?.bulan && tagihan?.meter?.tahun
            ? `${namaBulan(parseInt(tagihan.meter.bulan))} ${tagihan.meter.tahun}`
            : "-"}
        </p>

        <hr />

        <p>Meter Awal : {tagihan.meter?.meter_awal}</p>
        <p>Meter Akhir: {tagihan.meter?.meter_akhir}</p>
        <p>Pemakaian : {tagihan.total_pemakaian} m³</p>

        <hr />

        <p>Air         : Rp {tagihan.tarif}</p>
        <p>Listrik    : Rp {tagihan.biaya_listrik}</p>
        <p>Kebersihan : Rp {tagihan.biaya_kebersihan}</p>

        <hr />

        <h5>Total: Rp {tagihan.total_bayar}</h5>

        <p className="text-center mt-3">Terima Kasih</p>

      </div>
    </div>
  );
}

export default Struk;