/* =====================================================================
   NOIRÉ — PRODUCT CATALOG (satu-satunya file yang perlu Anda edit untuk produk)
   =====================================================================

   STRUKTUR
   - 7 kategori x 4 slot = 28 slot produk (SLOT ID: TOPS-01 ... ACCESSORIES-04)
   - 8 style x 4 produk. Satu produk punya 1 kategori + 1 atau lebih tag style.
     Produk yang sama otomatis muncul di filter Category DAN filter Style.
   - Jangan membuat produk duplikat. Cukup tambahkan tag di `styles`.

   CARA MENGGANTI NAMA / HARGA / STYLE
   - Ubah `name`, `price` (angka Rupiah, 100000–500000), `styles`, `colors`, `desc`.
   - JANGAN mengubah `slot` (itu identitas foto) dan jangan mengurutkan ulang baris.
   - Style yang valid: Classy, Y2K, Streetwear, Casual, Vintage, Old Money, Korean, Minimalist.

   CARA MEMASANG FOTO (tanpa mengubah kode)
   - Simpan foto di:  assets/images/products/<kategori>/<slot-huruf-kecil>.jpg
     Contoh:  assets/images/products/tops/tops-01.jpg
   - Format jpg / jpeg / png / webp dikenali otomatis. Foto yang belum ada
     otomatis menampilkan placeholder netral berlabel slot.
   - Ingin nama file lain? Isi field  photo:'assets/images/...'  pada baris produk.

   `age` = berapa hari lalu produk "dirilis" (mengatur urutan Newest & badge NEW < 8 hari).

   Pemeriksaan otomatis: buka konsol browser (F12). Jika jumlah slot/style tidak
   sesuai (7x4, 8x4) akan muncul peringatan "[NOIRÉ catalog]".
   ===================================================================== */

const PHOTO_DIR='assets/images/products';
const PHOTO_EXTS=['jpg','jpeg','png','webp'];   /* urutan format yang dicoba */
const PHOTO_BG='#ECEAE5';   /* warna latar seragam kartu & foto produk (foto dibuat 1200x1500 px, rasio 4:5, latar sama) */

/* Produk yang dipakai sebagai gambar sampul tiap style di halaman Collection (harus punya style tsb). */
const STYLE_COVER={Classy:'JACKETS-03',Y2K:'TOPS-02',Streetwear:'TOPS-03',Casual:'SHOES-04',Vintage:'JACKETS-02','Old Money':'BAGS-01',Korean:'TOPS-04',Minimalist:'SHOES-01'};

const CATALOG=[
 /* ---------------- TOPS ---------------- */
 {slot:'TOPS-01',name:'Knit Polo Shirt',cat:'Tops',styles:['Old Money','Classy','Minimalist'],price:375000,colors:['Cream','Navy'],stock:12,age:1},
 {slot:'TOPS-02',name:'Retro Graphic Tee',cat:'Tops',styles:['Y2K'],price:175000,colors:['Cream','Black'],stock:25,age:22},
 {slot:'TOPS-03',name:'Boxy Heavyweight Hoodie',cat:'Tops',styles:['Streetwear'],price:325000,colors:['Black','Grey'],stock:18,age:24},
 {slot:'TOPS-04',name:'Linen Button-Up Shirt',cat:'Tops',styles:['Korean'],price:225000,colors:['White','Beige'],stock:20,age:26},

 /* ---------------- BOTTOMS ---------------- */
 {slot:'BOTTOMS-01',name:'Pleated Wool Trousers',cat:'Bottoms',styles:['Classy'],price:325000,colors:['Charcoal','Black'],stock:14,age:28},
 {slot:'BOTTOMS-02',name:'Baggy Wide Denim',cat:'Bottoms',styles:['Y2K','Streetwear'],price:375000,colors:['Washed Blue','Black'],stock:16,age:30},
 {slot:'BOTTOMS-03',name:'Relaxed Cotton Chinos',cat:'Bottoms',styles:['Casual'],price:275000,colors:['Beige','Olive'],stock:22,age:32},
 {slot:'BOTTOMS-04',name:'Wide Corduroy Pants',cat:'Bottoms',styles:['Vintage'],price:275000,colors:['Brown','Olive'],stock:11,age:34},

 /* ---------------- JACKETS ---------------- */
 {slot:'JACKETS-01',name:'Oversized Leather Jacket',cat:'Jackets',styles:['Streetwear'],price:475000,colors:['Black','Brown'],stock:8,age:2},
 {slot:'JACKETS-02',name:'Varsity Jacket',cat:'Jackets',styles:['Vintage'],price:425000,colors:['Navy','Cream'],stock:9,age:36},
 {slot:'JACKETS-03',name:'Tailored Overcoat',cat:'Jackets',styles:['Old Money','Classy'],price:475000,colors:['Charcoal','Beige'],stock:6,age:38},
 {slot:'JACKETS-04',name:'Washed Denim Jacket',cat:'Jackets',styles:['Casual'],price:325000,colors:['Denim','Washed Blue'],stock:13,age:40},

 /* ---------------- SHOES ---------------- */
 {slot:'SHOES-01',name:'Clean White Sneakers',cat:'Shoes',styles:['Minimalist'],price:325000,colors:['White'],stock:18,age:3},
 {slot:'SHOES-02',name:'Leather Derby Shoes',cat:'Shoes',styles:['Old Money'],price:475000,colors:['Black','Brown'],stock:7,age:42},
 {slot:'SHOES-03',name:'Chunky Platform Sneakers',cat:'Shoes',styles:['Y2K'],price:425000,colors:['White','Grey'],stock:12,age:44},
 {slot:'SHOES-04',name:'Canvas Low-Top Sneakers',cat:'Shoes',styles:['Casual'],price:225000,colors:['Cream','Black'],stock:24,age:46},

 /* ---------------- BAGS ---------------- */
 {slot:'BAGS-01',name:'Structured Leather Tote',cat:'Bags',styles:['Old Money'],price:425000,colors:['Brown','Black'],stock:6,age:4},
 {slot:'BAGS-02',name:'Mini Sling Bag',cat:'Bags',styles:['Streetwear'],price:175000,colors:['Black','Grey'],stock:25,age:48},
 {slot:'BAGS-03',name:'Canvas Crossbody Bag',cat:'Bags',styles:['Korean'],price:275000,colors:['Brown','Black'],stock:17,age:50},
 {slot:'BAGS-04',name:'Slim Shoulder Bag',cat:'Bags',styles:['Minimalist'],price:325000,colors:['Black','Beige'],stock:15,age:52},

 /* ---------------- WATCHES ---------------- */
 {slot:'WATCHES-01',name:'Steel Chronograph Watch',cat:'Watches',styles:['Classy'],price:475000,colors:['Silver'],stock:6,age:54},
 {slot:'WATCHES-02',name:'Slim Dial Watch',cat:'Watches',styles:['Minimalist'],price:375000,colors:['Silver','Black'],stock:10,age:56},
 {slot:'WATCHES-03',name:'Retro Digital Watch',cat:'Watches',styles:['Y2K'],price:225000,colors:['Silver','Black'],stock:20,age:58},
 {slot:'WATCHES-04',name:'Leather Strap Watch',cat:'Watches',styles:['Vintage'],price:275000,colors:['Brown','Black'],stock:9,age:60},

 /* ---------------- ACCESSORIES ---------------- */
 {slot:'ACCESSORIES-01',name:'Washed Baseball Cap',cat:'Accessories',styles:['Casual'],price:125000,colors:['Black','Grey'],stock:50,age:62},
 {slot:'ACCESSORIES-02',name:'Round Frame Sunglasses',cat:'Accessories',styles:['Korean'],price:225000,colors:['Black','Brown'],stock:22,age:64},
 {slot:'ACCESSORIES-03',name:'Classic Leather Belt',cat:'Accessories',styles:['Vintage'],price:175000,colors:['Brown','Black'],stock:28,age:66},
 {slot:'ACCESSORIES-04',name:'Ribbed Knit Beanie',cat:'Accessories',styles:['Korean'],price:125000,colors:['Black','Cream'],stock:30,age:68}
];

/* ---- pemeriksaan struktur (hanya peringatan di konsol, tidak mengubah tampilan) ---- */
(function(){
 const CS=['Tops','Bottoms','Jackets','Shoes','Bags','Watches','Accessories'],ST=['Classy','Y2K','Streetwear','Casual','Vintage','Old Money','Korean','Minimalist'];
 const w=m=>console.warn('[NOIRÉ catalog] '+m),slots=new Set();
 CATALOG.forEach(p=>{
  if(slots.has(p.slot))w('slot ganda: '+p.slot);slots.add(p.slot);
  if(!CS.includes(p.cat))w(p.slot+': kategori tidak dikenal "'+p.cat+'"');
  if(!p.styles||!p.styles.length)w(p.slot+': belum punya tag style');
  (p.styles||[]).forEach(s=>{if(!ST.includes(s))w(p.slot+': style tidak dikenal "'+s+'"')});
  if(p.price<100000||p.price>500000)w(p.slot+': harga di luar Rp100.000–Rp500.000');
 });
 CS.forEach(c=>{const n=CATALOG.filter(p=>p.cat===c).length;if(n!==4)w('kategori '+c+' berisi '+n+' produk (seharusnya 4)')});
 ST.forEach(s=>{const n=CATALOG.filter(p=>(p.styles||[]).includes(s)).length;if(n!==4)w('style '+s+' berisi '+n+' produk (seharusnya 4)')});
})();
