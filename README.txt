NOIRÉ — PANDUAN SINGKAT
=======================

CARA MEMBUKA
  Buka  index.html  di browser (disarankan Chrome atau Edge).

HALAMAN
  index.html (Home) · shop.html (Shop) · collection.html (Collection)
  about.html (About Us) · contact.html (Contact)
  + category.html?c=Tops · product.html?id=1 · cart · wishlist · orders · login · profile · sell · info

ETALASE PRODUK (28 slot, semuanya sudah berfoto)
  - 7 kategori x 4 slot = 28 produk:  Tops, Bottoms, Jackets, Shoes, Bags, Watches, Accessories
  - 8 style, masing-masing berisi tepat 4 produk:
    Classy, Y2K, Streetwear, Casual, Vintage, Old Money, Korean, Minimalist
  - 1 produk = 1 kategori + 1 atau lebih tag style (tanpa produk duplikat).
    Contoh: Knit Polo Shirt = Tops + Old Money, Classy, Minimalist.
  - Filter Category, Style, Price, Search, dan Reset bekerja bersamaan.
    Angka di setiap tombol filter ikut berubah mengikuti filter lain yang aktif.
  - Nama produk, harga, dan style di sini masih SEMENTARA.

DATA PRODUK (satu file)
  assets/products.js  — ubah name, price, styles, colors, desc, stock.
  Jangan ubah kode "slot" dan jangan mengurutkan ulang baris.
  Jika jumlah slot/style tidak sesuai, konsol browser (F12) menampilkan peringatan.

MEMASANG / MENGGANTI FOTO PRODUK (tanpa mengubah kode)
  Semua foto seragam: 1200x1500 px (4:5), produk di tengah, latar polos #ECEAE5.
  Foto baru sebaiknya mengikuti spesifikasi yang sama agar tampilan tetap rata.
  1. Buka  assets/images/products/DAFTAR-SLOT-FOTO.txt  (daftar slot -> nama file).
  2. Simpan foto Anda di folder kategori, dengan nama file = kode slot huruf kecil:
       assets/images/products/tops/tops-01.jpg
       assets/images/products/jackets/jackets-03.jpg  dst.
     Format jpg / jpeg / png / webp dikenali otomatis. Disarankan 1:1, min. 800x800 px.
  3. Muat ulang halaman. Slot tanpa foto tetap menampilkan placeholder berlabel kode slot.
  (Foto lama tahap sebelumnya ada di  assets/images/_arsip-foto-lama/ , tidak dipakai.)

VIDEO (beranda & About Us)
  Taruh video di  assets/video/campaign.mp4 . Diputar otomatis, tanpa suara, loop. Tidak ada lagi link YouTube.

ALAMAT & VISI MISI
  Alamat toko: STORE_ADDRESS di assets/config.js (tampil di footer dan halaman Contact + peta).
  Visi, Misi, dan Brand Philosophy ada di halaman About Us.

YANG HARUS DIGANTI  (assets/config.js)
  WA_NUMBER (nomor WhatsApp, format 62812...), STORE_EMAIL, SOCIAL (link sosmed), BRAND.

CATATAN PENTING
  - Situs statis. Akun, keranjang, wishlist, dan produk yang diunggah penjual disimpan di
    browser (localStorage), bukan di server. Katalog 28 slot selalu dibaca dari products.js.
  - Dibuka langsung dari folder (file://), sebagian browser (mis. Firefox) bisa memisahkan data antar
    halaman. Gunakan Chrome/Edge, atau unggah ke hosting (Netlify, GitHub Pages, dll.).
  - Pesanan dikirim lewat WhatsApp; tidak ada pemrosesan pembayaran.

--- UPDATE (revisi terbaru) ---
- Nomor WhatsApp toko: 6285775534712 (assets/config.js -> WA_NUMBER). SEMUA pesanan WA (produk, keranjang, "Order this look") dikirim ke nomor ini.
- Email toko: bimawork10107@gmail.com (STORE_EMAIL).
- Form pesanan wajib: Name + Shipping address (wajib), Note (opsional) muncul sebelum WhatsApp terbuka.
- Video hero: assets/video/campaign.mp4 (autoplay, muted, loop). Foto About Us: assets/images/about/about-us.jpg.

--- UPDATE: Video & Customer Service ---
* Video campaign (Home hero + About Us): assets/video/campaign.mp4 (poster: assets/images/hero-poster.jpg). Ganti file ini untuk mengganti video.
* Halaman Contact Us sekarang formulir Customer Service (nama, email, order ID, subject, message) -> WhatsApp 0851-4842-2861.
  Nomor layanan diatur di assets/config.js (CS_NUMBER, CS_DISPLAY). Nomor pesanan produk tetap WA_NUMBER.

--- UPDATE: Customer Complaint Form (contact.html) ---
* Pilihan jenis: Product Complaint / Service Complaint (form bersyarat). Daftar produk diambil otomatis dari katalog (assets/products.js), jadi tidak ada data ganda.
* Kategori produk: Damaged/Torn, Defective Stitching, Wrong Size, Wrong Product, Color Difference, Product Quality Issue, Other.
* Kategori layanan: Refund Request, Return, Exchange, Delivery Delay, Other Service Issue.
* Pengiriman: pesan keluhan terbuka di WhatsApp ke CS_NUMBER (assets/config.js). Tidak ada server, jadi keluhan baru sampai setelah pelanggan menekan Kirim di WhatsApp.
