export type HealthArticle = {
  slug: string;
  date: string;
  title: string;
  category: string;
  summary: string;
  titleLines?: string[];
  image: string;
  imageAlt: string;
  paragraphs: string[];
};

export const healthArticles: HealthArticle[] = [
  {
    slug: "mengenal-metode-tiksar",
    date: "18 Des 2026",
    title: "Mengenal Metode TIKSAR: Titik Keluhan & Sadar Rasa",
    category: "Edukasi Metode",
    summary:
      "Mengenal pendekatan Titik Keluhan dan Sadar Rasa serta pentingnya komunikasi yang nyaman selama sesi.",
    titleLines: ["Mengenal Metode TIKSAR:", "Titik Keluhan & Sadar Rasa"],
    image: "poster-rahasia.jpg",
    imageAlt: "Poster edukasi bekam TIKSAR berwarna merah dan putih",
    paragraphs: [
      "Dalam praktik terapi, kenyamanan pasien sering kali berawal dari kejelasan komunikasi. Metode TIKSAR (Titik Keluhan dan Sadar Rasa) mengajak praktisi mendengarkan keluhan yang dirasakan dan membicarakan langkah yang akan dilakukan bersama pasien.",
      "Alur sesi dapat berbeda sesuai kondisi dan kebutuhan setiap orang. Sampaikan riwayat kesehatan, obat yang sedang digunakan, serta hal yang membuat Anda kurang nyaman sebelum memulai. Pasien berhak bertanya, meminta jeda, atau menghentikan sesi.",
      "Filosofi “Sehat Tanpa Debat” berarti menjaga sikap saling menghormati dalam pelayanan. Materi ini bersifat edukatif dan tidak menggantikan pemeriksaan maupun saran tenaga kesehatan profesional.",
    ],
  },
  {
    slug: "mengenali-alarm-tubuh",
    date: "11 Des 2026",
    title: "Mengenali ‘Alarm’ Tubuh & Persiapan Sebelum Bekam",
    category: "Persiapan Terapi",
    summary:
      "Kenali perubahan kondisi tubuh dan hal yang perlu disampaikan kepada praktisi sebelum membuat janji terapi.",
    image: "poster-alarm-tubuh.jpg",
    imageAlt: "Poster edukasi tentang mengenali sinyal tubuh dan istirahat",
    paragraphs: [
      "Perubahan seperti rasa lelah, tidak nyaman, atau pola tidur yang terganggu dapat menjadi alasan untuk memperhatikan kondisi diri. Catat kapan keluhan muncul dan apa yang membuatnya berubah; catatan sederhana dapat membantu Anda menjelaskan keadaan kepada tenaga kesehatan.",
      "Sebelum sesi bekam, sampaikan kondisi kesehatan, obat atau suplemen yang digunakan, serta pengalaman terapi sebelumnya. Tanyakan prosedur dan kebersihan alat, dan pastikan Anda memahami pilihan untuk menunda atau membatalkan sesi.",
      "Jika memiliki keluhan baru, kondisi kesehatan tertentu, sedang hamil, atau sedang menjalani perawatan, mintalah saran tenaga kesehatan yang memahami riwayat Anda. Informasi pada poster dan artikel ini bukan panduan diagnosis.",
    ],
  },
  {
    slug: "standar-koper-sterilisasi-adab",
    date: "04 Des 2026",
    title: "Standar Koper, Sterilisasi Alat & Adab Pelayanan",
    category: "Keamanan Pelayanan",
    summary:
      "Hal-hal yang dapat ditanyakan tentang kebersihan perlengkapan dan komunikasi sebelum menjalani layanan.",
    image: "poster-koper.jpg",
    imageAlt: "Poster koper perlengkapan bekam yang rapi dan terjaga",
    paragraphs: [
      "Perlengkapan yang tertata membantu praktisi menyiapkan sesi dengan rapi. Sebelum layanan, pasien dapat menanyakan bagaimana alat disiapkan, dibersihkan, dan digunakan, termasuk memastikan benda yang bersentuhan dengan kulit ditangani sesuai prosedur kebersihan.",
      "Praktisi sebaiknya menjelaskan tahapan layanan dengan bahasa yang mudah dipahami, menjaga privasi, dan meminta persetujuan sebelum memulai. Pasien dapat menyampaikan batas kenyamanan kapan saja.",
      "Bila jawaban mengenai kebersihan atau prosedur belum jelas, mintalah penjelasan lebih lanjut atau pertimbangkan untuk menunda sesi. Pilih layanan berdasarkan informasi yang dapat dipahami, bukan janji hasil tertentu.",
    ],
  },
  {
    slug: "wib-tanggal-sunnah-bekam",
    date: "20 Des 2026",
    title: "WIB: Kenapa Bekam Ada Tanggal Sunnah-nya?",
    category: "Riwayat & Tradisi",
    summary:
      "Membaca informasi tentang waktu bekam dengan membedakan pembahasan tradisi dari kepastian medis.",
    image: "poster-wib.jpg",
    imageAlt: "Poster edukasi WIB tentang pembahasan tanggal bekam",
    paragraphs: [
      "Pembahasan waktu bekam kerap muncul dalam materi keagamaan dan tradisi. Saat membaca informasi semacam ini, perhatikan apakah sumbernya menjelaskan riwayat yang dibahas dan membedakan keyakinan atau anjuran tradisi dari bukti klinis.",
      "Tidak ada satu tanggal yang dapat menggantikan pertimbangan kondisi kesehatan dan saran tenaga kesehatan. Jangan menunda pemeriksaan atau perawatan yang diperlukan hanya untuk menunggu tanggal tertentu.",
      "Jika memilih terapi sebagai bagian dari praktik pribadi, diskusikan kondisi dan risikonya dengan tenaga kesehatan serta praktisi yang kompeten. Poster ini adalah bahan edukasi, bukan penetapan jadwal medis.",
    ],
  },
  {
    slug: "manfaat-bekam-kesehatan-tubuh",
    date: "20 Des 2026",
    title: "Manfaat Bekam bagi Kesehatan Tubuh",
    category: "Edukasi Kesehatan",
    summary:
      "Memahami cara membaca klaim manfaat terapi secara kritis dan membicarakan pilihan perawatan dengan tenaga kesehatan.",
    image: "poster-manfaat.jpg",
    imageAlt: "Poster edukasi bertema bekam dan kesehatan tubuh",
    paragraphs: [
      "Informasi mengenai manfaat terapi dapat ditemukan dalam berbagai bentuk, termasuk poster dan media sosial. Klaim dalam materi promosi bukan pengganti bukti ilmiah; perhatikan sumber, cara penelitian dilakukan, dan apakah hasilnya berlaku untuk kondisi Anda.",
      "Bekam bukan pengganti diagnosis, obat, atau perawatan yang direkomendasikan tenaga kesehatan. Jika mempertimbangkan terapi sebagai pilihan tambahan, bicarakan terlebih dahulu dengan tenaga kesehatan yang memahami riwayat Anda.",
      "Mintalah penjelasan yang jujur tentang prosedur, kemungkinan efek yang tidak diinginkan, kebersihan alat, dan biaya. Hindari layanan yang menjanjikan kesembuhan atau meminta Anda menghentikan perawatan medis.",
    ],
  },
  {
    slug: "batuk-sinyal-saluran-napas",
    date: "21 Des 2026",
    title: "Batuk Kok Dibiarkan? Kenali Sinyal Saluran Nafas",
    category: "Kenali Keluhan",
    summary:
      "Perhatikan perubahan batuk dan sesak, dan kenali kapan perlu meminta bantuan tenaga kesehatan.",
    image: "poster-asma.jpg",
    imageAlt: "Poster edukasi tentang sesak napas dan sistem pernapasan",
    paragraphs: [
      "Batuk dan rasa sesak dapat memiliki beragam penyebab. Catat kapan keluhan mulai muncul, berapa lama berlangsung, dan apakah disertai perubahan lain. Informasi ini dapat membantu saat berkonsultasi, tetapi tidak dapat digunakan untuk mendiagnosis sendiri.",
      "Cari pertolongan medis segera bila kesulitan bernapas terasa berat atau memburuk, bibir tampak kebiruan, muncul nyeri dada berat, atau orang yang mengalaminya sulit dibangunkan. Untuk keluhan yang menetap atau mengkhawatirkan, hubungi tenaga kesehatan.",
      "Bekam tidak menangani penyebab batuk atau sesak dan tidak boleh menunda pemeriksaan. Poster edukasi ini hanya pengantar untuk mengenali keluhan; keputusan perawatan perlu dibahas dengan tenaga kesehatan.",
    ],
  },
  {
    slug: "tahapan-sinau-metode-tiksar",
    date: "21 Des 2026",
    title: "Tahapan Sinau Metode TIKSAR: 10 Langkah Belajar",
    category: "Belajar TIKSAR",
    summary:
      "Kerangka belajar berkelanjutan: mulai dari dasar, etika, kebersihan, komunikasi, hingga evaluasi keterampilan.",
    image: "poster-qithon.jpg",
    imageAlt: "Poster edukasi TIKSAR mengenai titik Qithon",
    paragraphs: [
      "Belajar keterampilan pelayanan membutuhkan dasar teori, latihan yang terarah, dan perhatian pada keselamatan. Kerangka sepuluh tahap berikut adalah panduan belajar umum, bukan kurikulum atau sertifikasi resmi: (1) memahami tujuan belajar, (2) mempelajari anatomi dasar, (3) mengenali batas kompetensi, (4) memahami komunikasi dan persetujuan, (5) mempelajari kebersihan, (6) mengamati demonstrasi, (7) berlatih di bawah supervisi, (8) mencatat proses dengan menjaga privasi, (9) menerima umpan balik, dan (10) meninjau ulang materi.",
      "Poster titik tubuh dapat membantu memperkenalkan istilah, tetapi tidak cukup untuk menentukan tindakan pada seseorang. Latihan praktik harus mengikuti materi pengajar yang kompeten dan tidak dilakukan pada orang lain tanpa persetujuan dan supervisi yang sesuai.",
      "Terus belajar juga berarti mengetahui kapan perlu merujuk seseorang kepada tenaga kesehatan. Kompetensi, keselamatan, dan sikap menghormati pasien lebih penting daripada mengejar klaim hasil.",
    ],
  },
  {
    slug: "wanita-telapak-sulit-mengenggam",
    date: "22 Des 2026",
    title: "Wanita & Tangannya: Telapak Sulit Mengenggam",
    category: "Kenali Keluhan",
    summary:
      "Kesulitan menggenggam memiliki banyak kemungkinan penyebab; jangan menyimpulkan diagnosis dari poster atau satu gejala.",
    image: "poster-wanita.jpg",
    imageAlt: "Poster edukasi tentang keluhan kesehatan pada wanita",
    paragraphs: [
      "Kesulitan menggenggam dapat dirasakan bersama nyeri, kebas, kaku, atau kelemahan. Keluhan tersebut memiliki banyak kemungkinan penyebab dan tidak dapat dipastikan hanya dari poster atau satu gejala.",
      "Perhatikan kapan keluhan mulai terjadi dan aktivitas apa yang terpengaruh. Konsultasikan keluhan yang menetap, berulang, memburuk, atau mengganggu kegiatan sehari-hari kepada tenaga kesehatan.",
      "Mintalah bantuan darurat jika kelemahan muncul mendadak, terutama bila disertai wajah menurun, bicara pelo, kebingungan, atau gangguan keseimbangan. Jangan menunda pertolongan untuk mencoba terapi alternatif.",
    ],
  },
];
