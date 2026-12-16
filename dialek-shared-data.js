// --------------------------------------------------------------------------
// 1. STRUCTURED KNOWLEDGE REPOSITORY
// --------------------------------------------------------------------------
const DOCUMENTS_DB = {
  'pta-03-psap-16': {
    id: 'pta-03-psap-16',
    pillar: 'regulasi',
    category: 'Standar Akuntansi',
    number: 'PTA 03 • PSAP 16',
    year: '2025',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Berlaku Efektif',
    statusTone: 'emerald',
    title: 'Petunjuk Teknis Akuntansi (PTA) 03 — Perjanjian Konsesi Jasa (PSAP 16)',
    summary: 'Pedoman teknis pengakuan, pengukuran, penyajian, dan pengungkapan transaksi perjanjian konsesi jasa pada pelaporan keuangan pemerintah sesuai PSAP 16 agar perlakuan aset konsesi, liabilitas, serta pendapatan konsesi seragam dan akuntabel.',
    highlights: [
      'Ketentuan identifikasi dan klasifikasi perjanjian konsesi jasa pada entitas pemberi konsesi.',
      'Prinsip pengukuran awal serta pengukuran lanjutan aset konsesi dan kewajiban/pendapatan konsesi.',
      'Panduan penyajian pos terkait dan pengungkapan wajib dalam Catatan atas Laporan Keuangan (CaLK).'
    ],
    driveUrl: 'https://drive.google.com/file/d/1scIaXozK7UcrVxk-2bg8sLvDrsgASWAI/view'
  },
  'pta-09-psap-17': {
    id: 'pta-09-psap-17',
    pillar: 'regulasi',
    category: 'Standar Akuntansi',
    number: 'PTA 09 • PSAP 17',
    year: '2025',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Berlaku Efektif',
    statusTone: 'emerald',
    title: 'Petunjuk Teknis Akuntansi (PTA) 09 — Properti Investasi (Bagian 1 — PSAP 17)',
    summary: 'Petunjuk teknis akuntansi terkait properti investasi berdasarkan PSAP 17 yang membantu unit akuntansi memahami kriteria pengakuan properti investasi, pembedaan dari aset tetap operasional maupun persediaan, serta mekanisme pencatatannya.',
    highlights: [
      'Kriteria pembedaan properti investasi dengan aset tetap operasional dan persediaan.',
      'Mekanisme pengakuan awal serta pengukuran nilai perolehan properti investasi.',
      'Acuan penerapan pencatatan akuntansi pada entitas pelaporan keuangan.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1_dj82F_v1DfJEONtV2QFb2Ax-ZRs8su9/view'
  },
  'pta-10-psap-17': {
    id: 'pta-10-psap-17',
    pillar: 'regulasi',
    category: 'Standar Akuntansi',
    number: 'PTA 10 • PSAP 17',
    year: '2025',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Berlaku Efektif',
    statusTone: 'emerald',
    title: 'Petunjuk Teknis Akuntansi (PTA) 10 — Properti Investasi (Bagian 2 — PSAP 17)',
    summary: 'Petunjuk teknis lanjutan penerapan PSAP 17 tentang Properti Investasi yang menguraikan perlakuan perubahan penggunaan, penghentian pengakuan/pelepasan aset, serta penyajian dan pengungkapan informasi dalam laporan keuangan.',
    highlights: [
      'Perlakuan perubahan penggunaan (transfer masuk atau keluar) properti investasi.',
      'Ketentuan penghentian pengakuan dan pelepasan aset properti investasi.',
      'Ketentuan penyajian pos neraca/laporan operasional dan pengungkapan pada CaLK.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1TTqzRTvbtmD6xqbT9EqlpbqsVzAgNn-8/view'
  },
  'pta-36-psap-18-ptnp': {
    id: 'pta-36-psap-18-ptnp',
    pillar: 'regulasi',
    category: 'Standar Akuntansi',
    number: 'PTA 36 (Rev. ke-1) • S-272/PB/2026',
    year: '2026',
    issuer: 'Direktorat Jenderal Perbendaharaan / Dit. APK',
    status: 'Efektif TA 2026',
    statusTone: 'emerald',
    title: 'PTA 36 tentang Implementasi PSAP 18 PTNP (Pendapatan dari Transaksi Nonpertukaran pada Pemerintah Pusat — Revisi Kesatu)',
    summary: 'Pedoman implementasi penuh PSAP Nomor 18 (PMK 122/2024) mulai Tahun Anggaran 2026 yang memperluas cakupan dari perpajakan menjadi transaksi perpajakan, kepabeanan dan cukai, PNBP nonpertukaran, serta pendapatan hibah (termasuk BLU) pada K/L dan BUN.',
    highlights: [
      'Klasifikasi pendapatan pertukaran (status 1) dan nonpertukaran (status 2) serta koreksi status akun 42xxxx pada SAKTI dan SPAN.',
      'Perlakuan perpajakan (deposit pajak 411618, Pbk, Coretax, peristiwa setelah tanggal pelaporan dengan cut off 30 April) serta kepabeanan & cukai (VPCV/VPT, CK-2/CK-3).',
      'PNBP nonpertukaran, identifikasi persyaratan vs pembatasan hibah, akun baru 219215, serta ketentuan transisi retrospektif (akun 391119) dan penyajian/pengungkapan CaLK.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1a8BMt7L-A9KzuWq7FwO3Rq9hwE8kSStk/view'
  },
  'pta-38-psap-19-pengaturan-bersama': {
    id: 'pta-38-psap-19-pengaturan-bersama',
    pillar: 'regulasi',
    category: 'Standar Akuntansi',
    number: 'PTA 38 • PSAP 19',
    year: '2026',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Direktori Standar',
    statusTone: 'blue',
    title: 'PTA 38 tentang Implementasi PSAP 19 Pengaturan Bersama',
    summary: 'Acuan petunjuk teknis penerapan Pernyataan Standar Akuntansi Pemerintahan (PSAP) Nomor 19 mengenai Pengaturan Bersama (operasi bersama dan ventura bersama) bagi entitas akuntansi dan pelaporan keuangan pemerintahan.',
    highlights: [
      'Identifikasi dan klasifikasi pengaturan bersama (operasi bersama vs ventura bersama) sesuai PSAP 19.',
      'Prinsip pengakuan hak, kewajiban, pendapatan, beban, serta aset/bagian kepentingan dalam pengaturan bersama.',
      'Ketentuan penyajian pos terkait dan pengungkapan dalam Catatan atas Laporan Keuangan (CaLK).'
    ],
    driveUrl: 'https://drive.google.com/file/d/1byqZrTaaIdWBhykN9J8XDQ1AVPIS7f2x/view?usp=drive_link'
  },
  'kepdirjen-bas-kebijakan-teknis': {
    id: 'kepdirjen-bas-kebijakan-teknis',
    pillar: 'regulasi',
    category: 'Peraturan Perbendaharaan',
    number: 'KEP-PB • Pemutakhiran BAS',
    year: '',
    issuer: 'Direktorat Jenderal Perbendaharaan (Kemenkeu RI)',
    status: 'Repositori Drive',
    statusTone: 'emerald',
    title: 'Pemutakhiran Bagan Akun Standar (BAS) & Penetapan Kebijakan Teknis',
    summary: 'Himpunan Keputusan Direktur Jenderal Perbendaharaan yang menetapkan pemutakhiran struktur dan kodefikasi segmen Bagan Akun Standar (BAS) serta kebijakan teknis akuntansi dan pelaporan keuangan guna menyelaraskan pencatatan pada SAKTI dan SPAN dengan perkembangan regulasi dan standar akuntansi.',
    highlights: [
      'Penambahan, perubahan, atau penonaktifan kode akun pada segmen belanja, pendapatan, aset, kewajiban, dan ekuitas sesuai kebutuhan transaksi terkini.',
      'Penetapan kebijakan teknis operasional sebagai rujukan validasi jurnal, rekonsiliasi data, dan konsolidasi laporan keuangan.',
      'Diakses melalui folder repositori Kepdirjen Perbendaharaan untuk memastikan penggunaan kode akun yang mutakhir dan tepat.'
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1r4WCSknybNXoLuvXyd-yKnos6gyfjq3G?usp=sharing'
  },
  'se-surat-penyampaian-pta-kanwil': {
    id: 'se-surat-penyampaian-pta-kanwil',
    pillar: 'regulasi',
    category: 'Peraturan Perbendaharaan',
    number: 'SE & Surat Penyampaian PTA / Kanwil',
    year: '',
    issuer: 'Kantor Pusat DJPb & Kanwil DJPb Provinsi Lampung',
    status: 'Wajib Dipedomani',
    statusTone: 'maroon',
    title: 'Surat Edaran & Surat Penyampaian PTA / Kanwil DJPb Lampung',
    summary: 'Kumpulan Surat Edaran, surat penyampaian Petunjuk Teknis Akuntansi (PTA), serta surat kedinasan Kanwil DJPb Provinsi Lampung yang memuat arahan implementasi kebijakan, tenggat waktu pelaporan, dan langkah teknis pembinaan akuntansi bagi Satker K/L di wilayah Lampung.',
    highlights: [
      'Penyampaian pedoman teknis dan pembaruan ketentuan akuntansi dari Ditjen Perbendaharaan kepada unit akuntansi dan pelaporan.',
      'Penegasan jadwal, tata cara penyampaian/unggah dokumen pelaporan, serta mitigasi kendala pada periode pelaporan berjalan.',
      'Menjadi acuan koordinasi dan kepatuhan Satker lingkup Kanwil DJPb Provinsi Lampung dalam menindaklanjuti regulasi pusat.'
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1TsrxTn0NzJYgZwS1GwFVm9HJsJkIiduS'
  },
  'telaah-lk-sem1-2026': {
    id: 'telaah-lk-sem1-2026',
    pillar: 'beranda',
    category: 'Telaah LK',
    number: 'LAP-TELAAH/WPB.08/2026',
    year: '2026',
    issuer: 'Bidang PAPK Kanwil DJPb Provinsi Lampung',
    status: 'Terbaru',
    statusTone: 'emerald',
    title: 'Hasil Telaah Laporan Keuangan Periode Semester I Tahun 2026',
    summary: 'Kompilasi catatan hasil telaah atas penyusunan Laporan Keuangan Satker K/L Semester I Tahun 2026 lingkup Provinsi Lampung sebagai bahan evaluasi dan perbaikan kualitas penyusunan LK Triwulan III Tahun 2026.',
    highlights: [
      'Identifikasi saldo tidak normal dan akun sementara yang belum terselesaikan pada Neraca Semester I 2026.',
      'Evaluasi kesesuaian pengungkapan pada Catatan atas Laporan Keuangan (CaLK) Satker.',
      'Rekomendasi tindak lanjut perbaikan sebelum periode penyusunan LK Triwulan III 2026.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1ppue0qky5iPipFAwIXRx928nm_wA_2Zb/view'
  },
  'juknis-akuntansi-35': {
    id: 'juknis-akuntansi-35',
    pillar: 'regulasi',
    category: 'Juknis Akuntansi',
    number: 'Juknis Akuntansi Nomor 35',
    year: '2025',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Berlaku Efektif',
    statusTone: 'emerald',
    title: 'Petunjuk Teknis Akuntansi 35 — Prosedur Analitis Laporan Keuangan pada Kementerian Negara/Lembaga',
    summary: 'Pedoman pelaksanaan prosedur analitis laporan keuangan bagi unit akuntansi K/L untuk mendeteksi anomali saldo, kewajaran hubungan antar pos laporan keuangan (LRA, LO, Neraca, LPE), dan meningkatkan keandalan LKKL.',
    highlights: [
      'Teknik analisis komparatif antar periode dan analisis rasio antar pos laporan keuangan.',
      'Langkah verifikasi kewajaran transaksi akrual dan pengungkapan memadai dalam CaLK.',
      'Panduan kertas kerja prosedur analitis bagi UAKPA hingga UAPA.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1CsVwel_7l8kA4nEgnizbZduxIcR_eyum/view?usp=drive_link'
  },
  'pmk-100-2025': {
    id: 'pmk-100-2025',
    pillar: 'regulasi',
    category: 'PMK & PSAP',
    number: 'PMK',
    year: '2025',
    issuer: 'Menteri Keuangan Republik Indonesia',
    status: 'Berlaku Efektif',
    statusTone: 'emerald',
    title: 'Peraturan Menteri Keuangan tentang Kebijakan Akuntansi Pemerintah Pusat',
    summary: 'Regulasi pokok kebijakan akuntansi yang menjadi acuan bagi entitas akuntansi dan entitas pelaporan pemerintah pusat dalam pengakuan, pengukuran, penyajian, dan pengungkapan unsur laporan keuangan.',
    highlights: [
      'Penyelarasan kebijakan akuntansi pemerintah pusat dengan pembaruan Pernyataan Standar Akuntansi Pemerintahan (PSAP).',
      'Pengaturan perlakuan akuntansi aset, kewajiban, ekuitas, pendapatan-LRA/LO, serta beban.',
      'Menjadi rujukan utama penyusunan LKKL dan LKPP.'
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1HX7ySGxp58nDAgWgV6_q4uqg493ZBNmJ'
  },
  'juknis-19-rev3': {
    id: 'juknis-19-rev3',
    pillar: 'regulasi',
    category: 'Juknis Akuntansi',
    number: 'Juknis Akuntansi 19 • Revisi Ketiga',
    year: '2025',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Berlaku Efektif',
    statusTone: 'emerald',
    title: 'Petunjuk Teknis Akuntansi Nomor 19 (Revisi Ketiga) — Identifikasi dan Eliminasi Transaksi Resiprokal',
    summary: 'Pembaruan mutakhir tata cara identifikasi, pencatatan, konfirmasi, dan eliminasi transaksi resiprokal antar entitas pelaporan dalam lingkup Pemerintah Pusat guna menghasilkan LKPP yang bebas dari pencatatan ganda.',
    highlights: [
      'Menggantikan dan menyempurnakan ketentuan pada Revisi Kesatu dan Revisi Kedua Juknis Akuntansi 19.',
      'Cakupan transaksi resiprokal pendapatan dan beban antar Satker K/L maupun BUN.',
      'Mekanisme kertas kerja eliminasi pada tingkat konsolidasian.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1WjMPQxcJy7VSg5PqUJ3yHEeXkcZdSPtY/view?usp=drive_link'
  },
  'juknis-19-rev2': {
    id: 'juknis-19-rev2',
    pillar: 'regulasi',
    category: 'Juknis Akuntansi',
    number: 'Juknis Akuntansi 19 • Revisi Kedua',
    year: '2024',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Diubah oleh Revisi ke-3',
    statusTone: 'amber',
    title: 'Revisi Kedua Petunjuk Teknis Akuntansi Nomor 19 tentang Identifikasi dan Eliminasi Transaksi Resiprokal',
    summary: 'Versi revisi kedua pedoman identifikasi dan eliminasi transaksi resiprokal pada LKKL dan LKPP sebelum diterbitkannya Revisi Ketiga.',
    highlights: [
      'Referensi historis atas penyesuaian mekanisme identifikasi akun resiprokal.',
      'Catatan Status Hukum: Untuk penerapan tahun berjalan, harap merujuk pada Juknis Akuntansi 19 Revisi Ketiga.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1GN6tq41V1lZF0Tb2oPQgWzPfyUIeb5Qq/view?usp=drive_link'
  },
  'juknis-akuntansi-26': {
    id: 'juknis-akuntansi-26',
    pillar: 'regulasi',
    category: 'Juknis Akuntansi',
    number: 'Juknis Akuntansi Nomor 26',
    year: '2024',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Berlaku Efektif',
    statusTone: 'emerald',
    title: 'Petunjuk Teknis Akuntansi 26 — Pencatatan BMN (Persediaan dan Aset Tetap) pada Masa Transisi Penyusunan LK Audited',
    summary: 'Panduan perlakuan akuntansi dan teknis pencatatan Barang Milik Negara berupa Persediaan dan Aset Tetap pada masa transisi penyelesaian Laporan Keuangan Audited.',
    highlights: [
      'Tata cara pencatatan penyesuaian BMN setelah periode Unaudited menuju Audited.',
      'Sinkronisasi saldo antara Modul Persediaan, Modul Aset Tetap, dan Modul GLP pada aplikasi SAKTI.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1uqwNXZ9K0et75w5jUB_Uobdni1_zXPgZ/view?usp=drive_link'
  },
  'juknis-19-rev1': {
    id: 'juknis-19-rev1',
    pillar: 'regulasi',
    category: 'Juknis Akuntansi',
    number: 'Juknis Akuntansi 19 • Revisi Kesatu',
    year: '2023',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Diubah oleh Revisi ke-2 & ke-3',
    statusTone: 'amber',
    title: 'Revisi Kesatu Petunjuk Teknis Akuntansi 19 tentang Identifikasi dan Eliminasi Transaksi Resiprokal pada LKKL dan LKPP',
    summary: 'Dokumen historis revisi pertama pengaturan transaksi resiprokal antar entitas akuntansi/pelaporan pada LKKL dan LKPP.',
    highlights: [
      'Disimpan sebagai arsip referensi jejak perubahan kebijakan akuntansi resiprokal.',
      'Gunakan Juknis Akuntansi 19 Revisi Ketiga sebagai acuan operasional terkini.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1-abC3ZhnvkGDBCb7x1nNDwLr9n36TbBT/view?usp=drive_link'
  },
  'juknis-akuntansi-25': {
    id: 'juknis-akuntansi-25',
    pillar: 'regulasi',
    category: 'Juknis Akuntansi',
    number: 'Juknis Akuntansi Nomor 25',
    year: '2024',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Berlaku Efektif',
    statusTone: 'emerald',
    title: 'Petunjuk Teknis Akuntansi 25 — Persediaan dalam Proses, Persediaan yang Tidak Dikuasai, dan KDP/ATB dalam Pengerjaan yang Dihentikan',
    summary: 'Pedoman pengakuan, pengukuran, reklasifikasi, dan pengungkapan atas persediaan dalam proses, persediaan yang tidak dikuasai entitas, serta Konstruksi Dalam Pengerjaan (KDP) dan Aset Tak Berwujud (ATB) yang dihentikan sementara maupun permanen.',
    highlights: [
      'Kriteria penghentian sementara vs penghentian permanen KDP dan ATB dalam pengerjaan.',
      'Perlakuan pencatatan persediaan dalam proses pada akhir periode pelaporan.',
      'Standar pengungkapan memadai dalam Catatan atas Laporan Keuangan (CaLK).'
    ],
    driveUrl: 'https://drive.google.com/file/d/1IEMuOD3C8Pyj8NI37Hic6bbQvnERHr9T/view?usp=drive_link'
  },
  'pengumuman-lkkl-2025': {
    id: 'pengumuman-lkkl-2025',
    title: 'Surat Kanwil DJPb Provinsi Lampung No. S-347/WPB.08/2025',
    category: 'Pengumuman • LKKL 2024 Audited',
    number: 'S-347/WPB.08/2025',
    year: '2025',
    issuer: 'Kanwil DJPb Provinsi Lampung',
    status: 'Resmi',
    statusTone: 'maroon',
    summary: 'Penyampaian Surat Dirjen Perbendaharaan No. S-95/PB/2025 (21 Maret 2025) tentang Pelaksanaan Koreksi Data/Transaksi dan Penyampaian LKKL Tahun 2024 Audited (batas akhir 9 Mei 2025) serta Apresiasi LKKL Tingkat UAPPA-W Tahun 2024 Unaudited.',
    highlights: [
      'Batas waktu penyampaian LKKL paling lambat 9 Mei 2025 sesuai Surat Dirjen Perbendaharaan No. S-95/PB/2025 tanggal 21 Maret 2025.',
      'LKKL Tingkat UAPPA-W Tahun 2024 Audited dikirim via email sughat.papk.psapp@gmail.com dan Surat Pengantar LK diunggah di MonSAKTI paling lambat 9 Mei 2025.',
      'Seluruh satker melakukan tutup periode 14 pada Aplikasi SAKTI agar data di MonSAKTI bersifat final.',
      'Memastikan kesamaan data antara salinan digital LKKL Tahun 2024 Audited dan Aplikasi MonSAKTI.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1Vw2XKmyh7461b20q4zwEMTfmhO6rLC4m/view'
  },
  'agenda-bimtek-nkf': {
    id: 'agenda-bimtek-nkf',
    pillar: 'panduan',
    category: 'Agenda Bimtek',
    number: 'BIMTEK-APK/NKF/2025',
    year: '2025',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Materi Tersedia',
    statusTone: 'blue',
    title: 'Bimbingan Akuntansi Online: Langkah Strategis Persiapan Rekonsiliasi Tripartit & Aplikasi Nota Kesepakatan Final (NKF)',
    summary: 'Sesi bimbingan teknis daring mengenai mekanisme rekonsiliasi tripartit dan tata cara pengoperasian Aplikasi Nota Kesepakatan Final (NKF) bagi penyusun laporan keuangan.',
    highlights: [
      'Tautan ruang pertemuan daring: https://s.id/apk_online',
      'Pengisian daftar hadir peserta dilakukan melalui tautan resmi pada pengumuman kegiatan.'
    ],
    driveUrl: 'https://s.id/apk_online'
  },
  'sap-psap': {
    id: 'sap-psap',
    pillar: 'regulasi',
    category: 'Standar Akuntansi',
    number: 'PSAP 01 s.d. PSAP 19',
    year: '2025',
    issuer: 'Komite Standar Akuntansi Pemerintahan (KSAP)',
    status: 'Repositori Utama',
    statusTone: 'emerald',
    title: 'Pernyataan Standar Akuntansi Pemerintahan (PSAP)',
    summary: 'Kumpulan lengkap Pernyataan Standar Akuntansi Pemerintahan berbasis akrual mulai dari PSAP 01 (Penyajian Laporan Keuangan) hingga PSAP 18 dan PSAP 19.',
    highlights: [
      'Mencakup Kerangka Konseptual Akuntansi Pemerintahan dan seluruh PSAP aktif.',
      'Tersedia dalam format PDF terindeks pada repositori Google Drive Bidang PAPK.'
    ],
    driveUrl: 'https://drive.google.com/drive/folders/16G_PMRE7kw_hZlOlWFKidEJCsvj2x0WE'
  },
  'sap-bultek': {
    id: 'sap-bultek',
    pillar: 'regulasi',
    category: 'Standar Akuntansi',
    number: 'Buletin Teknis SAP',
    year: '2025',
    issuer: 'Komite Standar Akuntansi Pemerintahan (KSAP)',
    status: 'Berlaku Efektif',
    statusTone: 'emerald',
    title: 'Buletin Teknis Akuntansi Pemerintahan (Bultek)',
    summary: 'Informasi teknis yang diterbitkan oleh KSAP untuk memberikan penjelasan dan pedoman teknis atas penerapan PSAP pada transaksi spesifik pemerintahan.',
    highlights: [
      'Penjelasan rinci penyusunan neraca awal, penyusutan aset tetap, akuntansi hibah, dan piutang.',
      'Membantu menyelesaikan permasalahan teknis pencatatan di tingkat Satker dan Pemda.'
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1bjtzA3SzJL1YIfghCVnrwsZTPeAMDazU'
  },
  'sap-isap': {
    id: 'sap-isap',
    pillar: 'regulasi',
    category: 'Standar Akuntansi',
    number: 'Interpretasi SAP (ISAP)',
    year: '2025',
    issuer: 'Komite Standar Akuntansi Pemerintahan (KSAP)',
    status: 'Berlaku Efektif',
    statusTone: 'emerald',
    title: 'Interpretasi Standar Akuntansi Pemerintahan (ISAP)',
    summary: 'Klarifikasi, penjelasan, dan uraian lebih lanjut atas Pernyataan Standar Akuntansi Pemerintahan yang diterbitkan oleh KSAP untuk mencegah keragaman interpretasi.',
    highlights: [
      'Penegasan perlakuan akuntansi atas ketentuan spesifik dalam PSAP.',
      'Acuan resmi bagi penyusun laporan keuangan dan aparat pemeriksa.'
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1dlHCwGKyUUHBNltlxLYa4sOtlRiSW40K'
  },
  'sap-juknis': {
    id: 'sap-juknis',
    pillar: 'regulasi',
    category: 'Standar Akuntansi',
    number: 'Juknis & PTA 01 – 38',
    year: '2026',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Mutakhir',
    statusTone: 'emerald',
    title: 'Petunjuk Teknis Akuntansi (Juknis & PTA) Pemerintah Pusat',
    summary: 'Kumpulan lengkap Petunjuk Teknis Akuntansi yang diterbitkan Dit. APK DJPb, termasuk PTA 03 (PSAP 16), PTA 09 & 10 (PSAP 17), PTA 36 Rev. ke-1 (PSAP 18 PTNP), PTA 38 (PSAP 19 Pengaturan Bersama), Juknis 19 Revisi ke-3, Juknis 25, Juknis 26, dan Juknis 35.',
    highlights: [
      'Dilengkapi contoh ilustrasi jurnal anggaran (LRA) dan jurnal finansial/akrual (LO & Neraca).',
      'Diperbarui secara berkala mengikuti dinamika transaksi APBN dan standar akuntansi terkini.'
    ],
    driveUrl: 'https://drive.google.com/drive/folders/1lxb2iQQy7S2Z1z07DcU7AUM6C6pVBJ0Q'
  },
  'kajian-sem1-2024': {
    id: 'kajian-sem1-2024',
    pillar: 'publikasi',
    category: 'Kajian Bidang PAPK',
    number: 'KAJIAN-PAPK/SEM-I/2024',
    year: '2024',
    issuer: 'Bidang PAPK Kanwil DJPb Provinsi Lampung',
    status: 'Naskah Lengkap',
    statusTone: 'emerald',
    title: 'Analisis Tematik Semester I 2024: Belanja Modal (Akun 52), Aset Tetap (Akun 13), dan Anomali Penurunan Nilai Aset Tetap serta Pengungkapannya pada Laporan Keuangan Pemda Provinsi Lampung (2017–2023)',
    summary: 'Kajian atas pengelolaan belanja modal, pencatatan aset tetap, serta anomali penurunan nilai aset tetap dan pengungkapannya pada laporan keuangan entitas pelaporan Pemerintah Daerah di Provinsi Lampung periode 2017–2023.',
    highlights: [
      'Evaluasi kesesuaian klasifikasi Belanja Modal (kelompok 52) dan pencatatan Aset Tetap (kelompok 13).',
      'Identifikasi anomali penurunan nilai aset tetap serta ketepatan pengungkapannya pada LKPD.',
      'Periode observasi: Tahun 2017–2023 pada entitas pelaporan Pemda di Provinsi Lampung.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1q7ysahkrAq9owr3d56-oruDwTqqcEgc2/view'
  },
  'kajian-sem2-2024': {
    id: 'kajian-sem2-2024',
    pillar: 'publikasi',
    category: 'Kajian Bidang PAPK',
    number: 'KAJIAN-PAPK/SEM-II/2024',
    year: '2024',
    issuer: 'Bidang PAPK Kanwil DJPb Provinsi Lampung',
    status: 'Naskah Lengkap',
    statusTone: 'emerald',
    title: 'Analisis Tematik Semester II 2024: Asas Legalitas Peraturan Daerah dalam Pengelolaan Keuangan Daerah, Rasio Kemandirian, dan Kecukupan Kas di Pemda Lingkup Provinsi Lampung',
    summary: 'Kajian tematik mengenai aspek legalitas peraturan daerah dalam pengelolaan keuangan daerah serta analisis rasio kemandirian dan kecukupan kas pada Pemerintah Daerah lingkup Provinsi Lampung.',
    highlights: [
      'Tinjauan asas legalitas Perda dalam tata kelola dan pengelolaan keuangan daerah.',
      'Analisis rasio kemandirian keuangan daerah dan tingkat kecukupan kas.',
      'Rekomendasi penguatan tata kelola fiskal bagi Pemda lingkup Provinsi Lampung.'
    ],
    driveUrl: 'https://drive.google.com/file/d/115WxUjNxJ-UHCimxQwmoz7nJpHPXMMg6/view'
  },
  'kajian-sem1-2025': {
    id: 'kajian-sem1-2025',
    pillar: 'publikasi',
    category: 'Kajian Bidang PAPK',
    number: 'KAJIAN-PAPK/SEM-I/2025',
    year: '2025',
    issuer: 'Bidang PAPK Kanwil DJPb Provinsi Lampung',
    status: 'Naskah Lengkap',
    statusTone: 'emerald',
    title: 'Analisis Tematik Semester I 2025: Pola Penggunaan Dana Transfer ke Daerah dari Arus Kas Keluar Aktivitas Operasi, Investasi, dan Pendanaan atau Pembiayaan terhadap Pengentasan Kemiskinan dan Pengangguran di Pemda Lingkup Provinsi Lampung 2024',
    summary: 'Analisis pola penggunaan dana Transfer ke Daerah (TKD) berdasarkan arus kas keluar aktivitas operasi, investasi, serta pendanaan atau pembiayaan dan keterkaitannya dengan pengentasan kemiskinan dan pengangguran di Pemda lingkup Provinsi Lampung periode 2024.',
    highlights: [
      'Pemetaan arus kas keluar aktivitas operasi, investasi, serta pendanaan/pembiayaan terkait penggunaan dana TKD.',
      'Kajian keterkaitan pola belanja/arus kas daerah dengan indikator kemiskinan dan pengangguran.',
      'Periode data: Tahun 2017–2024 di Pemerintah Daerah lingkup Provinsi Lampung.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1tCA6z-xdoK-5Sv-Cuoun5a2mKK2vWQav/view'
  },
  'kajian-sem2-2025': {
    id: 'kajian-sem2-2025',
    pillar: 'publikasi',
    category: 'Kajian Bidang PAPK',
    number: 'KAJIAN-PAPK/SEM-II/2025',
    year: '2025',
    issuer: 'Bidang PAPK Kanwil DJPb Provinsi Lampung',
    status: 'Naskah Lengkap',
    statusTone: 'emerald',
    title: 'Analisis Tematik Semester II 2025: Lima Asas Administrasi Pajak Daerah untuk Manajemen dan Akuntansi Piutang PBB-P2 di Pemda Lingkup Provinsi Lampung',
    summary: 'Kajian mendalam mengenai optimalisasi manajemen dan penyajian akuntansi piutang Pajak Bumi dan Bangunan Perdesaan dan Perkotaan (PBB-P2) pada Pemerintah Daerah di Provinsi Lampung.',
    highlights: [
      'Evaluasi validitas basis data wajib pajak dan kualitas penyisihan piutang PBB-P2.',
      'Penerapan lima asas administrasi perpajakan daerah untuk akuntabilitas Neraca Pemda.',
      'Dirumuskan bersama narasumber Bapenda kabupaten/kota se-Provinsi Lampung.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1uC-VamEYiTcQ-qwKXGG0X-W1FhvhzmY7/view'
  },
  'paparan-dkt-2025': {
    id: 'paparan-dkt-2025',
    pillar: 'publikasi',
    category: 'Materi Paparan DKT',
    number: 'PAPARAN-DKT/WPB.08/2025',
    year: '2025',
    issuer: 'Bidang PAPK Kanwil DJPb Provinsi Lampung',
    status: 'Slide Presentasi',
    statusTone: 'blue',
    title: 'Materi Paparan DKT Analisis Tematik Semester II 2025 (Manajemen & Akuntansi Piutang PBB-P2)',
    summary: 'Bahan tayang Diskusi Kelompok Terpumpun (DKT) yang memetakan tantangan tata kelola piutang pajak daerah dan rekomendasi kebijakan akuntansi.',
    highlights: [
      'Statistik perkembangan saldo piutang PBB-P2 pemerintah daerah di Provinsi Lampung.',
      'Matriks identifikasi masalah administrasi dan rekomendasi perbaikan.'
    ],
    driveUrl: 'https://drive.google.com/drive/u/2/folders/1o4BnCSoim_MJfzzo5hMyFTtCG7LAI-jH'
  },
  'notula-dkt-2025': {
    id: 'notula-dkt-2025',
    pillar: 'publikasi',
    category: 'Notula DKT',
    number: 'NOTULA-DKT/WPB.08/2025',
    year: '2025',
    issuer: 'Bidang PAPK Kanwil DJPb Provinsi Lampung',
    status: 'Dokumentasi Resmi',
    statusTone: 'emerald',
    title: 'Notula Diskusi Kelompok Terpumpun (DKT) Analisis Tematik Semester II 2025',
    summary: 'Catatan resmi jalannya diskusi, tanggapan perangkat daerah pengelola pendapatan, serta kesepakatan tindak lanjut DKT Analisis Tematik Semester II 2025.',
    highlights: [
      'Merangkum masukan teknis dari BPKAD dan Bapenda lingkup Provinsi Lampung.',
      'Menjadi lampiran penguat naskah kajian fiskal regional.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1NRzxmTI0AJQTYPZWwbMyH0KvzZp9P16w/view'
  },
  'kajian-psap18-2025': {
    id: 'kajian-psap18-2025',
    pillar: 'publikasi',
    category: 'Kajian Pengembangan SAP',
    number: 'KAJIAN-APK/PSAP18/2025',
    year: '2025',
    issuer: 'Direktorat Akuntansi dan Pelaporan Keuangan (Dit. APK)',
    status: 'Publikasi Nasional',
    statusTone: 'emerald',
    title: 'Kajian Pengembangan SAP Dit. APK 2025: Analisis Dampak Penerapan PSAP 18',
    summary: 'Kajian kesiapan sistem, proses bisnis, dan dampak penerapan PSAP Nomor 18 (Pendapatan dari Transaksi Nonpertukaran) terhadap pelaporan keuangan entitas pemerintah.',
    highlights: [
      'Analisis kesenjangan (gap analysis) kebijakan akuntansi eksisting terhadap ketentuan PSAP 18.',
      'Identifikasi kebutuhan penyesuaian Bagan Akun Standar dan modul aplikasi SAKTI.'
    ],
    driveUrl: 'https://drive.google.com/file/d/1Ff8xO8XSguhUJacQsIpYZeP9MZqu22d6/view'
  }
};

const HOME_UPDATE_IDS = [
  'pta-03-psap-16',
  'pta-09-psap-17',
  'pta-10-psap-17',
  'pta-36-psap-18-ptnp',
  'pta-38-psap-19-pengaturan-bersama',
  'telaah-lk-sem1-2026',
  'juknis-akuntansi-35',
  'pmk-100-2025',
  'juknis-19-rev3',
  'juknis-19-rev2',
  'juknis-akuntansi-26',
  'juknis-19-rev1',
  'juknis-akuntansi-25'
];

const SAP_REPOSITORY_IDS = [
  'pta-03-psap-16',
  'pta-09-psap-17',
  'pta-10-psap-17',
  'pta-36-psap-18-ptnp',
  'pta-38-psap-19-pengaturan-bersama',
  'sap-psap',
  'sap-bultek',
  'sap-isap',
  'sap-juknis',
  'juknis-akuntansi-35',
  'juknis-19-rev3',
  'juknis-akuntansi-26',
  'juknis-akuntansi-25'
];

const PERATURAN_ITEMS = [
  {
    type: 'PMK',
    code: 'PMK Nomor 100 Tahun 2025',
    title: 'Kebijakan Akuntansi Pemerintah Pusat',
    desc: 'Pedoman kebijakan pengakuan, pengukuran, penyajian, dan pengungkapan transaksi keuangan Pemerintah Pusat.',
    status: 'Berlaku Efektif',
    docId: 'pmk-100-2025',
    driveUrl: 'https://drive.google.com/drive/folders/1HX7ySGxp58nDAgWgV6_q4uqg493ZBNmJ'
  },
  {
    type: 'Perdirjen',
    code: 'Perdirjen Perbendaharaan (PER-PB)',
    title: 'Pedoman Rekonsiliasi, Penyusunan, dan Penyampaian LKKL',
    desc: 'Kumpulan Peraturan Direktur Jenderal Perbendaharaan terkait tata cara rekonsiliasi data SAKTI-SPAN dan penyusunan CaLK.',
    status: 'Repositori Drive',
    docId: 'pengumuman-lkkl-2025',
    driveUrl: 'https://drive.google.com/drive/folders/1EdSZ7-fMivVu6zSWbMe5mDWLBxkTg30e'
  },
  {
    type: 'Kepdirjen',
    code: 'Kepdirjen Perbendaharaan (KEP-PB)',
    title: 'Pemutakhiran Bagan Akun Standar (BAS) & Penetapan Kebijakan Teknis',
    desc: 'Keputusan Dirjen Perbendaharaan mengenai kodefikasi segmen akun belanja, pendapatan, aset, dan kewajiban.',
    status: 'Repositori Drive',
    docId: 'kepdirjen-bas-kebijakan-teknis',
    driveUrl: 'https://drive.google.com/drive/folders/1r4WCSknybNXoLuvXyd-yKnos6gyfjq3G?usp=sharing'
  },
  {
    type: 'Lainnya',
    code: 'S-272/PB/2026 & S-347/WPB.08/2025',
    title: 'Surat Edaran & Surat Penyampaian PTA / Kanwil DJPb Lampung',
    desc: 'Kumpulan Surat Penyampaian Petunjuk Teknis Akuntansi, Surat Edaran, dan Surat Kepala Kanwil DJPb Lampung.',
    status: 'Wajib Dipedomani',
    docId: 'se-surat-penyampaian-pta-kanwil',
    driveUrl: 'https://drive.google.com/drive/folders/1TsrxTn0NzJYgZwS1GwFVm9HJsJkIiduS'
  }
];

const BUKU_HKPD_ITEMS = [
  {
    quarter: 'Triwulan II Tahun 2025',
    year: '2025',
    publisher: 'DJPK Kemenkeu RI',
    desc: 'Himpunan peraturan dan kebijakan pelaksanaan Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah periode April–Juni 2025.',
    driveUrl: 'https://drive.google.com/file/d/16QxHVTzMJUFMvoXWqiUcXQKCNVZ7_WDL/view'
  },
  {
    quarter: 'Triwulan I Tahun 2025',
    year: '2025',
    publisher: 'DJPK Kemenkeu RI',
    desc: 'Kompilasi regulasi pelaksanaan HKPD, Transfer ke Daerah (TKD), dan pajak/retribusi daerah periode Januari–Maret 2025.',
    driveUrl: 'https://drive.google.com/file/d/1tPFzuXQ2EuH7wH59VAtjEMXD_WvBoJHI/view'
  },
  {
    quarter: 'Triwulan IV Tahun 2024',
    year: '2024',
    publisher: 'DJPK Kemenkeu RI',
    desc: 'Kompilasi regulasi penutupan tahun anggaran dan pengelolaan keuangan daerah periode Oktober–Desember 2024.',
    driveUrl: 'https://drive.google.com/file/d/15N4_aqJ-8VJUeP3Q7U8NJrasRmgboX3a/view'
  },
  {
    quarter: 'Triwulan III Tahun 2024',
    year: '2024',
    publisher: 'DJPK Kemenkeu RI',
    desc: 'Himpunan kebijakan teknis pelaksanaan HKPD dan sinergi fiskal pusat-daerah periode Juli–September 2024.',
    driveUrl: 'https://drive.google.com/file/d/11lkgkaq4hjiArMjEsAKEVBUuYsw4WHTq/view'
  },
  {
    quarter: 'Triwulan II Tahun 2024',
    year: '2024',
    publisher: 'DJPK Kemenkeu RI',
    desc: 'Kompilasi regulasi pelaksanaan HKPD periode April–Juni 2024.',
    driveUrl: 'https://drive.google.com/file/d/1BbB1ENpQRNOzaXJGukDKDfmvxTdewkxW/view'
  },
  {
    quarter: 'Triwulan I Tahun 2024',
    year: '2024',
    publisher: 'DJPK Kemenkeu RI',
    desc: 'Kompilasi awal regulasi turunan UU HKPD periode Januari–Maret 2024.',
    driveUrl: 'https://drive.google.com/file/d/1OZJkqRZquqOMkuNsqUtE6ahDFcXoaYmG/view'
  }
];

const SAKTI_MODULES = [
  {
    id: 'glp',
    module: 'GLP',
    badge: 'Modul Inti Pelaporan',
    title: 'Modul GLP (General Ledger dan Pelaporan)',
    desc: 'Modul pusat pencatatan akuntansi yang mengintegrasikan seluruh jurnal transaksi dari modul operasional SAKTI hingga menghasilkan Laporan Keuangan Satker (LRA, Neraca, LO, dan LPE).',
    downloadUrl: 'https://drive.google.com/drive/folders/1LlisMaE6S3mqiwF-JbOeqTNmoZwipmLv',
    scopes: [
      'Menerima trigger jurnal otomatis dari Modul Komitmen, Pembayaran, Bendahara, Persediaan, Aset Tetap, dan Piutang.',
      'Perekaman jurnal penyesuaian akrual, jurnal koreksi manual, serta proses posting jurnal laporan.',
      'Pelaksanaan tutup periode sementara dan tutup periode permanen (Periode 1 s.d. Periode 14 Audited).',
      'Konsolidasi data dan rekonsiliasi laporan keuangan melalui aplikasi MonSAKTI.'
    ]
  },
  {
    id: 'persediaan',
    module: 'Persediaan',
    badge: 'UAKPB & UAPKPB',
    title: 'Modul Persediaan',
    desc: 'Modul yang digunakan oleh Unit Akuntansi Kuasa Pengguna Barang (UAKPB) dan Unit Akuntansi Pembantu Kuasa Pengguna Barang (UAPKPB) untuk mencatat mutasi masuk/keluar barang persediaan.',
    downloadUrl: 'https://drive.google.com/file/d/1Bj0zWsU1DBdT2UvWDJgb7kueCOLEaHqb/view',
    scopes: [
      'Pencatatan saldo awal, pembelian/perolehan persediaan, pemakaian habis pakai, hingga transfer masuk/keluar.',
      'Komunikasi data melalui mekanisme Kirim dan Terima Arsip Data Komputer (ADK) antara satker induk dan satker pembantu.',
      'Proses tutup buku bulanan modul persediaan sebagai prasyarat sebelum tutup periode Modul GLP.'
    ]
  },
  {
    id: 'aset',
    module: 'Aset Tetap',
    badge: 'Penatausahaan BMN',
    title: 'Modul Aset Tetap',
    desc: 'Modul penatausahaan dan pengakuntansian Barang Milik Negara (BMN) mulai dari perolehan, perubahan kondisi, penyusutan semesteran, hingga penghapusan.',
    downloadUrl: 'https://drive.google.com/drive/folders/1Zjm9qQKmI81f9koHcfL3R76WnTVojL3O',
    scopes: [
      'Pencatatan Aset Tetap (Tanah, Peralatan & Mesin, Gedung & Bangunan, Jalan/Irigasi/Jaringan, Aset Tetap Lainnya).',
      'Pengelolaan Konstruksi Dalam Pengerjaan (KDP), BMN Bersejarah, dan Aset Tak Berwujud (ATB).',
      'Penatausahaan Aset Tetap Renovasi (ATR), Barang Pihak Ketiga (BFK), BPYBDS, serta BMN Kemitraan dengan pihak ketiga.'
    ]
  },
  {
    id: 'piutang',
    module: 'Piutang',
    badge: 'PNBP & Tuntutan',
    title: 'Modul Piutang',
    desc: 'Modul pengelolaan hak tagih pemerintah atas pendapatan non-perpajakan, pengelolaan kartu piutang debitur, serta pembentukan penyisihan piutang tidak tertagih.',
    downloadUrl: 'https://drive.google.com/file/d/1r4EDVZGD9bBmetwopruyuBF0sFUJziLS/view',
    scopes: [
      'Pencatatan piutang Penerimaan Negara Bukan Pajak (PNBP), Tagihan Penjualan Angsuran (TPA), dan Tuntutan Perbendaharaan/Tuntutan Ganti Rugi (TP/TGR).',
      'Pencatatan pelunasan/setoran piutang dan pemutakhiran kualitas piutang (Lancar, Kurang Lancar, Diragukan, Macet).',
      'Perhitungan penyisihan piutang tidak tertagih secara otomatis oleh sistem pada setiap akhir semester (Juni dan Desember).'
    ]
  }
];

const AKADEMI_ITEMS = [
  {
    year: '2024',
    path: 'Tindak Lanjut BPK & MonSAKTI',
    source: 'Materi Sosialisasi',
    title: 'Pendampingan Penyelesaian TDK dan To Do List Periode Agustus 2024',
    desc: 'Pendampingan Penyelesaian TDK dan To Do List Periode Agustus 2024 diselenggarakan oleh Dit. APK pada tanggal 11 September 2024',
    driveUrl: 'https://docs.google.com/presentation/d/1RsrewGbVf-H7Q5-YwkbuNbpSX5cV2OIn/edit#slide=id.p1',
    youtubeUrl: 'https://youtu.be/HD9CqazA3rc?si=LKWOgmm2LcNWRSkV'
  },
  {
    year: '2023',
    path: 'Tindak Lanjut BPK & MonSAKTI',
    source: 'Materi Sosialisasi',
    title: 'Pendampingan Tindak Lanjut Temuan BPK RI (terkait Aset) atas LKKL Tahun 2023 Audited',
    desc: 'Sosialisasi tentang tindak lanjut atas temuan BPK RI terkait Aset atas LKKL Tahun 2023 Audited',
    driveUrl: 'https://drive.google.com/drive/folders/1elb0sdpPwIwgwUn2f3ithExQWURYGcDV',
    youtubeUrl: 'https://youtu.be/TncvdEDHeWg?si=FWvsffR3F2XLIAuq'
  },
  {
    year: '2023',
    path: 'Penyusunan & Telaah LKKL',
    source: 'Materi Sosialisasi',
    title: 'Telaah Laporan Keuangan K/L',
    desc: 'Sosialisasi terkait Telaah Laporan Keuangan Pemerintah Pusat pada tanggal 20 Desember 2023',
    driveUrl: 'https://drive.google.com/drive/folders/1elb0sdpPwIwgwUn2f3ithExQWURYGcDV',
    youtubeUrl: 'https://youtu.be/TncvdEDHeWg?si=FWvsffR3F2XLIAuq'
  },
  {
    year: '2023',
    path: 'Tindak Lanjut BPK & MonSAKTI',
    source: 'Materi Sosialisasi',
    title: 'Pendampingan Penyelesaian TDK dan To Do List',
    desc: 'Sosialisasi terkait Penyelesaian TDK dan To Do List MonSAKTI pada tanggal 13 Desember 2023',
    driveUrl: 'https://docs.google.com/presentation/d/15YuZ4Bv8d4X1zM5bqshs0FWYFgVTQCgq/edit',
    youtubeUrl: 'https://youtu.be/fIxecVi9154?si=kLwWqGbMS-F88XPO'
  },
  {
    year: '2023',
    path: 'Operasional SAKTI & RPATA',
    source: 'Materi Sosialisasi',
    title: 'Petunjuk Teknis RPATA',
    desc: 'Sosialisasi terkait Petunjuk Teknis Rekening Penampungan Akhir Tahun anggaran (RPATA) pada tanggal 6 Desember 2023',
    driveUrl: 'https://docs.google.com/presentation/d/1kZe0PkogxCrsEnuGGVIA-HimOm84z__B/edit#slide=id.p11',
    youtubeUrl: 'https://youtu.be/tn2nYoyQ6as?si=d5y0Q8J2Iz9WVUg9'
  },
  {
    year: '2023',
    path: 'Operasional SAKTI & RPATA',
    source: 'Materi Sosialisasi',
    title: 'Modul Bendahara SAKTI',
    desc: 'Sosialisasi terkait modul bendahara aplikasi sakti pada tanggal 29 November 2023',
    driveUrl: 'https://drive.google.com/drive/folders/1n9d7ofbxTofe6xaMmhM5-NgBh0EVyzcP',
    youtubeUrl: 'https://youtu.be/5RNt_kvYsjg?si=aOc7SOk6lfUzXPpj'
  },
  {
    year: '2023',
    path: 'Operasional SAKTI & RPATA',
    source: 'Materi Sosialisasi',
    title: 'Penatausahaan BMN',
    desc: 'Sosialisasi Penatausahaan/pengelolaan BMN pada tanggal 22 November 2023',
    driveUrl: '',
    youtubeUrl: 'https://youtu.be/xYSiQ9DGS1c?si=Mwlwk2D4KJFhhZDe'
  },
  {
    year: '2023',
    path: 'Operasional SAKTI & RPATA',
    source: 'Materi Sosialisasi',
    title: 'Petunjuk Teknis Akuntansi Rekening Penampungan Akhir Tahun',
    desc: 'Sosialisasi Petunjuk Teknis Akuntansi Rekening Penampungan Akhir Tahun Anggaran tanggal 8 November 2023',
    driveUrl: 'https://drive.google.com/drive/folders/1LghkGqosv7yjI2lmXXnMcG4rZ3_HlcVC',
    youtubeUrl: 'https://youtu.be/tn2nYoyQ6as?si=TnHzf6BYrLF26VuU'
  },
  {
    year: '2023',
    path: 'Operasional SAKTI & RPATA',
    source: 'Materi Sosialisasi',
    title: 'Petunjuk Teknis Akuntansi Aset Tetap',
    desc: 'Sosialisasi Petunjuk Teknis Akuntansi Aset Tetap tanggal 1 November 2023',
    driveUrl: '',
    youtubeUrl: 'https://www.youtube.com/live/cBuX71AM0-w?si=olDdnrbqGS6pWyjf'
  },
  {
    year: '2023',
    path: 'Penyusunan & Telaah LKKL',
    source: 'Materi Sosialisasi',
    title: 'Belanja Bantuan Pemerintah',
    desc: 'Sosialisasi Belanja Bantuan Pemerintah tanggal 27 Oktober 2023',
    driveUrl: 'https://docs.google.com/presentation/d/1AC6kczKzXCgEXihhHzlVGP1dXHuStEDF/edit',
    youtubeUrl: 'https://www.youtube.com/live/cBuX71AM0-w?si=olDdnrbqGS6pWyjf'
  },
  {
    year: '2023',
    path: 'Penyusunan & Telaah LKKL',
    source: 'Materi Sosialisasi',
    title: 'Perdirjen Perbendaharaan Per-8/PB/2023',
    desc: 'Sosialisasi Peraturan Direktur Jenderal Perbendaharaan Nomor Per-8/PB/2023 tanggal 4 Oktober 2023',
    driveUrl: 'https://docs.google.com/presentation/d/1SzlG2vMv2DyQdfKIq5eWnlt9vZUKHjhQ/edit?slide=id.p1#slide=id.p1',
    youtubeUrl: 'https://www.youtube.com/live/cBuX71AM0-w?si=olDdnrbqGS6pWyjf'
  },
  {
    year: '2023',
    path: 'Penyusunan & Telaah LKKL',
    source: 'Materi Sosialisasi',
    title: 'Penerapan, Penilaian, dan Reviu PIPK',
    desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 29 Agustus 2023 dengan topik "Penerapan, Penilaian, dan Reviu PIPK"',
    driveUrl: 'https://docs.google.com/presentation/d/1oiUwo8YOt0IW17avWWE3uaQGw7AvA92v/edit?usp=sharing&ouid=104651751082194325660&rtpof=true&sd=true',
    youtubeUrl: 'https://youtu.be/roOXvSzmO0A?si=19UjUYjDYWxHdUdQ'
  },
  {
    year: '2023',
    path: 'Operasional SAKTI & RPATA',
    source: 'Bimtek Dit. APK',
    title: 'Pengelolaan Piutang',
    desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 23 Agustus 2023 dengan topik "Pengelolaan Piutang"',
    driveUrl: 'https://docs.google.com/presentation/d/128Khk_2WQrL1P5aFAyPeJSqfYJ3BlHzo/edit',
    youtubeUrl: 'https://youtu.be/roOXvSzmO0A?si=rxNaclOudSjsKHfH'
  },
  {
    year: '2023',
    path: 'Penyusunan & Telaah LKKL',
    source: 'Bimtek Akuntansi',
    title: 'Akuntansi Hibah',
    desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 9 Agustus 2023 dengan topik "Akuntansi Hibah"',
    driveUrl: 'https://docs.google.com/presentation/d/1iqw7ONW7Hr3t0atYXMFb9CmivoWyq6lV/edit',
    youtubeUrl: 'https://youtu.be/roOXvSzmO0A?si=KfAfUkI0Sl68RiAD'
  },
  {
    year: '2023',
    path: 'Penyusunan & Telaah LKKL',
    source: 'Bimtek Akuntansi',
    title: 'Telaah dan Analisis Laporan Keuangan BLU',
    desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 2 Agustus 2023 dengan topik "Telaah dan Analisis LK BLU"',
    driveUrl: 'https://docs.google.com/presentation/d/128Khk_2WQrL1P5aFAyPeJSqfYJ3BlHzo/edit',
    youtubeUrl: 'https://drive.google.com/file/d/1EBRjVhRqejpNbMKFXNX7mjRaSz2QvwST/view'
  },
  {
    year: '2023',
    path: 'Penyusunan & Telaah LKKL',
    source: 'Bimtek Akuntansi',
    title: 'Penyuluhan SAI',
    desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 26 Juli 2023 dengan topik "Penyuluhan SAI"',
    driveUrl: 'https://drive.google.com/drive/folders/1Qd7z3oe5oI_gvG6TWACjsvpv8KapkMgK',
    youtubeUrl: 'https://youtu.be/4joflN66HgE?si=kwZg2Xz-qqlVw56T'
  },
  {
    year: '2023',
    path: 'Tindak Lanjut BPK & MonSAKTI',
    source: 'Bimtek Akuntansi',
    title: 'Monitoring TDK',
    desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 6 Juli 2023 dengan topik "MONITORING TDK"',
    driveUrl: '',
    youtubeUrl: 'https://www.youtube.com/watch?v=3kN4DYdoce4'
  },
  {
    year: '2023',
    path: 'Penyusunan & Telaah LKKL',
    source: 'Bimtek Akuntansi',
    title: 'Kebijakan Akuntansi Berbasis Akrual',
    desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 12 Juli 2023 dengan topik "Kebijakan Akuntansi Akrual"',
    driveUrl: 'https://drive.google.com/file/d/1hZLsxnP6noGhFHcbeW0v8UawQiX5CWE9/view',
    youtubeUrl: 'https://youtu.be/gx97gjDM5k4?si=WsIIK1B2wBAofjAN'
  },
  {
    year: '2023',
    path: 'Operasional SAKTI & RPATA',
    source: 'Materi Sosialisasi',
    title: 'Implementasi Model Piutang',
    desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 21 Juni 2023 dengan topik "Modul Piutang"',
    driveLinks: [
      { label: 'Slide 1', url: 'https://docs.google.com/presentation/d/1MDte-2zl1b8Yx_Yp9BIWxj6jvXua39o6/edit?rtpof=true&sd=true' },
      { label: 'Slide 2', url: 'https://docs.google.com/presentation/d/1eJzL6C8CS6t8BKKT2HnxJRrUg-hVj3xX/edit?usp=sharing&ouid=105914574536388376982&rtpof=true&sd=true' }
    ],
    youtubeUrl: 'https://youtu.be/ejnnFWbVGyM?si=gnuYyU8kkKYqiRml'
  },
  {
    year: '2023',
    path: 'Penyusunan & Telaah LKKL',
    source: 'Materi Sosialisasi',
    title: 'Kupas Tuntas Properti Investasi',
    desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 10 Juni 2023 dengan topik "Properti Investasi"',
    driveUrl: 'https://drive.google.com/drive/folders/1A9I0nl5jL4UR89ppRLP6MPntjcJhTcu2',
    youtubeUrl: 'https://youtu.be/ZJ8NKSb4HT4?si=v_TnwHGUARGfaCAI'
  },
  {
    year: '2023',
    path: 'Tindak Lanjut BPK & MonSAKTI',
    source: 'Materi Sosialisasi',
    title: 'Pelaksanaan Rekonsiliasi Tahun 2023',
    desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 31 Mei 2023 dengan topik "Sosialisasi Pelaksanaan Rekonsiliasi Tahun 2023 dan PMK Nomor 232/PMK.05/2022"',
    driveUrl: 'https://drive.google.com/drive/folders/1okkqDdk5I7aHLXNcPnSQUeEqRDF_TYhu',
    youtubeUrl: 'https://youtu.be/Xrk5GQHeKiE?si=v6U7i5s2vp4szWTu'
  }
];

const BAS_ACCOUNTS = [
  { code: '521111', name: 'Belanja Keperluan Perkantoran (Beban Barang)', note: 'Digunakan untuk koreksi aset di bawah nilai minimum kapitalisasi.' },
  { code: '521211', name: 'Belanja Bahan (Beban Persediaan / Barang)', note: 'Belanja barang habis pakai operasional kegiatan.' },
  { code: '532111', name: 'Belanja Modal Peralatan dan Mesin', note: 'Wajib memenuhi nilai minimum kapitalisasi BMN (Rp1.000.000).' },
  { code: '533111', name: 'Belanja Modal Gedung dan Bangunan', note: 'Wajib memenuhi nilai minimum kapitalisasi BMN (Rp25.000.000).' },
  { code: '595111', name: 'Beban Aset Ekstrakomtabel', note: 'Timbul dari belanja modal (53xxxx) di bawah batas kapitalisasi; memerlukan jurnal koreksi.' },
  { code: '132111', name: 'Peralatan dan Mesin (Aset Tetap Neraca)', note: 'Akun neraca kelompok aset tetap intrakomtabel.' },
  { code: '115611', name: 'Piutang PNBP Lainnya', note: 'Dikelola melalui Modul Piutang SAKTI.' },
  { code: '219215', name: 'Pendapatan Diterima di Muka atas Hibah dengan Karakteristik Persyaratan', note: 'Akun kewajiban jangka pendek baru pada PTA 36 (Rev. ke-1) PSAP 18 PTNP.' },
  { code: '391117', name: 'Penyesuaian Nilai Aset / Koreksi Ekuitas', note: 'Digunakan sesuai ketentuan jurnal penyesuaian neraca.' }
];

const JOURNAL_CASES = {
  'ekstrakomtabel': {
    title: 'Koreksi Akun Beban Aset Ekstrakomtabel pada Neraca',
    ref: 'FAQ Resmi PAPK Lampung & PMK Kebijakan Akuntansi',
    debitCode: '52xxxx',
    debitName: 'Beban Barang (sesuai peruntukan belanja)',
    creditCode: '595xxx',
    creditName: 'Beban Aset Ekstrakomtabel',
    note: 'Catatan Penting: Akun Beban Aset Ekstrakomtabel muncul karena realisasi SPM menggunakan akun Belanja Modal (53xxxx) namun nilai satuan di bawah batas minimum kapitalisasi BMN. Jurnal koreksi dilakukan setelah memperoleh persetujuan unit Eselon I terkait.',
    copyText: 'JURNAL KOREKSI BEBAN ASET EKSTRAKOMTABEL:\n(D) 52xxxx - Beban Barang (sesuai peruntukan)\n(K) 595xxx - Beban Aset Ekstrakomtabel\nCatatan: Dilakukan setelah persetujuan Eselon I.'
  },
  'resiprokal': {
    title: 'Identifikasi & Eliminasi Transaksi Resiprokal Antar Entitas Pusat',
    ref: 'Juknis Akuntansi Nomor 19 Revisi Ketiga',
    debitCode: '42xxxx',
    debitName: 'Pendapatan PNBP dari Satker Pemerintah Pusat (Entitas Penerima)',
    creditCode: '52xxxx',
    creditName: 'Beban Jasa / Sewa / Layanan Antar Entitas Pusat (Entitas Pemberi)',
    note: 'Catatan Penting: Transaksi pendapatan dan beban yang terjadi antar satuan kerja dalam lingkup Pemerintah Pusat diidentifikasi pada kertas kerja resiprokal untuk dieliminasi pada tingkat konsolidasian LKPP.',
    copyText: 'ILUSTRASI ELIMINASI TRANSAKSI RESIPROKAL (JUKNIS 19 REV. 3):\n(D) 42xxxx - Pendapatan PNBP Layanan Antar Entitas Pusat\n(K) 52xxxx - Beban Layanan Antar Entitas Pusat'
  },
  'penyisihan-piutang': {
    title: 'Pembentukan Penyisihan Piutang Tidak Tertagih Akhir Semester',
    ref: 'Modul Piutang SAKTI & PSAP Akrual',
    debitCode: '594xxx',
    debitName: 'Beban Penyisihan Piutang Tidak Tertagih',
    creditCode: '116xxx',
    creditName: 'Penyisihan Piutang Tidak Tertagih (Contra Account Neraca)',
    note: 'Catatan Penting: Dihitung otomatis oleh Modul Piutang SAKTI pada periode Juni (Semester I) dan Desember (Semester II) berdasarkan penggolongan kualitas piutang (Lancar 0,5%, Kurang Lancar 10%, Diragukan 50%, Macet 100%).',
    copyText: 'JURNAL PENYISIHAN PIUTANG TIDAK TERTAGIH:\n(D) 594xxx - Beban Penyisihan Piutang Tidak Tertagih\n(K) 116xxx - Penyisihan Piutang Tidak Tertagih'
  },
  'persediaan-usang': {
    title: 'Penyesuaian Persediaan Rusak / Usang pada Tutup Periode',
    ref: 'Juknis Akuntansi 25 & Modul Persediaan SAKTI',
    debitCode: '596xxx',
    debitName: 'Beban Kerugian Persediaan Rusak / Usang',
    creditCode: '117xxx',
    creditName: 'Persediaan (Pengurangan Saldo Persediaan Baik)',
    note: 'Catatan Penting: Persediaan yang rusak atau usang dikeluarkan dari nilai persediaan efektif dan diungkapkan secara memadai pada Catatan atas Laporan Keuangan (CaLK) sesuai Juknis Akuntansi 25.',
    copyText: 'JURNAL PENYESUAIAN PERSEDIAAN RUSAK / USANG:\n(D) 596xxx - Beban Kerugian Persediaan Rusak / Usang\n(K) 117xxx - Persediaan'
  }
};

const CHECKLIST_STEPS = [
  { id: 'step-1', module: 'Modul Komitmen & Pembayaran', title: 'Pastikan seluruh SP2D, BAST, dan retur telah selesai dicatat & divalidasi', desc: 'Tidak ada transaksi menggantung yang belum terbentuk jurnalnya.' },
  { id: 'step-2', module: 'Modul Persediaan', title: 'Selesaikan Kirim/Terima ADK UAPKPB-UAKPB & Tutup Buku Bulanan Persediaan', desc: 'Modul Persediaan wajib ditutup lebih dahulu sebelum Modul Aset Tetap dan GLP.' },
  { id: 'step-3', module: 'Modul Aset Tetap', title: 'Validasi pendetailan BMN, hitung penyusutan semesteran, & Tutup Buku Aset', desc: 'Pastikan seluruh BAST perolehan aset telah didetailkan dan disetujui Approver.' },
  { id: 'step-4', module: 'Modul Piutang', title: 'Mutakhirkan kartu piutang, kualitas piutang, & hitung penyisihan (Juni/Desember)', desc: 'Wajib dilakukan sebelum tutup buku Modul GLP pada periode semesteran dan tahunan.' },
  { id: 'step-5', module: 'Modul GLP', title: 'Rekam jurnal penyesuaian akrual, posting seluruh jurnal, & Tutup Sementara GLP', desc: 'Periksa Neraca Percobaan Akrual untuk memastikan tidak ada saldo tidak normal.' },
  { id: 'step-6', module: 'MonSAKTI & Tutup Permanen', title: 'Pastikan TDK = 0 di MonSAKTI, Tutup Permanen GLP (s.d. Periode 14), & Kirim LKKL', desc: 'Unggah LKKL ke MonSAKTI dan kirim ke email sughat.papk.psapp@gmail.com.' }
];

const KAJIAN_CARDS = [
  {
    badge: 'Analisis Tematik • Semester I 2024',
    title: 'Analisis Tematik Semester I 2024',
    desc: 'Belanja Modal (Bagan Akun Kelompok 52), Aset Tetap (Bagan Akun Kelompok 13), dan Anomali Penurunan Nilai Aset Tetap serta Pengungkapannya pada Laporan Keuangan Pemda Provinsi Lampung (2017–2023).',
    coverUrl: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Analis Tematik Semester I 2024.PNG',
    docId: 'kajian-sem1-2024',
    driveUrl: 'https://drive.google.com/file/d/1q7ysahkrAq9owr3d56-oruDwTqqcEgc2/view'
  },
  {
    badge: 'Analisis Tematik • Semester II 2024',
    title: 'Analisis Tematik Semester II 2024',
    desc: 'Asas Legalitas Peraturan Daerah dalam Pengelolaan Keuangan Daerah, Rasio Kemandirian, dan Kecukupan Kas di Pemerintah Daerah Lingkup Provinsi Lampung.',
    coverUrl: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Analis Tematik Semester II 2024.PNG',
    docId: 'kajian-sem2-2024',
    driveUrl: 'https://drive.google.com/file/d/115WxUjNxJ-UHCimxQwmoz7nJpHPXMMg6/view'
  },
  {
    badge: 'Analisis Tematik • Semester I 2025',
    title: 'Analisis Tematik Semester I 2025',
    desc: 'Pola Penggunaan Dana Transfer ke Daerah dari Arus Kas Keluar Aktivitas Operasi, Investasi, dan Pendanaan atau Pembiayaan terhadap Pengentasan Kemiskinan dan Pengangguran di Pemda Lingkup Provinsi Lampung (2017–2024).',
    coverUrl: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Analis Tematik Semester I 2025.PNG',
    docId: 'kajian-sem1-2025',
    driveUrl: 'https://drive.google.com/file/d/1tCA6z-xdoK-5Sv-Cuoun5a2mKK2vWQav/view'
  },
  {
    badge: 'Analisis Tematik • Semester II 2025',
    title: 'Analisis Tematik Semester II 2025',
    desc: 'Lima Asas Administrasi Pajak Daerah untuk Manajemen dan Akuntansi Piutang PBB-P2 di Pemerintah Daerah Lingkup Provinsi Lampung.',
    coverUrl: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Analis Tematik Semester II 2025.PNG',
    docId: 'kajian-sem2-2025',
    driveUrl: 'https://drive.google.com/file/d/1uC-VamEYiTcQ-qwKXGG0X-W1FhvhzmY7/view'
  }
];

const RPID_REPORTS_2025 = [
  { date: '23 September 2025', quarter: 'Q3', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 23 September 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1FBirBkyvw80j1gZBHIqf9uU_2gyX7CZ5/view' },
  { date: '16 September 2025', quarter: 'Q3', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 16 September 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/12sDi5BK_VNrs9FKZAQHz2fz7Weyf5Ipb/view' },
  { date: '8 September 2025', quarter: 'Q3', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 8 September 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1R-lMnivZCu2jJeBOp8kFvFwV4Hd00cyB/view' },
  { date: '14 Juli 2025', quarter: 'Q3', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 14 Juli 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1ZWyTWw7hpfdu-hPO9C0RuNMn4IexRsiH/view' },
  { date: '7 Juli 2025', quarter: 'Q3', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 7 Juli 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1cfqsKHcycOzly2Yp1d3_q1BJ1aY5wUML/view' },
  { date: '3 Mei 2025', quarter: 'Q3', title: 'Laporan RPID Edisi Khusus Koperasi Merah Putih  — 3 Mei 2025', tag: 'Edisi Khusus', driveUrl: 'https://drive.google.com/file/d/1vUekozDG1n7E51UNnUtWfjvOS2uw24Wo/view' },
  { date: '21 April 2025', quarter: 'Q3', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 21 April 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1Y9d9DyboFGD2mCszln_CgzsGt738KGLA/view' },
  { date: '24 Maret 2025', quarter: 'Q3', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 24 Maret 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1X0gdIOD-_rEWhqpap8oU2s8Pb1eudV_-/view' },
  { date: '10 Maret 2025', quarter: 'Q2', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 10 Maret 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1-K3BFnwLMAOq0yRhpw7dzsEO6N8tQb7l/view' },
  { date: '6 Maret 2025', quarter: 'Q2', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 6 Maret 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/16rgx4GfJz5-YtTIQdsRi2BPAWbHvSpFt/view' },
  { date: '4 Maret 2025', quarter: 'Q2', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 4 Maret 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1vaMm_1omhSbb-3sRxftqKE0AEHTMa91Z/view' },
  { date: '17 Februari 2025', quarter: 'Q2', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 17 Februari 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1jwG782KXzpQWMAdWBnTv3cQBvxQXCSsg/view' },
  { date: '4 Februari 2025', quarter: 'Q1', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 4 Februari 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1bfhB0jg8R7_niEkxU9QwsdY5u6A4KJiS/view' },
  { date: '20 Januari 2025', quarter: 'Q1', title: 'Laporan Rapat Koordinasi Pengendalian Inflasi Daerah — 20 Januari 2025', tag: 'Laporan Rutin', driveUrl: 'https://drive.google.com/file/d/1z2_h7mdIltM6ZdMBNNIaVT3_aNNY0_A5/view' }
];

const FAQ_ITEMS = [
  {
    id: 'faq-calk',
    tag: 'Penyusunan CaLK',
    question: 'Bagaimana cara mengakses dan menggunakan Aplikasi Catatan atas Laporan Keuangan (CaLK)?',
    answer: 'Untuk mempermudah Satuan Kerja dalam menyusun Catatan atas Laporan Keuangan (CaLK) yang terstandar dan selaras dengan data SAKTI, Direktorat APK menyediakan Aplikasi CaLK berbasis template otomatis yang dapat diakses melalui tautan resmi berikut:',
    externalLink: { label: 'Buka Aplikasi CaLK (bit.ly/AppCaLK2023)', url: 'https://bit.ly/AppCaLK2023' }
  },
  {
    id: 'faq-password',
    tag: 'Akun & Akses SAKTI',
    question: 'Apa yang harus dilakukan jika operator lupa kata sandi (password) akun Aplikasi SAKTI?',
    answer: 'Permintaan pengaturan ulang (reset) kata sandi SAKTI dapat diajukan secara mandiri dengan menyampaikan tiket layanan ke portal hai.kemenkeu.go.id atau mengirimkan email ke hai.djpb@kemenkeu.go.id menggunakan alamat email resmi kedinasan (@sakti.mail.go.id) dengan melampirkan Kode Satker dan identitas operator.',
    externalLink: { label: 'Ajukan Tiket di HAI Kemenkeu', url: 'https://hai.kemenkeu.go.id' }
  },
  {
    id: 'faq-tutup-glp',
    tag: 'Modul GLP & Tutup Buku',
    question: 'Mengapa Satker tidak dapat melakukan tutup buku pada Modul GLP SAKTI?',
    answer: 'Tutup buku Modul GLP mensyaratkan urutan penyelesaian modul operasional sebelumnya: (1) Pastikan Modul Persediaan dan Modul Aset Tetap sudah tutup buku bulan berkenaan; (2) Khusus periode Juni dan Desember, pastikan Modul Piutang telah ditutup; (3) Pastikan seluruh jurnal penyesuaian telah diposting pada Modul GLP sebelum menjalankan Tutup Sementara maupun Tutup Permanen.',
    actionTab: { label: 'Buka Checklist Urutan Tutup Buku', pillar: 'panduan', subtab: 'checklist' }
  },
  {
    id: 'faq-ekstrakomtabel',
    tag: 'Koreksi Jurnal Neraca',
    question: 'Bagaimana penyelesaian akun Beban Aset Ekstrakomtabel yang muncul pada Neraca Satker?',
    answer: 'Akun Beban Aset Ekstrakomtabel (595xxx) muncul karena realisasi belanja menggunakan akun Belanja Modal (53xxxx), namun nilai perolehan per satuan barang berada di bawah nilai minimum kapitalisasi BMN. Setelah memperoleh persetujuan dari unit Eselon I terkait, Satker melakukan jurnal koreksi akrual sebagai berikut:',
    journalSnippet: '(D) 52xxxx — Beban Barang (sesuai peruntukan)\n(K) 595xxx — Beban Aset Ekstrakomtabel'
  }
];

const MOU_PEMDA_LIST = [
  { name: 'PROVINSI LAMPUNG', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Lampung.png', resumeUrl: 'https://drive.google.com/file/d/1q7uu12R7lTCgguIwZIfBaHv1sNJ7m6t7/view', profilUrl: 'URL_ASLI_PROFIL_PROVINSI_LAMPUNG', monitoringUrl: 'URL_ASLI_MONITORING_PROVINSI_LAMPUNG' },
  { name: 'KOTA BANDAR LAMPUNG', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Bandar Lampung.png', resumeUrl: 'https://drive.google.com/file/d/1EpVdHkSv_8W7-mvog11-UAyBK1T_4TMC/view', profilUrl: 'URL_ASLI_PROFIL_BANDAR_LAMPUNG', monitoringUrl: 'URL_ASLI_MONITORING_BANDAR_LAMPUNG' },
  { name: 'KOTA METRO', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Metro.png', resumeUrl: 'https://drive.google.com/file/d/1Tedk6ofHlwsP1CeuQm0j4Z3ypw3BcqsB/view', profilUrl: 'URL_ASLI_PROFIL_KOTA_METRO', monitoringUrl: 'URL_ASLI_MONITORING_KOTA_METRO' },
  { name: 'KABUPATEN LAMPUNG BARAT', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Lampung Barat.jpg', resumeUrl: 'https://drive.google.com/file/d/1NWKxm4MVAod8eekIX7k_UP_59tKG4727/view', profilUrl: 'https://drive.google.com/file/d/19JjxI63sttVuGaW29AmHbor6n3NA1Cp5/view', monitoringUrl: 'URL_ASLI_MONITORING_LAMPUNG_BARAT' },
  { name: 'KABUPATEN LAMPUNG SELATAN', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Lampung Selatan.jpg', resumeUrl: 'https://drive.google.com/file/d/19eJcQitOG_k9x2JTMokOBukYVUXWIhYh/view', profilUrl: 'https://drive.google.com/file/d/1EOTNthFJswb6aHE8YDB_pjzW9dfmSl4a/view', monitoringUrl: 'URL_ASLI_MONITORING_LAMPUNG_SELATAN' },
  { name: 'KABUPATEN LAMPUNG TENGAH', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Lampung Tengah.png', resumeUrl: 'https://drive.google.com/file/d/1IYgu7G3cSUxydqbZ7yj5Fzuys5vHS-Zi/view', profilUrl: 'https://drive.google.com/file/d/1YhZmLBs4RUcBOgy1XzND7k5fcr7QCNLQ/view', monitoringUrl: 'URL_ASLI_MONITORING_LAMPUNG' },
  { name: 'KABUPATEN LAMPUNG TIMUR', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Lampung Timur.jpg', resumeUrl: 'https://drive.google.com/file/d/1IYgu7G3cSUxydqbZ7yj5Fzuys5vHS-Zi/view', profilUrl: 'https://drive.google.com/file/d/1ZW5CwzcvH9_KTA1Xyzbqz4OhCceV_KWP/view', monitoringUrl: 'URL_ASLI_MONITORING_LAMPUNG_TIMUR' },
  { name: 'KABUPATEN LAMPUNG UTARA', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Lampung.png', resumeUrl: 'https://drive.google.com/file/d/1pXt2cvuszBkWBBPoKWMCAWCwIsNQE9Tk/view', profilUrl: 'https://drive.google.com/file/d/18L9LCPF-2UoPq5_JG0tukwHmt3vCMdlo/view', monitoringUrl: 'URL_ASLI_MONITORING_LAMPUNG_UTARA' },
  { name: 'KABUPATEN MESUJI', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Mesuji.jpg', resumeUrl: 'https://drive.google.com/file/d/15mc_VoCSJc08nRFR6ZWGv69DH0U_JWTt/view', profilUrl: 'https://drive.google.com/file/d/1HtEnRiMpNljinaHIx6f2KmncEXkz-wJg/view', monitoringUrl: 'URL_ASLI_MONITORING_MESUJI' },
  { name: 'KABUPATEN PESAWARAN', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Pesawaran.png', resumeUrl: 'https://drive.google.com/file/d/1-ZEh-cjEXLavGzK5DkgDlSutn2zvJ-xF/view', profilUrl: 'https://drive.google.com/file/d/18P-_8FZwDaP3akUDOYcFo9Dy4OWflTHY/view', monitoringUrl: 'URL_ASLI_MONITORING_PESAWARAN' },
  { name: 'KABUPATEN PESISIR BARAT', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Pesisir Barat.png', resumeUrl: 'https://drive.google.com/file/d/12wzCmAqic1LFOp--zyAiMzoura-gjLlM/view', profilUrl: 'https://drive.google.com/file/d/10BeSZPHU2g4Mk53d5ikg7re-pZPA3Zle/view', monitoringUrl: 'URL_ASLI_MONITORING_PESISIR_BARAT' },
  { name: 'KABUPATEN PRINGSEWU', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Pringsewu.png', resumeUrl: 'https://drive.google.com/file/d/1x-IFCmOhV78ZC1Da9vTGsBvcitWmhNnb/view', profilUrl: 'https://drive.google.com/file/d/1xL9v9ykjzf8fRNiIHq_eJXzseNuTRevv/view', monitoringUrl: 'URL_ASLI_MONITORING_PRINGSEWU' },
  { name: 'KABUPATEN TANGGAMUS', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Tanggamus.png', resumeUrl: 'https://drive.google.com/file/d/1Cl0FlcT2CNnRzkjkZGuTzMj98661m7x-/view', profilUrl: 'https://drive.google.com/file/d/1PBeVZSQ9w2XaqFq6Ld9U1iTLoYrBPoKB/view', monitoringUrl: 'URL_ASLI_MONITORING_TANGGAMUS' },
  { name: 'KABUPATEN TULANG BAWANG', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Tulang Bawang.png', resumeUrl: 'https://drive.google.com/file/d/1GRnK5P2VlXSN4R6LggF_YvYgCvhrSvZC/view', profilUrl: 'https://drive.google.com/file/d/1cLubMrB99TEunqJpoI53bVKJSkBvs-h8/view', monitoringUrl: 'URL_ASLI_MONITORING_TULANG_BAWANG' },
  { name: 'KABUPATEN TULANG BAWANG BARAT', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Tulang Bawang barat.png', resumeUrl: 'https://drive.google.com/file/d/1cocrh097R6zscFLroQaMlbldmyk0YAom/view', profilUrl: 'URL_ASLI_PROFIL_TULANG_BAWANG_BARAT', monitoringUrl: 'URL_ASLI_MONITORING_TULANG_BAWANG_BARAT' },
  { name: 'KABUPATEN WAY KANAN', logo: 'https://dialekpapklampung.github.io/dialek-lampung-blok/Way Kanan.png', resumeUrl: 'https://drive.google.com/file/d/1ncIDtKUy0XPW05dW-BDWkG8V1-H-C0nO/view', profilUrl: 'URL_ASLI_PROFIL_WAY_KANAN', monitoringUrl: 'URL_ASLI_MONITORING_WAY_KANAN' }
];

const MATERI_PEMBINAAN_APK_LIST = [
  { seri: "Sesi #17", judul: " Pembinaan Online Juli 2025-PSAP 15 Peristiwa Setelah Tanggal Pelaporan", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-17.", url: "https://drive.google.com/file/d/1msoRiqCf0cXXKR4ERaD_CaHavVpWasYr/view?usp=sharing" },
  { seri: "Sesi #16", judul: "Pembinaan Online Juni 2025-PSAP 14 Aset Tak Berwujud", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-16.", url: "https://drive.google.com/file/d/1sapV8Y09-WiRo8s7JTdJf9brKbHf5Pb_/view?usp=sharing" },
  { seri: "Sesi #15", judul: "Pembinaan Online Mei 2025-PSAP 13 Penyajian LK BLU", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-15.", url: "https://drive.google.com/file/d/1TIioXVTa0GPyiqIqhpQ2UjUIksI7YfI1/view" },
  { seri: "Sesi #14", judul: "Pembinaan Online April 2025-PSAP 19 Pengaturan Bersama ", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-14.", url: "https://drive.google.com/file/d/1zXIwjNvMrFV75sOnV6oc4rlQPgorykJ5/view" },
  { seri: "Sesi #13", judul: " Pembinaan Online Maret 2025-PSAP 18 Pendapatan dari Transaksi Nonpertukaran", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-13.", url: "https://drive.google.com/file/d/1rn3nvsqb81HDKYtt0kzpGBjsj-A2e8Mt/view" },
  { seri: "Sesi #12", judul: "Pembinaan Online PSAP 11-LK Konsolidasian", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-12.", url: "https://drive.google.com/file/d/1X-_F2EBHxdOSFCgnKzlRQ0sXAIxaVWTL/view" },
  { seri: "Sesi #11", judul: "Pembinaan Online-PSAP 10 Koreksi Kesalahan ", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-11.", url: "https://drive.google.com/file/d/1-8tPBFQOEInqF6JBVFWbCsh2D2g6TdSJ/view" },
  { seri: "Sesi #10", judul: " Bultek 16 Akuntansi Piutang Berbasis Akrual", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-10.", url: "http://drive.google.com/file/d/1p4MCoqCbvcc1jD-UZptRlF7kenOzp76x/view?usp=sharing" },
  { seri: "Sesi #09", judul: "Pembinaan Online-PSAP 08 Akuntansi Konstruksi Dalam Pengerjaan ", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-09.", url: "https://drive.google.com/file/d/1gTJJHscRNLGLXl9q79jIOdBDnJrfVngS/view" },
  { seri: "Sesi #08", judul: "Pembinaan Online-PSAP 07 Akuntansi Aset Tetap", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-08.", url: "https://drive.google.com/file/d/1IOBgqf4VT1sAfiHJi_pPMQ4-Evla_haE/view" },
  { seri: "Sesi #07", judul: " Pembinaan Online Juni 2024-PSAP 06 Akuntansi Investasi", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-07.", url: "https://drive.google.com/file/d/1-umIbPXPXDVdQX15gJbJR4VVsjrww2NN/view" },
  { seri: "Sesi #06", judul: "Pembinaan Online Mei 2024-PSAP 05 Ak. Persediaan", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-06.", url: "https://drive.google.com/file/d/1OL9k1qUgLJXKrl9NKN5rbMHYt34NkON-/view" },
  { seri: "Sesi #05", judul: "Pembinaan Online April 2024-PSAP 04 CALK", ringkasan: "Pembahasan ketentuan akuntansi dan pelaporan peristiwa setelah tanggal pelaporan.", url: "https://drive.google.com/file/d/1iPPBxHtlEyoVLDomA70b53ZeH-GkUbFJ/view?usp=sharing" },
  { seri: "Sesi #04", judul: "Pembinaan Online Maret 2024-PSAP 03 LAK", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-04.", url: "https://drive.google.com/file/d/1RSEBYtTZkweNNPpUi7wGQtHgplgzP0P9/view" },
  { seri: "Sesi #03", judul: " Pembinaan Online Februari 2024-PSAP 02 LRA, IPSAP 2&3", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-03.", url: "https://drive.google.com/file/d/1M7L0uviUAnzhgvp6PtKAPXhV1O1tiNkA/view?usp=sharing" },
  { seri: "Sesi #02", judul: "Pembinaan Online 23 Januari 2024-PSAP 01 Penyajian LK ", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-02.", url: "https://drive.google.com/file/d/1_rzdAIRXT-UIZM_lLxr66eBFSPMI7c4J/view" },
  { seri: "Sesi #01", judul: "Pembinaan Online 19 Desember 2023-PSAP 16", ringkasan: "Ringkasan singkat topik atau pokok bahasan sesi pembinaan ke-01", url: "https://drive.google.com/file/d/18upJuOu3RjdRqtJNvP9KY7LZhAlYFWas/view" }
];

const LOGO_KEBIJAKAN_BASE = 'https://dialekpapklampung.github.io/dialek-lampung-blok/';
const LOGO_KEBIJAKAN_FALLBACK = `${LOGO_KEBIJAKAN_BASE}Lampung.png`;

const KEBIJAKAN_PEMDA_LIST = [
  { name: 'PROVINSI LAMPUNG', logo: `${LOGO_KEBIJAKAN_BASE}Lampung.png`, driveUrl: 'https://drive.google.com/file/d/1VKT3namhYw8qrilDONt5sse9U2cDQekc/view' },
  { name: 'KOTA BANDAR LAMPUNG', logo: `${LOGO_KEBIJAKAN_BASE}Bandar Lampung.png`, driveUrl: 'https://drive.google.com/file/d/1MdcApdmRkpdXNeVwufJpaXK9QLA34MV5/view' },
  { name: 'KOTA METRO', logo: `${LOGO_KEBIJAKAN_BASE}Metro.png`, driveUrl: 'https://drive.google.com/drive/u/2/folders/1dAuKjw6SfaYDKm-_k2lSN1wQAyHQHpnO' },
  { name: 'KABUPATEN LAMPUNG BARAT', logo: `${LOGO_KEBIJAKAN_BASE}Lampung Barat.jpg`, driveUrl: 'https://drive.google.com/file/d/1sukEsmMtIP0X6nJYnCVP0Z_L8GE4u4sM/view' },
  { name: 'KABUPATEN LAMPUNG SELATAN', logo: `${LOGO_KEBIJAKAN_BASE}Lampung Selatan.jpg`, driveUrl: 'https://drive.google.com/file/d/1aJbbuVHUdEMJL2A_9WeqZrsAuOyDlvAu/view' },
  { name: 'KABUPATEN LAMPUNG TENGAH', logo: `${LOGO_KEBIJAKAN_BASE}Lampung Tengah.png`, driveUrl: 'https://drive.google.com/file/d/1VYgzdDG9LAuFlacne85RWEB0KSC39ijL/view' },
  { name: 'KABUPATEN LAMPUNG TIMUR', logo: `${LOGO_KEBIJAKAN_BASE}Lampung Timur.jpg`, driveUrl: 'https://drive.google.com/drive/folders/11NVBqVgX33wQgFnqhP-aHR_9FYuEEszc?usp=drive_link' },
  { name: 'KABUPATEN LAMPUNG UTARA', logo: `${LOGO_KEBIJAKAN_BASE}Lampung Utara.png`, driveUrl: 'https://drive.google.com/drive/u/2/folders/1S_z8q6HLaZDgfADMpWma2B9KlL5LWwkF' },
  { name: 'KABUPATEN MESUJI', logo: `${LOGO_KEBIJAKAN_BASE}Mesuji.jpg`, driveUrl: 'https://drive.google.com/drive/u/2/folders/1yp9LWJqqFfWShEdCWRZX2ZSRH_r0x7XN' },
  { name: 'KABUPATEN PESAWARAN', logo: `${LOGO_KEBIJAKAN_BASE}Pesawaran.png`, driveUrl: 'https://drive.google.com/file/d/1RTCjL3qGkIexvdeWKUr9sAYj5VgT9W_h/view?usp=drive_link' },
  { name: 'KABUPATEN PESISIR BARAT', logo: `${LOGO_KEBIJAKAN_BASE}Pesisir Barat.png`, driveUrl: 'https://drive.google.com/file/d/1667I6sPjJyl4UrFRzXWRYipQnlSL-Gvb/view' },
  { name: 'KABUPATEN PRINGSEWU', logo: `${LOGO_KEBIJAKAN_BASE}Pringsewu.png`, driveUrl: 'https://drive.google.com/file/d/16A6oUg25HN9_AnndGq1Ir6ydmhS1lJZI/view' },
  { name: 'KABUPATEN TANGGAMUS', logo: `${LOGO_KEBIJAKAN_BASE}Tanggamus.png`, driveUrl: 'https://drive.google.com/drive/u/2/folders/1ITcZjxHoHO1z04bmPsPYLT1ZEeiEtdUo' },
  { name: 'KABUPATEN TULANG BAWANG', logo: `${LOGO_KEBIJAKAN_BASE}Tulang Bawang.png`, driveUrl: 'https://drive.google.com/file/d/1YU35MIKgUfnf_RUB8rr2DbjtJ1iCSTdg/view' },
  { name: 'KABUPATEN TULANG BAWANG BARAT', logo: `${LOGO_KEBIJAKAN_BASE}Tulang Bawang barat.png`, driveUrl: 'https://drive.google.com/file/d/1mCuLlnM128VvDTdV-HBveY3318x4GgSf/view' },
  { name: 'KABUPATEN WAY KANAN', logo: `${LOGO_KEBIJAKAN_BASE}Way Kanan.png`, driveUrl: 'https://drive.google.com/file/d/1wbx7xa0P9G8m3pZzYEhVX165Svj444x_/view' }
];

const LOGO_LKPD_BASE = 'https://dialekpapklampung.github.io/dialek-lampung-blok/';
const LOGO_LKPD_FALLBACK = `${LOGO_LKPD_BASE}Lampung.png`;

const LKPD_PEMDA_LIST = [
  { name: 'PROVINSI LAMPUNG', logo: `${LOGO_LKPD_BASE}Lampung.png`, driveUrl: '' },
  { name: 'KOTA BANDAR LAMPUNG', logo: `${LOGO_LKPD_BASE}Bandar Lampung.png`, driveUrl: '' },
  { name: 'KOTA METRO', logo: `${LOGO_LKPD_BASE}Metro.png`, driveUrl: '' },
  { name: 'KABUPATEN LAMPUNG BARAT', logo: `${LOGO_LKPD_BASE}Lampung Barat.jpg`, driveUrl: '' },
  { name: 'KABUPATEN LAMPUNG SELATAN', logo: `${LOGO_LKPD_BASE}Lampung Selatan.jpg`, driveUrl: '' },
  { name: 'KABUPATEN LAMPUNG TENGAH', logo: `${LOGO_LKPD_BASE}Lampung Tengah.png`, driveUrl: '' },
  { name: 'KABUPATEN LAMPUNG TIMUR', logo: `${LOGO_LKPD_BASE}Lampung Timur.jpg`, driveUrl: '' },
  { name: 'KABUPATEN LAMPUNG UTARA', logo: `${LOGO_LKPD_BASE}Lampung Utara.png`, driveUrl: '' },
  { name: 'KABUPATEN MESUJI', logo: `${LOGO_LKPD_BASE}Mesuji.jpg`, driveUrl: '' },
  { name: 'KABUPATEN PESAWARAN', logo: `${LOGO_LKPD_BASE}Pesawaran.png`, driveUrl: '' },
  { name: 'KABUPATEN PESISIR BARAT', logo: `${LOGO_LKPD_BASE}Pesisir Barat.png`, driveUrl: '' },
  { name: 'KABUPATEN PRINGSEWU', logo: `${LOGO_LKPD_BASE}Pringsewu.png`, driveUrl: '' },
  { name: 'KABUPATEN TANGGAMUS', logo: `${LOGO_LKPD_BASE}Tanggamus.png`, driveUrl: '' },
  { name: 'KABUPATEN TULANG BAWANG', logo: `${LOGO_LKPD_BASE}Tulang Bawang.png`, driveUrl: '' },
  { name: 'KABUPATEN TULANG BAWANG BARAT', logo: `${LOGO_LKPD_BASE}Tulang Bawang barat.png`, driveUrl: '' },
  { name: 'KABUPATEN WAY KANAN', logo: `${LOGO_LKPD_BASE}Way Kanan.png`, driveUrl: '' }
];

const VC_BASE_COUNT = 330;
const VC_STORAGE_KEY = 'dialek_lampung_visitor_counter_v2';

function renderVisitorCounterDisplay(count) {
  const el = document.getElementById('vc-count-value');
  if (!el) return;
  const safeCount = Number.isFinite(Number(count)) ? Math.max(0, Number(count)) : VC_BASE_COUNT;
  el.textContent = String(safeCount);
}

function initVisitorCounter() {
  const externalSlot = document.getElementById('fvc-external-code');
  if (externalSlot && externalSlot.children.length > 0) {
    return;
  }

  let currentCount = VC_BASE_COUNT;
  try {
    const saved = localStorage.getItem(VC_STORAGE_KEY);
    if (saved !== null) {
      const parsed = parseInt(saved, 10);
      if (!Number.isNaN(parsed)) {
        currentCount = parsed + 1;
      }
    } else {
      currentCount = VC_BASE_COUNT + 1;
    }
    localStorage.setItem(VC_STORAGE_KEY, String(currentCount));
  } catch (err) {
    currentCount = VC_BASE_COUNT;
  }

  renderVisitorCounterDisplay(currentCount);
}

// --------------------------------------------------------------------------
// 2. NAVIGATION & STATE MANAGEMENT
// --------------------------------------------------------------------------
let currentPillar = 'beranda';
let currentSubTabs = {
  regulasi: 'sap',
  panduan: 'juknis',
  publikasi: 'kajian'
};
let homeCategoryFilter = 'all';
let sapCategoryFilter = 'all';
let peraturanTypeFilter = 'all';
let saktiModuleFilter = 'all';
let akademiPathFilter = 'all';
let surveyRating = 0;

function navigateTo(pillar, subtab = null) {
  currentPillar = pillar;

  document.querySelectorAll('.pillar-view').forEach(el => {
    el.classList.add('hidden');
  });
  const targetSection = document.getElementById(`view-${pillar}`);
  if (targetSection) {
    targetSection.classList.remove('hidden');
  }

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-nav') === pillar;
    btn.setAttribute('aria-current', isActive ? 'page' : 'false');
    if (isActive) {
      btn.className = 'nav-btn px-3.5 py-2.5 rounded-xl text-sm font-bold bg-tapis-gold text-tapis-navy shadow-sm transition touch-target flex items-center gap-1.5';
    } else {
      btn.className = 'nav-btn px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition touch-target flex items-center gap-1.5';
    }
  });

  document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-nav-mobile') === pillar;
    if (isActive) {
      btn.className = 'mobile-nav-btn w-full text-left px-4 py-3 rounded-xl font-bold text-sm flex items-center gap-3 touch-target bg-tapis-blue text-white';
    } else {
      btn.className = 'mobile-nav-btn w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 touch-target text-slate-200 hover:bg-white/10';
    }
  });

  if (['regulasi', 'panduan', 'publikasi'].includes(pillar)) {
    const targetSub = subtab || currentSubTabs[pillar];
    switchSubTab(pillar, targetSub);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  lucide.createIcons();
}

function switchSubTab(pillar, subtab) {
  currentSubTabs[pillar] = subtab;

  const parentSection = document.getElementById(`view-${pillar}`);
  if (!parentSection) return;

  parentSection.querySelectorAll('.subtab-panel').forEach(panel => {
    panel.classList.add('hidden');
  });
  const activePanel = document.getElementById(`subtab-${pillar}-${subtab}`);
  if (activePanel) {
    activePanel.classList.remove('hidden');
  }

  parentSection.querySelectorAll('.subtab-btn').forEach(btn => {
    const isMatch = btn.getAttribute('data-subtab-btn') === `${pillar}-${subtab}`;
    btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    if (isMatch) {
      btn.className = 'subtab-btn px-4 py-2.5 rounded-xl text-sm font-bold bg-tapis-navy text-white shadow-sm transition touch-target flex items-center gap-2';
    } else {
      btn.className = 'subtab-btn px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 text-tapis-slate hover:bg-slate-200 transition touch-target flex items-center gap-2';
    }
  });

  lucide.createIcons();
}

function toggleMobileMenu(forceState = null) {
  const drawer = document.getElementById('mobile-nav-drawer');
  const btn = document.getElementById('btn-mobile-menu');
  const willOpen = forceState !== null ? forceState : drawer.classList.contains('hidden');
  drawer.classList.toggle('hidden', !willOpen);
  btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
}

// --------------------------------------------------------------------------
// 3. RENDERERS FOR ALL PILLARS
// --------------------------------------------------------------------------
function getStatusBadgeHtml(status, tone) {
  const tones = {
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    maroon: 'bg-rose-50 text-tapis-maroon border-rose-200',
    blue: 'bg-blue-50 text-tapis-blue border-blue-200'
  };
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${tones[tone] || tones.blue}">${status}</span>`;
}

function renderHomeUpdates() {
  const container = document.getElementById('home-updates-list');
  const filteredIds = HOME_UPDATE_IDS.filter(id => {
    if (homeCategoryFilter === 'all') return true;
    return DOCUMENTS_DB[id] && DOCUMENTS_DB[id].category === homeCategoryFilter;
  });

  const badge = document.getElementById('home-doc-count-badge');
  if (badge) {
    badge.textContent = `${filteredIds.length} Dokumen Terverifikasi`;
  }

  container.innerHTML = filteredIds.map(id => {
    const doc = DOCUMENTS_DB[id];
    if (!doc) return '';
    return `
      <article class="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:shadow-card-hover hover:border-tapis-blue/50 transition group">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-tapis-navy">${doc.category}</span>
            <span class="font-mono text-xs text-tapis-slate">${doc.number}</span>
          </div>
          ${getStatusBadgeHtml(doc.status, doc.statusTone)}
        </div>

        <h3 class="font-display font-bold text-base sm:text-lg text-tapis-navy group-hover:text-tapis-blue transition leading-snug">
          ${doc.title}
        </h3>

        <p class="text-sm text-tapis-slate mt-2 leading-relaxed line-clamp-2">
          ${doc.summary}
        </p>

        <div class="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span class="text-xs text-slate-500">Penerbit: <strong class="font-medium text-slate-700">${doc.issuer}</strong></span>
          <div class="flex items-center gap-2">
            <button type="button" onclick="openDocPreview('${doc.id}')" class="touch-target px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-tapis-blue text-tapis-blue hover:text-white font-semibold text-xs transition inline-flex items-center gap-1.5" aria-label="Pratinjau metadata ${doc.title}">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              <span>Pratinjau Dokumen</span>
            </button>
            <a href="${doc.driveUrl}" target="_blank" rel="noopener noreferrer" class="touch-target px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 text-tapis-navy font-semibold text-xs transition inline-flex items-center gap-1.5" aria-label="Buka dokumen ${doc.title}">
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
              <span>Buka Tautan</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  lucide.createIcons();
}

function filterHomeUpdates(category) {
  homeCategoryFilter = category;
  document.querySelectorAll('.home-filter-pill').forEach(btn => {
    const isSelected = btn.getAttribute('data-home-filter') === category;
    if (isSelected) {
      btn.className = 'home-filter-pill px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-tapis-blue text-white shadow-sm transition touch-target';
    } else {
      btn.className = 'home-filter-pill px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-tapis-slate border border-slate-200 hover:border-tapis-blue transition touch-target';
    }
  });
  renderHomeUpdates();
}

function filterSapCategory(category) {
  sapCategoryFilter = category;
  document.querySelectorAll('.sap-cat-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-sap-cat') === category;
    btn.className = isActive
      ? 'sap-cat-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-tapis-blue text-white'
      : 'sap-cat-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-tapis-slate hover:bg-slate-200';
  });
  renderSapList();
}

function renderSapList() {
  const query = (document.getElementById('search-sap-input')?.value || '').toLowerCase().trim();
  const filtered = SAP_REPOSITORY_IDS.map(id => DOCUMENTS_DB[id]).filter(doc => {
    if (!doc) return false;
    const matchesCat = sapCategoryFilter === 'all' || doc.category === sapCategoryFilter;
    const matchesQuery = !query
      || doc.title.toLowerCase().includes(query)
      || doc.number.toLowerCase().includes(query)
      || doc.category.toLowerCase().includes(query)
      || doc.summary.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  const grid = document.getElementById('sap-cards-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl p-8 text-center border border-slate-200 text-tapis-slate">Tidak ditemukan standar akuntansi atau PTA untuk kata kunci "<strong>${query}</strong>".</div>`;
    return;
  }

  grid.innerHTML = filtered.map(doc => `
    <article class="bg-white rounded-2xl p-6 border border-slate-200 shadow-card hover:shadow-card-hover transition flex flex-col justify-between">
      <div>
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div class="flex items-center gap-2">
            <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-tapis-blue">${doc.number}</span>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-tapis-navy">${doc.category}</span>
          </div>
          ${getStatusBadgeHtml(doc.status, doc.statusTone)}
        </div>
        <h3 class="font-display font-bold text-lg text-tapis-navy leading-snug">${doc.title}</h3>
        <p class="text-sm text-tapis-slate mt-2 leading-relaxed">${doc.summary}</p>
      </div>
      <div class="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs text-slate-500">${doc.issuer}</span>
        <div class="flex items-center gap-2">
          <button type="button" onclick="openDocPreview('${doc.id}')" class="touch-target px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-tapis-blue text-tapis-blue hover:text-white font-semibold text-xs transition inline-flex items-center gap-1.5 shrink-0">
            <i data-lucide="eye" class="w-3.5 h-3.5"></i> Pratinjau
          </button>
          <a href="${doc.driveUrl}" target="_blank" rel="noopener noreferrer" class="touch-target px-3.5 py-2 rounded-xl bg-tapis-navy hover:bg-tapis-blue text-white font-semibold text-xs transition inline-flex items-center gap-1.5 shrink-0">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Unduh / Buka
          </a>
        </div>
      </div>
    </article>
  `).join('');
  lucide.createIcons();
}

function renderPeraturanList() {
  const grid = document.getElementById('peraturan-list-grid');
  const filtered = PERATURAN_ITEMS.filter(item => peraturanTypeFilter === 'all' || item.type === peraturanTypeFilter);
  grid.innerHTML = filtered.map(item => `
    <article class="bg-white rounded-2xl p-6 border border-slate-200 shadow-card flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-tapis-navy">${item.code}</span>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${item.status}</span>
        </div>
        <h3 class="font-display font-bold text-lg text-tapis-navy">${item.title}</h3>
        <p class="text-sm text-tapis-slate mt-2 leading-relaxed">${item.desc}</p>
      </div>
      <div class="mt-5 pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
        <button type="button" onclick="openDocPreview('${item.docId}')" class="touch-target px-4 py-2 rounded-xl bg-blue-50 hover:bg-tapis-blue text-tapis-blue hover:text-white font-semibold text-xs transition inline-flex items-center gap-1.5">
          <i data-lucide="eye" class="w-3.5 h-3.5"></i> Pratinjau Dokumen
        </button>
        <a href="${item.driveUrl}" target="_blank" rel="noopener noreferrer" class="touch-target px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 text-tapis-navy font-semibold text-xs transition inline-flex items-center gap-1.5">
          <i data-lucide="folder-open" class="w-3.5 h-3.5"></i> Buka Folder Drive
        </a>
      </div>
    </article>
  `).join('');
  lucide.createIcons();
}

function filterPeraturan(type) {
  peraturanTypeFilter = type;
  document.querySelectorAll('.peraturan-filter-btn').forEach(btn => {
    const active = btn.getAttribute('data-peraturan-filter') === type;
    btn.className = active
      ? 'peraturan-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-tapis-blue text-white touch-target'
      : 'peraturan-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-tapis-slate border border-slate-200 touch-target';
  });
  renderPeraturanList();
}

function renderBukuHkpd() {
  const grid = document.getElementById('buku-hkpd-grid');
  grid.innerHTML = BUKU_HKPD_ITEMS.map(book => `
    <article class="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col justify-between hover:border-tapis-gold transition">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="font-mono text-xs font-bold px-2.5 py-1 rounded bg-tapis-navy text-tapis-gold">${book.year}</span>
          <span class="text-xs text-slate-500 font-medium">${book.publisher}</span>
        </div>
        <h3 class="font-display font-bold text-base text-tapis-navy">Buku Himpunan Peraturan HKPD — ${book.quarter}</h3>
        <p class="text-xs sm:text-sm text-tapis-slate mt-2 leading-relaxed">${book.desc}</p>
      </div>
      <div class="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between">
        <span class="text-xs font-mono text-slate-500">Format: PDF</span>
        <a href="${book.driveUrl}" target="_blank" rel="noopener noreferrer" class="touch-target px-3.5 py-2 rounded-xl bg-tapis-blue hover:bg-blue-800 text-white font-semibold text-xs inline-flex items-center gap-1.5 transition">
          <i data-lucide="download" class="w-3.5 h-3.5"></i> Unduh Buku
        </a>
      </div>
    </article>
  `).join('');
  lucide.createIcons();
}

function renderSaktiModules() {
  const grid = document.getElementById('sakti-modules-grid');
  const filtered = SAKTI_MODULES.filter(m => saktiModuleFilter === 'all' || m.module === saktiModuleFilter);
  grid.innerHTML = filtered.map(mod => `
    <article class="bg-white rounded-2xl p-6 border border-slate-200 shadow-card space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-lg bg-tapis-navy text-tapis-gold">
          Modul ${mod.module}
        </span>
        <span class="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-tapis-blue border border-blue-200">
          ${mod.badge}
        </span>
      </div>

      <div>
        <h2 class="font-display font-bold text-xl text-tapis-navy">${mod.title}</h2>
        <p class="text-sm text-tapis-slate mt-1.5 leading-relaxed">${mod.desc}</p>
      </div>

      <div class="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
        <p class="text-xs font-bold uppercase tracking-wider text-tapis-navy mb-2.5">Ruang Lingkup &amp; Aktivitas Utama:</p>
        <ul class="space-y-2 text-sm text-tapis-ink">
          ${mod.scopes.map(s => `
            <li class="flex items-start gap-2.5">
              <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"></i>
              <span>${s}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <div class="flex flex-wrap items-center justify-end gap-2.5 pt-1">
        <a href="${mod.downloadUrl}" target="_blank" rel="noopener noreferrer" class="touch-target px-4 py-2.5 rounded-xl bg-tapis-blue hover:bg-blue-800 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition">
          <i data-lucide="file-down" class="w-4 h-4"></i>
          <span>Unduh Buku Juknis ${mod.module}</span>
        </a>
      </div>
    </article>
  `).join('');
  lucide.createIcons();
}

function filterSaktiModules(mod) {
  saktiModuleFilter = mod;
  document.querySelectorAll('.sakti-filter-btn').forEach(btn => {
    const active = btn.getAttribute('data-sakti-filter') === mod;
    btn.className = active
      ? 'sakti-filter-btn w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold bg-tapis-blue text-white touch-target flex items-center justify-between'
      : 'sakti-filter-btn w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-tapis-slate hover:bg-slate-100 touch-target';
  });
  renderSaktiModules();
}

function renderAkademiList() {
  const grid = document.getElementById('akademi-list-grid');
  if (!grid) return;

  const filtered = AKADEMI_ITEMS.filter(item => akademiPathFilter === 'all' || item.path === akademiPathFilter);

  grid.innerHTML = filtered.map(item => {
    const rawDrives = Array.isArray(item.driveLinks) && item.driveLinks.length > 0
      ? item.driveLinks
      : (item.driveUrl && item.driveUrl.trim() ? [{ label: 'Buka Slide', url: item.driveUrl.trim() }] : []);

    const validDrives = rawDrives.filter(link => link && link.url && link.url.trim());
    const hasYoutube = Boolean(item.youtubeUrl && item.youtubeUrl.trim());

    const driveButtonsHtml = validDrives.length > 0
      ? validDrives.map(link => `
          <a href="${link.url.trim()}" target="_blank" rel="noopener noreferrer" class="touch-target px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-tapis-blue text-tapis-navy hover:text-white font-semibold text-xs inline-flex items-center gap-1 transition" aria-label="${link.label || 'Buka Slide'} ${item.title}">
            <span>${link.label || 'Buka Slide'}</span>
            <i data-lucide="external-link" class="w-3 h-3"></i>
          </a>
        `).join('')
      : `
          <span class="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-400 font-semibold text-xs inline-flex items-center gap-1 opacity-60 cursor-not-allowed" aria-disabled="true">
            <span>Buka Slide</span>
          </span>
        `;

    return `
      <article class="bg-white rounded-2xl p-5 border border-slate-200 shadow-card hover:shadow-card-hover transition flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="font-mono text-xs font-bold px-2.5 py-1 rounded bg-amber-50 text-amber-900 border border-amber-200">${item.year}</span>
            <span class="text-[11px] font-semibold text-tapis-blue bg-blue-50 px-2.5 py-0.5 rounded-full">${item.source}</span>
          </div>
          <h3 class="font-display font-bold text-base text-tapis-navy leading-snug">${item.title}</h3>
          <p class="text-xs sm:text-sm text-tapis-slate mt-2 leading-relaxed">${item.desc}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <span class="text-[11px] font-medium text-slate-500">${item.path}</span>
          <div class="flex flex-wrap items-center gap-1.5">
            ${driveButtonsHtml}
            ${hasYoutube ? `
              <a href="${item.youtubeUrl.trim()}" target="_blank" rel="noopener noreferrer" class="touch-target px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-tapis-maroon text-tapis-maroon hover:text-white border border-rose-200 font-semibold text-xs inline-flex items-center gap-1 transition" aria-label="Tonton Video YouTube ${item.title}">
                <i data-lucide="play-circle" class="w-3.5 h-3.5"></i>
                <span>Video YT</span>
              </a>
            ` : ''}
          </div>
        </div>
      </article>
    `;
  }).join('');
  lucide.createIcons();
}

function filterAkademi(path) {
  akademiPathFilter = path;
  document.querySelectorAll('.akademi-filter-btn').forEach(btn => {
    const active = btn.getAttribute('data-akademi-filter') === path;
    btn.className = active
      ? 'akademi-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-tapis-blue text-white touch-target'
      : 'akademi-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white text-tapis-slate border border-slate-200 touch-target';
  });
  renderAkademiList();
}

function renderJournalSimulation() {
  const key = document.getElementById('journal-case-select').value;
  const data = JOURNAL_CASES[key];
  const box = document.getElementById('journal-simulation-output');
  box.innerHTML = `
    <div class="flex items-start justify-between gap-2 border-b border-slate-700 pb-3">
      <div>
        <span class="text-[11px] font-mono text-tapis-gold uppercase">${data.ref}</span>
        <h3 class="font-display font-bold text-base text-white mt-0.5">${data.title}</h3>
      </div>
    </div>

    <div class="space-y-2.5 font-mono text-xs sm:text-sm">
      <div class="bg-slate-800/90 p-3 rounded-xl border border-slate-700 flex items-start gap-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-xs shrink-0">DEBIT</span>
        <div>
          <span class="text-tapis-gold font-bold">${data.debitCode}</span>
          <span class="block text-slate-200 text-xs mt-0.5">${data.debitName}</span>
        </div>
      </div>

      <div class="bg-slate-800/90 p-3 rounded-xl border border-slate-700 flex items-start gap-3 sm:ml-6">
        <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-xs shrink-0">KREDIT</span>
        <div>
          <span class="text-tapis-gold font-bold">${data.creditCode}</span>
          <span class="block text-slate-200 text-xs mt-0.5">${data.creditName}</span>
        </div>
      </div>
    </div>

    <p class="text-xs text-slate-300 leading-relaxed bg-slate-800/60 p-3 rounded-xl border border-slate-700/80">
      ${data.note}
    </p>

    <button type="button" onclick="copyCurrentJournal()" class="touch-target w-full px-4 py-2.5 rounded-xl bg-tapis-gold hover:bg-amber-500 text-tapis-navy font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2">
      <i data-lucide="copy" class="w-4 h-4"></i>
      <span>Salin Format Jurnal ke Clipboard</span>
    </button>
  `;
  lucide.createIcons();
}

function copyCurrentJournal() {
  const key = document.getElementById('journal-case-select').value;
  copyText(JOURNAL_CASES[key].copyText, 'Format jurnal akrual berhasil disalin!');
}

function renderBasTable() {
  const q = (document.getElementById('bas-search-input')?.value || '').toLowerCase().trim();
  const tbody = document.getElementById('bas-table-body');
  const filtered = BAS_ACCOUNTS.filter(acc => !q || acc.code.includes(q) || acc.name.toLowerCase().includes(q) || acc.note.toLowerCase().includes(q));

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="3" class="py-6 px-4 text-center text-slate-500">Kode akun tidak ditemukan.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(acc => `
    <tr class="hover:bg-slate-50">
      <td class="py-3 px-3.5 font-mono font-bold text-tapis-blue whitespace-nowrap">${acc.code}</td>
      <td class="py-3 px-3.5">
        <span class="font-semibold text-tapis-navy block text-xs sm:text-sm">${acc.name}</span>
        <span class="text-xs text-slate-500 block mt-0.5">${acc.note}</span>
      </td>
      <td class="py-3 px-3.5 text-right">
        <button type="button" onclick="copyText('${acc.code} - ${acc.name}', 'Kode akun ${acc.code} disalin')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-tapis-blue text-tapis-navy hover:text-white text-xs font-semibold transition min-h-[36px]">
          Salin
        </button>
      </td>
    </tr>
  `).join('');
}

function getSavedChecklistState() {
  try {
    const raw = localStorage.getItem('dialek_lampung_closing_checklist');
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveChecklistState(state) {
  try {
    localStorage.setItem('dialek_lampung_closing_checklist', JSON.stringify(state));
  } catch (e) {
    // Ignore storage errors in sandboxed iframes
  }
}

function renderClosingChecklist() {
  const state = getSavedChecklistState();
  const container = document.getElementById('closing-checklist-items');
  let completedCount = 0;

  container.innerHTML = CHECKLIST_STEPS.map((step, i) => {
    const isChecked = !!state[step.id];
    if (isChecked) completedCount++;
    return `
      <label class="flex items-start gap-3.5 p-4 rounded-2xl border ${isChecked ? 'bg-emerald-50/60 border-emerald-300' : 'bg-white border-slate-200 hover:border-tapis-blue'} cursor-pointer transition">
        <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleChecklistStep('${step.id}')" class="mt-1 w-5 h-5 rounded accent-tapis-blue cursor-pointer shrink-0" />
        <div class="flex-grow">
          <div class="flex flex-wrap items-center gap-2 mb-1">
            <span class="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-tapis-navy">Tahap ${i + 1}</span>
            <span class="text-xs font-bold text-tapis-blue">${step.module}</span>
          </div>
          <span class="font-display font-bold text-sm sm:text-base ${isChecked ? 'line-through text-slate-500' : 'text-tapis-navy'} block">${step.title}</span>
          <span class="text-xs text-tapis-slate block mt-1">${step.desc}</span>
        </div>
      </label>
    `;
  }).join('');

  const pct = Math.round((completedCount / CHECKLIST_STEPS.length) * 100);
  document.getElementById('checklist-progress-text').textContent = `${completedCount} / ${CHECKLIST_STEPS.length} Tahap (${pct}%)`;
  document.getElementById('checklist-progress-fill').style.width = `${pct}%`;
  document.getElementById('checklist-progressbar').setAttribute('aria-valuenow', pct);
}

function toggleChecklistStep(stepId) {
  const state = getSavedChecklistState();
  state[stepId] = !state[stepId];
  saveChecklistState(state);
  renderClosingChecklist();
}

function resetClosingChecklist() {
  saveChecklistState({});
  renderClosingChecklist();
  showToast('Checklist tutup buku berhasil diatur ulang.');
}

function renderKajianCards() {
  const grid = document.getElementById('kajian-cards-grid');
  if (!grid) return;

  grid.innerHTML = KAJIAN_CARDS.map(item => {
    const doc = DOCUMENTS_DB[item.docId] || {};
    const pdfUrl = (item.driveUrl && item.driveUrl.trim()) || (doc.driveUrl && doc.driveUrl.trim()) || '#';
    const hasCover = typeof item.coverUrl === 'string' && /^https?:\/\//i.test(item.coverUrl.trim());

    const coverMarkup = hasCover
      ? `<img src="${item.coverUrl.trim()}" alt="Sampul ${item.title}" loading="lazy" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');" /><div class="hidden w-full h-full flex items-center justify-center bg-tapis-navy text-tapis-gold font-display font-bold text-sm px-4 text-center">${item.title}</div>`
      : `<div class="w-full h-full flex items-center justify-center bg-tapis-navy text-tapis-gold font-display font-bold text-sm px-4 text-center">${item.title}</div>`;

    return `
      <article class="bg-white rounded-2xl p-5 border border-slate-200 shadow-card hover:shadow-card-hover transition flex flex-col justify-between gap-4">
        <div class="space-y-3">
          <div class="aspect-[3/4] w-full max-w-xs mx-auto rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            ${coverMarkup}
          </div>

          <div class="flex items-center justify-between gap-2 pt-1">
            <span class="inline-block text-xs font-bold px-3 py-1 rounded-full bg-rose-50 text-tapis-maroon border border-rose-200">${item.badge}</span>
          </div>

          <h3 class="font-display font-bold text-lg text-tapis-navy leading-snug">${item.title}</h3>
          <p class="text-sm text-tapis-slate leading-relaxed">${item.desc}</p>
        </div>

        <div class="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2">
          <button type="button" onclick="openDocPreview('${item.docId}')" class="touch-target px-4 py-2 rounded-xl bg-tapis-blue hover:bg-blue-800 text-white font-semibold text-xs transition inline-flex items-center gap-1.5">
            <i data-lucide="eye" class="w-3.5 h-3.5"></i> Pratinjau Ringkasan
          </button>
          <a href="${pdfUrl}" target="_blank" rel="noopener noreferrer" class="touch-target px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 text-tapis-navy font-semibold text-xs transition inline-flex items-center gap-1.5">
            <i data-lucide="download" class="w-3.5 h-3.5"></i> Unduh PDF
          </a>
        </div>
      </article>
    `;
  }).join('');
  lucide.createIcons();
}

function renderRpidList() {
  const q = (document.getElementById('rpid-search-input')?.value || '').toLowerCase().trim();
  const quarter = document.getElementById('rpid-quarter-filter')?.value || 'all';
  const grid = document.getElementById('rpid-reports-grid');

  const filtered = RPID_REPORTS_2025.filter(rep => {
    const matchQ = !q || rep.title.toLowerCase().includes(q) || rep.date.toLowerCase().includes(q);
    const matchQuarter = quarter === 'all' || rep.quarter === quarter;
    return matchQ && matchQuarter;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white rounded-2xl p-8 text-center border border-slate-200 text-tapis-slate">Tidak ditemukan laporan RPID yang sesuai dengan filter pencarian.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(rep => {
    const isSpecial = rep.tag === 'Edisi Khusus';
    return `
      <article class="bg-white rounded-2xl p-5 border ${isSpecial ? 'border-tapis-gold bg-amber-50/20' : 'border-slate-200'} shadow-card flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2.5">
            <span class="font-mono text-xs font-semibold text-tapis-slate">${rep.date}</span>
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${isSpecial ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-700'}">${rep.tag}</span>
          </div>
          <h3 class="font-display font-bold text-sm sm:text-base text-tapis-navy leading-snug">${rep.title}</h3>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <span class="text-xs text-slate-500">Kanwil DJPb Lampung</span>
          <a href="${rep.driveUrl}" target="_blank" rel="noopener noreferrer" class="touch-target px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-tapis-blue text-tapis-blue hover:text-white font-semibold text-xs inline-flex items-center gap-1 transition">
            <i data-lucide="file-text" class="w-3.5 h-3.5"></i> Baca PDF
          </a>
        </div>
      </article>
    `;
  }).join('');
  lucide.createIcons();
}

function renderFaqAccordion() {
  const q = (document.getElementById('faq-search-input')?.value || '').toLowerCase().trim();
  const container = document.getElementById('faq-accordion-list');
  const filtered = FAQ_ITEMS.filter(item => !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q));

  if (filtered.length === 0) {
    container.innerHTML = `<div class="bg-white rounded-2xl p-6 border border-slate-200 text-sm text-tapis-slate">Pertanyaan tidak ditemukan. Gunakan formulir <strong>Generator Draf Tiket HAI Kemenkeu</strong> di samping untuk mengajukan pertanyaan ke tim pembina.</div>`;
    return;
  }

  container.innerHTML = filtered.map((item, idx) => `
    <div class="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
      <button type="button" onclick="toggleFaqItem('${item.id}')" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="body-${item.id}" class="w-full text-left p-5 flex items-start justify-between gap-4 hover:bg-slate-50 transition touch-target">
        <div>
          <span class="inline-block text-[11px] font-bold uppercase tracking-wider text-tapis-blue bg-blue-50 px-2.5 py-0.5 rounded mb-1.5">${item.tag}</span>
          <h3 class="font-display font-bold text-base text-tapis-navy leading-snug">${item.question}</h3>
        </div>
        <i data-lucide="chevron-down" id="icon-${item.id}" class="w-5 h-5 text-slate-400 shrink-0 mt-1 transition-transform ${idx === 0 ? 'rotate-180' : ''}"></i>
      </button>

      <div id="body-${item.id}" class="${idx === 0 ? '' : 'hidden'} px-5 pb-5 pt-1 border-t border-slate-100 space-y-3 text-sm text-tapis-slate leading-relaxed">
        <p>${item.answer}</p>
        ${item.journalSnippet ? `
          <div class="bg-tapis-navy text-amber-300 font-mono text-xs p-3.5 rounded-xl flex items-center justify-between gap-3">
            <pre class="whitespace-pre-wrap">${item.journalSnippet}</pre>
            <button type="button" onclick="copyText(\`${item.journalSnippet}\`, 'Jurnal koreksi berhasil disalin')" class="px-3 py-1.5 rounded-lg bg-tapis-gold text-tapis-navy font-sans font-bold text-xs shrink-0">
              Salin Jurnal
            </button>
          </div>
        ` : ''}
        ${item.externalLink ? `
          <div>
            <a href="${item.externalLink.url}" target="_blank" rel="noopener noreferrer" class="touch-target inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-tapis-blue text-white font-semibold text-xs hover:bg-blue-800 transition">
              <span>${item.externalLink.label}</span>
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        ` : ''}
        ${item.actionTab ? `
          <div>
            <button type="button" onclick="navigateTo('${item.actionTab.pillar}', '${item.actionTab.subtab}')" class="touch-target inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white font-semibold text-xs hover:bg-emerald-800 transition">
              <i data-lucide="check-square" class="w-3.5 h-3.5"></i>
              <span>${item.actionTab.label}</span>
            </button>
          </div>
        ` : ''}
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

function toggleFaqItem(id) {
  const body = document.getElementById(`body-${id}`);
  const icon = document.getElementById(`icon-${id}`);
  const btn = body.previousElementSibling;
  const isHidden = body.classList.contains('hidden');
  body.classList.toggle('hidden', !isHidden);
  icon.classList.toggle('rotate-180', isHidden);
  btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
}

// --------------------------------------------------------------------------
// 4. INTERACTIVE TOOLS: HAI TICKET GENERATOR, SURVEY, SLIDE-OVER & SEARCH
// --------------------------------------------------------------------------
function generateHaiTicket() {
  const satker = document.getElementById('hai-satker').value.trim() || '[Kode Satker 6 Digit]';
  const modul = document.getElementById('hai-modul').value;
  const operator = document.getElementById('hai-operator').value.trim() || '[Nama & NIP Operator]';
  const kendala = document.getElementById('hai-kendala').value.trim() || '[Uraian Kendala / Pesan Error]';

  const draft = `Yth. Tim Layanan HAI Kemenkeu / Bidang PAPK Kanwil DJPb Lampung,\n\nMohon bantuan penyelesaian kendala operasional dengan rincian berikut:\n• Kode Satker : ${satker}\n• Nama / NIP  : ${operator}\n• Modul SAKTI : ${modul}\n• Uraian      : ${kendala}\n\nTerima kasih atas bantuan dan pendampingannya.`;

  const previewBox = document.getElementById('hai-ticket-preview');
  previewBox.textContent = draft;
  previewBox.classList.remove('hidden');

  copyText(draft, 'Draf tiket HAI Kemenkeu dibuat dan disalin ke clipboard!');
}

function setSurveyRating(stars) {
  surveyRating = stars;
  document.querySelectorAll('.star-btn').forEach(btn => {
    const val = parseInt(btn.getAttribute('data-star'), 10);
    if (val <= stars) {
      btn.className = 'star-btn touch-target p-2 rounded-lg border border-tapis-gold bg-amber-50 text-tapis-gold transition';
    } else {
      btn.className = 'star-btn touch-target p-2 rounded-lg border border-slate-200 hover:border-tapis-gold text-slate-400 transition';
    }
  });
}

function submitFeedbackForm() {
  const msg = document.getElementById('feedback-message').value.trim();
  if (!surveyRating && !msg) {
    showToast('Silakan pilih rating bintang atau tulis saran Anda terlebih dahulu.');
    return;
  }
  document.getElementById('feedback-message').value = '';
  setSurveyRating(0);
  showToast('Terima kasih! Umpan balik Anda untuk DIALEK Lampung telah tercatat.');
}

function openDocPreview(docId) {
  const doc = DOCUMENTS_DB[docId];
  if (!doc) return;

  const content = document.getElementById('drawer-doc-content');
  const footer = document.getElementById('drawer-doc-footer');

  content.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center gap-2">
        <span class="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-slate-100 text-tapis-navy">${doc.category}</span>
        ${getStatusBadgeHtml(doc.status, doc.statusTone)}
      </div>

      <h2 id="drawer-doc-title" class="font-display font-extrabold text-xl sm:text-2xl text-tapis-navy leading-snug">
        ${doc.title}
      </h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
        <div>
          <span class="text-slate-500 block">Nomor / Identitas Dokumen</span>
          <span class="font-mono font-bold text-tapis-navy text-sm mt-0.5 block">${doc.number}</span>
        </div>
        <div>
          <span class="text-slate-500 block">Tahun &amp; Unit Penerbit</span>
          <span class="font-semibold text-tapis-navy text-sm mt-0.5 block">${doc.year} • ${doc.issuer}</span>
        </div>
      </div>

      <div class="space-y-2">
        <h3 class="font-display font-bold text-sm uppercase tracking-wider text-tapis-navy">Ringkasan Eksekutif</h3>
        <p class="text-sm text-tapis-slate leading-relaxed">${doc.summary}</p>
      </div>

      <div class="space-y-2.5 bg-amber-50/50 border border-amber-200/80 rounded-2xl p-4">
        <h3 class="font-display font-bold text-sm text-tapis-navy flex items-center gap-2">
          <i data-lucide="bookmark-check" class="w-4 h-4 text-tapis-gold"></i>
          <span>Poin-Poin Utama &amp; Ketentuan</span>
        </h3>
        <ul class="space-y-2 text-sm text-tapis-ink">
          ${doc.highlights.map(h => `
            <li class="flex items-start gap-2.5">
              <span class="w-1.5 h-1.5 rounded-full bg-tapis-gold mt-2 shrink-0"></span>
              <span>${h}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </div>
  `;

  footer.innerHTML = `
    <button type="button" onclick="copyText('${doc.number} — ${doc.title}', 'Sitasi dokumen berhasil disalin')" class="touch-target px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-tapis-navy font-semibold text-xs sm:text-sm inline-flex items-center gap-2">
      <i data-lucide="copy" class="w-4 h-4"></i>
      <span>Salin Sitasi</span>
    </button>
    <a href="${doc.driveUrl}" target="_blank" rel="noopener noreferrer" class="touch-target px-5 py-2.5 rounded-xl bg-tapis-blue hover:bg-blue-800 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm">
      <span>Buka Dokumen Lengkap</span>
      <i data-lucide="external-link" class="w-4 h-4"></i>
    </a>
  `;

  document.getElementById('doc-preview-backdrop').classList.remove('hidden');
  lucide.createIcons();
}

function closeDocPreview() {
  document.getElementById('doc-preview-backdrop').classList.add('hidden');
}

function openCommandSearch(initialQuery = '') {
  const modal = document.getElementById('command-search-modal');
  const input = document.getElementById('cmd-search-input');
  modal.classList.remove('hidden');
  input.value = initialQuery;
  input.focus();
  runGlobalSearch(initialQuery);
}

function closeCommandSearch() {
  document.getElementById('command-search-modal').classList.add('hidden');
}

function handleHeroSearch(e) {
  e.preventDefault();
  const val = document.getElementById('hero-search-input').value.trim();
  openCommandSearch(val);
}

function quickSearchKeyword(keyword) {
  openCommandSearch(keyword);
}

function runGlobalSearch(rawQuery) {
  const q = (rawQuery || '').toLowerCase().trim();
  const resultsBox = document.getElementById('cmd-search-results');

  const docItems = Object.values(DOCUMENTS_DB).map(d => ({
    type: d.category,
    title: d.title,
    subtitle: `${d.number} • ${d.issuer}`,
    action: () => { closeCommandSearch(); openDocPreview(d.id); }
  }));

  const faqEntries = FAQ_ITEMS.map(f => ({
    type: 'FAQ Konsultasi',
    title: f.question,
    subtitle: f.tag,
    action: () => { closeCommandSearch(); navigateTo('konsultasi'); }
  }));

  const rpidEntries = RPID_REPORTS_2025.map(r => ({
    type: 'Laporan RPID 2025',
    title: r.title,
    subtitle: `${r.date} • Kanwil DJPb Lampung`,
    action: () => { closeCommandSearch(); window.open(r.driveUrl, '_blank', 'noopener,noreferrer'); }
  }));

  const allEntries = [...docItems, ...faqEntries, ...rpidEntries];
  const matches = q
    ? allEntries.filter(item => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.type.toLowerCase().includes(q))
    : allEntries.slice(0, 7);

  if (matches.length === 0) {
    resultsBox.innerHTML = `<div class="p-6 text-center text-sm text-slate-500">Tidak ditemukan hasil untuk "<strong>${rawQuery}</strong>". Coba kata kunci seperti <em>PTA 03</em>, <em>PTA 09</em>, <em>PTA 36</em>, <em>PTA 38</em>, <em>PSAP 18</em>, <em>PMK 100</em>, atau <em>RPID</em>.</div>`;
    return;
  }

  resultsBox.innerHTML = matches.slice(0, 12).map((item, idx) => `
    <button type="button" data-search-idx="${idx}" class="cmd-result-row w-full text-left p-3.5 hover:bg-blue-50/70 rounded-xl transition flex items-center justify-between gap-3 group">
      <div class="min-w-0">
        <span class="text-[11px] font-bold uppercase tracking-wider text-tapis-blue">${item.type}</span>
        <p class="font-display font-bold text-sm text-tapis-navy group-hover:text-tapis-blue truncate">${item.title}</p>
        <p class="text-xs text-slate-500 truncate">${item.subtitle}</p>
      </div>
      <i data-lucide="arrow-up-right" class="w-4 h-4 text-slate-400 group-hover:text-tapis-blue shrink-0"></i>
    </button>
  `).join('');

  resultsBox.querySelectorAll('.cmd-result-row').forEach((btn, idx) => {
    btn.addEventListener('click', matches[idx].action);
  });
  lucide.createIcons();
}

// --------------------------------------------------------------------------
// 5. ACCESSIBILITY CONTROLS & SAFE CLIPBOARD / TOAST UTILITIES
// --------------------------------------------------------------------------
function setFontScale(px) {
  document.documentElement.style.setProperty('--font-scale', `${px}px`);
  ['sm', 'md', 'lg'].forEach(size => {
    const btn = document.getElementById(`btn-font-${size}`);
    const isMatch = (size === 'sm' && px === 14) || (size === 'md' && px === 16) || (size === 'lg' && px === 18);
    btn.className = isMatch
      ? 'px-2 py-1 rounded text-xs font-bold bg-tapis-blue text-white transition min-h-[32px] min-w-[32px]'
      : 'px-2 py-1 rounded text-xs font-semibold hover:bg-slate-700 text-slate-300 transition min-h-[32px] min-w-[32px]';
  });
}

function toggleHighContrast() {
  const html = document.documentElement;
  const btn = document.getElementById('btn-contrast');
  const active = html.classList.toggle('high-contrast');
  btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  showToast(active ? 'Mode Kontras Tinggi diaktifkan.' : 'Mode warna standar dipulihkan.');
}

function copyText(text, successMessage = 'Teks berhasil disalin') {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast(successMessage);
  } catch (err) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMessage));
    }
  }
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto bg-tapis-navy text-white border-l-4 border-tapis-gold px-4 py-3 rounded-xl shadow-xl text-xs sm:text-sm font-medium flex items-center gap-2.5 animate-fade-scale max-w-sm';
  toast.innerHTML = `
    <i data-lucide="check-circle" class="w-4 h-4 text-tapis-gold shrink-0"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  lucide.createIcons();
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3200);
}

// --------------------------------------------------------------------------
// 6. LAINNYA ACCORDIONS & DYNAMIC GRIDS
// --------------------------------------------------------------------------
const LAINNYA_KEYS = [
  'pengumuman',
  'mou',
  'pembinaan-apk',
  'kebijakan-pemda',
  'lkpd-pemda',
  'visitor-counter'
];

function toggleLainnyaItem(key) {
  const panel = document.getElementById(`panel-lainnya-${key}`);
  const icon = document.getElementById(`icon-lainnya-${key}`);
  if (!panel) return;
  const btn = panel.previousElementSibling;
  const isHidden = panel.classList.contains('hidden');

  panel.classList.toggle('hidden', !isHidden);
  if (icon) {
    icon.classList.toggle('rotate-180', isHidden);
  }
  if (btn) {
    btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
  }
  lucide.createIcons();
}

function renderMouPemdaGrid() {
  const grid = document.getElementById('mou-pemda-grid');
  if (!grid) return;

  grid.innerHTML = MOU_PEMDA_LIST.map((item, idx) => {
    const resumeHref = item.resumeUrl && item.resumeUrl.trim() ? item.resumeUrl.trim() : '';
    const profilHref = item.profilUrl && !item.profilUrl.startsWith('URL_ASLI_') ? item.profilUrl.trim() : '';
    const monitoringHref = item.monitoringUrl && !item.monitoringUrl.startsWith('URL_ASLI_') ? item.monitoringUrl.trim() : '';

    const linkClass = 'inline-flex items-center gap-1 text-xs font-semibold text-tapis-blue hover:text-tapis-maroon hover:underline underline-offset-2';
    const disabledClass = 'inline-flex items-center gap-1 text-xs font-medium text-slate-400 cursor-not-allowed';

    return `
      <article class="bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md hover:border-tapis-gold transition flex flex-col justify-between gap-3">
        <div class="flex flex-col items-center text-center gap-2.5">
          <div class="w-16 h-16 rounded-xl bg-slate-50 border border-slate-200/80 p-2 flex items-center justify-center overflow-hidden">
            <img
              src="${item.logo}"
              alt="Logo ${item.name}"
              loading="lazy"
              class="max-w-full max-h-full object-contain"
              onerror="this.onerror=null; this.src='https://dialekpapklampung.github.io/dialek-lampung-blok/Lampung.png';"
            />
          </div>
          <h3 class="font-display font-bold text-xs sm:text-sm text-tapis-navy leading-snug">
            ${item.name}
          </h3>
        </div>

        <div class="pt-2.5 border-t border-slate-100 flex flex-col items-center gap-1.5 text-center">
          ${resumeHref
            ? `<a href="${resumeHref}" target="_blank" rel="noopener noreferrer" class="${linkClass}">Resume Nota Kesepakatan <i data-lucide="external-link" class="w-3 h-3"></i></a>`
            : `<span class="${disabledClass}" aria-disabled="true">Resume Nota Kesepakatan</span>`
          }
          ${profilHref
            ? `<a href="${profilHref}" target="_blank" rel="noopener noreferrer" class="${linkClass}">Profil Pemda <i data-lucide="external-link" class="w-3 h-3"></i></a>`
            : `<span class="${disabledClass}" aria-disabled="true">Profil Pemda</span>`
          }
          ${monitoringHref
            ? `<a href="${monitoringHref}" target="_blank" rel="noopener noreferrer" class="${linkClass}">Monitoring <i data-lucide="external-link" class="w-3 h-3"></i></a>`
            : `<span class="${disabledClass}" aria-disabled="true">Monitoring</span>`
          }
        </div>
      </article>
    `;
  }).join('');

  lucide.createIcons();
}

function renderPembinaanApkGrid() {
  const grid = document.getElementById('pembinaan-apk-grid');
  const countEl = document.getElementById('pembinaan-apk-count');
  if (!grid) return;

  if (countEl) {
    countEl.textContent = `${MATERI_PEMBINAAN_APK_LIST.length} Materi`;
  }

  grid.innerHTML = MATERI_PEMBINAAN_APK_LIST.map((item, idx) => {
    const hasUrl = Boolean(item.url && item.url.trim());
    return `
      <article class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#C88A1E]/70 hover:shadow-md">
        <div>
          <div class="mb-2.5 flex items-center justify-between gap-2">
            <span class="inline-flex items-center rounded-md bg-[#0F2342] px-2.5 py-0.5 text-xs font-semibold text-[#F3C669]">
              ${item.seri || `Materi #${idx + 1}`}
            </span>
            <span class="text-[11px] font-medium text-slate-400">Dit. APK</span>
          </div>
          <h4 class="text-sm font-bold leading-snug text-[#0F2342]">
            ${item.judul}
          </h4>
          ${item.ringkasan ? `<p class="mt-1.5 text-xs leading-relaxed text-slate-600">${item.ringkasan}</p>` : ''}
        </div>

        <div class="mt-4 border-t border-slate-100 pt-3">
          ${hasUrl
            ? `<a href="${item.url.trim()}" target="_blank" rel="noopener noreferrer" class="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F2342] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1B3A6B]">
                <span>Buka Materi</span>
                <i data-lucide="external-link" class="h-3.5 w-3.5 text-[#F3C669]"></i>
              </a>`
            : `<span class="inline-flex w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-400">
                <span>Tautan Belum Tersedia</span>
              </span>`
          }
        </div>
      </article>
    `;
  }).join('');

  lucide.createIcons();
}

function renderKebijakanPemdaGrid() {
  const grid = document.getElementById('kebijakan-pemda-grid');
  if (!grid) return;

  grid.innerHTML = KEBIJAKAN_PEMDA_LIST.map(item => {
    const hasLink = Boolean(item.driveUrl && item.driveUrl.trim());
    const cardClasses =
      'group flex flex-col items-center text-center rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs transition hover:border-tapis-gold hover:shadow-md';

    const innerContent = `
      <div class="w-16 h-16 mb-2.5 flex items-center justify-center rounded-lg bg-slate-50 p-1.5 overflow-hidden">
        <img
          src="${item.logo}"
          alt="Logo ${item.name}"
          loading="lazy"
          onerror="if (this.src !== '${LOGO_KEBIJAKAN_FALLBACK}') { this.src = '${LOGO_KEBIJAKAN_FALLBACK}'; } else { this.style.display = 'none'; }"
          class="max-h-full max-w-full object-contain"
        />
      </div>
      <span class="text-xs font-bold leading-snug text-tapis-navy group-hover:text-tapis-blue transition">
        ${item.name}
      </span>
      <span class="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold ${hasLink ? 'text-tapis-blue' : 'text-slate-400'}">
        ${hasLink ? 'Buka Dokumen <i data-lucide="external-link" class="w-3 h-3"></i>' : 'Segera Hadir'}
      </span>
    `;

    if (hasLink) {
      return `
        <a
          href="${item.driveUrl.trim()}"
          target="_blank"
          rel="noopener noreferrer"
          class="${cardClasses}"
          title="Buka Kebijakan Akuntansi ${item.name}"
        >
          ${innerContent}
        </a>
      `;
    }

    return `
      <div class="${cardClasses} opacity-80 cursor-default" aria-disabled="true">
        ${innerContent}
      </div>
    `;
  }).join('');

  lucide.createIcons();
}

function renderLkpdPemdaGrid() {
  const grid = document.getElementById('lkpd-pemda-grid');
  const countBadge = document.getElementById('lkpd-pemda-count');
  if (!grid) return;

  if (countBadge) {
    countBadge.textContent = `${LKPD_PEMDA_LIST.length} Pemerintah Daerah`;
  }

  grid.innerHTML = LKPD_PEMDA_LIST.map(item => {
    const hasLink = Boolean(item.driveUrl && item.driveUrl.trim());
    const actionHtml = hasLink
      ? `<a
          href="${item.driveUrl.trim()}"
          target="_blank"
          rel="noopener noreferrer"
          class="touch-target inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-tapis-blue hover:bg-blue-800 text-white font-semibold text-xs shrink-0 transition"
          aria-label="Buka file Data LKPD ${item.name}"
        >
          <span>Buka file</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        </a>`
      : `<span
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-400 border border-slate-200 font-semibold text-xs shrink-0 cursor-not-allowed select-none"
          aria-disabled="true"
          title="Tautan file belum tersedia"
        >
          <span>Buka file</span>
        </span>`;

    return `
      <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-card hover:border-tapis-gold transition flex items-center justify-between gap-3">
        <div class="flex items-center gap-3.5 min-w-0">
          <div class="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
            <img
              src="${item.logo}"
              alt="Logo ${item.name}"
              loading="lazy"
              onerror="if (this.src !== '${LOGO_LKPD_FALLBACK}') { this.src = '${LOGO_LKPD_FALLBACK}'; } else { this.style.display = 'none'; }"
              class="max-w-full max-h-full object-contain"
            />
          </div>
          <span class="font-display font-bold text-xs sm:text-sm text-tapis-navy truncate" title="${item.name}">
            ${item.name}
          </span>
        </div>
        ${actionHtml}
      </div>
    `;
  }).join('');

  lucide.createIcons();
}

// --------------------------------------------------------------------------
// 7. KEYBOARD SHORTCUTS & INITIALIZATION
// --------------------------------------------------------------------------
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    const modal = document.getElementById('command-search-modal');
    if (modal.classList.contains('hidden')) {
      openCommandSearch();
    } else {
      closeCommandSearch();
    }
  }
  if (e.key === 'Escape') {
    closeCommandSearch();
    closeDocPreview();
  }
});

document.getElementById('doc-preview-backdrop').addEventListener('click', e => {
  if (e.target.id === 'doc-preview-backdrop') closeDocPreview();
});
document.getElementById('command-search-modal').addEventListener('click', e => {
  if (e.target.id === 'command-search-modal') closeCommandSearch();
});

document.addEventListener('DOMContentLoaded', () => {
  renderHomeUpdates();
  renderSapList();
  renderPeraturanList();
  renderBukuHkpd();
  renderSaktiModules();
  renderAkademiList();
  renderJournalSimulation();
  renderBasTable();
  renderClosingChecklist();
  renderKajianCards();
  renderRpidList();
  renderFaqAccordion();
  renderMouPemdaGrid();
  renderPembinaanApkGrid();
  renderKebijakanPemdaGrid();
  renderLkpdPemdaGrid();
  initVisitorCounter();
  navigateTo('beranda');
  lucide.createIcons();
});
