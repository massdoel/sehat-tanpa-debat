export type Service = {
  slug: string;
  category: string;
  title: string;
  duration: string;
  description: string;
  note: string;
  price: string;
  therapist: string;
  steps: string[];
  complaints: string[];
};

export const services: Service[] = [
  {
    slug: "bekam-sunnah",
    category: "Layanan Klinik",
    title: "Bekam Sunnah",
    duration: "1 Jam",
    description:
      "Terapi bekam pada titik-titik sunnah nabawi dengan prosedur steril sekali pakai. Sesi diawali dengan konsultasi agar langkah pelayanan sesuai dengan kebutuhan dan kenyamanan Anda.",
    note: "Durasi 1 Jam",
    price: "Konfirmasi admin",
    therapist: "Konfirmasi admin",
    steps: [
      "Konsultasi singkat mengenai keluhan, riwayat kesehatan, dan kenyamanan selama sesi.",
      "Penjelasan titik dan tahapan bekam sebelum tindakan dimulai.",
      "Persiapan area dan alat yang digunakan sesuai prosedur kebersihan.",
      "Evaluasi kenyamanan setelah sesi dan penyampaian arahan perawatan umum.",
    ],
    complaints: [
      "Keluhan pegal yang ingin didiskusikan",
      "Ketegangan di area bahu atau punggung",
      "Ingin mengenal layanan bekam sunnah",
      "Pertanyaan tentang persiapan sebelum sesi",
    ],
  },
  {
    slug: "bekam-tiksar",
    category: "Layanan Utama",
    title: "Bekam Metode TIKSAR",
    duration: "60 Menit",
    description:
      "Terapi bekam basah maupun kering berbasis titik keluhan dan sadar rasa. Membantu meredakan pegal menahun, ketegangan bahu-leher, sakit kepala, dan menjaga kebugaran tubuh secara aman.",
    note: "Metode TIKSAR",
    price: "Rp 100.000 / sesi",
    therapist: "Pria / Wanita (Sesuai Gender)",
    steps: [
      "Konsultasi awal mengenai keluhan utama, riwayat tekanan darah, dan kondisi fisik harian.",
      "Pemetaan titik sasaran berbasis keluhan dan sadar rasa agar jumlah kop tepat guna.",
      "Sterilisasi area kulit, penggunaan jarum lancet sekali pakai, dan proses pembekaman yang tenang.",
      "Evaluasi rasa setelah sesi selesai serta panduan istirahat dan hidrasi di rumah.",
    ],
    complaints: [
      "Pegal bahu, leher, dan punggung",
      "Sakit kepala dan rasa berat di tengkuk",
      "Kelelahan kerja dan tidur kurang nyenyak",
      "Pemulihan kebugaran rutin bulanan",
    ],
  },
  {
    slug: "bekam-sunnah-homecare",
    category: "Kunjungan Rumah",
    title: "Bekam Sunnah Homecare",
    duration: "Konfirmasi admin",
    description:
      "Layanan bekam sunnah di rumah dengan terapis yang membawa perlengkapan untuk sesi. Detail lokasi, persiapan ruang, dan ketersediaan jadwal dikonfirmasi sebelum kunjungan.",
    note: "Kunjungan Rumah",
    price: "Konfirmasi admin",
    therapist: "Konfirmasi admin",
    steps: [
      "Konfirmasi alamat, jadwal, dan kebutuhan akses sebelum kunjungan.",
      "Konsultasi keluhan serta pemeriksaan kesiapan tempat dan kenyamanan.",
      "Penjelasan tahapan bekam dan persiapan perlengkapan untuk sesi.",
      "Evaluasi setelah sesi dan merapikan perlengkapan yang digunakan.",
    ],
    complaints: [
      "Membutuhkan layanan di rumah",
      "Kesulitan datang ke lokasi klinik",
      "Ingin bertanya tentang persiapan tempat",
      "Perlu menyesuaikan jadwal kunjungan",
    ],
  },
  {
    slug: "bekam-tiksar-homecare",
    category: "Kunjungan Rumah",
    title: "Bekam TIKSAR Homecare",
    duration: "1,5 - 2 Jam",
    description:
      "Layanan bekam dengan pendekatan Titik Keluhan dan Sadar Rasa di rumah. Terapis dan jadwal kunjungan dikonfirmasi terlebih dahulu sesuai ketersediaan.",
    note: "Metode TIKSAR",
    price: "Konfirmasi admin",
    therapist: "Konfirmasi admin",
    steps: [
      "Konfirmasi alamat, jadwal, dan kebutuhan akses sebelum kunjungan.",
      "Konsultasi keluhan serta riwayat kesehatan dan pemetaan titik bersama.",
      "Penjelasan tahapan TIKSAR dan persiapan area serta perlengkapan.",
      "Evaluasi kenyamanan setelah sesi dan penyampaian arahan umum.",
    ],
    complaints: [
      "Membutuhkan layanan TIKSAR di rumah",
      "Keluhan pegal yang ingin dipetakan",
      "Ingin berkonsultasi sebelum menentukan titik",
      "Perlu menyesuaikan jadwal kunjungan",
    ],
  },
  {
    slug: "akupuntur-biolistrik",
    category: "Layanan Klinik",
    title: "Akupuntur Biolistrik",
    duration: "Konfirmasi admin",
    description:
      "Sesi akupuntur biolistrik dengan penjelasan metode dan konsultasi awal. Kesesuaian layanan dibicarakan terlebih dahulu bersama terapis.",
    note: "Konsultasi Awal",
    price: "Konfirmasi admin",
    therapist: "Konfirmasi admin",
    steps: [
      "Konsultasi mengenai keluhan, riwayat kesehatan, dan hal yang perlu diperhatikan.",
      "Terapis menjelaskan metode, alat, serta kemungkinan sensasi selama sesi.",
      "Sesi dilakukan setelah Anda memahami dan menyetujui langkah pelayanan.",
      "Evaluasi kenyamanan dan penyampaian arahan umum setelah sesi.",
    ],
    complaints: [
      "Ingin bertanya tentang metode akupuntur biolistrik",
      "Memiliki keluhan yang ingin dikonsultasikan",
      "Ingin mengetahui tahapan sebelum sesi",
      "Perlu membahas kenyamanan dan riwayat kesehatan",
    ],
  },
  {
    slug: "bekam-dan-rukyah",
    category: "Layanan Klinik",
    title: "Bekam & Rukyah",
    duration: "Konfirmasi admin",
    description:
      "Layanan bekam dan rukyah yang dibicarakan terlebih dahulu sesuai kebutuhan. Rincian tahapan, jadwal, dan ketersediaan dikonfirmasi bersama admin.",
    note: "Konsultasi Awal",
    price: "Konfirmasi admin",
    therapist: "Konfirmasi admin",
    steps: [
      "Konsultasi tentang tujuan kunjungan dan layanan yang ingin ditanyakan.",
      "Penjelasan ruang lingkup serta urutan sesi sebelum dimulai.",
      "Sesi dilakukan sesuai persetujuan dan kenyamanan Anda.",
      "Penutup dan kesempatan untuk menyampaikan pertanyaan lanjutan.",
    ],
    complaints: [
      "Ingin berkonsultasi tentang layanan bekam dan rukyah",
      "Memiliki pertanyaan tentang tahapan sesi",
      "Ingin membicarakan kebutuhan sebelum membuat janji",
      "Perlu memastikan jadwal dan ketersediaan",
    ],
  },
  {
    slug: "konsultasi",
    category: "Pendampingan",
    title: "Konsultasi",
    duration: "30 - 45 Menit",
    description:
      "Sesi tanya jawab untuk membicarakan keluhan, riwayat kesehatan, dan pilihan layanan. Konsultasi membantu Anda memahami informasi sebelum menentukan langkah berikutnya.",
    note: "Privat & Terarah",
    price: "Konfirmasi admin",
    therapist: "Konsultasi admin",
    steps: [
      "Menyampaikan pertanyaan, keluhan, dan riwayat kesehatan yang relevan.",
      "Membahas pilihan layanan serta hal-hal yang perlu dipertimbangkan.",
      "Mengidentifikasi pertanyaan yang perlu ditujukan kepada tenaga kesehatan.",
      "Menyepakati langkah berikutnya tanpa kewajiban mengambil layanan.",
    ],
    complaints: [
      "Belum yakin layanan yang ingin dipilih",
      "Ingin membahas riwayat kesehatan sebelum sesi",
      "Memiliki pertanyaan tentang persiapan terapi",
      "Ingin mengetahui apakah perlu berkonsultasi ke tenaga kesehatan",
    ],
  },
  {
    slug: "gurah",
    category: "Layanan Klinik",
    title: "Gurah",
    duration: "Konfirmasi admin",
    description:
      "Layanan gurah dengan penjelasan tahapan dan pertimbangan sebelum sesi. Diskusikan kondisi dan riwayat kesehatan terlebih dahulu untuk mengetahui apakah layanan ini sesuai.",
    note: "Konsultasi Awal",
    price: "Konfirmasi admin",
    therapist: "Konfirmasi admin",
    steps: [
      "Konsultasi mengenai kondisi, riwayat kesehatan, dan pertanyaan Anda.",
      "Penjelasan bahan, tahapan, serta hal yang mungkin dirasakan selama sesi.",
      "Sesi hanya dilanjutkan setelah Anda memahami dan menyetujuinya.",
      "Evaluasi kenyamanan dan arahan tindak lanjut bila diperlukan.",
    ],
    complaints: [
      "Ingin bertanya tentang layanan gurah",
      "Memiliki keluhan yang ingin dibicarakan terlebih dahulu",
      "Ingin mengetahui tahapan dan persiapan sesi",
      "Perlu memastikan kesesuaian layanan dengan kondisi pribadi",
    ],
  },
  {
    slug: "totok-punggung",
    category: "Terapi Punggung",
    title: "Totok Punggung",
    duration: "45 - 60 Menit",
    description:
      "Penekanan titik-titik di area punggung secara terukur tanpa jarum. Sesi diawali komunikasi mengenai kenyamanan dan area yang ingin dibahas.",
    note: "Tanpa Jarum",
    price: "Konfirmasi admin",
    therapist: "Konfirmasi admin",
    steps: [
      "Konsultasi tentang area punggung yang terasa tidak nyaman dan riwayat kesehatan.",
      "Menyepakati tekanan serta batas kenyamanan sebelum sesi dimulai.",
      "Penekanan dilakukan bertahap dengan komunikasi selama sesi.",
      "Evaluasi kenyamanan dan penyampaian arahan umum setelah sesi.",
    ],
    complaints: [
      "Ketegangan di area punggung",
      "Pegal setelah aktivitas sehari-hari",
      "Ingin mengetahui layanan tanpa jarum",
      "Perlu berdiskusi tentang batas kenyamanan selama sesi",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
