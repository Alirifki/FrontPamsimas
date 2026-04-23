import { useEffect, useState } from "react";
import api from "../services/api";

function Pelanggan() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    nama: "",
    alamat: "",
    no_hp: ""
  });

  const getData = async () => {
    const res = await api.get("/pelanggan");
    setData(res.data);
  };

  useEffect(() => {
    getData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/pelanggan", form);
    setForm({ nama: "", alamat: "", no_hp: "" });
    getData();
  };

  const handleDelete = async (id) => {
    await api.delete(`/pelanggan/${id}`);
    getData();
  };

  return (
    <div className="container mt-4">

      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          Tambah Pelanggan
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-4">
              <input className="form-control"
                placeholder="Nama"
                value={form.nama}
                onChange={e => setForm({...form, nama: e.target.value})} />
            </div>

            <div className="col-md-4">
              <input className="form-control"
                placeholder="Alamat"
                value={form.alamat}
                onChange={e => setForm({...form, alamat: e.target.value})} />
            </div>

            <div className="col-md-4">
              <input className="form-control"
                placeholder="No HP"
                value={form.no_hp}
                onChange={e => setForm({...form, no_hp: e.target.value})} />
            </div>

            <div className="col-12">
              <button className="btn btn-success">
                Simpan
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="card mt-4 shadow">
        <div className="card-header">
          Data Pelanggan
        </div>

        <div className="card-body">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Nama</th>
                <th>Alamat</th>
                <th>No HP</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {data.map(item => (
                <tr key={item.id}>
                  <td>{item.nama}</td>
                  <td>{item.alamat}</td>
                  <td>{item.no_hp}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(item.id)}
                    >
                      Hapus
                    </button> &ensp;
                    <button
                        className="btn btn-info btn-sm"
                        onClick={() => window.location.href = `/pelanggan/${item.id}`}
                    >
                        Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}

export default Pelanggan;