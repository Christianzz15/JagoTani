const DummyKnowledge = [
  {
    id: "1",
    keywords: ["pupuk", "organik", "kompos", "cair", "poc", "membuat", "cara"],
    title: "Cara Membuat Pupuk Organik Cair (POC)",
    type: "video",
    uploadedBy: "Penyuluh Pertanian - Budi Santoso",
    description: "Panduan praktis membuat pupuk organik cair dari limbah rumah tangga untuk menyuburkan tanaman padi.",
    thumbnail: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "2",
    keywords: ["hama", "wereng", "coklat", "padi", "mengatasi", "obat", "pengendalian"],
    title: "Pengendalian Hama Wereng Coklat Terpadu",
    type: "artikel",
    uploadedBy: "Penyuluh Pertanian - Siti Aminah",
    description: "Langkah-langkah efektif mengenali dan mengatasi serangan hama wereng pada fase vegetatif padi.",
    thumbnail: "https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "3",
    keywords: ["pestisida", "nabati", "alami", "hama", "membuat", "resep"],
    title: "Resep Pestisida Nabati Ramah Lingkungan",
    type: "modul",
    uploadedBy: "Dinas Pertanian Daerah",
    description: "Modul lengkap pembuatan pestisida alami menggunakan bahan-bahan di sekitar kita.",
    thumbnail: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "4",
    keywords: ["penyakit", "tanaman", "daun", "kuning", "jamur", "bercak"],
    title: "Identifikasi Penyakit Daun pada Padi",
    type: "artikel",
    uploadedBy: "Klinik Pertanian JagoTani",
    description: "Cara mengidentifikasi penyakit bercak daun dan hawar daun bakteri serta penanganannya.",
    thumbnail: "https://images.unsplash.com/photo-1601646736468-b715560b45d0?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "5",
    keywords: ["irigasi", "sawah", "air", "pengairan", "kering", "musim"],
    title: "Manajemen Irigasi Sawah Musim Kemarau",
    type: "video",
    uploadedBy: "Penyuluh Pertanian - Ahmad Yani",
    description: "Teknik pengairan hemat air (AWD) untuk mempertahankan hasil panen di musim kemarau.",
    thumbnail: "https://images.unsplash.com/photo-1595841696650-6a053c153835?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "6",
    keywords: ["panen", "padi", "gabah", "mesin", "pasca panen", "tips"],
    title: "Tips Meminimalisir Kehilangan Hasil Saat Panen",
    type: "modul",
    uploadedBy: "Balai Pelatihan Pertanian",
    description: "Panduan pasca panen yang baik dan benar untuk menjaga kualitas gabah.",
    thumbnail: "https://images.unsplash.com/photo-1535090467336-9501f96eec89?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "7",
    keywords: ["benih", "unggul", "padi", "varietas", "bibit", "memilih"],
    title: "Mengenal Varietas Benih Padi Unggul Tahan Hama",
    type: "artikel",
    uploadedBy: "Pusat Penelitian Padi",
    description: "Daftar varietas benih padi terbaru yang memiliki ketahanan terhadap hama dan penyakit utama.",
    thumbnail: "https://images.unsplash.com/photo-1586521995568-39abaa0c2311?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "8",
    keywords: ["cabai", "rawit", "keriting", "tanam", "budidaya", "pupuk", "hama"],
    title: "Panduan Lengkap Budidaya Cabai Rawit",
    type: "video",
    uploadedBy: "Penyuluh Pertanian - Dewi Lestari",
    description: "Dari persiapan lahan hingga masa panen, budidaya cabai rawit yang menguntungkan.",
    thumbnail: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "9",
    keywords: ["tomat", "budidaya", "buah", "busuk", "hama"],
    title: "Cara Mengatasi Busuk Buah pada Tomat",
    type: "artikel",
    uploadedBy: "Penyuluh Pertanian - Budi Santoso",
    description: "Penyebab dan cara mengatasi penyakit busuk ujung buah (blossom end rot) pada tanaman tomat.",
    thumbnail: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "10",
    keywords: ["hidroponik", "modern", "sayur", "sistem", "nft", "nutrisi", "ab mix"],
    title: "Dasar-Dasar Pertanian Hidroponik Sistem NFT",
    type: "modul",
    uploadedBy: "JagoTani Academy",
    description: "Panduan memulai budidaya sayuran daun dengan sistem hidroponik NFT untuk pemula.",
    thumbnail: "https://images.unsplash.com/photo-1530836369250-ef71a3f5e48c?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "11",
    keywords: ["fermentasi", "organik", "mikroba", "em4", "tanah", "kesuburan"],
    title: "Meningkatkan Kesuburan Tanah dengan Fermentasi EM4",
    type: "video",
    uploadedBy: "Penyuluh Pertanian - Ahmad Yani",
    description: "Cara mengaplikasikan bakteri baik untuk mengembalikan kesuburan tanah sawah.",
    thumbnail: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "12",
    keywords: ["gulma", "rumput", "liar", "pengendalian", "herbisida", "menyiangi"],
    title: "Teknik Pengendalian Gulma Secara Efektif",
    type: "artikel",
    uploadedBy: "Balai Pelatihan Pertanian",
    description: "Perbandingan metode mekanis dan kimiawi dalam mengendalikan rumput liar di lahan sawah.",
    thumbnail: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80"
  }
];
