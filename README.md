# StudentFlow

**StudentFlow** ialah extension Chrome Desktop yang membantu pengguna menyediakan dan menyemak pemilihan murid untuk penetapan kelas di portal **MOEIS**. Extension ini mengautomasi carian dan pemilihan checkbox bagi rekod yang sepadan, manakala tindakan akhir penetapan kelas kekal di bawah kawalan pengguna.

> StudentFlow dibangunkan untuk membantu mengurangkan kerja carian dan pemilihan murid secara berulang. Pengguna masih perlu menyemak hasil sebelum membuat penetapan akhir di MOEIS.

## Ciri-ciri utama

- **Import Excel (.xlsx):** Muat naik senarai murid terus daripada komputer.
- **Google Sheets:** Muatkan data menggunakan URL Google Sheets yang boleh diakses sebagai *Anyone with the link — Viewer*.
- **Pratonton dan pengesahan data:** Semak helaian, nama murid, nombor IC dan status sebelum menyimpan sesi.
- **Carian automatik:** Cari nama penuh terlebih dahulu. Jika tiada padanan nama, StudentFlow akan menggunakan IC jika tersedia.
- **Pengesahan padanan:** Hanya padanan nama penuh yang tepat dan unik, atau IC yang tepat dan unik, akan dipertimbangkan.
- **Semakan kelas:** StudentFlow membaca kelas yang telah dipilih secara automatik oleh MOEIS. Checkbox hanya ditandakan jika kelas tersebut sepadan dengan kelas sasaran yang disimpan.
- **Status rekod:** Paparkan status BELUM BERMULA, DIJUMPAI atau BELUM DIJUMPAI.
- **PAUSE dan SAMBUNG:** Jeda pemprosesan selepas rekod semasa selesai dan sambung daripada rekod seterusnya dalam halaman yang sama.
- **Cuba semula:** Rekod yang belum dijumpai boleh diproses semula tanpa mengulangi rekod yang telah ditandakan selesai.
- **Panel terapung:** Panel boleh dialihkan pada halaman MOEIS.
- **Paparan panel berasingan:** Checkbox ELEMENT PICKER menentukan panel yang dipaparkan. Apabila ditanda, hanya panel ElementPicker dipaparkan; apabila tidak ditanda, hanya panel proses StudentFlow (MULA) dipaparkan.
- **Element Picker pilihan:** Pengguna boleh mengaktifkan fungsi pemilihan elemen halaman melalui checkbox ELEMENT PICKER di halaman Tetapan. Secara lalai, fungsi ini tidak aktif.

## Keperluan dan keserasian

- Google Chrome pada komputer desktop.
- Akses pengguna yang sah ke portal MOEIS.
- Laman sasaran: https://moeisins.moe.gov.my
- Extension hanya berjalan pada origin HTTPS yang dibenarkan: `https://moeisins.moe.gov.my`.

Firefox Android bukan sasaran pembangunan aktif buat masa ini.

## Format data murid

Fail Excel atau helaian Google Sheets perlu menggunakan baris pertama sebagai pengepala lajur.

| BIL | NAMA | IC |
| --- | --- | --- |
| 1 | NAMA PENUH MURID | 000000000000 |
| 2 | NAMA PENUH MURID |  |

- **NAMA** — wajib.
- **IC** — pilihan. Jika tiada, carian nama digunakan.
- **BIL** — pilihan.
- Jika terdapat lebih daripada satu helaian dalam fail Excel atau Google Sheets, pilih helaian yang mengandungi senarai murid.

Gunakan data contoh/sintetik semasa pembangunan dan pengujian. Jangan kongsi atau muat naik data murid sebenar ke repositori awam.

## Pemasangan (Chrome Desktop)

1. Muat turun atau clone repositori ini ke komputer.
2. Buka Chrome dan pergi ke `chrome://extensions`.
3. Aktifkan **Developer mode**.
4. Klik **Load unpacked**.
5. Pilih folder utama repositori StudentFlow yang mengandungi `manifest.json`.
6. Buka atau refresh portal MOEIS.

Selepas mengemas kini kod daripada GitHub, klik **Reload** pada kad StudentFlow di halaman `chrome://extensions`, kemudian refresh tab MOEIS.

## Cara penggunaan

### 1. Sediakan data dan kelas sasaran

1. Buka halaman **Tetapan** melalui ikon gear pada panel StudentFlow.
2. Pilih **Fail Excel** atau **Google Sheets**.
3. Untuk Excel, pilih fail `.xlsx`. Untuk Google Sheets, masukkan URL helaian dan klik **MUAT NAIK**.
4. Jika terdapat beberapa helaian, pilih helaian yang betul.
5. Klik **SEMAK DATA**.
6. Semak bahagian **Pratonton Data**. Pastikan nama murid dan IC (jika ada) betul.
7. Masukkan **Nama kelas** sebagai kelas sasaran.
8. Klik **SIMPAN TETAPAN**.

Data yang dimuatkan daripada sumber baharu akan menggantikan dataset sesi terdahulu apabila pengguna menyimpan tetapan baharu. Status rekod bagi dataset baharu bermula sebagai **BELUM BERMULA**. Bertukar antara pilihan Fail Excel dan Google Sheets sahaja tidak menggantikan dataset yang telah disimpan.

### 2. Element Picker (pilihan)

- Checkbox **ELEMENT PICKER** berada di bahagian kanan atas halaman Tetapan.
- Secara lalai, checkbox adalah **UNTICK** dan Element Picker tidak aktif.
- Tandakan checkbox untuk memaparkan panel **ElementPicker** sahaja dan mengaktifkan mod pemilihan elemen pada halaman MOEIS. Panel proses MULA akan disembunyikan.
- Klik elemen pada halaman untuk melihat maklumat elemen dan selector yang dikenal pasti.
- Nyah­tandakan checkbox untuk menyahaktifkan Element Picker dan memaparkan panel proses **StudentFlow (MULA)** sahaja.
- Kedua-dua panel tidak dipaparkan serentak. Pertukaran paparan dikawal melalui checkbox ini di halaman Tetapan.

Element Picker ialah alat pemeriksaan elemen halaman. Ia tidak menghantar borang atau menekan kawalan MOEIS yang dipilih.

### 3. Jalankan proses di MOEIS

1. Buka portal MOEIS dan pergi ke fungsi penetapan kelas murid.
2. Buka modal **TETAPAN MURID** dan pastikan jadual serta ruangan carian dipaparkan.
3. Panel proses StudentFlow akan menunjukkan status:
   - **Tiada Dataset** — belum ada dataset sesi yang sah disimpan.
   - **Menunggu modal** — dataset sah ada, tetapi modal TETAPAN MURID belum dibuka.
   - **Mengesan jadual** — modal dibuka tetapi jadual atau ruangan carian belum sedia.
   - **Sedia** — dataset, modal dan jadual telah disahkan.
4. Apabila status **Sedia**, klik **MULA**.
5. StudentFlow memproses rekod satu demi satu. Semak kemajuan dan status yang dipaparkan.
6. Klik **PAUSE** untuk menjeda. Rekod semasa akan diselesaikan dahulu. Klik **SAMBUNG** untuk meneruskan.
7. Jika proses selesai tetapi masih ada rekod belum dijumpai, klik **ULANG** untuk mencuba rekod yang belum selesai.

### 4. Logik carian dan pemilihan

Bagi setiap rekod:

1. StudentFlow mencari **nama penuh** terlebih dahulu.
2. Jika tiada padanan nama dan IC tersedia, StudentFlow membuat carian menggunakan **IC**.
3. Jika nama tidak dijumpai dan IC tiada, rekod dilangkau.
4. Jika keputusan carian tidak unik atau tidak dapat disahkan, StudentFlow tidak memilih checkbox.
5. Selepas identiti disahkan, StudentFlow membaca kelas yang dipaparkan pada baris murid tersebut.
6. Jika kelas sepadan dengan kelas sasaran, checkbox pada baris yang sama akan ditandakan.
7. Jika kelas tidak sepadan, rekod tidak dipilih dan dropdown kelas tidak diubah.
8. Ruangan carian dikosongkan sebelum pemprosesan rekod seterusnya.

**Penting:** MOEIS menguruskan pilihan dropdown kelas secara automatik. StudentFlow hanya membaca dan membandingkan kelas tersebut; extension tidak mengubah dropdown.

## Maksud status

| Status | Maksud |
| --- | --- |
| BELUM BERMULA | Rekod belum diproses dalam sesi ini. |
| DIJUMPAI | Identiti berjaya disahkan. Checkbox ditandakan jika kelas sepadan; jika kelas tidak sepadan, rekod dikenal pasti tetapi tidak dipilih. |
| BELUM DIJUMPAI | Rekod tidak berjaya dipadankan atau tidak dapat disahkan. Rekod ini boleh dicuba semula. |

Status **DIJUMPAI** bukan bermaksud penetapan kelas akhir telah dihantar ke MOEIS. Pengguna masih perlu menyemak checkbox dan membuat tindakan akhir sendiri.

## Perkara penting dan keselamatan

- Pastikan modal **TETAPAN MURID** kekal terbuka sepanjang proses.
- Jangan tutup modal atau tekan **KEMBALI** ketika proses sedang berjalan.
- StudentFlow **tidak akan menekan butang akhir TETAPAN KELAS**. Pengguna mesti menyemak hasil dan menekan butang tersebut sendiri jika semuanya betul.
- Jika modal ditutup atau halaman dimuat semula, semak semula keadaan sebenar di MOEIS sebelum meneruskan. Jangan anggap pilihan checkbox terdahulu masih kekal.
- PAUSE dan SAMBUNG berfungsi dalam halaman yang sama. Ia bukan jaminan pemulihan selepas refresh atau tab ditutup.
- Data murid diproses secara lokal oleh extension. Jangan masukkan kata laluan Google ke dalam extension.
- Google Sheets pada versi semasa perlu dikongsi sebagai **Anyone with the link — Viewer** supaya boleh dimuatkan melalui pautan eksport. OAuth Google belum dilaksanakan.
- StudentFlow tidak bertujuan memintas log masuk, CAPTCHA, kawalan akses atau perlindungan keselamatan MOEIS.
- Gunakan extension hanya dengan kebenaran dan akses yang sah.

## Struktur repositori

- `manifest.json` — konfigurasi Chrome Manifest V3.
- `options.html` — halaman Tetapan.
- `src/options/options.js` — import, pengesahan, pratonton dan penyimpanan data.
- `src/options/options.css` — gaya halaman Tetapan.
- `src/content/content.js` — panel terapung dan penyelarasan proses.
- `src/content/element-picker.js` — fungsi Element Picker.
- `src/content/student-search.js` — carian rekod murid.
- `src/content/student-row.js` — pengesahan identiti, kelas dan checkbox pada baris murid.
- `src/content/student-queue.js` — pemprosesan berurutan, PAUSE dan SAMBUNG.
- `docs/architecture.md` — seni bina dan keputusan teknikal.
- `docs/development.md` — panduan pembangunan.
- `docs/roadmap.md` — perancangan dan status pembangunan.
- `CHANGELOG.md` — sejarah perubahan.

## Status pembangunan

StudentFlow sedang dibangunkan dan diuji untuk Chrome Desktop. Aliran utama import data, pengesahan, carian murid, semakan kelas, pemilihan checkbox, status rekod serta kawalan PAUSE/SAMBUNG telah diuji dalam persekitaran MOEIS oleh pembangun. Pengujian lanjut masih diperlukan merentasi variasi data, sesi dan keadaan halaman.

## Sumbangan dan maklum balas

Cadangan, laporan pepijat dan penambahbaikan dialu-alukan melalui [GitHub Issues](https://github.com/zmd94/StudentFlow/issues).

## Privasi dan pengendalian data

StudentFlow direka untuk memproses data murid secara lokal dalam extension Chrome. Perkara berikut menerangkan pengendalian data dalam versi semasa:

- **Data murid dan tetapan:** Dataset, nama kelas sasaran, status pemprosesan dan pilihan Element Picker disimpan menggunakan chrome.storage.local dalam profil Chrome pengguna.
- **Fail Excel:** Fail .xlsx dibaca dalam halaman Tetapan extension. Kod semasa tidak menghantar fail Excel ke pelayan StudentFlow atau perkhidmatan analitik.
- **Google Sheets:** Apabila pengguna memilih untuk memuatkan Google Sheets, extension membuat permintaan kepada Google untuk mendapatkan eksport XLSX bagi helaian yang diberikan. Helaian perlu dikongsi sebagai *Anyone with the link — Viewer*. Google mungkin memproses permintaan tersebut mengikut dasar privasinya.
- **Interaksi MOEIS:** Carian murid dijalankan pada halaman MOEIS yang dibuka dan menggunakan ruangan carian serta jadual MOEIS. Oleh itu, carian diproses oleh portal MOEIS seperti penggunaan portal secara biasa.
- **Tiada akaun StudentFlow:** Extension tidak memerlukan pendaftaran akaun StudentFlow.
- **Tiada analitik/telemetri dalam kod semasa:** Kod yang disemak tidak menunjukkan penghantaran dataset murid kepada pelayan pembangun, sistem analitik atau perkhidmatan pihak ketiga selain permintaan eksport Google Sheets yang dimulakan pengguna.
- **Kebenaran extension:** Extension memerlukan akses kepada laman MOEIS yang disenaraikan dan Google Sheets/Googleusercontent untuk memuatkan helaian. Kebenaran storage digunakan untuk menyimpan tetapan dan sesi secara lokal.
- **Tanggungjawab pengguna:** Jangan gunakan pautan Google Sheets yang mengandungi maklumat yang tidak sepatutnya dikongsi melalui pautan awam. Lindungi profil Chrome dan peranti daripada akses tanpa kebenaran. Padam data sesi/tetapan daripada storan extension apabila tidak lagi diperlukan melalui kaedah pengurusan data yang disediakan oleh extension atau Chrome.

Maklumat ini menerangkan tingkah laku kod versi semasa dan bukan jaminan untuk versi masa hadapan. Semak semula kod dan kebenaran extension apabila mengemas kini StudentFlow.

## Lesen

Repositori ini **belum mempunyai fail lesen (LICENSE)** dan belum menetapkan lesen sumber terbuka. Oleh itu, tiada kebenaran tambahan diberikan untuk menyalin, mengubah suai, mengedarkan atau menerbitkan semula kod ini. Semua hak cipta terpelihara oleh pemilik repositori, tertakluk kepada undang-undang yang berkenaan.

Jika mahu membenarkan penggunaan atau sumbangan pihak lain dengan syarat tertentu, pemilik repositori perlu memilih dan menambah lesen yang sesuai. Kewujudan kod secara terbuka di GitHub sahaja tidak bermaksud kod tersebut berada di bawah lesen sumber terbuka.
