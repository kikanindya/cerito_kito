import { useNavigate, useSearchParams } from 'react-router-dom';
import { Check, Play, Compass } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { materiData } from '../data/materiData';
import avatarImg from '../assets/ava.png';
import bgMateri from '../assets/bgmateri.png';
import logoImg from '../assets/logo.png';

import rumahAdatIcon from '../assets/rumahadat.png';
import pakaianAdatIcon from '../assets/pakaianadat.png';
import makananKhasIcon from '../assets/favorit.png';
import tariMusikIcon from '../assets/tarimusik.png';
import ceritaRakyatIcon from '../assets/ceritarakyat.png';
import senjataKhasIcon from '../assets/senjata.png';

const BASE_MATERI_NODES = [
  {
    id: 'rumah-adat',
    dataKey: 'rumah-adat',
    title: 'Rumah Adat',
    icon: rumahAdatIcon,
    gradient: 'from-[#FDE047] via-[#F59E0B] to-[#D97706]',
    position: 'left-[3%] top-[2%]',
    size: 'w-[94px] h-[94px]',
    badgeStyle: 'bg-white text-[#291509] border-amber-200',
  },
  {
    id: 'pakaian',
    dataKey: 'pakaian-adat', // sesuaikan jika di materiData key-nya 'pakaian'
    title: 'Pakaian Adat',
    icon: pakaianAdatIcon,
    gradient: 'from-[#FDA4AF] via-[#F43F5E] to-[#BE123C]',
    position: 'right-[3%] top-[0%]',
    size: 'w-[94px] h-[94px]',
    defaultBadge: 'Baru',
    badgePosition: 'top',
    badgeStyle: 'bg-white text-[#291509] border-amber-200',
  },
  {
    id: 'kuliner',
    dataKey: 'kuliner',
    title: 'Makanan Khas',
    icon: makananKhasIcon,
    gradient: 'from-[#FCA5A5] via-[#EF4444] to-[#B91C1C]',
    position: 'left-1/2 -translate-x-1/2 top-[26%]',
    size: 'w-[110px] h-[110px]',
    defaultBadge: 'Favorit!',
    badgePosition: 'bottom',
    badgeStyle: 'bg-white text-[#291509] border-rose-200',
  },
  {
    id: 'musik',
    dataKey: 'tari-musik', // sesuaikan jika di materiData key-nya 'musik'
    title: 'Tari & Musik',
    icon: tariMusikIcon,
    gradient: 'from-[#E9D5FF] via-[#A855F7] to-[#7E22CE]',
    position: 'right-[2%] top-[47%]',
    size: 'w-[92px] h-[92px]',
    badgeStyle: 'bg-white text-[#291509] border-purple-200',
  },
  {
    id: 'cerita-rakyat',
    dataKey: 'cerita-rakyat',
    title: 'Cerita Rakyat',
    icon: ceritaRakyatIcon,
    gradient: 'from-[#DDD6FE] via-[#8B5CF6] to-[#5B21B6]',
    position: 'left-[2%] top-[56%]',
    size: 'w-[92px] h-[92px]',
    defaultBadge: '3 Bab',
    badgePosition: 'top',
    badgeStyle: 'bg-[#FDE047] text-[#3B1908] border-amber-400',
  },
  {
    id: 'senjata',
    dataKey: 'senjata',
    title: 'Senjata Khas',
    icon: senjataKhasIcon,
    gradient: 'from-[#6EE7B7] via-[#10B981] to-[#047857]',
    position: 'left-[46%] -translate-x-1/2 top-[73%]',
    size: 'w-[94px] h-[94px]',
    badgeStyle: 'bg-white text-[#291509] border-emerald-200',
  },
];

export default function Materi() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedKategori = searchParams.get('kategori');

  const completedIds = JSON.parse(
    localStorage.getItem('ceritokito_completed') || '[]'
  );

  // Hitung status penyelesaian tiap node berdasarkan modul di materiData
  const materiNodes = BASE_MATERI_NODES.map((node) => {
    const category = materiData[node.dataKey] || materiData[node.id];
    const moduleIds = category?.modules?.map((m) => m.id) || [];

    const completedInTheme = moduleIds.filter((id) =>
      completedIds.includes(id)
    ).length;

    const isCompletedAll =
      moduleIds.length > 0 && completedInTheme === moduleIds.length;

    let statusType = 'none';
    let statusText = '';
    let statusPosition = node.badgePosition || 'top';

    if (isCompletedAll) {
      statusType = 'done';
    } else if (completedInTheme > 0) {
      statusType = 'pill-top';
      statusText = `${completedInTheme}/${moduleIds.length}`;
      statusPosition = 'top';
    } else if (node.defaultBadge) {
      statusType = node.badgePosition === 'bottom' ? 'pill-bottom' : 'pill-top';
      statusText = node.defaultBadge;
    }

    return {
      ...node,
      completedInTheme,
      totalModules: moduleIds.length,
      isCompletedAll,
      statusType,
      statusText,
      statusPosition,
    };
  });

  // Hitung progres keseluruhan tema yang sudah tuntas semua modulnya
  const completedThemesCount = materiNodes.filter((n) => n.isCompletedAll).length;
  const totalThemesCount = materiNodes.length;
  const overallPercent = totalThemesCount
    ? Math.round((completedThemesCount / totalThemesCount) * 100)
    : 0;

  return (
    <div className="relative min-h-screen w-full max-w-[430px] mx-auto flex flex-col justify-between overflow-x-hidden shadow-2xl bg-gradient-to-b from-[#3B2667] via-[#7B5294] to-[#D99B78]">
      <img
        src={bgMateri}
        alt="Latar Budaya Sumatera Selatan"
        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
      />

      {/* Dekorasi Bintang & Cahaya Senja */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="absolute top-12 left-1/2 text-white/70 text-xs animate-pulse">✦</span>
        <span className="absolute top-24 right-10 text-amber-200/90 text-lg animate-pulse">✦</span>
        <span className="absolute top-44 left-12 text-white/60 text-sm">✦</span>
        <span className="absolute top-60 right-16 text-white/70 text-xs">✦</span>
      </div>

      {/* KONTEN UTAMA */}
      <div className="relative z-10 flex flex-col px-5 pt-4 pb-24 flex-1">
        {/* 1. TOP BAR: Logo & Badge Level User */}
        <header className="flex items-center justify-between">
          <img
            src={logoImg}
            alt="Logo CeritoKito"
            onClick={() => navigate('/')}
            className="h-11 w-auto object-contain drop-shadow-md cursor-pointer select-none"
          />

          <div className="flex items-center gap-2.5 bg-white/95 backdrop-blur-sm pl-1.5 pr-4 py-1 rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.15)] border-4 border-[#FDE68A]">
            <img
              src={avatarImg}
              alt="Avatar Wong Kito"
              className="w-9 h-9 rounded-full object-cover shadow-inner"
            />
            <span className="text-[12px] font-extrabold text-[#291509] tracking-tight">
              Halo, Wong Kito!
            </span>
          </div>
        </header>

        {/* 2. HEADER JUDUL HALAMAN */}
        <section className="mt-4 flex flex-col items-start">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md border border-white/35 rounded-full px-3 py-1 shadow-sm">
            <span className="w-4 h-4 rounded-full bg-[#FBBF24] text-[#3B1908] flex items-center justify-center">
              <Compass className="w-3 h-3 stroke-[2.5]" />
            </span>
            <span className="text-[11px] font-extrabold text-white tracking-wide drop-shadow-sm">
              Jelajah Budaya Nusantara
            </span>
          </div>

          <h1 className="mt-2 font-game text-[32px] font-bold text-[#FFD43B] text-outline-lg leading-tight tracking-wide">
            Pilih Materi Belajar!
          </h1>

          <p className="mt-1 text-[12.5px] font-extrabold text-white text-outline-sm leading-snug">
            Pilih salah satu tema budaya Sumatera Selatan di bawah untuk membaca cerita bergambar dan bermain kuis!
          </p>
        </section>

        {/* 3. KARTU REKOMENDASI MISI */}
        <section className="mt-4">
          <div
            onClick={() => navigate('/materi/rumah-adat')}
            className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#5B21B6] border-[2.5px] border-[#260D42] shadow-[0_6px_0_#260D42,0_10px_20px_rgba(0,0,0,0.3)] p-3.5 flex items-center justify-between gap-3 cursor-pointer active:translate-y-0.5 transition-all"
          >
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 2px 2px, #ffffff 1.5px, transparent 0)',
                backgroundSize: '14px 14px',
              }}
            />

            <div className="relative z-10 w-13 h-13 shrink-0 rounded-2xl bg-gradient-to-b from-[#FDE047] to-[#F59E0B] border-2 border-[#4A2511] shadow-inner flex items-center justify-center p-1.5">
              <img
                src={ceritaRakyatIcon}
                alt="Misi"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="relative z-10 flex-1 min-w-0">
              <span className="inline-block bg-[#FACC15] text-[#3B1908] text-[9px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full shadow-sm">
                ★ REKOMENDASI
              </span>
              <h2 className="mt-1 text-[14px] font-extrabold text-white truncate drop-shadow-sm">
                Misi: Rumah Limas &amp; Songket
              </h2>

              <div className="mt-1.5 flex items-center gap-2">
                <div className="flex-1 h-2.5 bg-[#2E1065] rounded-full overflow-hidden border border-purple-300/30 p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#34D399] to-[#10B981] transition-all duration-300"
                    style={{ width: `${overallPercent}%` }}
                  />
                </div>
                <span className="text-[10.5px] font-extrabold text-purple-100 whitespace-nowrap">
                  {completedThemesCount} / {totalThemesCount} Selesai
                </span>
              </div>
            </div>

            <button
              type="button"
              aria-label="Mulai Misi"
              className="relative z-10 w-10 h-10 shrink-0 rounded-full bg-gradient-to-b from-[#FDE047] to-[#F59E0B] border-2 border-[#4A2511] shadow-[0_3px_0_#78350F] flex items-center justify-center text-[#3B1908]"
            >
              <Play className="w-4 h-4 fill-[#3B1908] ml-0.5" />
            </button>
          </div>
        </section>

        {/* 4. PETA JELAJAH 6 TEMA MATERI (NODE + GARIS PUTUS-PUTUS) */}
        <section className="relative mt-5 w-full max-w-[365px] h-[465px] mx-auto select-none">
          <svg
            viewBox="0 0 360 460"
            className="absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
          >
            <path
              d="M 105 46 Q 185 18 258 44"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="3.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <path
              d="M 275 94 Q 245 135 224 152"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="3.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <path
              d="M 134 214 Q 96 244 76 266"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="3.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <path
              d="M 232 202 Q 262 222 276 238"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="3.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <path
              d="M 276 304 Q 245 346 210 370"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="3.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <path
              d="M 94 342 Q 120 364 136 376"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="3.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
          </svg>

          {materiNodes.map((node) => {
            const isHighlighted = selectedKategori === node.id;

            return (
              <div
                key={node.id}
                onClick={() => navigate(`/materi/${node.id}`)}
                className={`absolute ${node.position} flex flex-col items-center cursor-pointer group`}
              >
                <div
                  className={`relative ${node.size} rounded-full bg-gradient-to-b ${node.gradient} border-[4px] border-white shadow-[0_8px_18px_rgba(0,0,0,0.32)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105 group-active:scale-95 ${
                    isHighlighted ? 'ring-4 ring-[#FDE047] scale-105' : ''
                  }`}
                >
                  <div className="absolute inset-x-3 top-1.5 h-1/3 rounded-full bg-white/30 pointer-events-none" />

                  <img
                    src={node.icon}
                    alt={node.title}
                    className="w-[76%] h-[76%] object-contain drop-shadow-md select-none"
                  />

                  {node.statusType === 'done' && (
                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#10B981] border-2 border-white shadow flex items-center justify-center text-white">
                      <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                    </span>
                  )}

                  {node.statusType === 'pill-top' && (
                    <span
                      className={`absolute -top-1.5 -right-2 px-2.5 py-0.5 rounded-full text-[10px] font-black border shadow ${node.badgeStyle}`}
                    >
                      {node.statusText}
                    </span>
                  )}

                  {node.statusType === 'pill-bottom' && (
                    <span
                      className={`absolute -bottom-2.5 px-3 py-0.5 rounded-full text-[10px] font-black border shadow-md ${node.badgeStyle}`}
                    >
                      {node.statusText}
                    </span>
                  )}
                </div>

                <span
                  className={`${
                    node.statusType === 'pill-bottom' ? 'mt-3.5' : 'mt-1.5'
                  } bg-[#291509]/90 backdrop-blur-xs text-white text-[11px] font-extrabold px-3.5 py-1 rounded-full border border-amber-100/25 shadow-md whitespace-nowrap group-hover:bg-[#4A2511] transition-colors`}
                >
                  {node.title}
                </span>
              </div>
            );
          })}
        </section>
      </div>

      {/* 5. BOTTOM NAVIGATION */}
      <BottomNav />
    </div>
  );
}