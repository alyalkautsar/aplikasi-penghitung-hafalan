Jurnal Vibecoding & Rekayasa Perangkat Lunak

Nama: Aly Al Kautsar
Kelas: 11
Nama Proyek: Aplikasi Penghitung Hafalan
Link Vercel: [Belum ada]

1. Definisi Stack & Arsitektur

- Lingkungan Pengembangan: ReactJS dengan Vite
- Styling: CSS Murni
- Manajemen State: `useState`, `useEffect`, `useMemo`, dan `localStorage`

- Alasan Pemisahan Komponen
    Aplikasi dibagi menjadi beberapa komponen dengan alasan berikut:

    > App.jsx — Menjadi komponen utama karena menyimpan semua state (students, searchQuery, filterJurusan, filterKelas, selectedStudent) dan logika filteredStudents. Semua data mengalir satu arah ke komponen anak melalui props.
    > StudentCard.jsx — Dipisahkan karena setiap card adalah unit visual yang berdiri sendiri dan reusable — cukup terima satu object siswa lewat props, lalu tampilkan avatar inisial, nama, NIS, badge nilai, kelas, dan jurusan. Klik card juga memicu selectedStudent di App untuk membuka modal.
    > SearchBar.jsx — Dipisahkan agar logika input pencarian tidak mencemari App.jsx. Komponen ini hanya menerima value dan onChange sebagai props, sehingga App tetap mengontrol state tanpa SearchBar perlu tahu cara menyimpan data.
    > FilterBar.jsx — Dipisahkan karena memiliki tanggung jawab tunggal: menampilkan dua dropdown (filter jurusan dan filter kelas) dan meneruskan perubahan ke App lewat props. Pemisahan ini membuat FilterBar bisa dimodifikasi atau diganti tanpa menyentuh komponen lain.


    > Struktur Folder src/components:
    src/
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    ├── hooks/
    │   └── useHafalan.js
    ├── components/
    │   ├── StatGrid.jsx       + StatGrid.css
    │   ├── FilterBar.jsx      + FilterBar.css
    │   ├── SortBar.jsx        + SortBar.css
    │   ├── AddForm.jsx        + AddForm.css
    │   ├── HafalanList.jsx    + HafalanList.css
    │   └── HafalanCard.jsx    + HafalanCard.css
    └── styles/
        └── global.css

2. Strategi Prompting

Saya menggunakan Claude untuk membantu saya dalam membuat promt, yang mana promt tersebut akan saya gunakan untuk membuat web menggunakan opencode. Saya hanya mengirim 1 promt di opencode untuk membuat web ini.

- Prompt 1:

Buat aplikasi web "Buku Tahunan Siswa" menggunakan ReactJS + Vite dengan CSS murni dan useState.

Buatkan aplikasi web "Penghitung Hafalan" dari awal menggunakan:
- Framework  : ReactJS dengan Vite (`npm create vite@latest`)
- Styling    : CSS murni — file .css terpisah per komponen, TIDAK boleh menggunakan Tailwind, Bootstrap, atau CSS-in-JS
- State      : hanya `useState`, `useEffect`, dan `useMemo` dari React
- Persistensi: `localStorage` — semua data harus tetap ada setelah halaman di-refresh

═══════════════════════════════════════════
 STRUKTUR FOLDER
═══════════════════════════════════════════

src/
├── App.jsx
├── App.css
├── main.jsx
├── hooks/
│   └── useHafalan.js
├── components/
│   ├── StatGrid.jsx       + StatGrid.css
│   ├── FilterBar.jsx      + FilterBar.css
│   ├── SortBar.jsx        + SortBar.css
│   ├── AddForm.jsx        + AddForm.css
│   ├── HafalanList.jsx    + HafalanList.css
│   └── HafalanCard.jsx    + HafalanCard.css
└── styles/
    └── global.css

═══════════════════════════════════════════
 CUSTOM HOOK — useHafalan.js
═══════════════════════════════════════════

Buat file src/hooks/useHafalan.js yang mengekspos:

State & aksi data hafalan:
- `hafalan`              — array objek hafalan
- `tambah(item)`         — tambah item baru (id otomatis dengan Date.now())
- `hapus(id)`            — hapus berdasarkan id
- `ubahUlang(id, delta)` — tambah atau kurangi hitungan ulang (+1 / -1, min 0)
- `edit(id, nama, target, catatan)` — edit nama, target, dan catatan

Filter & sorting:
- `filter`, `setFilter`  — state filter aktif ('semua' | 'quran' | 'hadis' | 'doa' | 'lain' | 'selesai')
- `sort`, `setSort`      — state sorting aktif ('terbaru' | 'az' | 'progres' | 'belum')
- `hafalanFiltered`      — derived array sudah difilter + disort dengan useMemo

Reset & streak:
- `resetSemua()`         — reset semua ulang ke 0
- `streak`               — jumlah hari streak berturut-turut (number)

localStorage keys yang digunakan:
- "hafalan-data"         — array hafalan
- "hafalan-sort"         — preferensi sorting
- "hafalan-streak-count" — jumlah streak
- "hafalan-last-date"    — tanggal terakhir ada hafalan selesai (ISO string)

Logika streak:
- Setiap kali `ubahUlang` dipanggil dan mengakibatkan ulang >= target,
  cek "hafalan-last-date":
  → jika bukan hari ini dan bukan kemarin: reset streak ke 1
  → jika kemarin: tambah streak +1
  → jika sudah hari ini: tidak berubah
- Simpan perubahan streak ke localStorage

═══════════════════════════════════════════
 KOMPONEN
═══════════════════════════════════════════

1. StatGrid
   Tampilkan 4 kartu metrik:
   - Total Hafalan
   - Selesai Hari Ini (ulang >= target)
   - Total Pengulangan (jumlah semua ulang)
   - Streak X Hari
   Layout: CSS grid 2x2 di mobile, 4 kolom di desktop

2. FilterBar
   Tombol pill: Semua | Al-Qur'an | Hadis | Doa | Lainnya | Selesai
   Tombol aktif diberi warna aksen (#1D9E75)

3. SortBar
   Elemen <select> dengan opsi:
   Terbaru | A–Z | Progres Tertinggi | Belum Selesai Dulu
   Simpan pilihan ke localStorage "hafalan-sort"

4. AddForm
   Field: nama (teks), target (number, default 7), kategori (select)
   Tombol Tambah — validasi: nama tidak boleh kosong, target minimal 1

5. HafalanCard
   Tampilkan per item:
   - Ikon kategori (emoji unicode)
   - Nama hafalan (klik untuk edit inline dengan <input>)
   - Label kategori + target
   - Progress bar: <div> dengan width dinamis via inline style
     (ini satu-satunya pengecualian inline style yang diizinkan)
   - Teks "X/Y (Z%)"
   - Kontrol + dan − untuk ubahUlang
   - Tombol edit dan hapus (konfirmasi window.confirm)
   - Catatan teks opsional:
     · Kosong → tampilkan "+ tambah catatan"
     · Ada isi → tampilkan teks catatan di bawah nama
     · Klik → aktifkan <textarea> inline
     · Simpan saat blur atau tekan Enter (Shift+Enter = baris baru)
   - Item selesai: opacity lebih rendah + label "Selesai ✓" hijau

6. HafalanList
   Wrapper render HafalanCard dari hafalanFiltered.
   Tampilkan pesan kosong jika array kosong.

7. App
   Urutan: StatGrid → AddForm → FilterBar + SortBar → HafalanList
   Tombol "Export JSON" di header:
   - Download hafalan-data.json berisi seluruh array hafalan
   - Gunakan: JSON.stringify + Blob + URL.createObjectURL + <a> click
   - Tidak boleh menggunakan library eksternal

═══════════════════════════════════════════
 ATURAN TEKNIS
═══════════════════════════════════════════

- Tidak ada inline style di JSX kecuali width progress bar
- Tidak ada library CSS eksternal (Tailwind, Bootstrap, dll.)
- Tidak ada dependency tambahan selain React dan Vite
- Semua komponen functional component dengan hooks
- useEffect untuk sync state → localStorage setiap data berubah
- Gunakan Date.now() sebagai id tiap hafalan

═══════════════════════════════════════════
 GAYA VISUAL
═══════════════════════════════════════════

Warna:
- Aksen utama  : #1D9E75 (hijau teal)
- Background   : #ffffff
- Card border  : 1px solid #e5e7eb
- Teks utama   : #111827
- Teks sekunder: #6b7280

Tipografi:
- Font: system-ui, sans-serif
- Ukuran body: 15px, heading: 22px font-weight 500

Layout:
- Max-width: 680px, margin auto, padding 1.5rem
- Card: border-radius 12px, padding 14px 16px
- Tombol pill: border-radius 99px
- Responsif mobile: breakpoint 480px

Data seed (isi jika localStorage kosong):
- { nama: "Al-Fatihah", kategori: "quran", target: 7, ulang: 5, catatan: "" }
- { nama: "Doa Sebelum Tidur", kategori: "doa", target: 5, ulang: 5, catatan: "Dibaca sebelum tidur malam" }
- { nama: "Hadis Niat", kategori: "hadis", target: 7, ulang: 2, catatan: "" }

- Hasil Evaluasi Prompt:

AI langsung mengirim kode yang benar saat saya memasukan promtnya

3. Log Problem Solving

Tidak ada yang error.
