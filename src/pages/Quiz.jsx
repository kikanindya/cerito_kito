import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Star,
  Check,
  X,
  RotateCcw,
  ChevronRight,
  ArrowRight,
  BookOpen,
  ArrowLeft,
  Zap,
} from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { quizCategories } from '../data/quizData';
import logoImg from '../assets/logo.png';
import bgHome from '../assets/bgs.png';
import avatarImg from '../assets/ava.png';
import pialaImg from '../assets/piala.png';

import rumahAdatIcon from '../assets/rumahadat.png';
import pakaianAdatIcon from '../assets/pakaianadat.png';
import makananKhasIcon from '../assets/favorit.png';
import tariMusikIcon from '../assets/tarimusik.png';
import ceritaRakyatIcon from '../assets/ceritarakyat.png';
import senjataKhasIcon from '../assets/senjata.png';

const CATEGORY_IMAGES = {
  'rumah-adat': rumahAdatIcon,
  'pakaian-adat': pakaianAdatIcon,
  kuliner: makananKhasIcon,
  'tari-musik': tariMusikIcon,
  'cerita-rakyat': ceritaRakyatIcon,
  senjata: senjataKhasIcon,
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];
const POINTS_PER_QUESTION = 20;

// Helper style untuk efek stroke/outline teks seperti di Figma
const textOutlineStyle = {
  textShadow:
    '-1.5px -1.5px 0 #3B1908, 1.5px -1.5px 0 #3B1908, -1.5px 1.5px 0 #3B1908, 1.5px 1.5px 0 #3B1908, 0px 2.5px 0 #3B1908',
};

export default function Quiz() {
  const navigate = useNavigate();

  // 'select' | 'playing' | 'result'
  const [screen, setScreen] = useState('select');
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  // State saat kuis berlangsung
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);

  // Modal feedback ('correct' | 'wrong' | null)
  const [feedbackModal, setFeedbackModal] = useState(null);
  const [showReview, setShowReview] = useState(false);

  // Simpan rekor skor terbaik tiap kategori
  const [bestScores, setBestScores] = useState(() =>
    JSON.parse(localStorage.getItem('ceritokito_quiz_scores') || '{}')
  );

  const activeCategory = quizCategories.find(
    (c) => c.id === selectedCategoryId
  );
  const questions = activeCategory ? activeCategory.questions : [];
  const currentQuestion = questions[currentIndex];

  const startQuiz = (categoryId) => {
    setSelectedCategoryId(categoryId);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCorrectCount(0);
    setUserAnswers([]);
    setFeedbackModal(null);
    setShowReview(false);
    setScreen('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || !currentQuestion) return;

    const isCorrect = selectedOption === currentQuestion.correctIndex;

    if (isCorrect) {
      setScore((prev) => prev + POINTS_PER_QUESTION);
      setCorrectCount((prev) => prev + 1);
      setFeedbackModal('correct');
    } else {
      setFeedbackModal('wrong');
    }

    setUserAnswers((prev) => {
      const filtered = prev.filter(
        (item) => item.questionId !== currentQuestion.id
      );
      return [
        ...filtered,
        {
          questionId: currentQuestion.id,
          question: currentQuestion.question,
          options: currentQuestion.options,
          chosenIndex: selectedOption,
          correctIndex: currentQuestion.correctIndex,
          explanation: currentQuestion.explanation,
          isCorrect,
        },
      ];
    });
  };

  const handleRetryQuestion = () => {
    setSelectedOption(null);
    setFeedbackModal(null);
  };

  const handleNextQuestion = () => {
    setFeedbackModal(null);
    setSelectedOption(null);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const updatedBest = {
        ...bestScores,
        [selectedCategoryId]: Math.max(
          bestScores[selectedCategoryId] || 0,
          score
        ),
      };
      setBestScores(updatedBest);
      localStorage.setItem(
        'ceritokito_quiz_scores',
        JSON.stringify(updatedBest)
      );
      setScreen('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const totalMaxScore = questions.length * POINTS_PER_QUESTION;
  const wrongCount = questions.length - correctCount;
  const progressPercent = questions.length
    ? Math.round(((currentIndex + 1) / questions.length) * 100)
    : 0;

  return (
    <div className="relative min-h-screen w-full max-w-[430px] mx-auto flex flex-col justify-between overflow-x-hidden shadow-2xl bg-[#6CC4F8] text-[#291509]">
      {/* Latar Belakang Budaya Sumatera Selatan */}
      <img
        src={bgHome}
        alt="Latar Budaya Sumatera Selatan"
        className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
      />

      {/* TOP BAR */}
      <header className="relative z-20 px-4 pt-4 flex items-center justify-between">
        <img
          src={logoImg}
          alt="Logo CeritoKito"
          onClick={() => navigate('/')}
          className="h-12 w-auto object-contain drop-shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer select-none"
        />

        <div className="flex items-center gap-2.5 bg-white pl-1.5 pr-4 py-1 rounded-full border-2 border-[#3B1908] shadow-[0_3px_0_#3B1908]">
          <div className="w-9 h-9 rounded-full bg-[#FDE047] border-2 border-[#3B1908] overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={avatarImg}
              alt="Avatar"
              className="w-full h-full object-cover select-none"
            />
          </div>
          <span className="text-xs font-extrabold text-[#291509]">
            Halo, Wong Kito!
          </span>
        </div>
      </header>

      {/* =========================================================
          LAYAR 1: PILIH KATEGORI KUIS (SESUAI FIGMA)
      ========================================================= */}
      {screen === 'select' && (
        <main className="relative z-10 flex-1 px-4 pt-5 pb-28 flex flex-col">
          {/* Judul Emas dengan Outline Cokelat */}
          <div className="text-center px-1">
            <h1
              style={textOutlineStyle}
              className="font-game text-[19px] font-extrabold text-[#FACC15] leading-snug tracking-wide"
            >
              Pilih Kategori Kuis dan Uji Pengetahuanmu Tentang Warisan Budaya
              Sumatera Selatan
            </h1>

            {/* Banner Merah Marun */}
            <div className="mt-4 mx-auto max-w-[360px] rounded-xl bg-[#8B1510] border-2 border-[#3B1908] shadow-[0_4px_0_#3B1908] px-4 py-3">
              <p className="text-[13px] font-bold leading-snug text-white">
                Enam Kategori Menarik Menanti, Pelajari Setiap Topik Untuk
                Membuka Level Kuis Berikutnya
              </p>
            </div>
          </div>

          {/* Subjudul Kategori Kuis */}
          <div className="mt-7 px-1 flex items-center gap-1.5">
            <Zap
              size={18}
              className="fill-[#FACC15] text-[#3B1908] shrink-0"
              strokeWidth={2.2}
            />
            <h2 className="font-game text-[16px] font-black uppercase tracking-wide text-[#291509] drop-shadow-[0_1px_0_rgba(255,255,255,0.7)]">
              KATEGORI KUIS
            </h2>
          </div>

          {/* Grid 2 Kolom x 3 Baris (6 Kategori tanpa Card Kotak) */}
          <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-5">
            {quizCategories.map((cat) => {
              const categoryImg = CATEGORY_IMAGES[cat.id] || rumahAdatIcon;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => startQuiz(cat.id)}
                  className="flex flex-col items-center group cursor-pointer focus:outline-none"
                >
                  {/* Lingkaran Biru Gradient + Gambar Aset */}
                  <div className="relative w-[104px] h-[104px] rounded-full bg-gradient-to-b from-[#60A5FA] via-[#3B82F6] to-[#2563EB] border-[2.5px] border-[#1E3A8A] shadow-[0_4px_10px_rgba(0,0,0,0.25),inset_0_3px_6px_rgba(255,255,255,0.55)] flex items-center justify-center group-hover:scale-105 group-active:scale-95 transition-transform">
                    <img
                      src={categoryImg}
                      alt={cat.title}
                      className="w-[82%] h-[82%] object-contain drop-shadow-[0_3px_3px_rgba(0,0,0,0.35)] select-none -mt-1"
                    />
                  </div>

                  {/* Pill Putih Menumpuk di Bawah Lingkaran */}
                  <div className="-mt-4 relative z-10 w-full max-w-[175px] py-2 px-3 rounded-full bg-white border-2 border-[#3B1908] shadow-[0_3px_0_#3B1908] group-hover:bg-[#FEF9C3] transition-colors text-center">
                    <p className="text-[11.5px] font-extrabold text-[#291509] leading-tight truncate">
                      {cat.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </main>
      )}

      {/* =========================================================
          LAYAR 2: PERTANYAAN KUIS AKTIF
      ========================================================= */}
      {screen === 'playing' && activeCategory && currentQuestion && (
        <main className="relative z-10 flex-1 px-4 pt-3 pb-28">
          {/* Header Kategori, Nomor Soal & Skor */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setScreen('select')}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#291509] bg-white/90 px-2.5 py-1 rounded-full border-2 border-[#3B1908] shadow-[0_2px_0_#3B1908] cursor-pointer"
            >
              <ArrowLeft size={13} strokeWidth={2.8} />
              <span>Kuis - {activeCategory.title}</span>
            </button>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <h1 className="font-game text-[20px] font-bold text-[#291509]">
              Pertanyaan {currentIndex + 1}/{questions.length}
            </h1>
            <span className="font-game text-[17px] font-bold text-[#291509] bg-[#FDE047] px-3 py-0.5 rounded-full border-2 border-[#3B1908] shadow-[0_2px_0_#3B1908]">
              Skor: {score}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mt-2 h-3 rounded-full bg-white border-2 border-[#3B1908] p-0.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FACC15] to-[#EA580C] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Kartu Visual Kategori + Kotak Pertanyaan */}
          <div className="mt-3.5 rounded-[24px] bg-[#FFFDF9] border-[2.5px] border-[#3B1908] shadow-[0_5px_0_#3B1908] overflow-hidden">
            <div
              className={`px-4 py-2.5 bg-gradient-to-r ${activeCategory.accentBg} border-b-2 border-[#3B1908] flex items-center justify-between gap-2`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-9 h-9 rounded-full bg-white/90 border-[1.5px] border-[#3B1908] flex items-center justify-center shrink-0 p-1">
                  <img
                    src={CATEGORY_IMAGES[activeCategory.id] || rumahAdatIcon}
                    alt={activeCategory.title}
                    className="w-full h-full object-contain select-none"
                  />
                </div>
                <span className="text-[11.5px] font-black uppercase tracking-wider text-[#291509] truncate">
                  {activeCategory.title}
                </span>
              </div>

              <span className="shrink-0 bg-white/90 text-[#291509] text-[10px] font-black px-2.5 py-0.5 rounded-full border border-[#3B1908]">
                +{POINTS_PER_QUESTION} Poin
              </span>
            </div>

            <div className="p-4 text-center">
              <p className="text-[14.5px] font-extrabold text-[#291509] leading-relaxed">
                {currentQuestion.question}
              </p>
            </div>
          </div>

          {/* 5 Pilihan Jawaban (A - E) */}
          <div className="mt-3.5 flex flex-col gap-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-full border-[2.5px] border-[#3B1908] transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#FDE047] to-[#F59E0B] shadow-[0_4px_0_#3B1908] -translate-y-0.5'
                      : 'bg-white/95 hover:bg-[#FFFBEB] shadow-[0_3px_0_#3B1908]'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full border-2 border-[#3B1908] flex items-center justify-center text-xs font-black shrink-0 ${
                      isSelected
                        ? 'bg-[#3B1908] text-[#FDE047]'
                        : 'bg-[#FDE68A] text-[#291509]'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>

                  <span className="text-[13px] font-extrabold text-[#291509] leading-snug pr-2">
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tombol Jawab */}
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleCheckAnswer}
              className="w-full max-w-[240px] py-3 px-6 rounded-full bg-gradient-to-b from-[#FBBF24] via-[#F59E0B] to-[#D97706] border-[2.5px] border-[#3B1908] shadow-[0_5px_0_#3B1908] active:translate-y-0.5 active:shadow-none disabled:opacity-45 disabled:cursor-not-allowed transition-all font-game text-base font-bold text-[#291509] tracking-wide cursor-pointer"
            >
              Jawab
            </button>
          </div>
        </main>
      )}

      {/* =========================================================
          LAYAR 3: HASIL KUIS & PEMBAHASAN
      ========================================================= */}
      {screen === 'result' && activeCategory && (
        <main className="relative z-10 flex-1 px-4 pt-4 pb-28">
          {/* Gambar Piala Utama */}
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-b from-[#FDE047] to-[#F59E0B] border-[3px] border-[#3B1908] shadow-[0_5px_0_#3B1908] flex items-center justify-center overflow-hidden p-1.5">
              <img
                src={pialaImg}
                alt="Piala Hasil Kuis"
                className="w-full h-full object-contain drop-shadow select-none"
              />
            </div>

            <h1 className="mt-3 font-game text-[28px] font-bold text-[#291509] leading-none bg-white/85 px-4 py-1 rounded-full border-2 border-[#3B1908]">
              Hasil Kuis!
            </h1>
            <p className="mt-2 text-xs font-extrabold text-[#291509] bg-white/85 px-3 py-1 rounded-xl border border-[#3B1908]/30">
              {score >= 160
                ? 'Luar biasa! Pengetahuan budaya Wong Kito kamu jempolan!'
                : score >= 100
                ? 'Hebat! Kamu sudah menyelesaikan kuis dengan baik!'
                : 'Tetap semangat! Baca ulang materinya lalu coba lagi ya!'}
            </p>
          </div>

          {/* Kartu Total Skor */}
          <div className="mt-4 rounded-[24px] bg-[#FFFDF8] border-[2.5px] border-[#3B1908] shadow-[0_5px_0_#3B1908] p-4 text-center">
            <p className="text-[11px] font-black uppercase tracking-wider text-[#78350F]">
              TOTAL SKOR KAMU
            </p>
            <p className="mt-1 font-game text-[34px] font-bold text-[#291509] leading-tight">
              {score}{' '}
              <span className="text-base font-extrabold text-[#5C4636]">
                / {totalMaxScore} Poin
              </span>
            </p>

            <span className="mt-2 inline-block px-4 py-1 rounded-full bg-[#FEF3C7] border-2 border-[#3B1908] text-xs font-black text-[#291509]">
              {correctCount} dari {questions.length} Soal Benar
            </span>
          </div>

          {/* Statistik Kuis (Benar vs Salah) */}
          <div className="mt-4">
            <span className="inline-block px-3 py-1 rounded-full bg-white border-2 border-[#3B1908] text-[11px] font-black text-[#291509]">
              Statistik Kuis
            </span>

            <div className="mt-2.5 grid grid-cols-2 gap-3">
              {/* Kartu Benar */}
              <div className="rounded-[22px] bg-[#FFFDF8] border-[2.5px] border-[#3B1908] shadow-[0_4px_0_#3B1908] p-3.5 flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-full bg-[#16A34A] border-2 border-[#3B1908] flex items-center justify-center text-white">
                  <Check size={22} strokeWidth={3.2} />
                </div>
                <p className="mt-2 text-xs font-extrabold text-[#4A2008]">
                  Jawaban Benar
                </p>
                <p className="font-game text-2xl font-bold text-[#291509]">
                  {correctCount}
                </p>
                <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#DCFCE7] border border-[#16A34A] text-[10px] font-black text-[#166534]">
                  +{correctCount * POINTS_PER_QUESTION} Poin
                </span>
              </div>

              {/* Kartu Salah */}
              <div className="rounded-[22px] bg-[#FFFDF8] border-[2.5px] border-[#3B1908] shadow-[0_4px_0_#3B1908] p-3.5 flex flex-col items-center text-center">
                <div className="w-11 h-11 rounded-full bg-[#DC2626] border-2 border-[#3B1908] flex items-center justify-center text-white">
                  <X size={22} strokeWidth={3.2} />
                </div>
                <p className="mt-2 text-xs font-extrabold text-[#4A2008]">
                  Jawaban Salah
                </p>
                <p className="font-game text-2xl font-bold text-[#291509]">
                  {wrongCount}
                </p>
                <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#FEE2E2] border border-[#DC2626] text-[10px] font-black text-[#991B1B]">
                  0 Poin
                </span>
              </div>
            </div>
          </div>

          {/* Tombol Aksi Hasil */}
          <div className="mt-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => startQuiz(selectedCategoryId)}
              className="w-full py-3.5 px-5 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FBBF24] to-[#F59E0B] border-[2.5px] border-[#3B1908] shadow-[0_5px_0_#3B1908] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 font-game text-base font-bold text-[#291509] cursor-pointer"
            >
              <span>Ulangi Kuis</span>
              <ChevronRight size={18} strokeWidth={3} />
            </button>

            <button
              type="button"
              onClick={() => setShowReview((prev) => !prev)}
              className="w-full py-3.5 px-5 rounded-full bg-gradient-to-b from-[#A855F7] to-[#7E22CE] border-[2.5px] border-[#3B1908] shadow-[0_5px_0_#3B1908] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 font-game text-base font-bold text-white cursor-pointer"
            >
              <span>{showReview ? 'Tutup Pembahasan' : 'Lihat Pembahasan'}</span>
              <ChevronRight size={18} strokeWidth={3} />
            </button>

            <button
              type="button"
              onClick={() => setScreen('select')}
              className="w-full py-2.5 px-4 rounded-full bg-white border-2 border-[#3B1908] text-xs font-black text-[#291509] hover:bg-[#FEF3C7] transition-colors cursor-pointer"
            >
              Pilih Kategori Kuis Lain
            </button>
          </div>

          {/* Panel Pembahasan Lengkap */}
          {showReview && (
            <section className="mt-5 flex flex-col gap-3">
              <h2 className="font-game text-base font-bold text-[#291509] bg-white/90 px-3 py-1 rounded-full border-2 border-[#3B1908] inline-flex items-center gap-1.5 self-start">
                <BookOpen size={17} strokeWidth={2.6} />
                <span>Pembahasan Soal ({activeCategory.title})</span>
              </h2>

              {userAnswers.map((item, idx) => (
                <div
                  key={item.questionId}
                  className="rounded-2xl bg-[#FFFDF9] border-2 border-[#3B1908] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black text-[#78350F]">
                      Soal {idx + 1}
                    </span>
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        item.isCorrect
                          ? 'bg-[#DCFCE7] text-[#166534]'
                          : 'bg-[#FEE2E2] text-[#991B1B]'
                      }`}
                    >
                      {item.isCorrect ? 'Benar (+20)' : 'Belum Tepat'}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs font-extrabold text-[#291509] leading-snug">
                    {item.question}
                  </p>

                  <p className="mt-2 text-[11px] font-bold text-[#166534]">
                    Jawaban Benar: {item.options[item.correctIndex]}
                  </p>

                  <p className="mt-1 text-[11px] font-medium text-[#5C4636] leading-relaxed">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </section>
          )}
        </main>
      )}

      {/* =========================================================
          MODAL POP-UP JAWABAN BENAR / SALAH (SESUAI FIGMA)
      ========================================================= */}
      {feedbackModal && currentQuestion && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center px-5">
          <div className="relative w-full max-w-[350px] rounded-[28px] bg-white border-[3px] border-[#3B1908] shadow-[0_8px_0_#3B1908] pt-11 pb-5 px-5 text-center">
            {/* Header Pil Mengambang Besar */}
            <div
              className={`absolute -top-7 left-1/2 -translate-x-1/2 w-[88%] py-2.5 px-4 rounded-full border-[2.5px] border-[#3B1908] shadow-[0_4px_0_#3B1908] flex items-center justify-between gap-2 ${
                feedbackModal === 'correct'
                  ? 'bg-gradient-to-b from-[#22C55E] to-[#16A34A] text-white'
                  : 'bg-gradient-to-b from-[#EF4444] to-[#DC2626] text-white'
              }`}
            >
              <Star
                size={16}
                className="fill-[#FDE047] text-[#FDE047] shrink-0"
              />
              <span
                style={{
                  textShadow: '0 1.5px 0 #14532D',
                }}
                className="font-game text-[13px] font-black tracking-wide uppercase leading-tight"
              >
                {feedbackModal === 'correct' ? (
                  <>
                    HEBAT, JAWABAN
                    <br />
                    BENAR!
                  </>
                ) : (
                  <>
                    YAH, JAWABAN
                    <br />
                    BELUM TEPAT!
                  </>
                )}
              </span>
              <Star
                size={16}
                className="fill-[#FDE047] text-[#FDE047] shrink-0"
              />
            </div>

            {/* Avatar + Lencana Poin */}
            <div className="flex items-center justify-center gap-4 mt-2">
              <div
                className={`w-[72px] h-[72px] rounded-full border-[2.5px] border-[#3B1908] shadow-[0_3px_0_#3B1908] flex items-center justify-center overflow-hidden shrink-0 ${
                  feedbackModal === 'correct' ? 'bg-[#FDE047]' : 'bg-[#FEE2E2]'
                }`}
              >
                <img
                  src={avatarImg}
                  alt="Avatar Respon Kuis"
                  className="w-full h-full object-cover select-none"
                />
              </div>

              <div className="text-left">
                <div
                  className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-full border-2 border-[#3B1908] shadow-[0_2px_0_#3B1908] text-sm font-black ${
                    feedbackModal === 'correct'
                      ? 'bg-gradient-to-b from-[#FEF08A] to-[#FACC15] text-[#291509]'
                      : 'bg-[#FEF3C7] text-[#78350F]'
                  }`}
                >
                  {feedbackModal === 'correct' ? (
                    <>
                      <span>✨ +{POINTS_PER_QUESTION} Poin!</span>
                    </>
                  ) : (
                    <span>+0 Poin</span>
                  )}
                </div>
                <p className="mt-1.5 text-xs font-extrabold text-[#291509]">
                  Skor Sekarang: {score}
                </p>
              </div>
            </div>

            {/* Kotak Pembahasan Jika Salah */}
            {feedbackModal === 'wrong' && (
              <div className="mt-4 rounded-2xl bg-[#FAF4E8] border-2 border-[#E4D2B0] p-3.5 text-left">
                <p className="text-[10.5px] font-black uppercase tracking-wider text-[#9A5B1A]">
                  JAWABAN YANG BENAR:
                </p>
                <p className="mt-1 text-xs font-semibold text-[#3B1908] leading-relaxed">
                  Jawaban yang tepat adalah{' '}
                  <span className="font-black text-[#C2410C]">
                    {currentQuestion.options[currentQuestion.correctIndex]}
                  </span>
                  . {currentQuestion.explanation}
                </p>
              </div>
            )}

            {/* Tombol Aksi Modal */}
            {feedbackModal === 'correct' ? (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="mt-5 w-full py-3.5 px-5 rounded-full bg-gradient-to-b from-[#FDE047] via-[#FBBF24] to-[#F59E0B] border-[2.5px] border-[#3B1908] shadow-[0_4px_0_#3B1908] active:translate-y-0.5 active:shadow-none transition-all font-game text-base font-extrabold text-[#291509] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {currentIndex < questions.length - 1
                    ? 'Lanjut Pertanyaan'
                    : 'Lihat Hasil Kuis'}
                </span>
                <ArrowRight size={18} strokeWidth={3} />
              </button>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleRetryQuestion}
                  className="py-2.5 px-3 rounded-full bg-white border-[2.5px] border-[#3B1908] shadow-[0_3px_0_#3B1908] active:translate-y-0.5 active:shadow-none transition-all text-xs font-black text-[#291509] flex items-center justify-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={14} strokeWidth={2.8} />
                  <span>Coba Lagi</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="py-2.5 px-3 rounded-full bg-gradient-to-b from-[#FDE047] to-[#F59E0B] border-[2.5px] border-[#3B1908] shadow-[0_3px_0_#3B1908] active:translate-y-0.5 active:shadow-none transition-all text-xs font-black text-[#291509] flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Lanjut</span>
                  <ArrowRight size={15} strokeWidth={3} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}