
# Wedding Invitation Website (Ink & Sakura Theme)

Website undangan pernikahan digital dengan tema Ink Wash Painting (lukisan tinta) dan elemen bunga Sakura yang modern namun artistik. Website ini dilengkapi fitur parallax, pemutar musik, hitung mundur (countdown), dan integrasi peta.

## 📋 Daftar Isi
1. [Fitur Utama](#-fitur-utama)
2. [Cara Edit Data (Kustomisasi)](#-cara-edit-data-kustomisasi)
3. [Cara Menjalankan di Komputer (VS Code)](#-cara-menjalankan-di-komputer)
4. [Cara Upload Online (Deploy ke Netlify)](#-cara-upload-online-deploy-ke-netlify)

---

## 🌟 Fitur Utama
- **Fully Customizable:** Semua teks dan gambar diatur dalam satu file `config.ts`.
- **Aesthetic Design:** Tema hitam putih klasik dengan animasi sakura jatuh.
- **Dynamic Names:** Nama tamu bisa diubah lewat URL (contoh: `?to=NamaTamu`).
- **Music Player:** Lagu berputar otomatis (setelah tombol buka ditekan).
- **Mobile Responsive:** Tampilan rapi di HP dan Desktop.
- **RSVP & Gift:** Bagian nomor rekening dengan fitur copy-paste.

---

## 🛠 Cara Edit Data (Kustomisasi)

Anda **TIDAK PERLU** mengerti coding yang rumit. Cukup edit file **`config.ts`**.

1.  Buka file `config.ts`.
2.  Ubah nilai di dalam tanda kutip sesuai data Anda.

**Contoh Mengubah Nama Pengantin:**
```typescript
// SEBELUM
firstName: "Liam",

// SESUDAH
firstName: "Budi",
```

**Mengganti Foto:**
Siapkan link foto Anda (bisa upload ke Imgur, Google Drive public link, atau folder project). Ganti link `https://picsum.photos/...` dengan link foto Anda.

**Mengganti Lokasi Peta:**
1.  Buka Google Maps, cari lokasi gedung.
2.  Klik tombol "Share" -> "Embed a map".
3.  Copy link yang ada di dalam `src="..."`.
4.  Paste link tersebut ke bagian `mapEmbedUrl` di `config.ts`.

---

## 💻 Cara Menjalankan di Komputer

Pastikan Anda sudah menginstall [Node.js](https://nodejs.org/) dan [VS Code](https://code.visualstudio.com/).

1.  **Download/Clone Folder Ini:**
    Simpan folder project di komputer Anda.

2.  **Buka di VS Code:**
    Klik kanan folder -> "Open with Code".

3.  **Install Dependencies:**
    Buka Terminal di VS Code (`Ctrl + ` ` ` atau menu `Terminal` -> `New Terminal`).
    Ketik perintah berikut lalu Enter:
    ```bash
    npm install
    ```

4.  **Jalankan Website:**
    Setelah install selesai, ketik:
    ```bash
    npm start
    ```
    Website akan terbuka otomatis di browser (biasanya di `http://localhost:3000`).

---

## 🚀 Cara Upload Online (Deploy ke Netlify)

Cara termudah agar undangan bisa diakses semua orang adalah menggunakan **Netlify Drop**.

### Langkah 1: Build Project
Di terminal VS Code, matikan server yang berjalan (Ctrl+C), lalu ketik:
```bash
npm run build
```
Tunggu sampai selesai. Akan muncul folder baru bernama **`build`** atau **`dist`** di daftar file Anda.

### Langkah 2: Upload ke Netlify
1.  Buka [Netlify Drop](https://app.netlify.com/drop).
2.  Tarik (Drag & Drop) folder **`build`** (atau `dist`) tadi ke lingkaran putus-putus di halaman Netlify.
3.  Tunggu sebentar, website Anda sudah online!

### Langkah 3: Ubah Nama Domain (Opsional)
1.  Klik "Site settings".
2.  Klik "Change site name".
3.  Ubah menjadi contoh: `undangan-budi-ani.netlify.app`.

### Cara Membuat Link Nama Tamu
Setelah website online, Anda bisa membagikan link khusus untuk setiap tamu:
- Format: `website-anda.com/?to=Nama_Tamu`
- Contoh: `undangan-budi-ani.netlify.app/?to=Bapak_Jokowi`

Spasi pada nama tamu akan otomatis terbaca jika menggunakan `_` atau spasi biasa (jika didukung browser).
