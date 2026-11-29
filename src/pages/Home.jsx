import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import BottomNav from '../components/BottomNav';

import bgHome from '../assets/bgs.png';
import logoImg from '../assets/logo.png';
import avatarImg from '../assets/ava.png';
import sumselQuizTitle from '../assets/sumsel_quiz.png';
import quizIcon from '../assets/quiz.png';
import materiIcon from '../assets/materi.png';
import homeIcon from '../assets/home.png';
import makanIcon from '../assets/makan.png';
import musikIcon from '../assets/apa.png';
import bajuIcon from '../assets/baju.png';

export default function Home() {
  const navigate = useNavigate();

  const categories = [
    {
      id: 'rumah-adat',
      label: 'Rumah Adat',
      icon: homeIcon,
      bg: 'bg-gradient-to-b from-[#A5B4FC] to-[#6366F1]',
      position: 'justify-self-start ml-3 -mt-2',
    },
    {
      id: 'kuliner',
      label: 'Kuliner Khas',
      icon: makanIcon,
      bg: 'bg-gradient-to-b from-[#FDE68A] to-[#F59E0B]',
      position: 'justify-self-center mr-4 mt-3',
    },
    {
      id: 'musik',
      label: 'Alat Musik',
      icon: musikIcon,
      bg: 'bg-gradient-to-b from-[#FDE68A] to-[#F59E0B]',
      position: 'justify-self-end mr-1 -mt-1',
    },
    {
      id: 'pakaian',
      label: 'Pakaian Adat',
      icon: bajuIcon,
      bg: 'bg-gradient-to-b from-[#C4B5FD] to-[#8B5CF6]',
      position: 'justify-self-end mr-2 mt-2',
    },
  ];

  return (
    <div className="relative min-h-screen w-full max-w-[430px] mx-auto flex flex-col justify-between overflow-hidden shadow-2xl bg-[#3898EC]">
      {/* BACKGROUND ILUSTRASI UTAMA */}
      <img
        src={bgHome}
        alt="Latar Budaya Sumatera Selatan"
        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
      />

      {/* KONTEN UTAMA */}
      <div className="relative z-10 flex flex-col px-5 pt-4 pb-3 flex-1">
        {/* 1. TOP BAR: Logo & Badge User */}
        <header className="flex items-center justify-between">
          <img
            src={logoImg}
            alt="Logo CeritoKito"
            className="h-11 w-auto object-contain drop-shadow-md select-none"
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

        {/* 2. HERO TITLE & TAGLINE */}
        <section className="mt-4 flex flex-col items-center text-center">
          {/* Gambar Judul Sumsel Quiz Adventure */}
          <img
            src={sumselQuizTitle}
            alt="Sumsel Quiz Adventure"
            className="w-[275px] max-w-[82%] h-auto object-contain drop-shadow-lg select-none"
          />

          {/* Pita Marun Subtitle */}
          <div className="mt-2 bg-[#4A1C17] border-[1.5px] border-[#D49B54] rounded-full px-4 py-1 shadow-md flex items-center gap-2">
            <span className="text-[#D49B54] text-[10px]">❖</span>
            <p className="text-[10px] font-extrabold tracking-wider text-white uppercase">
              BELAJAR BUDAYA, RAIH PENGETAHUAN!
            </p>
            <span className="text-[#D49B54] text-[10px]">❖</span>
          </div>

          {/* Tagline */}
          <p className="mt-3 text-[13px] font-extrabold text-[#FFC42B] text-outline-sm leading-snug max-w-[335px]">
            Kenali Cerita, Tradisi, dan Warisan Budaya Sumatera Selatan Melalui Pengalaman Belajar Yang Aktif
          </p>
        </section>

        {/* 3. TOMBOL UTAMA (KUIS & MATERI) */}
        <section className="mt-7 flex flex-col items-center gap-4 w-full max-w-[290px] mx-auto">
          {/* Tombol Kuis */}
          <button
            onClick={() => navigate('/quiz')}
            className="w-full flex items-center justify-between pl-3.5 pr-4 py-2.5 rounded-2xl bg-gradient-to-b from-[#FFD24C] via-[#FFA818] to-[#E57C00] border-[2.5px] border-[#4A2511] shadow-[0_5px_0_#9C4A00,0_10px_18px_rgba(0,0,0,0.28)] active:translate-y-1 active:shadow-[0_2px_0_#9C4A00] transition-all cursor-pointer"
          >
            <img
              src={quizIcon}
              alt="Ikon Kuis"
              className="w-11 h-11 object-contain drop-shadow-md -my-1"
            />
            <span className="font-game text-[25px] font-bold text-[#3B1908] tracking-wide">
              Kuis
            </span>
            <span className="w-8 h-8 rounded-full bg-[#D97706]/85 border border-amber-200/70 flex items-center justify-center text-white shadow-inner">
              <ChevronRight className="w-5 h-5 stroke-[3]" />
            </span>
          </button>

          {/* Tombol Materi */}
          <button
            onClick={() => navigate('/materi')}
            className="w-full flex items-center justify-between pl-3.5 pr-4 py-2.5 rounded-2xl bg-gradient-to-b from-[#BA6BFF] via-[#8E35EF] to-[#6819C4] border-[2.5px] border-[#38105E] shadow-[0_5px_0_#430D80,0_10px_18px_rgba(0,0,0,0.28)] active:translate-y-1 active:shadow-[0_2px_0_#430D80] transition-all cursor-pointer"
          >
            <img
              src={materiIcon}
              alt="Ikon Materi"
              className="w-11 h-11 object-contain drop-shadow-md -my-1"
            />
            <span className="font-game text-[25px] font-bold text-white drop-shadow tracking-wide">
              Materi
            </span>
            <span className="w-8 h-8 rounded-full bg-[#5B13B0]/85 border border-purple-200/60 flex items-center justify-center text-white shadow-inner">
              <ChevronRight className="w-5 h-5 stroke-[3]" />
            </span>
          </button>
        </section>

        {/* 4. EMPAT LINGKARAN KATEGORI BUDAYA */}
        <section className="mt-auto pt-6 pb-5 grid grid-cols-2 gap-y-3 w-full max-w-[320px] mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/materi?kategori=${cat.id}`)}
              title={cat.label}
              className={`w-[86px] h-[86px] rounded-full ${cat.bg} border-[3.5px] border-white shadow-[0_8px_16px_rgba(0,0,0,0.28)] flex items-center justify-center p-2.5 hover:scale-105 active:scale-95 transition-transform cursor-pointer ${cat.position}`}
            >
              <img
                src={cat.icon}
                alt={cat.label}
                className="w-full h-full object-contain drop-shadow-md"
              />
            </button>
          ))}
        </section>
      </div>

      {/* 5. BOTTOM NAVIGATION */}
      <BottomNav />
    </div>
  );
}