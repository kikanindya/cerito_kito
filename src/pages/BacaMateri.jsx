import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Check,
  BookMarked,
  ExternalLink,
  Info,
} from 'lucide-react';

import BottomNav from '../components/BottomNav';
import { getModuleDetail } from '../data/kumpulanMateri';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function BacaMateri() {
  const { temaId, modulId } = useParams();
  const navigate = useNavigate();

  const data = getModuleDetail(temaId, modulId);

  const {
    category,
    module: mod,
    chapters,
    glossary,
    funFact,
    miniQuiz,
    references = [],
    contentNote,
    verificationNote,
  } = data;

  const [activeChapter, setActiveChapter] = useState(0);
  const [visitedChapters, setVisitedChapters] = useState([0]);
  const [selectedGlossary, setSelectedGlossary] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    setActiveChapter(0);
    setVisitedChapters([0]);
    setSelectedGlossary(0);
    setSelectedAnswer(null);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    const saved = JSON.parse(
      localStorage.getItem('ceritokito_completed') || '[]'
    );
    setIsCompleted(saved.includes(mod.id));

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
    };
  }, [temaId, modulId, mod.id]);

  const toggleAudioNarration = () => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const chapter = chapters[activeChapter];
    const utterance = new SpeechSynthesisUtterance(
      `${mod.title}. ${chapter.heading}. ${chapter.content}`
    );
    utterance.lang = 'id-ID';
    utterance.rate = 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const progressPercent = chapters.length
    ? Math.round((visitedChapters.length / chapters.length) * 100)
    : 0;

  const currentIndex = category.modules.findIndex((m) => m.id === mod.id);
  const nextModule =
    currentIndex >= 0 && currentIndex < category.modules.length - 1
      ? category.modules[currentIndex + 1]
      : null;

  const changeChapter = (index) => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    setActiveChapter(index);
    setVisitedChapters((prev) =>
      prev.includes(index) ? prev : [...prev, index]
    );
  };

  const handleSelectOption = (idx) => {
    if (selectedAnswer === miniQuiz.answerIndex) return;

    setSelectedAnswer(idx);

    if (idx === miniQuiz.answerIndex) {
      setIsCompleted(true);
      const saved = JSON.parse(
        localStorage.getItem('ceritokito_completed') || '[]'
      );
      if (!saved.includes(mod.id)) {
        localStorage.setItem(
          'ceritokito_completed',
          JSON.stringify([...saved, mod.id])
        );
      }
    }
  };

  const currentChapter = chapters[activeChapter];
  const currentTerm = glossary[selectedGlossary];
  const isAnswerCorrect = selectedAnswer === miniQuiz.answerIndex;

  return (
    <div className="relative min-h-screen w-full max-w-[430px] mx-auto flex flex-col justify-between overflow-x-hidden shadow-2xl bg-[#FAF4E8] text-[#291509]">
      {/* Latar Gradasi Lembut Senada dengan DetailMateri */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 0%, #FFF8E7 0%, #F5EAD6 60%, #EFE0C4 100%)',
        }}
      />

      {/* 1. STICKY TOP BAR */}
      <header className="sticky top-0 z-40 bg-[#FAF4E8]/95 backdrop-blur-md border-b border-[#EAD5AA]">
        <div className="px-4 h-[60px] flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(`/materi/${temaId}`)}
            className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border-2 border-[#3B1908] shadow-[0_2px_0_#3B1908] active:translate-y-0.5 active:shadow-none transition-all text-xs font-extrabold text-[#291509] cursor-pointer"
          >
            <ArrowLeft size={15} strokeWidth={2.8} />
            <span>Kembali</span>
          </button>

          <div className="text-center">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309]">
              {category.badgeLabel}
            </p>
            <p className="text-xs font-black text-[#291509]">
              Bab {activeChapter + 1} dari {chapters.length}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAudioNarration}
            aria-label={isSpeaking ? 'Hentikan suara' : 'Dengarkan materi'}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-[#3B1908] shadow-[0_2px_0_#3B1908] active:translate-y-0.5 active:shadow-none transition-all text-xs font-extrabold cursor-pointer ${
              isSpeaking
                ? 'bg-[#3B1908] text-[#FDE047]'
                : 'bg-[#FDE68A] text-[#3B1908]'
            }`}
          >
            {isSpeaking ? (
              <>
                <VolumeX size={15} strokeWidth={2.6} />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Volume2 size={15} strokeWidth={2.6} />
                <span>Suara</span>
              </>
            )}
          </button>
        </div>

        <div className="h-1.5 bg-[#EFE1C6]">
          <div
            className="h-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* 2. KONTEN UTAMA */}
      <main className="relative z-10 flex-1 px-4 pt-4 pb-28">
        {/* HERO HEADER MODUL (TANPA GAMBAR, GAYA HERO CARD DETAILMATERI) */}
        <section className="rounded-[24px] bg-gradient-to-b from-[#FFFDF8] via-[#FEF9EC] to-[#FCEEC5] border-[1.5px] border-[#F1CE74] shadow-[0_6px_18px_rgba(160,110,20,0.12)] p-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="bg-[#FDE68A] text-[#78350F] text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                {mod.location}
              </span>
              <span className="bg-white/90 text-[#6B4226] border border-[#E8CFA0] text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                {data.readTime}
              </span>
            </div>

            {isCompleted ? (
              <span className="inline-flex items-center gap-1 bg-[#D1FAE5] text-[#059669] text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                <Check size={12} strokeWidth={3} />
                <span>Selesai</span>
              </span>
            ) : (
              <span className="bg-white/90 text-[#D97706] border border-[#F1CE74] text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                Belum Selesai
              </span>
            )}
          </div>

          <h1 className="mt-3 font-game text-[24px] font-bold text-[#4A2008] leading-[1.18] tracking-wide uppercase">
            {mod.title}
          </h1>

          <p className="mt-1.5 text-[12.5px] font-semibold text-[#6B4226] leading-relaxed">
            {data.subtitle}
          </p>

          {contentNote && (
            <div className="mt-3 rounded-xl bg-white/80 border border-[#E8CFA0] px-3 py-2 flex items-start gap-2">
              <Info
                size={14}
                className="text-[#B45309] shrink-0 mt-0.5"
                strokeWidth={2.5}
              />
              <p className="text-[11px] font-medium text-[#5C4028] leading-relaxed">
                {contentNote}
              </p>
            </div>
          )}

          {/* Bar Progres Baca */}
          <div className="mt-3.5 rounded-2xl bg-white/85 border border-[#F3DFA4] px-3.5 py-2.5">
            <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wide">
              <span className="text-[#4A2008]">Progres Baca Modul</span>
              <span className="text-[#D97706]">
                {visitedChapters.length} / {chapters.length} Bab ({progressPercent}%)
              </span>
            </div>

            <div className="mt-1.5 h-2 rounded-full bg-[#F3E6C8] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </section>

        {/* TAB PILIH BAB TAKTIL */}
        <section className="mt-4">
          <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-hide">
            {chapters.map((chapter, index) => {
              const isActive = activeChapter === index;
              const isVisited = visitedChapters.includes(index);

              return (
                <button
                  key={chapter.heading}
                  type="button"
                  onClick={() => changeChapter(index)}
                  className={`shrink-0 px-3.5 py-2 rounded-2xl border-2 text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#3B1908] text-[#FDE047] border-[#3B1908] shadow-[0_3px_0_#78350F] -translate-y-0.5'
                      : 'bg-[#FFFDF9] text-[#4A2008] border-[#E8CFA0] shadow-[0_2px_0_#DFC493] hover:bg-[#FEF3C7]'
                  }`}
                >
                  <span>Bab {index + 1}</span>
                  {isVisited && !isActive && (
                    <Check size={12} strokeWidth={3} className="text-[#059669]" />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* KARTU BACAAN UTAMA */}
        <article className="mt-3 rounded-[24px] bg-[#FFFDF9] border-[1.5px] border-[#F2DCB3] shadow-[0_4px_14px_rgba(90,55,15,0.07)] p-5">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#B45309] bg-[#FEF3C7] px-2.5 py-1 rounded-full">
              Bagian {activeChapter + 1}
            </span>
            <span className="text-[11px] font-bold text-[#8C6239]">
              {activeChapter + 1} / {chapters.length}
            </span>
          </div>

          <h2 className="mt-3 font-game text-[20px] font-bold text-[#291509] leading-snug">
            {currentChapter.heading}
          </h2>

          <p className="mt-3.5 text-[14.5px] font-semibold text-[#3F2A1D] leading-[1.8] whitespace-pre-line">
            {currentChapter.content}
          </p>

          {/* Kutipan Intisari Bab */}
          <div className="mt-5 rounded-2xl bg-[#FEF9EC] border-l-4 border-[#F59E0B] px-4 py-3">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309] mb-1">
              Intisari Cerita
            </p>
            <p className="text-[12.5px] font-bold text-[#5C2D0C] leading-relaxed">
              {currentChapter.highlight}
            </p>
          </div>

          {/* Kontrol Bab Sebelumnya / Berikutnya */}
          <div className="mt-5 pt-4 border-t border-[#F2E3C6] flex items-center justify-between gap-2.5">
            <button
              type="button"
              disabled={activeChapter === 0}
              onClick={() => changeChapter(activeChapter - 1)}
              className="flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#DFC493] bg-white text-xs font-extrabold text-[#4A2008] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed active:translate-y-0.5 transition-all"
            >
              <ChevronLeft size={16} strokeWidth={2.8} />
              <span>Sebelumnya</span>
            </button>

            {activeChapter < chapters.length - 1 ? (
              <button
                type="button"
                onClick={() => changeChapter(activeChapter + 1)}
                className="flex items-center gap-1 px-4 py-2 rounded-xl bg-gradient-to-b from-[#FBBF24] via-[#F59E0B] to-[#D97706] border border-[#B45309] shadow-[0_3px_0_#92400E] active:translate-y-0.5 active:shadow-[0_1px_0_#92400E] text-xs font-black text-[#291509] cursor-pointer transition-all"
              >
                <span>Bab Berikutnya</span>
                <ChevronRight size={16} strokeWidth={2.8} />
              </button>
            ) : (
              <span className="text-[11px] font-extrabold text-[#059669] bg-[#D1FAE5] px-3 py-1.5 rounded-full">
                Semua Bab Terbaca
              </span>
            )}
          </div>
        </article>

        {/* KAMUS ISTILAH BUDAYA */}
        <section className="mt-4 rounded-[22px] bg-[#FFFDF9] border-[1.5px] border-[#F2DCB3] shadow-[0_4px_14px_rgba(90,55,15,0.06)] p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-game text-base font-bold text-[#4A2008]">
              Kamus Budaya
            </h3>
            <span className="text-[10.5px] font-bold text-[#8C6239]">
              Ketuk istilah
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {glossary.map((item, index) => {
              const active = selectedGlossary === index;
              return (
                <button
                  key={item.term}
                  type="button"
                  onClick={() => setSelectedGlossary(index)}
                  className={`px-3 py-1.5 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#3B1908] text-[#FDE047] border-[#3B1908] shadow-xs'
                      : 'bg-[#FEF3C7] text-[#78350F] border-[#F1CE74] hover:bg-[#FDE68A]'
                  }`}
                >
                  {item.term}
                </button>
              );
            })}
          </div>

          {currentTerm && (
            <div className="mt-3 rounded-2xl bg-[#FAF4E8] border border-[#EAD4A5] p-3.5">
              <p className="text-xs font-black text-[#3B1908]">
                {currentTerm.term}
              </p>
              <p className="mt-1 text-[12.5px] font-semibold text-[#5C4028] leading-relaxed">
                {currentTerm.meaning}
              </p>
            </div>
          )}
        </section>

        {/* TAHUKAH KAMU (PALET ESPRESSO & EMAS HANGAT) */}
        <section className="mt-4 rounded-[22px] bg-[#3B1908] border-2 border-[#F1CE74] shadow-[0_4px_14px_rgba(59,25,8,0.18)] p-4 text-[#FAF4E8]">
          <span className="inline-block bg-[#FBBF24] text-[#291509] text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
            Tahukah Kamu
          </span>
          <p className="mt-2.5 text-[13px] font-semibold text-[#FEF3C7] leading-relaxed">
            {funFact}
          </p>
        </section>

        {/* REFERENSI / DAFTAR PUSTAKA */}
        {references.length > 0 && (
          <section className="mt-4 rounded-[22px] bg-[#FFFDF9] border-[1.5px] border-[#F2DCB3] shadow-[0_4px_14px_rgba(90,55,15,0.06)] p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-game text-base font-bold text-[#4A2008] flex items-center gap-1.5">
                <BookMarked
                  size={16}
                  strokeWidth={2.6}
                  className="text-[#B45309]"
                />
                <span>Referensi</span>
              </h3>
              <span className="text-[10.5px] font-extrabold text-[#78350F] bg-[#FEF3C7] px-2.5 py-0.5 rounded-full">
                {references.length} Sumber
              </span>
            </div>

            <div className="mt-3 flex flex-col gap-2.5">
              {references.map((ref, idx) => (
                <div
                  key={`${ref.title}-${idx}`}
                  className="rounded-2xl bg-[#FAF4E8] border border-[#EAD4A5] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#B45309]">
                      {ref.type || 'Referensi'} • {ref.year}
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-extrabold text-[#291509] leading-snug">
                    {ref.title}
                  </p>

                  {ref.author && (
                    <p className="mt-1 text-[11px] font-semibold text-[#5C4028]">
                      Penulis: {ref.author}
                    </p>
                  )}

                  {ref.url && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#B45309] hover:text-[#78350F] underline underline-offset-2"
                    >
                      <span>Buka tautan sumber</span>
                      <ExternalLink size={12} strokeWidth={2.6} />
                    </a>
                  )}
                </div>
              ))}
            </div>

            {verificationNote && (
              <p className="mt-3 text-[11px] font-medium text-[#785338] bg-[#FEF9EC] border border-[#F3DFA4] rounded-xl px-3 py-2 leading-relaxed">
                {verificationNote}
              </p>
            )}
          </section>
        )}

        {/* CEK PEMAHAMAN INTERAKTIF */}
        <section className="mt-4 rounded-[24px] bg-[#FFFDF9] border-2 border-[#3B1908] shadow-[0_4px_0_#3B1908] p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-game text-base font-bold text-[#291509]">
                Cek Pemahaman
              </h3>
              <p className="text-[11px] font-bold text-[#785338]">
                Jawab benar untuk menuntaskan modul ini
              </p>
            </div>

            <span className="shrink-0 bg-[#FDE68A] text-[#78350F] border border-[#F1CE74] text-[10.5px] font-extrabold px-2.5 py-1 rounded-full">
              +{data.xp} XP
            </span>
          </div>

          <p className="mt-3 text-[13.5px] font-extrabold text-[#291509] leading-snug">
            {miniQuiz.question}
          </p>

          <div className="mt-3 flex flex-col gap-2">
            {miniQuiz.options.map((opt, idx) => {
              const isChosen = selectedAnswer === idx;
              const isCorrectOption = idx === miniQuiz.answerIndex;

              let btnStyle =
                'bg-[#FAF4E8] border-[#DFC493] text-[#291509] hover:bg-[#FEF3C7]';
              let badgeStyle =
                'bg-white text-[#4A2008] border-[#DFC493]';

              if (selectedAnswer !== null) {
                if (isCorrectOption && isAnswerCorrect) {
                  btnStyle =
                    'bg-[#D1FAE5] border-[#059669] text-[#065F46]';
                  badgeStyle =
                    'bg-[#059669] text-white border-[#059669]';
                } else if (isChosen && !isCorrectOption) {
                  btnStyle =
                    'bg-[#FEE2E2] border-[#DC2626] text-[#991B1B]';
                  badgeStyle =
                    'bg-[#DC2626] text-white border-[#DC2626]';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border-[1.5px] text-xs font-extrabold transition-all active:translate-y-0.5 flex items-center gap-2.5 cursor-pointer ${btnStyle}`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center text-[11px] font-black shrink-0 ${badgeStyle}`}
                  >
                    {OPTION_LETTERS[idx] || idx + 1}
                  </span>

                  <span className="flex-1 leading-snug">{opt}</span>

                  {selectedAnswer !== null &&
                    isCorrectOption &&
                    isAnswerCorrect && (
                      <Check
                        size={15}
                        strokeWidth={3}
                        className="shrink-0 text-[#059669]"
                      />
                    )}
                </button>
              );
            })}
          </div>

          {selectedAnswer !== null && (
            <div
              className={`mt-3 p-3 rounded-xl text-xs font-bold leading-relaxed ${
                isAnswerCorrect
                  ? 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]'
                  : 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]'
              }`}
            >
              {isAnswerCorrect ? (
                <p>{miniQuiz.explanation}</p>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <span>Belum tepat, coba pilih opsi lainnya ya.</span>
                  <button
                    type="button"
                    onClick={() => setSelectedAnswer(null)}
                    className="shrink-0 underline font-extrabold cursor-pointer"
                  >
                    Ulangi
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Tombol Lanjut (Identik dengan Tombol BUKA MATERI di DetailMateri) */}
          <div className="mt-4">
            {nextModule ? (
              <button
                type="button"
                onClick={() => navigate(`/materi/${temaId}/${nextModule.id}`)}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-b from-[#FBBF24] via-[#F59E0B] to-[#D97706] border border-[#B45309] shadow-[0_3px_0_#92400E] active:translate-y-0.5 active:shadow-[0_1px_0_#92400E] transition-all flex items-center justify-center gap-1.5 text-xs font-black text-[#291509] tracking-wide uppercase cursor-pointer"
              >
                <span>Lanjut: {nextModule.title}</span>
                <ChevronRight size={16} strokeWidth={2.8} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('/quiz')}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-b from-[#FBBF24] via-[#F59E0B] to-[#D97706] border border-[#B45309] shadow-[0_3px_0_#92400E] active:translate-y-0.5 active:shadow-[0_1px_0_#92400E] transition-all flex items-center justify-center gap-1.5 text-xs font-black text-[#291509] tracking-wide uppercase cursor-pointer"
              >
                <span>Lanjut ke Kuis Utama</span>
                <ChevronRight size={16} strokeWidth={2.8} />
              </button>
            )}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}