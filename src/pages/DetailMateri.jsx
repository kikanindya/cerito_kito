import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  MapPin,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { materiData } from '../data/materiData';
import logoImg from '../assets/logo.png';

export default function DetailMateri() {
  const { temaId } = useParams();
  const navigate = useNavigate();

  const category = materiData[temaId] || materiData['rumah-adat'];

  const completedIds = JSON.parse(
    localStorage.getItem('ceritokito_completed') || '[]'
  );
  const readingIds = JSON.parse(
    localStorage.getItem('ceritokito_reading') || '[]'
  );

  const modules = category.modules.map((mod) => {
    let realStatus = 'Belum Baca';
    if (completedIds.includes(mod.id)) {
      realStatus = 'Selesai';
    } else if (readingIds.includes(mod.id)) {
      realStatus = 'Sedang Dibaca';
    }
    return { ...mod, status: realStatus };
  });

  const completedCount = modules.filter((m) => m.status === 'Selesai').length;
  const progressPercent = Math.round(
    (completedCount / category.totalCount) * 100
  );
  const isAllDone = completedCount === category.totalCount;

  const handleOpenModule = (modId) => {
    if (!completedIds.includes(modId) && !readingIds.includes(modId)) {
      localStorage.setItem(
        'ceritokito_reading',
        JSON.stringify([...readingIds, modId])
      );
    }
    navigate(`/materi/${temaId}/${modId}`);
  };

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto flex flex-col justify-between bg-[#F7E8C8] text-[#291509] shadow-2xl overflow-x-hidden">
      <div className="flex-1 px-4 pt-4 pb-24">
        {/* 1. TOP BAR */}
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/materi')}
            className="inline-flex items-center gap-1.5 bg-[#FDE047] hover:bg-[#FACC15] px-3.5 py-2 rounded-full border-[2.5px] border-[#3B1908] shadow-[0_3px_0_#3B1908] active:translate-y-0.5 active:shadow-none transition-all text-xs font-black text-[#291509] cursor-pointer"
          >
            <ArrowLeft size={15} strokeWidth={3} />
            <span>Kembali</span>
          </button>

          <img
            src={logoImg}
            alt="CeritoKito"
            onClick={() => navigate('/')}
            className="h-14 w-auto object-contain drop-shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer select-none"
          />
        </header>

        {/* 2. HERO QUEST CARD (BOLD GOLD & ESPRESSO) */}
        <section className="mt-3 rounded-[24px] bg-gradient-to-b from-[#FDE047] via-[#FACC15] to-[#F59E0B] border-[2.5px] border-[#3B1908] shadow-[0_6px_0_#3B1908] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 bg-[#3B1908] text-[#FDE047] text-[10.5px] font-black px-3 py-1 rounded-full">
              <Sparkles size={12} strokeWidth={2.8} />
              <span>{category.badgeLabel}</span>
            </span>

            <span className="text-[11px] font-black text-[#291509] bg-white border-2 border-[#3B1908] px-2.5 py-0.5 rounded-full">
              {category.totalCount} Tahap
            </span>
          </div>

          <h1 className="mt-3 font-game text-[24px] font-bold text-[#291509] leading-tight">
            {category.title}
          </h1>

          <p className="mt-1.5 text-xs font-bold text-[#4A2008] leading-relaxed">
            {category.description}
          </p>

          {/* Bar Progres Kontras Tinggi */}
          <div className="mt-4 pt-3 border-t-2 border-[#3B1908]/20">
            <div className="flex items-center justify-between text-[11px] font-black">
              <span className="text-[#291509] uppercase tracking-wide">
                Progres Petualangan
              </span>
              <span className="bg-[#3B1908] text-[#FDE047] px-2 py-0.5 rounded-md text-[10px]">
                {completedCount}/{category.totalCount} ({progressPercent}%)
              </span>
            </div>

            <div className="mt-2 flex items-center gap-2.5">
              <div className="flex-1 h-3.5 rounded-full bg-[#FFFBEB] overflow-hidden border-2 border-[#3B1908] p-0.5">
                <div
                  className="h-full rounded-full bg-[#EA580C] transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div
                className={`w-8 h-8 rounded-full border-2 border-[#3B1908] flex items-center justify-center shrink-0 transition-colors ${
                  isAllDone
                    ? 'bg-[#10B981] text-white'
                    : 'bg-[#3B1908] text-[#FDE047]'
                }`}
              >
                <Trophy size={15} strokeWidth={2.8} />
              </div>
            </div>
          </div>
        </section>

        {/* 3. DAFTAR TAHAP MODUL (QUEST PATH) */}
        <section className="relative mt-5 flex flex-col gap-3.5">
          {modules.length > 1 && (
            <div
              aria-hidden="true"
              className="absolute left-[43px] top-8 bottom-8 w-0 border-l-[3px] border-dashed border-[#854D0E] pointer-events-none"
            />
          )}

          {modules.map((mod, index) => {
            const isDone = mod.status === 'Selesai';
            const isReading = mod.status === 'Sedang Dibaca';
            const stageNumber = String(index + 1).padStart(2, '0');

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleOpenModule(mod.id)}
                className={`relative z-10 w-full text-left rounded-[22px] border-[2.5px] border-[#3B1908] shadow-[0_5px_0_#3B1908] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none transition-all p-3.5 flex items-center gap-3 cursor-pointer group ${
                  isDone
                    ? 'bg-[#ECFDF5]'
                    : isReading
                    ? 'bg-[#FEF3C7]'
                    : 'bg-[#FFFDF7]'
                }`}
              >
                {/* Node Nomor Tahap */}
                <div
                  className={`w-14 h-14 rounded-2xl border-2 border-[#3B1908] flex flex-col items-center justify-center shrink-0 overflow-hidden transition-transform group-hover:scale-105 ${
                    isDone
                      ? 'bg-[#059669] text-white'
                      : isReading
                      ? 'bg-[#EA580C] text-white'
                      : 'bg-[#FBBF24] text-[#291509]'
                  }`}
                >
                  {mod.image ? (
                    <img
                      src={mod.image}
                      alt={mod.title}
                      className="w-full h-full object-cover"
                    />
                  ) : isDone ? (
                    <>
                      <Check size={20} strokeWidth={3.4} />
                      <span className="text-[9px] font-black tracking-wider mt-0.5">
                        {stageNumber}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-[8.5px] font-black uppercase tracking-wider opacity-85">
                        Tahap
                      </span>
                      <span className="font-game text-lg font-bold leading-none mt-0.5">
                        {stageNumber}
                      </span>
                    </>
                  )}
                </div>

                {/* Info Modul */}
                <div className="flex-1 min-w-0">
                  <h2 className="font-game text-[16px] font-bold text-[#291509] leading-snug truncate">
                    {mod.title}
                  </h2>

                  <p className="mt-0.5 flex items-center gap-1 text-[11px] font-extrabold text-[#B45309]">
                    <MapPin size={11} strokeWidth={2.8} className="shrink-0" />
                    <span className="truncate">{mod.location}</span>
                  </p>

                  <p className="mt-1 text-[11.5px] font-semibold text-[#4A2C18] leading-snug line-clamp-2">
                    {mod.summary}
                  </p>
                </div>

                {/* Pil Aksi Kanan */}
                <div className="shrink-0">
                  {isDone ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#059669] border-2 border-[#3B1908] shadow-[0_2px_0_#3B1908] text-white text-[10.5px] font-black">
                      <RotateCcw size={11} strokeWidth={3} />
                      <span>Ulang</span>
                    </span>
                  ) : isReading ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EA580C] border-2 border-[#3B1908] shadow-[0_2px_0_#3B1908] text-white text-[10.5px] font-black">
                      <Play size={11} strokeWidth={3} className="fill-white" />
                      <span>Lanjut</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#3B1908] group-hover:bg-[#5C2910] border-2 border-[#3B1908] shadow-[0_2px_0_#92400E] transition-colors text-[#FDE047] text-[10.5px] font-black">
                      <Play
                        size={11}
                        strokeWidth={3}
                        className="fill-[#FDE047]"
                      />
                      <span>Mulai</span>
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </section>
      </div>

      <BottomNav />
    </div>
  );
}