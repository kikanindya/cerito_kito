import { useNavigate } from 'react-router-dom';
import {
  Crown,
  Star,
  Compass,
  Heart,
  Sparkles,
  Award,
  Users,
  ChevronRight,
  BookOpen,
  Trophy,
  Gamepad2,
  Target,
  GraduationCap,
  Map,
  BookMarked,
  School,
  GraduationCap as CapIcon,
} from 'lucide-react';

import BottomNav from '../components/BottomNav';
import logoImg from '../assets/logo.png';
import bgHome from '../assets/bgs.png';
import avatarImg from '../assets/ava.png';

const missions = [
  {
    number: '01',
    label: 'POS 1',
    title: 'Kenapa CeritoKito Dibuat?',
    description:
      'Lahir dari kecintaan terhadap Bumi Sriwijaya. Aplikasi ini hadir buat nemenin kamu kenal lebih dekat sama adat, seni, dan sejarah Sumatera Selatan lewat cara yang seru.',
    icon: Heart,
    color: 'from-amber-300 to-orange-500',
    textColor: 'text-amber-800',
    badgeColor: 'bg-amber-100 border-amber-300',
    position: 'left',
  },
  {
    number: '02',
    label: 'POS 2',
    title: 'Bikin Bangga Budaya Sendiri',
    description:
      'Bukan cuma sekadar baca teks bosan, di sini kita mau ngebangun rasa bangga dan cinta sama kearifan lokal sejak dini, dari hal-hal kecil di sekitar kita.',
    icon: Target,
    color: 'from-purple-300 to-purple-600',
    textColor: 'text-purple-800',
    badgeColor: 'bg-purple-100 border-purple-300',
    position: 'right',
  },
  {
    number: '03',
    label: 'POS 3',
    title: 'Main Kuis & Baca Cerita',
    description:
      'Jelajahi ragam materi, baca kisah legenda yang asyik, terus uji kemampuan kamu lewat kuis interaktif buat kumpulin bintang dan lencana kehormatan!',
    icon: Award,
    color: 'from-emerald-300 to-emerald-600',
    textColor: 'text-emerald-800',
    badgeColor: 'bg-emerald-100 border-emerald-300',
    position: 'left',
  },
  {
    number: '04',
    label: 'POS 4',
    title: 'Sahabat Belajar Semua Kalangan',
    description:
      'Pas banget buat teman-teman sekolah dari SD sampai SMA, bapak-ibu guru di kelas, orang tua di rumah, atau siapa saja yang cinta budaya.',
    icon: Users,
    color: 'from-sky-300 to-sky-600',
    textColor: 'text-sky-800',
    badgeColor: 'bg-sky-100 border-sky-300',
    position: 'right',
  },
];

const features = [
  {
    icon: BookOpen,
    title: 'Materi Paling Asyik',
    description: 'Bahasan ringan, lengkap, dan gampang dipahami.',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: Gamepad2,
    title: 'Kuis Menantang',
    description: 'Uji seru-seruan skor kuis tiap kategori.',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    icon: Trophy,
    title: 'Rekor & Bintang',
    description: 'Kumpulin skor maksimal dan buktikan jagoannya.',
    color: 'bg-emerald-100 text-emerald-700',
  },
];

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full max-w-[430px] mx-auto flex flex-col overflow-x-hidden shadow-2xl text-[#291509] bg-[#F8E7C5]">

      {/* BACKGROUND */}
      <img
        src={bgHome}
        alt="Latar budaya Sumatera Selatan"
        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
      />

      {/* HEADER */}
      <header className="relative z-20 px-4 pt-4 flex items-center justify-between">
        <img
          src={logoImg}
          alt="Logo CeritoKito"
          onClick={() => navigate('/')}
          className="h-12 w-auto object-contain drop-shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        />

        <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm pl-1.5 pr-3.5 py-1 rounded-full border-2 border-[#3B1908] shadow-[0_3px_0_#3B1908]">
          <div className="w-9 h-9 rounded-full bg-gradient-to-b from-yellow-300 to-amber-500 border-2 border-[#3B1908] flex items-center justify-center">
            <Crown size={17} strokeWidth={2.7} />
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-xs font-black">
              Halo, Sindi!
            </span>
            <span className="text-[10px] font-extrabold text-amber-600 flex items-center gap-1">
              <Star size={11} fill="currentColor" />
              Level 1
            </span>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="relative z-10 flex-1 px-4 pt-5 pb-32">

        {/* HERO */}
        <section className="text-center">
          <div className="inline-flex items-center gap-2 bg-white/95 border-2 border-[#3B1908] rounded-full px-4 py-1.5 shadow-[0_3px_0_#3B1908]">
            <Compass size={15} className="text-amber-600" />
            <span className="text-[11px] font-black tracking-wider">
              KENAL LEBIH DEKAT
            </span>
          </div>

          <h1 className="mt-3 font-game text-[27px] sm:text-3xl font-black text-white drop-shadow-[0_3px_3px_rgba(59,25,8,0.9)] leading-tight">
            Tentang CeritoKito
          </h1>

          <p className="mt-2 max-w-[340px] mx-auto text-[12px] sm:text-[13px] font-bold text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)] leading-relaxed">
            Tempat seru buat menjelajahi cerita, adat istiadat, dan kekayaan budaya Wong Kito Galo!
          </p>
        </section>

        {/* PETA PETUALANGAN TITLE */}
        <section className="mt-7 mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-game text-lg font-black text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.8)]">
              Alur Perjalanan
            </h2>
            <p className="text-[10px] font-bold text-white drop-shadow-md">
              4 Pos asyik di CeritoKito
            </p>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-300 border-2 border-[#3B1908] shadow-[0_3px_0_#3B1908]">
            <span className="text-[10px] font-black">4 POS</span>
          </div>
        </section>

        {/* PETA PETUALANGAN MAP */}
        <section className="relative w-full max-w-[390px] mx-auto">
          {/* CONNECTING PATH */}
          <svg
            viewBox="0 0 360 790"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="
                M 70 85
                C 165 85, 290 105, 290 190
                C 290 285, 155 295, 70 385
                C 10 450, 100 490, 180 575
                C 240 640, 290 640, 290 710
              "
              stroke="#633817"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="
                M 70 85
                C 165 85, 290 105, 290 190
                C 290 285, 155 295, 70 385
                C 10 450, 100 490, 180 575
                C 240 640, 290 640, 290 710
              "
              stroke="#FFF4D6"
              strokeWidth="9"
              strokeDasharray="2 17"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="180" cy="95" r="5" fill="#FBBF24" />
            <circle cx="290" cy="190" r="5" fill="#FBBF24" />
            <circle cx="70" cy="385" r="5" fill="#FBBF24" />
            <circle cx="180" cy="575" r="5" fill="#FBBF24" />
          </svg>

          {/* MISSION CARDS */}
          <div className="relative z-10 flex flex-col gap-7">
            {missions.map((mission) => {
              const Icon = mission.icon;

              return (
                <article
                  key={mission.number}
                  className={`
                    relative flex items-center gap-2.5
                    ${mission.position === 'right' ? 'flex-row-reverse text-right' : ''}
                    ${mission.position === 'left' ? 'mr-auto' : 'ml-auto'}
                    w-[94%] min-h-[135px]
                  `}
                >
                  <div className="relative shrink-0">
                    <div
                      className={`
                        w-[58px] h-[58px] sm:w-[64px] sm:h-[64px]
                        rounded-full bg-gradient-to-b ${mission.color}
                        border-[3px] border-[#3B1908]
                        shadow-[0_5px_0_#3B1908]
                        flex items-center justify-center text-white
                      `}
                    >
                      <Icon size={27} strokeWidth={2.7} />
                    </div>

                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-yellow-300 border-2 border-[#3B1908] flex items-center justify-center text-[10px] font-black shadow-sm">
                      {mission.number}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 rounded-[20px] bg-[#FFFDF8]/[97%] backdrop-blur-sm border-[2.5px] border-[#3B1908] shadow-[0_5px_0_#3B1908] p-3.5">
                    <div className={`inline-flex max-w-full items-center gap-1 px-2.5 py-0.5 rounded-full border ${mission.badgeColor} ${mission.textColor}`}>
                      <Star size={10} fill="currentColor" />
                      <span className="text-[8px] sm:text-[9px] font-black tracking-wide truncate">
                        {mission.label}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-game text-[14px] sm:text-[15px] font-black text-[#291509] leading-tight">
                      {mission.title}
                    </h3>

                    <p className="mt-1.5 text-[10.5px] sm:text-[11px] font-semibold text-[#5C4636] leading-[1.55]">
                      {mission.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* FEATURES */}
        <section className="mt-8">
          <div className="text-center mb-4">
            <div className="inline-flex items-center gap-1.5 bg-white/90 border-2 border-[#3B1908] rounded-full px-3 py-1 shadow-sm">
              <Sparkles size={13} className="text-amber-600" />
              <span className="text-[10px] font-black">
                FITUR UTAMA
              </span>
            </div>

            <h2 className="mt-2 font-game text-xl font-black text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)]">
              Biar Belajar Nggak Bosenin!
            </h2>

            <p className="mt-1 text-[10px] font-bold text-white drop-shadow-md">
              Semua dikemas interaktif khusus buat kamu
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="flex items-center gap-3 rounded-2xl bg-[#FFFDF8]/95 border-2 border-[#3B1908] shadow-[0_4px_0_#3B1908] p-3"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${feature.color}`}>
                    <Icon size={24} strokeWidth={2.5} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-game text-[13px] font-black text-[#291509]">
                      {feature.title}
                    </h3>
                    <p className="text-[10px] font-semibold text-[#765B45] mt-0.5">
                      {feature.description}
                    </p>
                  </div>

                  <ChevronRight size={17} className="text-amber-700 shrink-0" />
                </div>
              );
            })}
          </div>
        </section>

        {/* COCOK UNTUK SIAPA SAJA (LAYOUT BANNER / PITA TERPADU TANPA CARD KAKU) */}
        <section className="mt-7 rounded-[22px] bg-[#FFFDF8]/95 border-[2.5px] border-[#3B1908] shadow-[0_5px_0_#3B1908] p-4">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap size={22} className="text-amber-700" />
            <h2 className="font-game text-[15px] font-black text-[#291509]">
              Cocok Untuk Siapa Saja
            </h2>
          </div>

          <p className="text-[11px] text-[#654B36] font-semibold leading-relaxed">
            Dari anak-anak sekolah yang lagi belajar muatan lokal sampai orang tua yang mau bernostalgia dengan cerita daerah.
          </p>

          {/* PANEL TERPADU PITA JENJANG PENDIDIKAN */}
          <div className="mt-3.5 rounded-xl bg-[#FAF2DE] border-2 border-[#3B1908] p-2.5 flex items-center justify-around gap-2 text-center">
            <div className="flex-1 flex flex-col items-center border-r border-[#D9C39E] pr-2">
              <span className="font-game text-xs font-black text-[#3B1908]">SD / MI</span>
              <span className="text-[9px] font-bold text-[#8C6D4A] mt-0.5">Siswa Dasar</span>
            </div>

            <div className="flex-1 flex flex-col items-center border-r border-[#D9C39E] px-2">
              <span className="font-game text-xs font-black text-[#3B1908]">SMP / MTs</span>
              <span className="text-[9px] font-bold text-[#8C6D4A] mt-0.5">Remaja</span>
            </div>

            <div className="flex-1 flex flex-col items-center pl-2">
              <span className="font-game text-xs font-black text-[#3B1908]">SMA / SMK</span>
              <span className="text-[9px] font-bold text-[#8C6D4A] mt-0.5">Menengah</span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 text-[10px] font-bold text-[#765B45]">
            <Users size={15} className="shrink-0 text-amber-700" />
            <span>
              Guru dan orang tua juga asyik pakai aplikasi ini buat nemenin belajar.
            </span>
          </div>
        </section>

        {/* GAMIFICATION */}
        <section className="mt-6 rounded-[23px] bg-gradient-to-br from-[#FDE047] via-[#FBBF24] to-[#D97706] border-[2.5px] border-[#3B1908] shadow-[0_5px_0_#3B1908] p-4 relative overflow-hidden">
          <div className="absolute -right-3 -top-4 opacity-20">
            <Trophy size={100} />
          </div>

          <div className="relative z-10 flex items-center gap-3">
            <div className="w-14 h-14 bg-white/90 border-2 border-[#3B1908] rounded-2xl flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src={avatarImg}
                alt="Avatar CeritoKito"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>

            <div>
              <h2 className="font-game text-[14px] font-black text-[#291509] leading-tight">
                Budaya Kito, Tanggung Jawab Kito!
              </h2>
              <p className="mt-1 text-[10px] font-bold text-[#59300D] leading-relaxed">
                Yuk, kenali warisan leluhur kita bareng-bareng lewat petualangan interaktif ini.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-4 pt-3 border-t border-[#8A4B0C]/30 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Star size={15} fill="#7C3F0B" className="text-[#7C3F0B]" />
              <span className="text-[9px] font-black text-[#49230D]">
                SERU
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <Star size={15} fill="#7C3F0B" className="text-[#7C3F0B]" />
              <span className="text-[9px] font-black text-[#49230D]">
                EDUKATIF
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <Star size={15} fill="#7C3F0B" className="text-[#7C3F0B]" />
              <span className="text-[9px] font-black text-[#49230D]">
                LOKAL
              </span>
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="mt-6 text-center">
          <button
            type="button"
            onClick={() => navigate('/materi')}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-b from-yellow-300 via-amber-400 to-amber-600 border-[2.5px] border-[#3B1908] shadow-[0_5px_0_#3B1908] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 font-game text-sm font-black text-[#291509] cursor-pointer"
          >
            <span>Mulai Petualangan Budaya</span>
            <ChevronRight size={18} strokeWidth={3} />
          </button>
        </section>

      </main>

      <BottomNav />
    </div>
  );
}