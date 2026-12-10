import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, Key, Volume2, VolumeX } from 'lucide-react';
import { saveResponse } from '@/lib/responses';

type Stage = 'envelope' | 'confess' | 'ask' | 'done' | 'video';

const CONFESSION_PARAGRAPHS = [
  'by jujur aku sayang banget sama kamu, aku gabisa kalau gak sama kamu, aku butuh kamu banget buat sama aku',
  'aku bakal berusaha segimanapun caranya, aku bakal komitmen, menepati janji dan lain lain, aku gak bakal kecewain kamu dan bakal berusaha banget sama kamu',
  'please jangan pilih oranglain selain aku, pilih aku setiap kali kamu mikir tentang orang lain, pilih aku kalau kamu lagi butuh seseorang, pilih aku disaat kamu lagi happy, aku cuman mau kamu',
  'ini isi hati aku kira kira 20 hari akhir ini',
];

export default function App() {
  const [stage, setStage] = useState<Stage>('envelope');
  const [noAttempt, setNoAttempt] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicError, setMusicError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const order: Stage[] = ['envelope', 'confess', 'ask', 'done', 'video'];

  useEffect(() => {
    if (stage === 'ask') {
      setNoPos({ x: 0, y: 0 });
    }
  }, [stage]);

  function goBack() {
    if (stage === 'video') {
      videoRef.current?.pause();
    }

    const i = order.indexOf(stage);
    if (i > 0) setStage(order[i - 1]);
  }

  function goToVideo() {
    audioRef.current?.pause();
    setMusicPlaying(false);
    setStage('video');
  }

  async function playMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setMusicPlaying(true);
      setMusicError(false);
    } catch {
      setMusicError(true);
    }
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
      return;
    }

    void playMusic();
  }

  function dodgeNo() {
    setNoAttempt((n) => {
      const next = n + 1;
      const angle = next * 2.4;
      const radius = Math.min(30 + next * 25, 220);
      setNoPos({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
      });
      return next;
    });
  }

  async function handleAnswer(answer: 'yes' | 'no') {
    if (answer === 'yes') {
      setStage('done');
      try {
        await saveResponse('yes', 'Yes, I will be yours.');
      } catch {
        return;
      }
    } else {
      dodgeNo();
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 text-rose-950 overflow-x-hidden">
      <audio ref={audioRef} src="/peach-eyes.mp3" loop preload="none" />
      <div className="fixed bottom-5 right-5 z-20 flex items-center gap-2">
        {musicError && (
          <span role="alert" className="rounded-full bg-white/90 px-3 py-2 text-xs text-rose-600 shadow-md">
            Musik gagal diputar. Coba tekan tombol musik.
          </span>
        )}
        <button
          onClick={toggleMusic}
          aria-label={musicPlaying ? 'Jeda musik' : 'Putar musik'}
          aria-pressed={musicPlaying}
          className="w-11 h-11 rounded-full bg-white/80 backdrop-blur border border-rose-200 text-rose-500 hover:text-rose-600 hover:scale-110 shadow-md flex items-center justify-center transition-all cursor-pointer"
        >
          {musicPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </div>
      {/* soft floating hearts background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-rose-200/60 animate-float"
            style={{
              left: `${(i * 37 + 7) % 100}%`,
              top: `${(i * 53 + 11) % 100}%`,
              animationDelay: `${(i % 6) * 1.2}s`,
              animationDuration: `${5 + (i % 5)}s`,
            }}
            size={10 + ((i * 7) % 18)}
            fill="currentColor"
          />
        ))}
      </div>

      {stage !== 'envelope' && (
        <button
          onClick={goBack}
          aria-label="Kembali ke halaman sebelumnya"
          className="fixed top-5 left-5 z-20 w-11 h-11 rounded-full bg-white/80 backdrop-blur border border-rose-200 text-rose-500 hover:text-rose-600 hover:scale-110 shadow-md flex items-center justify-center transition-all cursor-pointer"
        >
          <ArrowLeft size={20} />
        </button>
      )}

      <div className="relative z-10">
        {/* 1. ENVELOPE */}
        {stage === 'envelope' && (
          <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
            <p className="text-3xl sm:text-4xl font-semibold text-rose-900 mb-10 tracking-wide" style={{ fontFamily: 'Georgia, serif' }}>
              for ruby
            </p>
            <button
              onClick={() => {
                setStage('confess');
                void playMusic();
              }}
              className="group relative cursor-pointer transition-transform hover:scale-105 focus:outline-none"
              aria-label="Buka surat"
            >
              <div className="w-72 sm:w-96 h-52 sm:h-64 bg-white rounded-2xl shadow-2xl shadow-rose-200/70 border border-rose-100 relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-1/2 bg-rose-50/80" />
                <div className="absolute inset-x-0 top-0">
                  <div className="h-24 bg-rose-100" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-rose-500 flex items-center justify-center shadow-lg shadow-rose-300 group-hover:scale-110 transition-transform">
                    <Heart className="text-white" size={26} fill="currentColor" />
                  </div>
                </div>
              </div>
            </button>
            <p className="mt-8 text-rose-500/80 text-sm flex items-center gap-2">
              click to open
            </p>
          </section>
        )}

        {/* 2. CONFESSION MESSAGE with key button */}
        {stage === 'confess' && (
          <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
            <div className="max-w-2xl w-full">
              <div className="relative bg-white/80 backdrop-blur rounded-3xl border border-rose-100 shadow-xl shadow-rose-200/50 p-7 sm:p-10 flex flex-col sm:flex-row gap-7 items-start">
                <img
                  src="/bonk.jpg"
                  alt="Bonk"
                  className="absolute -top-5 -right-4 z-10 w-16 h-16 rounded-xl object-cover border-4 border-white shadow-lg"
                />
                <div className="space-y-4 leading-relaxed text-rose-800/90 flex-1">
                  {CONFESSION_PARAGRAPHS.map((p, i) => (
                    <p key={i} style={{ animation: `fadeUp 0.6s ease ${i * 0.12}s both` }}>
                      {p}
                    </p>
                  ))}
                </div>
                <div className="flex sm:flex-col items-center gap-3 sm:pl-2 sm:border-l border-rose-100 pt-2 sm:pt-0">
                  <button
                    onClick={() => setStage('ask')}
                    aria-label="Buka kunci dan lanjut"
                    title="Buka kuncinya..."
                    className="w-16 h-16 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-300/60 hover:scale-110 hover:rotate-12 transition-transform cursor-pointer"
                  >
                    <Key size={28} />
                  </button>
                  <span className="text-xs text-rose-400 sm:[writing-mode:vertical-rl]">buka kuncinya</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3. THE ASK */}
        {stage === 'ask' && (
          <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="w-full max-w-xl">
              <div className="w-20 h-20 mx-auto rounded-full bg-rose-500 flex items-center justify-center shadow-xl shadow-rose-300/60 mb-8 animate-heartbeat">
                <Heart className="text-white" size={40} fill="currentColor" />
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold text-rose-900 leading-tight mb-12">
                official yuk
              </h2>

              <div className="relative h-44 flex items-center justify-center">
                <button
                  onClick={() => handleAnswer('yes')}
                  className="px-10 py-4 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-lg font-semibold shadow-xl shadow-rose-300/60 hover:scale-110 transition-transform cursor-pointer"
                >
                  yuk
                </button>
                <button
                  onClick={dodgeNo}
                  onMouseEnter={dodgeNo}
                  className="absolute px-8 py-3 rounded-full bg-white border border-rose-200 text-rose-600 font-medium shadow-md cursor-pointer"
                  style={{
                    transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                    transition: 'transform 0.35s cubic-bezier(.34,1.56,.64,1)',
                  }}
                >
                  Gamauu 🥺
                </button>
              </div>
            </div>
          </section>
        )}

        {/* 4. CELEBRATION */}
        {stage === 'done' && (
          <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="w-full max-w-4xl">
              <h2 className="text-4xl sm:text-6xl font-semibold text-rose-900 mb-12" style={{ fontFamily: 'Georgia, serif' }}>
                makasih by, labyu
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
                <div className="relative sm:rotate-[-5deg] hover:rotate-0 hover:-translate-y-2 transition-all duration-300">
                  <div className="rounded-2xl bg-white p-3 shadow-xl shadow-rose-200/70">
                    <img src="/WA_1795319935243.jpg" alt="Ruby" className="w-full aspect-[4/5] rounded-xl object-cover" style={{ objectPosition: '48% center' }} />
                  </div>
                  <Heart className="absolute -right-3 -top-4 text-rose-500" size={30} fill="currentColor" />
                </div>
                <div className="relative sm:translate-y-6 hover:-translate-y-1 transition-all duration-300">
                  <div className="rounded-2xl bg-white p-3 shadow-xl shadow-rose-200/70">
                    <img src="/WA_1787237410892.jpg" alt="Ruby" className="w-full aspect-[4/5] rounded-xl object-cover" style={{ objectPosition: 'center center' }} />
                  </div>
                  <Heart className="absolute -left-4 -bottom-4 text-rose-500" size={34} fill="currentColor" />
                </div>
                <div className="relative sm:rotate-[5deg] hover:rotate-0 hover:-translate-y-2 transition-all duration-300">
                  <div className="rounded-2xl bg-white p-3 shadow-xl shadow-rose-200/70">
                    <img src="/image.png" alt="Ruby" className="w-full aspect-[4/5] rounded-xl object-cover" style={{ objectPosition: 'center center' }} />
                  </div>
                  <Heart className="absolute -right-3 -bottom-4 text-rose-500" size={28} fill="currentColor" />
                </div>
              </div>
              <button
                onClick={goToVideo}
                className="mt-12 inline-flex items-center gap-2 rounded-full bg-rose-500 px-7 py-3 font-semibold text-white shadow-lg shadow-rose-300/60 transition hover:scale-105 hover:bg-rose-600"
              >
                Lihat video <ArrowRight size={18} />
              </button>
            </div>
          </section>
        )}

        {/* 5. VIDEO MESSAGE */}
        {stage === 'video' && (
          <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="w-full max-w-3xl">
              <h2 className="mb-8 text-3xl sm:text-5xl font-semibold text-rose-900">
                Dengerin Ruby yapping 1 menit 22 detik
              </h2>
              <div className="rounded-3xl border border-rose-100 bg-white/80 p-3 shadow-xl shadow-rose-200/50 backdrop-blur sm:p-5">
                <video
                  ref={videoRef}
                  src="/ruby-yapping.mp4"
                  autoPlay
                  controls
                  playsInline
                  preload="metadata"
                  muted={false}
                  onLoadedMetadata={(event) => {
                    event.currentTarget.muted = false;
                    event.currentTarget.volume = 1;
                  }}
                  className="aspect-video w-full rounded-2xl bg-black"
                >
                  Browser kamu tidak mendukung pemutaran video.
                </video>
              </div>
              <p className="mt-6 text-rose-600">suaranya hilang by..</p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
