/* ==========================================================================
   DIALEK LAMPUNG — SHARED DATA & COMMON UI HELPERS
   ========================================================================== */
function configureDialekTailwind() {
  if (typeof tailwind !== 'undefined') {
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            tapis: {
              navy: '#0F2342',
              deep: '#09172E',
              blue: '#1B4F9C',
              gold: '#C88A1E',
              goldLight: '#F3E5C8',
              maroon: '#7E1D26',
              maroonLight: '#F9E6E8',
              ivory: '#F8F9FB',
              ink: '#1E293B',
              slate: '#475569'
            }
          },
          fontFamily: {
            display: ['"Plus Jakarta Sans"', 'sans-serif'],
            sans: ['"Inter"', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace']
          },
          boxShadow: {
            'card': '0 2px 10px -2px rgba(15, 35, 66, 0.06), 0 1px 3px -1px rgba(15, 35, 66, 0.04)',
            'card-hover': '0 12px 24px -6px rgba(15, 35, 66, 0.12), 0 4px 8px -2px rgba(15, 35, 66, 0.06)',
            'floating': '0 16px 32px -8px rgba(15, 35, 66, 0.16)'
          }
        }
      }
    };
  }
}
configureDialekTailwind();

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
    pillar: 'beranda',
    category: 'Pengumuman Resmi',
    number: 'S-347/WPB.08/2025 & S-95/PB/2025',
    year: '2025',
    issuer: 'Kanwil DJPb Provinsi Lampung & Dirjen Perbendaharaan',
    status: 'Wajib Dipedomani',
    statusTone: 'maroon',
    title: 'Penyampaian LKKL Audited dan Tutup Periode 14 Aplikasi SAKTI',
    summary: 'Menindaklanjuti Surat Dirjen Perbendaharaan No. S-95/PB/2025 dan Surat Kepala Kanwil DJPb Provinsi Lampung No. S-347/WPB.08/2025, seluruh UAPPA-W dan Satker BLU diminta menyelesaikan tutup permanen Periode 14 SAKTI dan menyampaikan LKKL Audited paling lambat 9 Mei.',
    highlights: [
      'Pastikan seluruh jurnal penyesuaian Audited telah diposting dan status rekonsiliasi TDK = 0.',
      'Lakukan tutup buku permanen pada Modul Persediaan, Aset Tetap, Piutang, hingga Modul GLP Periode 14.',
      'Unggah softcopy LKKL Audited pada aplikasi MonSAKTI dan kirimkan ke sughat.papk.psapp@gmail.com.'
    ],
    driveUrl: 'https://sites.google.com/view/dialeklampung/pengumuman'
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
    driveUrl: 'https://sites.google.com/view/dialeklampung/hasil-kajian'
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
  'pta-03-psap-16', 'pta-09-psap-17', 'pta-10-psap-17', 'pta-36-psap-18-ptnp',
  'pta-38-psap-19-pengaturan-bersama', 'telaah-lk-sem1-2026', 'juknis-akuntansi-35',
  'pmk-100-2025', 'juknis-19-rev3', 'juknis-19-rev2', 'juknis-akuntansi-26',
  'juknis-19-rev1', 'juknis-akuntansi-25'
];

const SAP_REPOSITORY_IDS = [
  'pta-03-psap-16', 'pta-09-psap-17', 'pta-10-psap-17', 'pta-36-psap-18-ptnp',
  'pta-38-psap-19-pengaturan-bersama', 'sap-psap', 'sap-bultek', 'sap-isap',
  'sap-juknis', 'juknis-akuntansi-35', 'juknis-19-rev3', 'juknis-akuntansi-26',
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
  { quarter: 'Triwulan II Tahun 2025', year: '2025', publisher: 'DJPK Kemenkeu RI', desc: 'Himpunan peraturan dan kebijakan pelaksanaan Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah periode April–Juni 2025.', driveUrl: 'https://drive.google.com/file/d/16QxHVTzMJUFMvoXWqiUcXQKCNVZ7_WDL/view' },
  { quarter: 'Triwulan I Tahun 2025', year: '2025', publisher: 'DJPK Kemenkeu RI', desc: 'Kompilasi regulasi pelaksanaan HKPD, Transfer ke Daerah (TKD), dan pajak/retribusi daerah periode Januari–Maret 2025.', driveUrl: 'https://drive.google.com/file/d/1tPFzuXQ2EuH7wH59VAtjEMXD_WvBoJHI/view' },
  { quarter: 'Triwulan IV Tahun 2024', year: '2024', publisher: 'DJPK Kemenkeu RI', desc: 'Kompilasi regulasi penutupan tahun anggaran dan pengelolaan keuangan daerah periode Oktober–Desember 2024.', driveUrl: 'https://drive.google.com/file/d/15N4_aqJ-8VJUeP3Q7U8NJrasRmgboX3a/view' },
  { quarter: 'Triwulan III Tahun 2024', year: '2024', publisher: 'DJPK Kemenkeu RI', desc: 'Himpunan kebijakan teknis pelaksanaan HKPD dan sinergi fiskal pusat-daerah periode Juli–September 2024.', driveUrl: 'https://drive.google.com/file/d/11lkgkaq4hjiArMjEsAKEVBUuYsw4WHTq/view' },
  { quarter: 'Triwulan II Tahun 2024', year: '2024', publisher: 'DJPK Kemenkeu RI', desc: 'Kompilasi regulasi pelaksanaan HKPD periode April–Juni 2024.', driveUrl: 'https://drive.google.com/file/d/1BbB1ENpQRNOzaXJGukDKDfmvxTdewkxW/view' },
  { quarter: 'Triwulan I Tahun 2024', year: '2024', publisher: 'DJPK Kemenkeu RI', desc: 'Kompilasi awal regulasi turunan UU HKPD periode Januari–Maret 2024.', driveUrl: 'https://drive.google.com/file/d/1OZJkqRZquqOMkuNsqUtE6ahDFcXoaYmG/view' }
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
  { year: '2024', path: 'Tindak Lanjut BPK & MonSAKTI', source: 'Materi Sosialisasi', title: 'Pendampingan Penyelesaian TDK dan To Do List Periode Agustus 2024', desc: 'Pendampingan Penyelesaian TDK dan To Do List Periode Agustus 2024 diselenggarakan oleh Dit. APK pada tanggal 11 September 2024', driveUrl: 'https://docs.google.com/presentation/d/1RsrewGbVf-H7Q5-YwkbuNbpSX5cV2OIn/edit#slide=id.p1', youtubeUrl: 'https://youtu.be/HD9CqazA3rc?si=LKWOgmm2LcNWRSkV' },
  { year: '2023', path: 'Tindak Lanjut BPK & MonSAKTI', source: 'Materi Sosialisasi', title: 'Pendampingan Tindak Lanjut Temuan BPK RI (terkait Aset) atas LKKL Tahun 2023 Audited', desc: 'Sosialisasi tentang tindak lanjut atas temuan BPK RI terkait Aset atas LKKL Tahun 2023 Audited', driveUrl: 'https://drive.google.com/drive/folders/1elb0sdpPwIwgwUn2f3ithExQWURYGcDV', youtubeUrl: 'https://youtu.be/TncvdEDHeWg?si=FWvsffR3F2XLIAuq' },
  { year: '2023', path: 'Penyusunan & Telaah LKKL', source: 'Materi Sosialisasi', title: 'Telaah Laporan Keuangan K/L', desc: 'Sosialisasi terkait Telaah Laporan Keuangan Pemerintah Pusat pada tanggal 20 Desember 2023', driveUrl: 'https://drive.google.com/drive/folders/1elb0sdpPwIwgwUn2f3ithExQWURYGcDV', youtubeUrl: 'https://youtu.be/TncvdEDHeWg?si=FWvsffR3F2XLIAuq' },
  { year: '2023', path: 'Tindak Lanjut BPK & MonSAKTI', source: 'Materi Sosialisasi', title: 'Pendampingan Penyelesaian TDK dan To Do List', desc: 'Sosialisasi terkait Penyelesaian TDK dan To Do List MonSAKTI pada tanggal 13 Desember 2023', driveUrl: 'https://docs.google.com/presentation/d/15YuZ4Bv8d4X1zM5bqshs0FWYFgVTQCgq/edit', youtubeUrl: 'https://youtu.be/fIxecVi9154?si=kLwWqGbMS-F88XPO' },
  { year: '2023', path: 'Operasional SAKTI & RPATA', source: 'Materi Sosialisasi', title: 'Petunjuk Teknis RPATA', desc: 'Sosialisasi terkait Petunjuk Teknis Rekening Penampungan Akhir Tahun anggaran (RPATA) pada tanggal 6 Desember 2023', driveUrl: 'https://docs.google.com/presentation/d/1kZe0PkogxCrsEnuGGVIA-HimOm84z__B/edit#slide=id.p11', youtubeUrl: 'https://youtu.be/tn2nYoyQ6as?si=d5y0Q8J2Iz9WVUg9' },
  { year: '2023', path: 'Operasional SAKTI & RPATA', source: 'Materi Sosialisasi', title: 'Modul Bendahara SAKTI', desc: 'Sosialisasi terkait modul bendahara aplikasi sakti pada tanggal 29 November 2023', driveUrl: 'https://drive.google.com/drive/folders/1n9d7ofbxTofe6xaMmhM5-NgBh0EVyzcP', youtubeUrl: 'https://youtu.be/5RNt_kvYsjg?si=aOc7SOk6lfUzXPpj' },
  { year: '2023', path: 'Operasional SAKTI & RPATA', source: 'Materi Sosialisasi', title: 'Penatausahaan BMN', desc: 'Sosialisasi Penatausahaan/pengelolaan BMN pada tanggal 22 November 2023', driveUrl: '', youtubeUrl: 'https://youtu.be/xYSiQ9DGS1c?si=Mwlwk2D4KJFhhZDe' },
  { year: '2023', path: 'Operasional SAKTI & RPATA', source: 'Materi Sosialisasi', title: 'Petunjuk Teknis Akuntansi Rekening Penampungan Akhir Tahun', desc: 'Sosialisasi Petunjuk Teknis Akuntansi Rekening Penampungan Akhir Tahun Anggaran tanggal 8 November 2023', driveUrl: 'https://drive.google.com/drive/folders/1LghkGqosv7yjI2lmXXnMcG4rZ3_HlcVC', youtubeUrl: 'https://youtu.be/tn2nYoyQ6as?si=TnHzf6BYrLF26VuU' },
  { year: '2023', path: 'Operasional SAKTI & RPATA', source: 'Materi Sosialisasi', title: 'Petunjuk Teknis Akuntansi Aset Tetap', desc: 'Sosialisasi Petunjuk Teknis Akuntansi Aset Tetap tanggal 1 November 2023', driveUrl: '', youtubeUrl: 'https://www.youtube.com/live/cBuX71AM0-w?si=olDdnrbqGS6pWyjf' },
  { year: '2023', path: 'Penyusunan & Telaah LKKL', source: 'Materi Sosialisasi', title: 'Belanja Bantuan Pemerintah', desc: 'Sosialisasi Belanja Bantuan Pemerintah tanggal 27 Oktober 2023', driveUrl: 'https://docs.google.com/presentation/d/1AC6kczKzXCgEXihhHzlVGP1dXHuStEDF/edit', youtubeUrl: 'https://www.youtube.com/live/cBuX71AM0-w?si=olDdnrbqGS6pWyjf' },
  { year: '2023', path: 'Penyusunan & Telaah LKKL', source: 'Materi Sosialisasi', title: 'Perdirjen Perbendaharaan Per-8/PB/2023', desc: 'Sosialisasi Peraturan Direktur Jenderal Perbendaharaan Nomor Per-8/PB/2023 tanggal 4 Oktober 2023', driveUrl: 'https://docs.google.com/presentation/d/1SzlG2vMv2DyQdfKIq5eWnlt9vZUKHjhQ/edit?slide=id.p1#slide=id.p1', youtubeUrl: 'https://www.youtube.com/live/cBuX71AM0-w?si=olDdnrbqGS6pWyjf' },
  { year: '2023', path: 'Penyusunan & Telaah LKKL', source: 'Materi Sosialisasi', title: 'Penerapan, Penilaian, dan Reviu PIPK', desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 29 Agustus 2023 dengan topik "Penerapan, Penilaian, dan Reviu PIPK"', driveUrl: 'https://docs.google.com/presentation/d/1oiUwo8YOt0IW17avWWE3uaQGw7AvA92v/edit?usp=sharing&ouid=104651751082194325660&rtpof=true&sd=true', youtubeUrl: 'https://youtu.be/roOXvSzmO0A?si=19UjUYjDYWxHdUdQ' },
  { year: '2023', path: 'Operasional SAKTI & RPATA', source: 'Bimtek Dit. APK', title: 'Pengelolaan Piutang', desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 23 Agustus 2023 dengan topik "Pengelolaan Piutang"', driveUrl: 'https://docs.google.com/presentation/d/128Khk_2WQrL1P5aFAyPeJSqfYJ3BlHzo/edit', youtubeUrl: 'https://youtu.be/roOXvSzmO0A?si=rxNaclOudSjsKHfH' },
  { year: '2023', path: 'Penyusunan & Telaah LKKL', source: 'Bimtek Akuntansi', title: 'Akuntansi Hibah', desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 9 Agustus 2023 dengan topik "Akuntansi Hibah"', driveUrl: 'https://docs.google.com/presentation/d/1iqw7ONW7Hr3t0atYXMFb9CmivoWyq6lV/edit', youtubeUrl: 'https://youtu.be/roOXvSzmO0A?si=KfAfUkI0Sl68RiAD' },
  { year: '2023', path: 'Penyusunan & Telaah LKKL', source: 'Bimtek Akuntansi', title: 'Telaah dan Analisis Laporan Keuangan BLU', desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 2 Agustus 2023 dengan topik "Telaah dan Analisis LK BLU"', driveUrl: 'https://docs.google.com/presentation/d/128Khk_2WQrL1P5aFAyPeJSqfYJ3BlHzo/edit', youtubeUrl: 'https://drive.google.com/file/d/1EBRjVhRqejpNbMKFXNX7mjRaSz2QvwST/view' },
  { year: '2023', path: 'Penyusunan & Telaah LKKL', source: 'Bimtek Akuntansi', title: 'Penyuluhan SAI', desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 26 Juli 2023 dengan topik "Penyuluhan SAI"', driveUrl: 'https://drive.google.com/drive/folders/1Qd7z3oe5oI_gvG6TWACjsvpv8KapkMgK', youtubeUrl: 'https://youtu.be/4joflN66HgE?si=kwZg2Xz-qqlVw56T' },
  { year: '2023', path: 'Tindak Lanjut BPK & MonSAKTI', source: 'Bimtek Akuntansi', title: 'Monitoring TDK', desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 6 Juli 2023 dengan topik "MONITORING TDK"', driveUrl: '', youtubeUrl: 'https://www.youtube.com/watch?v=3kN4DYdoce4' },
  { year: '2023', path: 'Penyusunan & Telaah LKKL', source: 'Bimtek Akuntansi', title: 'Kebijakan Akuntansi Berbasis Akrual', desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 12 Juli 2023 dengan topik "Kebijakan Akuntansi Akrual"', driveUrl: 'https://drive.google.com/file/d/1hZLsxnP6noGhFHcbeW0v8UawQiX5CWE9/view', youtubeUrl: 'https://youtu.be/gx97gjDM5k4?si=WsIIK1B2wBAofjAN' },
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
  { year: '2023', path: 'Penyusunan & Telaah LKKL', source: 'Materi Sosialisasi', title: 'Kupas Tuntas Properti Investasi', desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 10 Juni 2023 dengan topik "Properti Investasi"', driveUrl: 'https://drive.google.com/drive/folders/1A9I0nl5jL4UR89ppRLP6MPntjcJhTcu2', youtubeUrl: 'https://youtu.be/ZJ8NKSb4HT4?si=v_TnwHGUARGfaCAI' },
  { year: '2023', path: 'Tindak Lanjut BPK & MonSAKTI', source: 'Materi Sosialisasi', title: 'Pelaksanaan Rekonsiliasi Tahun 2023', desc: 'Bimbingan Sistem Akuntansi dan Pelaporan Keuangan pada tanggal 31 Mei 2023 dengan topik "Sosialisasi Pelaksanaan Rekonsiliasi Tahun 2023 dan PMK Nomor 232/PMK.05/2022"', driveUrl: 'https://drive.google.com/drive/folders/1okkqDdk5I7aHLXNcPnSQUeEqRDF_TYhu', youtubeUrl: 'https://youtu.be/Xrk5GQHeKiE?si=v6U7i5s2vp4szWTu' }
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
  { badge: 'Analisis Tematik • Semester II 2025', title: 'Kajian Tematik Bidang PAPK Semester II Tahun 2025', desc: 'Kajian mendalam pengelolaan dan kualitas penyajian piutang PBB-P2 pada Neraca Pemerintah Daerah di Provinsi Lampung.', docId: 'kajian-sem2-2025' },
  { badge: 'Analisis Tematik • Semester I 2025', title: 'Kajian Tematik Bidang PAPK Semester I Tahun 2025', desc: 'Analisis kualitas pelaporan keuangan dan isu strategis akuntansi pemerintah di wilayah Provinsi Lampung periode Semester I 2025.', docId: 'kajian-sem2-2025' },
  { badge: 'Analisis Tematik • Semester II 2024', title: 'Kajian Tematik Bidang PAPK Semester II Tahun 2024', desc: 'Evaluasi tematik kinerja pelaporan keuangan instansi dan sinergi fiskal regional Semester II 2024.', docId: 'kajian-sem2-2025' },
  { badge: 'Analisis Tematik • Semester I 2024', title: 'Kajian Tematik Bidang PAPK Semester I Tahun 2024', desc: 'Tinjauan tematik implementasi kebijakan akuntansi pemerintah dan pembinaan Satker Semester I 2024.', docId: 'kajian-sem2-2025' }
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

function getStatusBadgeHtml(status, tone) {
  const tones = {
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    maroon: 'bg-rose-50 text-tapis-maroon border-rose-200',
    blue: 'bg-blue-50 text-tapis-blue border-blue-200'
  };
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${tones[tone] || tones.blue}">${status}</span>`;
}

function setFontScale(px) {
  document.documentElement.style.setProperty('--font-scale', `${px}px`);
  ['sm', 'md', 'lg'].forEach(size => {
    const btn = document.getElementById(`btn-font-${size}`);
    if (!btn) return;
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
  if (btn) btn.setAttribute('aria-pressed', active ? 'true' : 'false');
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
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto bg-tapis-navy text-white border-l-4 border-tapis-gold px-4 py-3 rounded-xl shadow-xl text-xs sm:text-sm font-medium flex items-center gap-2.5 animate-fade-scale max-w-sm';
  toast.innerHTML = `
    <i data-lucide="check-circle" class="w-4 h-4 text-tapis-gold shrink-0"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  if (typeof lucide !== 'undefined') lucide.createIcons();
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3200);
}

function openDocPreview(docId) {
  const doc = DOCUMENTS_DB[docId];
  const backdrop = document.getElementById('doc-preview-backdrop');
  if (!doc || !backdrop) return;

  const content = document.getElementById('drawer-doc-content');
  const footer = document.getElementById('drawer-doc-footer');

  content.innerHTML = `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center gap-2">
        <span class="font-mono text-xs font-bold px-3 py-1 rounded-lg bg-slate-100 text-tapis-navy">${doc.category}</span>
        ${getStatusBadgeHtml(doc.status, doc.statusTone)}
      </div>
      <h2 id="drawer-doc-title" class="font-display font-extrabold text-xl sm:text-2xl text-tapis-navy leading-snug">${doc.title}</h2>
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

  backdrop.classList.remove('hidden');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeDocPreview() {
  const backdrop = document.getElementById('doc-preview-backdrop');
  if (backdrop) backdrop.classList.add('hidden');
}

function openCommandSearch(initialQuery = '') {
  const modal = document.getElementById('command-search-modal');
  const input = document.getElementById('cmd-search-input');
  if (!modal || !input) return;
  modal.classList.remove('hidden');
  input.value = initialQuery;
  input.focus();
  runGlobalSearch(initialQuery);
}

function closeCommandSearch() {
  const modal = document.getElementById('command-search-modal');
  if (modal) modal.classList.add('hidden');
}

function runGlobalSearch(rawQuery) {
  const q = (rawQuery || '').toLowerCase().trim();
  const resultsBox = document.getElementById('cmd-search-results');
  if (!resultsBox) return;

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
    action: () => { closeCommandSearch(); if (typeof navigateTo === 'function') navigateTo('konsultasi'); }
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
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function bindCommonModals() {
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandSearch();
    } else if (e.key === 'Escape') {
      closeCommandSearch();
      closeDocPreview();
    }
  });

  const docBackdrop = document.getElementById('doc-preview-backdrop');
  if (docBackdrop) {
    docBackdrop.addEventListener('click', (e) => {
      if (e.target.id === 'doc-preview-backdrop') closeDocPreview();
    });
  }

  const cmdModal = document.getElementById('command-search-modal');
  if (cmdModal) {
    cmdModal.addEventListener('click', (e) => {
      if (e.target.id === 'command-search-modal') closeCommandSearch();
    });
  }
}