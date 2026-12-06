import { useState, useEffect, useRef } from 'react';
import {
  Star,
  Sparkles,
  Heart,
  BookOpen,
  Image as ImageIcon,
  Music,
  Code2,
  RotateCcw,
  SkipForward,
  Crown,
  Feather,
} from 'lucide-react';

import BottomNav from '../components/BottomNav';
import logoImg from '../assets/logo.png';
import bgHome from '../assets/bgs.png';

const materialSources = [
  {
    number: '01',
    title: 'Modul Kuliner Tradisional',
    source: 'Wargadalem, F. R., Wasino, & Yulifar, L. (2023). Pempek Palembang: History, Food Making Tradition, and Ethnic Identity. Journal of Ethnic Foods, 10, Article 45. | Syarifuddin, Arfilla, D., & Fadilla. (2022). Eksistensi Kuliner Pempek sebagai Icon Kota Palembang. Rihlah: Jurnal Sejarah dan Kebudayaan, 10(2), 133–144. | Sadono, A. C. (2023). Historical Traces and Cultural Values of Palembang’s Traditional Culinary Heritage. Indonesian Journal of Tourism and Hospitality Management, 2(1), 117–132. | Susanti, E., Afrizal, Nurdiana, Roswati, & Fiprinita, R. (2022). Pemberdayaan Kelompok Ibu-ibu dan Remaja Puteri dalam Pelestarian Masakan Khas Palembang (Tekwan). Tasnim Journal for Community Service, 3(2). | Aisyah, B. U., & Nurhayani, N. (2023). Analisis Proses Pembuatan Pindang Ikan Patin sebagai Pembelajaran STEM. Research and Practice of Educational Chemistry, 2(2), 26–35. | Pratama, M., Yansah, M., & Sonjaya, A. M. (2024). Identification of Pindang Cuisine as a Regional Identity of South Sumatra Province. The Journal Gastronomy Tourism, 11(2). | Noer, N. I. R., Hertati, L., & Asharie, A. (2022). Penciptaan Peluang Usaha Kuliner Pindang Ikan Patin sebagai Makanan Khas Daerah Palembang. Journal of Sustainable Community Service, 2(3), 157–166. | Chang, C. A., & Dewantara, Y. F. (2025). Kajian Gastronomi Mie Celor sebagai Makanan Khas Palembang. Pendas: Jurnal Ilmiah Pendidikan Dasar, 10(2). | Fadhilsyah, M., Siti Zahara, M., Hertati, L., Terttiaavini, Heryati, A., & Asmawati. (2021). Penerapan Digital Marketing Produk Kemasan Mie Celor. Journal of Sustainable Community Service, 1(4), 164–175. | Safaria, L. (2021). Formulasi Kue Maksuba Stevia Rendah Kalori serta Uji Daya Terima. Laporan Tugas Akhir, D-III Gizi, Poltekkes Kemenkes Palembang. | Natasya, N., Rini, R., & Ummasyroh, U. (2025). Digital Promotion Strategy for Traditional Cuisine: Designing Maksuba Cake Videos. Jurnal Pariwisata Tourista, 5(2), 36–42.',
    url: 'https://doi.org/10.1186/s42779-023-00209-z',
  },
  {
    number: '02',
    title: 'Modul Cerita Rakyat & Legenda',
    source: 'Enggo & Mahardika. (2023). Perancangan buku ilustrasi cerita rakyat Pulau Kemaro dari Palembang. IKRA-ITH Humaniora, 7(1). | Hanadya, Auliana, & Purwanto. (2023). Promosi Pulau Kemaro sebagai wisata sejarah Kota Palembang. JIMPA, 3(1). | Azzahra, Zamhari, Syafitri, Sartika, & Khoirunnisa. (2025). Penguatan karakter siswa SD melalui cerita rakyat Sumatera Selatan: Si Pahit Lidah. Jurnal Ilmiah Pendidikan Dasar, 5(2). | Susanto, D. A. (2022). Adaptasi genre epik "Dayang Rindu", tradisi lisan Sumatra Selatan. Badan Pengembangan dan Pembinaan Bahasa.',
    url: 'https://doi.org/10.37817/ikraith-humaniora.v7i1.2273',
  },
  {
    number: '03',
    title: 'Modul Busana Adat & Wastra',
    source: 'Lestari, D., & Hudaidah. (2021). Makna Nilai Budaya Masyarakat Palembang Pada Busana Aesan Gede. Jurnal Humanitas: Katalisator Perubahan dan Inovator Pendidikan, 7(2), 57–68. | Hikmawati, E. (2017). Makna Simbol dalam Aesan Gede dan Pak Sangkong Pakaian Adat Pernikahan Palembang. Jurnal Intelektualita, 6(1), 1–12. | Salim, N. S. (2016). Kain Songket Palembang dengan Penerapan Teknik Batik sebagai Produk Fesyen. Journal of Visual Art and Design, 7(2). | Djumrianti, D., Lisnini, & Abdillah, A. F. (2024). Cultural Conservation Management Based on Local Wisdom Through an Understanding of the Influence of Cultural Acculture in the Past on Palembang Songket Motifs. Jurnal Manajemen, 12(1), 109–118. | Kunian, D. (2016). Makna Ragam Hias Motif Nago Besaung pada Kain Songket Palembang. Jurnal Sitakara, 1(1). | Bagus, U., & Misnawati, D. (2023). Makna Simbolik Motif Naga Besaung pada Kain Songket di Fikri Songket Kota Palembang. Jurnal Nivedana, 4(1). | Amalia, T., Putri, K. A., Syarifuddin, & Supriyanto. (2022). The Existence of Tanjak as a Cultural Heritage That Must Be Preserved. Local Wisdom, 14(2). | Mubarat, H., Isabella, Iswandi, H., Kurniawan, H., & Ghaly, A. (2024). Pelatihan Pembuatan Tanjak Sebagai Upaya Pelestarian Kearifan Lokal Palembang. AKM: Aksi Kepada Masyarakat, 5(1), 433–444.',
    url: 'https://doi.org/10.29408/jhm.v7i2.3350',
  },
  {
    number: '04',
    title: 'Modul Rumah Adat & Arsitektur',
    source: 'Zamhari, A., Al Jundi, I., Hepiani, H., Agusutia, D., & Nirwana, P. (2022). Arsitektur Rumah Limas Palembang sebagai warisan budaya. Jurnal Pendidikan Tambusai Indonesia. | Hidayad, F., & Kunian, D. (2020). Makna simbolik ragam hias pada Rumah Limas Palembang. Sitakara, 5(2). | Anggraeni, D. W., & Mustika, S. W. A. (2018). Bentukan massa dan arsitektur pada Rumah Limas Palembang Hasyim Ning dengan pendekatan akulturasi. Jurnal Arsitektur Komposisi, 12(1). | Jaya, A. P. (2022). Kearifan lokal dalam arsitektur Rumah Rakit Palembang. Jurnal Arsitektur ZONASI, 5(2). | Sastika, A., Agustina, M., & Purnama, N. T. (2022). Arsitektur Rumah Rakit di Muara Sungai Ogan Palembang. Jurnal Tekno Global, 11(1). | Primadella, P., Iskandar, I., & Ardani, A. (2020). Rumah Rakit sebagai penunjang pariwisata Sungai Musi. Arsir: Jurnal Arsitektur, 4(2). | Siregar, U. M., & Simanjuntak, J. P. (2024). Transformasi Rumah Ulu/Semendo: Perubahan material dan fungsi ruang Rumah Ulu di Kecamatan Semende Darat Laut Provinsi Sumatera Selatan. Jurnal Insinyur Profesional, 4(1). | Hidayat, H. (2016). Tipologi arsitektur Rumah Ulu di Sumatera Selatan. Prosiding Temu Ilmiah IPLBI. | Satria, W. D., Gharata, V. D., & Widya, A. T. (2022). Arsitektur Rumah Gudang di kawasan Kampung Songket Palembang. Langkau Betang: Jurnal Arsitektur, 9(1). | Siswanto, A., & Kusumawaty, I. (2021). The meaning of water environment for stilt houses on the Musi Riverbanks, Palembang. Sriwijaya Journal of Environment, 6(2), 70–77.',
    url: 'https://doi.org/10.52436/1.jpti.296',
  },
  {
    number: '05',
    title: 'Modul Seni Pertunjukan & Musik',
    source: 'Ceria, S., Prasetya, D., & Nunciata, H. R. (2025). Buku interaktif sebagai media komunikasi pengenalan Tari Gending Sriwijaya untuk anak usia 6–12 tahun di Kota Palembang. VisArt: Jurnal Seni Rupa dan Desain, 3(2), 457–473. | Hariana, N., Rohani, L., & Faturrahman, M. (2024). Nilai-nilai seni Burdah dapat meningkatkan spiritual masyarakat desa pesisir. Dar El-Ilmi: Jurnal Studi Keagamaan, Pendidikan dan Humaniora, 11(1), 21–35. | Hera, T. (2020). Fungsi Tari Tanggai di Palembang. GETER: Jurnal Seni Drama, Tari dan Musik, 3(1), 64–77. | Murcahyanto, H., Imtihan, Y., Mohzana, & Hikmah, N. (2021). Teknik vokal pada kesenian Burdah. Kaganga: Jurnal Pendidikan Sejarah dan Riset Sosial Humaniora, 4(1), 25–34. | Notosutanto Arhon Dhony, N. (2015). Struktur pertunjukan Teater Dulmuluk dalam lakon Abdulmuluk Jauhari di Palembang. Gelar: Jurnal Seni Budaya, 13(2), 112–121. | Nurhayati, N., Subadiyono, & Suhendi, D. (2015). Seni pertunjukan tradisional Dulmuluk: Revitalisasi dan apresiasi mahasiswa. Litera, 14(2). | Putri, A., Yuniarsih, S., Irmawanti, J. P., Shofyan, H., Putri, E. A., & Zamhari, A. (2025). Upaya melestarikan Tari Tanggai sebagai budaya tradisional Sumatera Selatan pada generasi milenial. Jurnal Ilmiah Pendidikan Dasar, 5(2). | Utami, S. A., Rasmida, & Martion. (2018). Tari Gending Sriwijaya: Representasi Buddhisme di Bumi Sriwijaya Palembang. Besaung: Jurnal Seni Desain dan Budaya, 3(2).',
    url: 'https://doi.org/10.61930/visart.v3i2.1267',
  },
];

const credits = [
  {
    title: 'SPECIAL THANKS',
    subtitle: 'Dengan penuh rasa terima kasih',
    icon: Heart,
    items: [
      'Kepada seluruh pihak yang telah mendukung',
      'proses pengembangan aplikasi CeritoKito.',
      'Kepada para pendidik dan pemerhati budaya',
      'yang terus menjaga warisan Bumi Sriwijaya.',
    ],
  },
  {
    title: 'PHOTO & VISUAL CREDITS',
    subtitle: 'Every picture tells a story',
    icon: ImageIcon,
    items: [
      'Dokumentasi budaya Sumatera Selatan',
      'Foto rumah adat dan peninggalan sejarah',
      'Foto pakaian adat dan kerajinan tradisional',
      'Ilustrasi dan aset visual aplikasi',
      'Ikon dan elemen desain pendukung',
    ],
  },
  {
    title: 'AUDIO & MULTIMEDIA',
    subtitle: 'Sound and visual experience',
    icon: Music,
    items: [
      'Musik latar aplikasi',
      'Efek suara interaksi',
      'Audio pendukung pembelajaran',
      'Video dokumentasi budaya',
    ],
  },
  {
    title: 'DEVELOPMENT & TECHNOLOGY',
    subtitle: 'Made with creativity and technology',
    icon: Code2,
    items: [
      'React JS',
      'Tailwind CSS',
      'Lucide Icons',
      'Vite',
      'JavaScript',
    ],
  },
];

const INITIAL_STARS = [
  { id: 1, x: 8, y: 10, size: 14, speed: 0.045, phase: 0 },
  { id: 2, x: 85, y: 15, size: 11, speed: 0.035, phase: 1.2 },
  { id: 3, x: 22, y: 28, size: 16, speed: 0.055, phase: 2.1 },
  { id: 4, x: 72, y: 34, size: 10, speed: 0.03, phase: 0.7 },
  { id: 5, x: 45, y: 42, size: 13, speed: 0.04, phase: 3.0 },
  { id: 6, x: 91, y: 50, size: 15, speed: 0.05, phase: 1.8 },
  { id: 7, x: 14, y: 58, size: 11, speed: 0.038, phase: 2.6 },
  { id: 8, x: 62, y: 66, size: 14, speed: 0.048, phase: 0.4 },
  { id: 9, x: 33, y: 74, size: 10, speed: 0.032, phase: 1.5 },
  { id: 10, x: 80, y: 82, size: 16, speed: 0.052, phase: 2.9 },
  { id: 11, x: 18, y: 88, size: 12, speed: 0.042, phase: 1.1 },
  { id: 12, x: 54, y: 95, size: 13, speed: 0.046, phase: 2.3 },
];

export default function Credits() {
  const [playing, setPlaying] = useState(true);
  const [finished, setFinished] = useState(false);

  const rollRef = useRef(null);
  const viewportRef = useRef(null);
  const offsetYRef = useRef(120);
  const starRefs = useRef([]);
  const starsStateRef = useRef(INITIAL_STARS.map((s) => ({ ...s })));

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      starsStateRef.current.forEach((star, idx) => {
        star.y += star.speed * (dt * 0.6);
        if (star.y > 103) {
          star.y = -3;
        }
        const el = starRefs.current[idx];
        if (el) {
          const pulse = 0.45 + 0.55 * Math.abs(Math.sin(now * 0.0025 + star.phase));
          const scale = 0.85 + 0.3 * Math.abs(Math.sin(now * 0.002 + star.phase));
          el.style.top = `${star.y}%`;
          el.style.opacity = pulse.toFixed(2);
          el.style.transform = `scale(${scale.toFixed(2)}) rotate(${(now * 0.03 + idx * 30) % 360}deg)`;
        }
      });

      if (playing && !finished && rollRef.current && viewportRef.current) {
        offsetYRef.current -= 0.055 * dt;
        rollRef.current.style.transform = `translate3d(0, ${offsetYRef.current}px, 0)`;

        const contentHeight = rollRef.current.offsetHeight;
        if (offsetYRef.current < -contentHeight) {
          setFinished(true);
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [playing, finished]);

  const replay = () => {
    offsetYRef.current = 120;
    if (rollRef.current) {
      rollRef.current.style.transform = `translate3d(0, 120px, 0)`;
    }
    setFinished(false);
    setPlaying(true);
  };

  const skip = () => {
    setPlaying(false);
    setFinished(true);
  };

  return (
    <div className="relative min-h-screen w-full max-w-[430px] mx-auto overflow-hidden bg-[#170D08] text-white shadow-2xl">
      <div className="absolute inset-0 pointer-events-none z-0">
        <img
          src={bgHome}
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#170D08]/95 via-[#321B0F]/95 to-[#100905]" />
        <div className="absolute -top-32 -left-24 w-80 h-80 bg-amber-600/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 -right-24 w-80 h-80 bg-orange-500/15 rounded-full blur-[100px]" />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {INITIAL_STARS.map((star, index) => (
          <div
            key={star.id}
            ref={(el) => {
              starRefs.current[index] = el;
            }}
            className="absolute will-change-transform"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
            }}
          >
            <Star
              size={star.size}
              fill="#FBBF24"
              color="#FBBF24"
              className="drop-shadow-[0_0_8px_rgba(251,191,36,0.9)]"
            />
          </div>
        ))}
      </div>

      <header className="absolute top-0 left-0 right-0 z-30 px-4 pt-4 flex items-center justify-between">
        <img
          src={logoImg}
          alt="CeritoKito"
          className="h-10 w-auto object-contain"
        />

        <div className="flex items-center gap-2 bg-white/10 border border-amber-300/30 backdrop-blur-md rounded-full px-3 py-1.5">
          <Sparkles size={13} className="text-amber-300" />
          <span className="text-[9px] font-black tracking-widest text-amber-100">
            CREDITS
          </span>
        </div>
      </header>

      <main
        ref={viewportRef}
        className="relative z-20 h-[100svh] min-h-[600px] overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-32 z-20 pointer-events-none bg-gradient-to-b from-[#170D08] via-[#170D08]/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-44 z-20 pointer-events-none bg-gradient-to-t from-[#100905] via-[#100905]/85 to-transparent" />

        {!finished && (
          <div
            ref={rollRef}
            className="absolute top-0 left-0 w-full will-change-transform"
            style={{ transform: 'translate3d(0, 120px, 0)' }}
          >
            <div className="flex flex-col items-center text-center px-7 pb-24">
              <section className="min-h-[460px] w-full flex flex-col items-center justify-center">
                <div className="w-28 h-28 rounded-[30px] bg-gradient-to-br from-amber-200 to-amber-600 border-[3px] border-amber-300/70 shadow-[0_0_60px_rgba(245,158,11,0.3)] flex items-center justify-center p-3">
                  <img
                    src={logoImg}
                    alt="Logo CeritoKito"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="mt-7">
                  <p className="text-amber-300 text-[10px] tracking-[.4em] font-black">
                    SEBUAH PERJALANAN DIGITAL
                  </p>
                  <h1 className="mt-3 font-game text-3xl font-black text-white leading-tight">
                    CERITOKITO
                  </h1>
                  <div className="w-16 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto my-4" />
                  <p className="text-amber-100/85 text-xs font-medium leading-relaxed max-w-[260px] mx-auto">
                    Mengenal, mempelajari, dan melestarikan kekayaan budaya Sumatera Selatan.
                  </p>
                </div>

                <div className="mt-10 flex flex-col items-center gap-2">
                  <Sparkles size={22} className="text-amber-300" />
                  <p className="text-[9px] font-black tracking-[.3em] text-amber-200">
                    THE END
                  </p>
                </div>
              </section>

              <section className="min-h-[340px] flex flex-col items-center justify-center">
                <Heart size={34} fill="#FBBF24" className="text-amber-400" />
                <h2 className="font-game text-2xl font-black text-amber-300 mt-5">
                  Terima Kasih!
                </h2>
                <p className="mt-4 text-sm text-amber-50/85 leading-relaxed max-w-[280px]">
                  Setiap pengetahuan memiliki sumber. Setiap karya memiliki cerita. Inilah jejak di balik CeritoKito.
                </p>
              </section>

              <section className="w-full py-14 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl border border-amber-300/40 bg-amber-400/15 flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(251,191,36,0.2)]">
                  <BookOpen size={30} className="text-amber-300" />
                </div>

                <p className="text-[9px] tracking-[.4em] font-black text-amber-400">
                  CHAPTER 01
                </p>
                <h2 className="font-game text-2xl font-black text-white mt-3">
                  DAFTAR PUSTAKA &amp; SUMBER
                </h2>
                <p className="text-[11px] text-amber-200/75 mt-2">
                  Academic References &amp; Literature
                </p>
                <div className="w-12 h-[2px] bg-amber-400/70 my-6" />

                <p className="text-xs text-white/75 leading-relaxed max-w-[270px] mb-8">
                  Seluruh modul pembelajaran CeritoKito disusun dan diverifikasi berdasarkan literatur ilmiah serta jurnal resmi.
                </p>

                <div className="w-full flex flex-col gap-7">
                  {materialSources.map((item) => (
                    <div
                      key={item.number}
                      className="flex flex-col items-center gap-1.5 px-2"
                    >
                      <span className="text-[9px] tracking-[.3em] font-black text-amber-500">
                        REF {item.number}
                      </span>
                      <h3 className="font-game text-sm font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="text-[10px] text-amber-100/80 leading-relaxed text-center">
                        {item.source}
                      </p>
                      <p className="text-[9px] text-amber-400/70 break-all text-center">
                        {item.url}
                      </p>
                      <div className="w-8 h-px bg-amber-300/30 mt-3" />
                    </div>
                  ))}
                </div>
              </section>

              {credits.map((section, index) => {
                const Icon = section.icon;

                return (
                  <section
                    key={section.title}
                    className="min-h-[420px] w-full flex flex-col items-center justify-center py-14"
                  >
                    <div className="w-14 h-14 rounded-2xl border border-amber-300/40 bg-amber-400/15 flex items-center justify-center mb-6">
                      <Icon size={26} className="text-amber-300" />
                    </div>

                    <p className="text-[9px] tracking-[.4em] font-black text-amber-400">
                      CHAPTER {String(index + 2).padStart(2, '0')}
                    </p>
                    <h2 className="font-game text-xl sm:text-2xl font-black text-white mt-3">
                      {section.title}
                    </h2>
                    <p className="text-[11px] text-amber-200/75 mt-2">
                      {section.subtitle}
                    </p>
                    <div className="w-12 h-[2px] bg-amber-400/70 my-6" />

                    <div className="flex flex-col gap-5 items-center">
                      {section.items.map((item, itemIndex) => (
                        <p
                          key={itemIndex}
                          className="max-w-[300px] leading-relaxed text-xs font-medium text-white/90"
                        >
                          {item}
                        </p>
                      ))}
                    </div>
                  </section>
                );
              })}

              <section className="min-h-[620px] w-full flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-200 to-amber-600 flex items-center justify-center border-4 border-amber-200/50 shadow-[0_0_50px_rgba(251,191,36,.3)]">
                  <Crown size={38} className="text-[#49230D]" fill="#FBBF24" />
                </div>

                <p className="mt-9 text-[10px] font-black tracking-[.4em] text-amber-300">
                  CREATED BY
                </p>
                <h2 className="mt-4 font-game text-4xl font-black text-white">
                  KELOMPOK 3 AS
                </h2>
                <div className="w-20 h-1 bg-amber-400 my-6 rounded-full" />
                <p className="text-xs text-amber-100/85 leading-relaxed max-w-[260px]">
                  Sebuah karya kecil dengan harapan besar untuk menjaga cerita dan warisan budaya Sumatera Selatan.
                </p>

                <div className="mt-10 flex items-center gap-4">
                  <Star size={18} fill="#FBBF24" className="text-amber-400" />
                  <Heart size={20} fill="#FBBF24" className="text-amber-400" />
                  <Sparkles size={20} className="text-amber-300" />
                </div>

                <h3 className="mt-10 font-game text-xl font-black text-amber-300">
                  Budaya Kito,
                  <br />
                  Kebanggaan Kito!
                </h3>

                <p className="mt-6 text-[9px] tracking-[.25em] text-white/50">
                  CERITOKITO • END OF CREDITS
                </p>

                <div className="mt-10">
                  <Feather size={25} className="text-amber-300/70" />
                </div>
              </section>
            </div>
          </div>
        )}

        {finished && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-7 z-30">
            <div className="w-24 h-24 rounded-3xl bg-amber-400/15 border border-amber-300/40 flex items-center justify-center">
              <img
                src={logoImg}
                alt="CeritoKito"
                className="w-16 h-16 object-contain"
              />
            </div>

            <h2 className="mt-7 font-game text-2xl font-black text-white">
              Terima Kasih!
            </h2>
            <p className="mt-3 text-xs text-amber-100/80 leading-relaxed">
              Sampai bertemu di petualangan budaya berikutnya.
            </p>

            <button
              type="button"
              onClick={replay}
              className="mt-8 flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-[#291509] font-black text-xs border-2 border-amber-200 shadow-[0_4px_0_#78350F] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
            >
              <RotateCcw size={15} />
              Putar Ulang Credits
            </button>
          </div>
        )}
      </main>

      {!finished && (
        <div className="absolute bottom-24 left-0 right-0 z-40 px-5 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="rounded-full px-5 py-2.5 bg-white/15 border border-white/25 backdrop-blur-md text-white text-[10px] font-black flex items-center gap-2 cursor-pointer hover:bg-white/25 transition-all"
          >
            {playing ? 'Ⅱ Jeda' : '▶ Lanjutkan'}
          </button>

          <button
            type="button"
            onClick={skip}
            className="rounded-full px-5 py-2.5 bg-amber-400 border border-amber-200 text-[#291509] text-[10px] font-black flex items-center gap-2 shadow-md cursor-pointer hover:bg-amber-300 transition-all"
          >
            <SkipForward size={14} />
            Lewati Credits
          </button>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 z-50">
        <BottomNav />
      </div>
    </div>
  );
}