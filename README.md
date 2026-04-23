# 💧 PAMSIMAS Frontend (React)

Aplikasi frontend untuk sistem **PAMSIMAS (Pengelolaan Air Minum dan Sanitasi Masyarakat)** berbasis web menggunakan **React.js** dan **Bootstrap**.

Frontend ini terhubung dengan backend API (Laravel) untuk mengelola:

* Data pelanggan
* Input meter air
* Tagihan
* Pembayaran
* Kas (pemasukan & pengeluaran)
* Cetak struk & laporan PDF

---

## 🚀 Fitur Utama

### 👥 Pelanggan

* Dropdown pilih pelanggan (user-friendly)
* Data pelanggan terintegrasi dengan API

### 💧 Input Meter Air

* Input meter otomatis periode bulan berjalan
* Meter awal otomatis dari bulan sebelumnya
* Tidak bisa input ganda di bulan yang sama

### 📄 Tagihan

* Perhitungan otomatis:

  * Pemakaian air
  * Biaya air
  * Biaya listrik
  * Biaya kebersihan
* Status: `Belum Bayar` / `Lunas`
* Filter berdasarkan status
* Prioritas tampil: belum bayar

### 💳 Pembayaran

* Tombol bayar langsung update status
* Otomatis:

  * Cetak struk
  * Masuk ke kas (pemasukan)

### 🧾 Struk Pembayaran

* Auto print setelah pembayaran
* Menampilkan:

  * Nama pelanggan
  * Periode (bulan & tahun)
  * Meter awal & akhir
  * Total pembayaran
* Kode tanggal cetak

### 💰 Kas

* Pemasukan otomatis dari pembayaran
* Input manual pengeluaran
* Saldo real-time (masuk - keluar)
* Filter:

  * Bulan
  * Tahun
* Export laporan ke PDF

---

## 🛠️ Teknologi

* ⚛️ React.js
* 🎨 Bootstrap 5
* 🔗 Axios (API request)
* 📄 jsPDF + AutoTable (export PDF)

---

## 📦 Instalasi

1. Clone repository

```bash
git clone https://github.com/username/aplikasi-air.git
```

2. Masuk ke folder frontend

```bash
cd frontend
```

3. Install dependency

```bash
npm install
```

4. Jalankan aplikasi

```bash
npm start
```

Akses di browser:

```
http://localhost:3000
```

---

## 🔗 Konfigurasi API

Pastikan backend Laravel sudah berjalan, lalu sesuaikan base URL:

```js
http://127.0.0.1:8000/api
```

Contoh:

```js
axios.get("http://127.0.0.1:8000/api/tagihan")
```

---

## 📁 Struktur Folder

```
src/
├── pages/
│   ├── Pelanggan.js
│   ├── MeterAir.js
│   ├── Tagihan.js
│   ├── Kas.js
│   └── Struk.js
│
├── components/
├── App.js
└── index.js
```

---

## 🧪 Fitur Khusus

* ✅ Anti double input meter per bulan
* ✅ Periode otomatis (seperti PLN)
* ✅ Perhitungan realtime di frontend
* ✅ Auto integrasi ke kas saat pembayaran
* ✅ Export PDF sesuai filter

---

## ⚠️ Catatan

* Pastikan backend aktif sebelum frontend dijalankan
* Gunakan browser modern (Chrome, Edge)
* Periksa CORS jika API tidak terbaca

---

## 📌 Pengembangan Selanjutnya

* Grafik kas (chart bulanan)
* Export Excel
* Dashboard statistik
* Login & autentikasi user

---

## 👨‍💻 Developer

Dikembangkan untuk sistem pengelolaan air desa (PAMSIMAS)

---

## 📄 Lisensi

Free untuk pembelajaran & pengembangan 🚀
