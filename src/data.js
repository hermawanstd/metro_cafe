export const WA_NUMBER = '6285727434485'
export const WA_DISPLAY = '0857-2743-4485'
export const MAPS_URL = 'https://maps.google.com/?q=Ruko+Metro+Square+Mertoyudan+Magelang'

export const waLink = (text) =>
  `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const IMG = {
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmF7tQPbAHqFc6K156i_QTjH0v8ACyDniWjA8C4Hljat4sxKfVsArs-iyTGgSQPq48Nknt8-qMJb1TlNyvMF5vig8d5Zsj7yvIuznT0fpEmFJ4yFE9Y-Hm1OaffSBQlMTxH3TDAwZLQLHfJh5bfihnsXVlsD_OdtrYzO3fFI9IfojikxwF6zcKNrPt83rQCFpkW15g66Ov6kIqpY7S7DQMoUqIPn-ewFxBl9NlhaI',
  hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTV2FQvO1diw2iOQiax5Z7ktxx-obr9U5-WMC_Hibwf_UvO0Bvw6EIVEV2fPtwBYKTOE6xQJnpW6WHpMUXzTouvKSe-ZB6LmzRCbYn_yLZSPd6p4RrVu0UNP2bO_lf52wc7nYUUMPHP3m_4nQ579Pmom1SImht5cwmKATKLch9DCA_rO_3HghymqFbNvIJaS3r5aQEHP-bIMjmXr46qq2P4a2-s3ianMqzFC881HY',
  interior:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAsgbQB5n3yp8_rONppyl6ZLDqXYhaOtFyx7Ow8rYEG0z_t7BV-oRH8r0-Cvdj0t1RQlPicam0rFeZdJ4LeXNbwVAHS4y2u5YeKwck3OfN4cLM805eMV_52Eyr7QdABoje5gcv57j6hIaPwb5zFvtFJUtSuYWrR3gXLOHvXnogH71Jdaz4HOK4sLoXxC-7NS1UwFGpcZ173y1oaCRap8iWvFhm2lFB8XVc25ulsCbw',
  maps: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAecLN14snvysh896zkyKw9J9zK4I33X34XvF2s0o6Q2JXAxAAuZczSIoq-ptmZNGPL66nu2iJ8mVB6x_wHA7g6PxDPDSsbmbIQVnE-cOuWz5kSoBzHjKsJoog1m0EEo_ZPm87EmF_wlNEae-w4BItGNBT9kTALzjQLtb09LsgUHSN0ZMn5d_kZVAMQU8GNSylZFGKB_QOdnSTVEtHtb5BTE9YEQZG0IhodsVm1ygM',
}

export const NAV_LINKS = [
  { label: 'Tentang Kami', path: 'tentang-kami' },
  { label: 'Menu Unggulan', path: 'menu-pilihan' },
  { label: 'Fasilitas & Suasana', path: 'fasilitas-suasana' },
  { label: 'Lokasi & Jam Buka', path: 'lokasi-jam-buka' },
  { label: 'Ulasan', path: 'ulasan' },
]

export const STATS = [
  { icon: 'star', value: '4.6 / 5.0', label: '500+ Ulasan Google' },
  { icon: 'wifi', value: '100 Mbps', label: 'Wi-Fi & Full Colokan' },
  { icon: 'toys', value: 'Playground', label: 'Area Ramah Anak' },
  { icon: 'payments', value: 'Mulai 15 Ribu', label: 'Harga Terjangkau' },
]

export const PILLARS = [
  {
    icon: 'soup_kitchen',
    title: 'Rasa Otentik',
    desc: 'Kaldu simmered berjam-jam, biji kopi kurasi spesial, dan boba kenyal harian.',
  },
  {
    icon: 'chair',
    title: 'Suasana Cozy',
    desc: 'AC sejuk, playlist menenangkan, pencahayaan lembut, dan bebas asap rokok di indoor.',
  },
  {
    icon: 'price_change',
    title: 'Ramah Dompet',
    desc: 'Porsi mengenyangkan mulai Rp 15.000, hemat untuk pelajar & santapan keluarga.',
  },
]

export const MENU_TABS = [
  { key: 'ramen', label: 'Kategori Ramen & Makanan Berat' },
  { key: 'kopi', label: 'Kategori Kopi & Minuman' },
  { key: 'camilan', label: 'Camilan & Dessert' },
  { key: 'combo', label: 'Paket Hemat Combo' },
]

export const RAMEN_ITEMS = [
  {
    name: 'Yosusi Special Chashu Toripaitan',
    desc: 'Kuah kaldu ayam kental gurih khas Yosusi, mie keriting kenyal, irisan chashu lembut, telur ajitsuke setengah matang, dan nori.',
    price: 'Rp 28.000',
    badge: 'Best Seller',
    badgeClass: 'bg-secondary-container text-on-secondary-container',
    meta: { icon: 'local_fire_department', text: 'Level Pedas 0-3' },
    waText: 'Halo Oasis x Yosusi, saya mau pesan Yosusi Special Chashu Toripaitan',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApK3rCVZm4tk9kz-Ql2NTp1U2miWWu59Ypdm1Y83JwD-1Ziae8GQWhlJY0fSclSL7fiFZopdAhGiOdFyL3rBYCge87-LyIuGxfbseUkemmw6KR7DjTqdFNLPdM2YH2ilauVQqlk9FnnPHh_jgToyS3cebjUe2aeM-vNu13CPXNJ8bn7aFLoLLR0rpTUe-IIJVAyHCbyWoX2KPAqHKSkmv9u1n-s5L6qib_yahb5NE',
    alt: 'Japanese Toripaitan Ramen with chashu, ajitsuke tamago egg, nori in black ceramic bowl',
  },
  {
    name: 'Spicy Miso Beef Ramen',
    desc: 'Paduan pasta miso Jepang dengan bumbu cabai aromatik, potongan daging sapi sukiyaki lembut, dan kuah hangat berani.',
    price: 'Rp 32.000',
    badge: 'Favorit Mahasiswa',
    badgeClass: 'bg-secondary text-on-secondary',
    meta: { icon: 'local_fire_department', text: 'Pedas Gurih Nendang' },
    metaClass: 'text-secondary',
    waText: 'Halo Oasis x Yosusi, saya mau pesan Spicy Miso Beef Ramen',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA__qEQR9bFV65G32yzG6mQ_g9DJ5yfBMC4vu4Yf89eDsdr2hS3StNUACtLoQk9723pIyXPAeqSmlyMKf2D2xdwAl3WVhZ1uxul_4r4QHeGnYZV9BhErefDokDliKpbH6NOemu_cBFWSshbWHqCQuFLmZFRw96FnoMeXmgp4PVLX9nRG3moUppVrFS4ErlI-Oci0YhmWKQSwdegpA1xa7Va2TLrj1fvzgNOMyUX8tg',
    alt: 'Spicy Miso Beef Ramen with red miso broth, braised beef, corn, narutomaki',
  },
  {
    name: 'Chicken Katsu Curry Rice',
    desc: 'Daging ayam fillet renyah dengan baluran tepung panko krispi, disiram kuah kari Jepang gurih manis kental bersama nasi putih pulen.',
    price: 'Rp 26.000',
    meta: { icon: 'check_circle', text: 'Porsi Kenyang Siang' },
    waText: 'Halo Oasis x Yosusi, saya mau pesan Chicken Katsu Curry Rice',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9xatLOCm0C7ABNfM3FvMAhb35xCzoONJY734-hu1B0eO7fXnSw_gjmxk98Iat0TEctHFihZ1oQTAtOGyX9TB5OQquuETgA98kL6jJSOKS9Pm5cXQxqOEpzC53JLPuLWUM0ciyzyqP7FG22fV2vyjRxVLihahRkLqGVmaVZH8UsP_9oN2cgL-7OeiaS4xaap38WSq1uFuPi4YQ3nbP52ESW4Z1mXIE-sR-zcJYfBA',
    alt: 'Crispy golden Japanese chicken katsu curry rice with vegetables',
  },
  {
    name: 'Kids Bento Set Lengkap',
    desc: 'Paket ramah si kecil: crispy chicken nugget, french fries renyah, tamagoyaki manis lembut, nasi porsi anak, dan mini milktea/juice non-caffeine.',
    price: 'Rp 22.000',
    badge: 'Kids Friendly',
    badgeClass: 'bg-surface-container-high text-primary',
    meta: { icon: 'child_care', text: 'Tidak Pedas & Aman' },
    waText: 'Halo Oasis x Yosusi, saya mau pesan Kids Bento Set',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBld9d65h9BewI0Yesp_8KYTiv9Paq6uDVD1io4DY7zIiGUqG7DcMcu2DRLDlP3tG81_LpCoerox476t9dZ1h3UJDMdUu1ivTaOPyi7nHK9FJfDSmGsp7u3yFNGEZpn7gmSkVIGwPyvNhzNTgTYoQfjXkYgMRcdNwfP-y0hoDPGxrRxXnCajVXAQOMYlB6FCyXOraQp4_1EH2aNJPUc2mmtwxbZV9eumiHC6Xzgn4I',
    alt: 'Kids friendly bento box with nuggets, fries, tamagoyaki, rice and juice',
  },
  {
    name: 'Gyoza Panggang Renyah (5 pcs)',
    desc: 'Dumpling isi daging ayam cincang dan daun kucai dengan kulit dasar garing keemasan, disajikan saus celup shoyu wijen.',
    price: 'Rp 16.000',
    meta: { icon: 'favorite', text: 'Pas untuk Sharing' },
    waText: 'Halo Oasis x Yosusi, saya mau pesan Gyoza Panggang',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQNv23RM0g0rkjZj_FdYq0FSBR6quuwFTuuwmGg0uDk9MR0Uf003SRL3wCRBwGEg_IRJZVrdwr2tOMjT1awE3KR4NJwrs64hsapbPilbuPz7VIuJdqJWwOZrHFqLegfAs5uZwhIZZb1wzgT79H8EGJ8YoSs1OY2z3aoPuETCISfYMrxujUz2zOO-WyD81_9y1_0tt4ZeM29Sdq8jXNPaiHuq1gkpCbI8QxjQy1G1w',
    alt: 'Pan-seared Japanese gyoza dumplings with shoyu dipping sauce',
  },
]

export const KOPI_ITEMS = [
  {
    name: 'Signature Oasis Aren Latte',
    desc: 'Kombinasi espresso robusta-arabica blend khas Magelang dengan susu creamy dan gula aren murni beraroma pandan lembut.',
    price: 'Rp 18.000',
    badge: 'Kopi Signature',
    badgeClass: 'bg-secondary-container text-on-secondary-container',
    waText: 'Halo Oasis, saya mau pesan Signature Oasis Aren Latte',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTzISLvxuVwnxwNUpB7EYEa4BbDS1ilRW2L0uInmzb9fLVEN2oL9LQ5l1NxvflaRSi8Ow-8AFSxWl8FLMxkTSwjxuMPagMay1S2boVTkwmwuQuriC-XbsVen5Rm6-RFpEdm6c1Zu-0yJST1kEK64aPjAyZ523husFZxltS0JxttBrvtirnT8QKpYvsPF1GYmwPwfbxoYrR_NKwACsq47oYPtuQb2f3_s5NEC7mt-8',
    alt: 'Iced brown sugar palm sugar latte with layered fresh milk and espresso',
  },
  {
    name: 'Brown Sugar Boba Fresh Milk',
    desc: 'Boba tapioka kenyal yang dimasak perlahan dalam karamel gula aren hangat, dipadukan susu murni segar dingin yang creamy.',
    price: 'Rp 22.000',
    badge: 'Milktea Top Pick',
    badgeClass: 'bg-surface-container-high text-primary',
    waText: 'Halo Oasis, saya mau pesan Brown Sugar Boba Fresh Milk',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKA8AEGDZkfV3Sg64BJTPNdg1TKfzamdr6A7Dny88NINuUSmW91gtcwmVovG6qamdvexJLwos6urtpdViLWa9jWIQ3ulO2YzEkUkm_2HzoBSpzDt3cyejAVOUOErVh_dsY-iCN4s9SQzdAonAgx-omLdpFzAnh5uJOPuksyZ35hzLJR3SetYC1H08_MPk22ABBXAFDwJWMKSitAtQj4jZm55CDc2r69TJTkSF5Hw8',
    alt: 'Brown sugar boba fresh milk with tiger stripes syrup and tapioca pearls',
  },
  {
    name: 'Matcha Kyoto Creamy Tea',
    desc: 'Bubuk matcha otentik asal Uji Kyoto dengan rasa umami khas dan manis pas, disajikan dingin menyegarkan.',
    price: 'Rp 20.000',
    waText: 'Halo Oasis, saya mau pesan Matcha Kyoto Creamy Tea',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmBKoXfzvlVH4T23qHZqfVlaYJVxgkhihnst5226Osx23yx1meCQtvACkF8BkCOkj34mgSgzS6huNwG9YMtgE97wFMrKhEM40qP0YNPNYQSREHtbB1EIf-l-drAm0roViKLBNi1k49vtO8wtoexuc-DVUlESUR0UGzMyJR9HlqiG4xaX-tVIeMB7PbOQrWMq0k1VtQI6ZY_Mkzf4xmkECFNWZ-bevdkDdu6l3aMzQ',
    alt: 'Matcha Kyoto creamy latte with green layering and milk foam',
  },
  {
    name: 'Tropical Fruit Jasmine Tea',
    desc: 'Teh melati wangi diseduh dingin berpadu sari buah markisa, irisan lemon, dan potongan jeruk segar pelepas dahaga siang hari.',
    price: 'Rp 18.000',
    waText: 'Halo Oasis, saya mau pesan Tropical Fruit Jasmine Tea',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXul3sME3_GqVz-usAHs7nC6sGhwO_cXAWm7__rR23yOWE02ifzg-b9YxdWppl0Supe2W6ltywjPi0T0yKquOK8n6aqLFZ4KCqZsU7aqlONRTtf0mh3Vlt2PdA162f2CSTpAgMzOIGipU8W_wvZiu7XvkIh6GqBrCFJAZgkIoxcvZTo9XvQjusX8AwT8b8fkaIqvkhS-dchMKsDrDI4DwVjjQOREpBcsjUjsr1aFM',
    alt: 'Iced tropical fruit jasmine tea with orange, passionfruit, and mint',
  },
  {
    name: 'Americano / Espresso Blend',
    desc: 'Ekstraksi biji kopi pilihan dengan body tebal dan acidity seimbang. Pilihan tepat untuk teman fokus kerja dan nugas pagi.',
    price: 'Rp 15.000',
    waText: 'Halo Oasis, saya mau pesan Americano',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnpcuRaN5jpPc-x7iyzHw7jYyU8rrR55A7Kut7jBb3ZnasuQ0DP_18MFceintsKUT24PPJcEvMfDw5HvHcLJVARBhSktlZSDh5sCea6h8VwktMRnpuFFXy1N9aTCP1JfmceqeLOjCwKR80O_nps5r92JYXSVqjZKdXlpW0-oIeNtD1CMux9AteqgW_PfpLdAjPDYCCz40Zza4ivAmp6I3tcUXwHQfKvVZuHLy-9kM',
    alt: 'Hot Americano black coffee in ceramic cup with golden crema',
  },
]

export const CAMILAN_ITEMS = [
  {
    name: 'French Fries Truffle Herb',
    desc: 'Kentang goreng garing bertabur seasoning truffle dan rempah parsley harum.',
    price: 'Rp 16.000',
  },
  {
    name: 'Japanese Toast Butter Kaya',
    desc: 'Roti panggang tebal empuk dengan mentega gurih dan selai srikaya wangi kelapa.',
    price: 'Rp 18.000',
  },
  {
    name: 'Crispy Chicken Skin Shio',
    desc: 'Kulit ayam renyah tanpa minyak berlebih dengan cocolan saus pedas manis.',
    price: 'Rp 15.000',
  },
]

export const COMBO_ITEMS = [
  {
    name: 'Combo Nugas Mahasiswa',
    price: 'Rp 32.000',
    desc: '1x Toripaitan Ramen / Katsu Rice + 1x Iced Tea Jasmine / Americano. Lebih hemat Rp 10.000!',
    cta: 'Pesan Combo Mahasiswa',
    waText: 'Halo, saya mau pesan Combo Nugas Mahasiswa',
  },
  {
    name: 'Combo Nongkrong Berdua',
    price: 'Rp 65.000',
    desc: '2x Main Course (Ramen/Katsu) + 2x Minuman Spesial (Aren Latte / Brown Sugar Boba) + 1x Gyoza Share.',
    cta: 'Pesan Combo Nongkrong',
    waText: 'Halo, saya mau pesan Combo Nongkrong Berdua',
  },
]

export const FACILITIES = [
  {
    icon: 'deck',
    title: 'Area Duduk Fleksibel',
    desc: 'Tersedia ruangan Indoor AC sejuk non-smoking, sofa empuk keluarga, meja bar personal, serta outdoor terrace nyaman untuk smoking area.',
    meta: 'Kapasitas 80+ Kursi',
  },
  {
    icon: 'speed',
    title: 'Fasilitas WFC & Nugas',
    desc: 'Koneksi internet dedicated Wi-Fi 100 Mbps stabil untuk meeting Zoom lancar, serta colokan listrik stopkontak tersedia di hampir semua meja.',
    meta: '1 Meja 2 Colokan',
    metaIcon: 'power',
  },
  {
    icon: 'escalator_warning',
    title: 'Kid & Family Friendly',
    desc: 'Mini playground bersih dengan alas busa lembut, aneka mainan edukasi, kursi bayi (baby chair), dan menu bento tanpa bumbu pedas.',
    meta: 'Aman untuk Balita',
    metaIcon: 'favorite',
  },
  {
    icon: 'mosque',
    title: 'Kebersihan & Ibadah',
    desc: 'Mushola ber-AC yang wangi dan bersih lengkap dengan mukena/sarung terawat, toilet higienis terpisah, serta wastafel cuci tangan mudah diakses.',
    meta: 'Bersih & Wangi',
    metaIcon: 'cleaning_services',
  },
]

export const REVIEWS = [
  {
    stars: 5,
    tag: 'Mahasiswa',
    text: '“Tempat nugas paling pewe di Mertoyudan! Wi-fi nya stabil banget buat download materi skripsi, colokan banyak di tiap meja, dan ramennya enak murah banget buat kantong mahasiswa Untidar.”',
    name: 'Rizky Ananda',
    role: 'Mahasiswa Universitas Tidar',
    initial: 'RA',
  },
  {
    stars: 5,
    tag: 'Keluarga',
    text: '“Suka banget bawa anak-anak ke sini pas weekend karena ada playground kecilnya yang aman dan menu kids-friendly. Makanannya enak, minumannya seger, dan parkirnya luas di Metro Square.”',
    name: 'Siti Nurhaliza',
    role: 'Ibu Rumah Tangga, Mertoyudan',
    initial: 'SN',
  },
  {
    stars: 5,
    tag: 'Remote Worker',
    text: '“Kopi Oasis juara, taste kopinya balance dan boba milk tea-nya creamy pas. Suasana tenang pas siang hari buat Zoom meeting. Pas lapar langsung pesan ramen panas tanpa harus pindah tempat.”',
    name: 'Dimas Prasetyo',
    role: 'Product Designer & Freelancer',
    initial: 'DP',
  },
]

export const CONTACT_DETAILS = [
  {
    icon: 'pin_drop',
    title: 'Alamat Lengkap',
    desc: 'Ruko Metro Square, Jl. Jenderal Bambang Sugeng No. 4a, Mertoyudan, Magelang, Jawa Tengah 56172',
  },
  {
    icon: 'schedule',
    title: 'Jam Operasional',
    desc: 'Buka Setiap Hari (Senin - Minggu): 09.00 - 22.00 WIB (Last order 21.30)',
  },
  {
    icon: 'local_parking',
    title: 'Area Parkir Luas',
    desc: 'Kapasitas mobil & motor sangat lega di pelataran ruko Metro Square dengan keamanan juru parkir sigap.',
  },
  {
    icon: 'contactless',
    title: 'Metode Pembayaran',
    desc: 'QRIS (GoPay, OVO, ShopeePay, Dana, BCA), Debit Card, Kartu Kredit & NFC Contactless.',
  },
]

export const FAQS = [
  {
    q: 'Apakah menu dijamin 100% Halal?',
    a: 'Ya, seluruh menu makanan Yosusi Ramen dan racikan minuman Oasis menggunakan bahan halal tanpa alkohol/mirin dan tanpa kandungan pork.',
  },
  {
    q: 'Apakah ada minimum order untuk reservasi?',
    a: 'Tidak ada minimum order untuk reservasi reguler di bawah 10 orang. Cukup pesan menu favorit saat Anda tiba!',
  },
]

/* ===================== RESERVASI MEJA PAGE DATA ===================== */

export const RESERVATION_HIGHLIGHTS = [
  {
    icon: 'payments',
    iconClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    title: 'Gratis Booking Reguler',
    desc: 'Tanpa DP untuk kunjungan meja standar. Cukup konfirmasi jadwal kedatangan Anda.',
  },
  {
    icon: 'bolt',
    iconClass: 'bg-secondary-fixed text-on-secondary-fixed',
    title: 'Konfirmasi Cepat WhatsApp',
    desc: 'Pemberitahuan instan dari admin kami dalam waktu < 5 menit setelah formulir dikirim.',
  },
  {
    icon: 'chair',
    iconClass: 'bg-primary-fixed text-on-primary-fixed',
    title: 'Bebas Pilih Fasilitas Spot',
    desc: 'Tersedia colokan dekat meja, ruang AC sejuk, hingga area dekat playground anak.',
  },
]

export const ZONES = [
  {
    name: 'Zona WFC & Nugas',
    icon: 'laptop_mac',
    badge: 'Wi-Fi 100 Mbps',
    badgeClass: 'bg-primary text-on-primary',
    desc: 'Meja panjang kayu solid, stopkontak listrik ganda di setiap posisi duduk, dan koneksi Wi-Fi 100 Mbps stabil.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBX-TK9Un18V7C9PsNCtfbVeNKY64YshtI_SrN9IFt5NnFYbINRwUVrZoyDGn9qkgNnlpGAt1CcJyjq0-2S5IUMAb0cNKS6raLKnFwyQI-IzxizqgzotMj1h_TW5D97MTbYjV0yRjQzqDsojOfh095S-A6cjjJBqjaitGnlaUOZ8ZMvaL1n3Mv0GgOV5cXhblbWw8VkEpoILJrmZj5XcHicrOBfFFeqpFFYbC8-BPGj',
    alt: 'Zona WFC dan Nugas Oasis x Yosusi',
  },
  {
    name: 'Family & Playground',
    icon: 'family_restroom',
    badge: 'Ramah Keluarga',
    badgeClass: 'bg-secondary-container text-on-secondary-container',
    desc: 'Posisi meja bundar luas di dekat playground balita yang aman terpantau, cocok untuk makan bersama keluarga.',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAiRBCuwby_3X4qjImArq6iJfuKbicEEcBHO0wwIDMHxvjYb0LjOsPUckizlyIrSImpTD_Oq4oZfhlg9ydwHuPcZB2ci_I2ygt2C-25kTA-Th6aVcKASKxbQcImgmLsMqErcZCis1463ykMKjbnquz45XR9SPeFah9neCnUe9mp_50OEZ4PWJC2nVkgykJ5SYyTfESsgyDuXTPP9hdH8fQi44d7r4tw9x2QUnFUuWQ',
    alt: 'Zona Family dan Playground',
  },
  {
    name: 'Sofa Santai & Casual',
    icon: 'weekend',
    badge: 'Full AC Sejuk',
    badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    desc: 'Deretan sofa bantalan empuk di ruang berpendingin udara, pilihan pas untuk nongkrong santai dan ngobrol lama.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5Bf91uhlawGzKvVHdw0pejl43iuPA9MmHertOTxRSFzFv2rX7L2LBuRaIvvFzQTMFV039H666d5FOSOjbqy-II0--cWUz0_Vor4nfk1ifGs7EFJ5wtXp5j1J8g7_Hu7JbAnzupBGEdcrLnDyGH3TCaU0Taer1lXu2iv1U917nt5CE37MKGK6dUv9fIbV_gw-5pRzf2Tcx1I-h8L0lAWwD2c4mCO_5AbLnB9uwF3U',
    alt: 'Sofa santai di ruang ber-AC',
  },
  {
    name: 'Outdoor Terrace',
    icon: 'deck',
    badge: 'Smoking / Vape OK',
    badgeClass: 'bg-surface-container-highest text-on-surface',
    desc: 'Balkon teras beratap terbuka dengan sirkulasi udara segar, ramah untuk area merokok maupun pengguna vape.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2t_b4VCnaTRpO4XmVU8HKLyYpOHo-A0E7SzonccM3SvEtdMPjjekiAT7UIM7d6WRyg4gkT94BbU41V1g3Ajbzzem_04uYqdforVcL2wYc97zAgMN-LvLcavWC-6Q7T4igoQbADe5Wibu8iETeOH_an7xfHIu7MYzRdbg05GCUmHjVI7DuMPNbZsP7kd5NVCEmOL0RPWDxq1n97RQX9ijku8qS3scQhH563macB-k',
    alt: 'Outdoor terrace dengan string lights',
  },
]

export const SESSION_TIMES = [
  'Pagi (09.00 - 11.30 WIB)',
  'Siang (11.30 - 15.00 WIB)',
  'Sore (15.00 - 18.00 WIB)',
  'Malam (18.00 - 21.30 WIB)',
]

export const PAX_OPTIONS = [
  { value: '1-2 Pax (Solo/Pasangan)', title: '1-2 Pax', sub: 'Solo/Pasangan' },
  { value: '3-5 Pax (Teman/Keluarga Inti)', title: '3-5 Pax', sub: 'Teman/Keluarga' },
  { value: '6-10 Pax (Arisan/Rapat Kerja)', title: '6-10 Pax', sub: 'Arisan/Rapat' },
  { value: '>10 Pax (Gathering/Ultah)', title: '>10 Pax', sub: 'Gathering/Ultah' },
]

export const PURPOSES = [
  'Kulineran/Nongkrong',
  'Nugas/Skripsi/WFC',
  'Ulang Tahun/Selebrasi',
  'Arisan/Rapat Komunitas',
]

export const EXTRA_FACILITIES = [
  'Butuh Kursi Bayi',
  'Colokan Tambahan',
  'Pre-order Menu',
  'Bawa Cake Ultah Sendiri',
]

export const RESERVATION_RULES = [
  'Toleransi keterlambatan 15 menit dari jadwal yang disepakati.',
  'Reschedule / Cancel tanpa denda maksimal H-1 jam sebelum kedatangan.',
  '100% Halal Ingredients untuk seluruh menu ramen, kopi, dan milktea.',
  'Fasilitas Parkir Luas tersedia di kawasan Ruko Metro Square.',
]

export const GROUP_PACKAGES = [
  {
    name: 'Paket Nugas Produktif',
    price: 'Rp 35.000',
    min: 'Min. 4 Orang',
    icon: 'laptop_chromebook',
    features: [
      '1 Signature Coffee / Milktea',
      '1 Snack Sharing Platter',
      'Prioritas Meja Colokan + Wi-Fi 100 Mbps',
    ],
    featured: false,
    waText: 'Paket Nugas Produktif (Rp 35.000/pax)',
  },
  {
    name: 'Family Joy & Kids Bento',
    price: 'Rp 48.000',
    min: 'Min. 5 Orang',
    featuredLabel: 'Favorit Keluarga',
    features: [
      'Pilihan Ramen Dewasa & Kids Bento',
      'Minuman Segar / Milktea untuk Semua',
      'Meja Bundar Dekat Playground Anak',
    ],
    featured: true,
    waText: 'Family Joy & Kids Bento (Rp 48.000/pax)',
  },
  {
    name: 'Kenyang Rame Ramen & Boba',
    price: 'Rp 55.000',
    min: 'Min. 8 Orang',
    icon: 'ramen_dining',
    features: [
      '1 Mangkuk Yosusi Ramen Pilihan',
      '1 Oasis Boba Milktea / Coffee',
      'Bonus Voucher Cemilan & Free Refill Ocha',
    ],
    featured: false,
    waText: 'Kenyang Rame Ramen & Boba (Rp 55.000/pax)',
  },
]

export const RESERVATION_FAQS = [
  {
    q: 'Apakah reservasi meja di Oasis x Yosusi memerlukan DP?',
    a: 'Untuk reservasi meja reguler (tanpa pre-order makanan/paket khusus), gratis tanpa DP. DP hanya diperlukan jika Anda memesan Paket Rombongan (>10 orang) atau melakukan pre-order menu agar hidangan langsung dimasak sebelum Anda tiba.',
  },
  {
    q: 'Berapa minimal tamu untuk melakukan reservasi?',
    a: 'Tidak ada minimal tamu! Anda bisa melakukan reservasi bahkan untuk 1-2 orang (misalnya untuk mengamankan spot meja WFC dengan colokan atau meja santai di akhir pekan).',
  },
  {
    q: 'Bisakah saya melakukan pre-order menu sebelum datang?',
    a: 'Tentu saja. Anda cukup mencentang opsi "Pre-order Menu" di formulir reservasi. Setelah mengirim formulir ke WhatsApp, admin kami akan mengirimkan daftar menu digital agar pesanan Anda siap tersaji tepat saat Anda tiba.',
  },
  {
    q: 'Bagaimana jika saya terlambat datang dari jadwal reservasi?',
    a: 'Kami memberikan toleransi keterlambatan hingga 15 menit. Jika ada kendala di jalan dan diperkirakan terlambat lebih dari 15 menit, mohon kabari admin via WhatsApp agar meja Anda tetap kami tahan.',
  },
]