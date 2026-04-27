import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Heart, 
  Zap, 
  RotateCcw, 
  Play, 
  Sparkles, 
  Info, 
  BookOpen,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { GENDER_QUESTIONS } from './constants';

const THEORY_DATA = [
  { 
    title: "Արական (El)", 
    rule: "Հիմնական վերջավորությունները՝ -o, -or, -aje, -ma, -l, -n, -r, -s:", 
    examples: "El libro, El amor, El viaje, El idioma, El árbol" 
  },
  { 
    title: "Իգական (La)", 
    rule: "Հիմնական վերջավորությունները՝ -a, -ción, -sión, -dad, -tad, -tud, -umbre, -z, -ie:", 
    examples: "La casa, La lección, La ciudad, La cumbre, La luz" 
  },
  { 
    title: "Բացառություններ", 
    rule: "Բառեր, որոնք ունեն հակառակ սեռի վերջավորություն:", 
    examples: "El planeta, La mano, El mapa, La flor" 
  }
];

export default function App() {
  const [gameState, setGameState] = useState<'start' | 'theory' | 'playing' | 'end'>('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lives, setLives] = useState(5);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  
  const shuffledQuestions = useMemo(() => {
    return [...GENDER_QUESTIONS].sort(() => Math.random() - 0.5);
  }, [gameState === 'playing']);

  const currentQuestion = shuffledQuestions[currentIndex];

  const handleAnswer = (answer: string) => {
    if (feedback) return;
    
    if (answer === currentQuestion.target) {
      setFeedback('correct');
      setScore(s => s + 100);
      setTimeout(() => {
        if (currentIndex >= shuffledQuestions.length - 1) {
          setGameState('end');
        } else {
          setCurrentIndex(i => i + 1);
          setFeedback(null);
        }
      }, 1000);
    } else {
      setFeedback('incorrect');
      setLives(l => l - 1);
      setTimeout(() => {
        if (lives <= 1) {
          setGameState('end');
        } else {
          setFeedback(null);
        }
      }, 1500);
    }
  };

  const restart = () => {
    setLives(5);
    setScore(0);
    setCurrentIndex(0);
    setFeedback(null);
    setGameState('start');
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] font-sans selection:bg-indigo-100 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-400 rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500 rounded-full blur-[120px] opacity-20" />
        <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] bg-yellow-300 rounded-full blur-[100px] opacity-20" />
        <div className="absolute bottom-[20%] left-[-5%] w-[30%] h-[30%] bg-sky-400 rounded-full blur-[100px] opacity-20" />
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'start' && (
          <motion.div 
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="z-10 text-center max-w-lg w-full p-8"
          >
            <div className="mb-8 flex justify-center gap-4">
               <div className="w-16 h-16 bg-blue-500 rounded-2xl rotate-3 flex items-center justify-center text-white text-2xl font-black shadow-lg">El</div>
               <div className="w-16 h-16 bg-orange-500 rounded-2xl -rotate-3 flex items-center justify-center text-white text-2xl font-black shadow-lg">La</div>
            </div>
            <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter uppercase italic">Սեռերի Վարպետ</h1>
            <p className="text-slate-500 mb-12 font-bold uppercase tracking-[0.2em] text-xs">Իսպաներենի Արտիկլներ: El vs La</p>
            
            <div className="grid gap-4 mb-12">
              <button 
                onClick={() => setGameState('theory')}
                className="group p-6 bg-white border-2 border-slate-200 rounded-3xl flex items-center gap-4 hover:border-blue-500 transition-all text-left shadow-sm"
              >
                <div className="p-3 bg-blue-50 rounded-2xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Սովորել Թեորիան</div>
                  <div className="text-sm text-slate-500">Կանոններ և բացառություններ</div>
                </div>
              </button>

              <button 
                onClick={() => setGameState('playing')}
                className="group p-6 bg-white border-2 border-slate-200 rounded-3xl flex items-center gap-4 hover:border-orange-500 transition-all text-left shadow-sm"
              >
                <div className="p-3 bg-orange-50 rounded-2xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Play className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Խաղալ Վարժություն</div>
                  <div className="text-sm text-slate-500">Ստուգեք Ձեր գիտելիքները</div>
                </div>
              </button>
            </div>
          </motion.div>
        )}

        {gameState === 'theory' && (
          <motion.div 
            key="theory"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="z-10 max-w-2xl w-full p-8"
          >
            <div className="bg-white rounded-[3rem] p-8 md:p-10 shadow-2xl border border-slate-100">
               <h2 className="text-3xl font-black text-slate-900 mb-8 flex items-center gap-3 italic uppercase">
                  <Info className="w-8 h-8 text-blue-500" />
                  ԳՈՅԱԿԱՆԻ ՍԵՌԸ
               </h2>
               
               <div className="grid gap-6 mb-10 overflow-y-auto max-h-[50vh] pr-4">
                  {THEORY_DATA.map((item, i) => (
                    <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                       <h3 className={`text-xl font-black mb-1 uppercase ${item.title.includes('El') ? 'text-blue-500' : item.title.includes('La') ? 'text-orange-500' : 'text-yellow-600'}`}>{item.title}</h3>
                       <div className="text-slate-600 font-medium mb-3">{item.rule}</div>
                       <div className="text-sm bg-white/70 p-2 rounded-xl italic text-slate-500 border border-slate-100">Օրինակ՝ {item.examples}</div>
                    </div>
                  ))}
                  
                  <div className="p-6 bg-yellow-50 rounded-3xl border border-yellow-100">
                    <h3 className="text-yellow-700 font-black mb-4 flex items-center gap-2 uppercase text-xs tracking-widest">
                      <ShieldAlert className="w-4 h-4" />
                      Կարևոր Բացառություններ
                    </h3>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                       {[
                         "El planeta", "La mano", "El mapa", "La moto", 
                         "El sistema", "La radio", "El problema", "La flor",
                         "El día", "El sofá", "El pijama", "El poeta"
                       ].map((ex, i) => (
                         <div key={i} className="text-sm font-bold text-yellow-800 bg-white/40 px-3 py-1 rounded-full">{ex}</div>
                       ))}
                    </div>
                  </div>
               </div>

               <button 
                onClick={() => setGameState('playing')}
                className="w-full py-5 bg-slate-900 text-white rounded-3xl font-black text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-xl flex items-center justify-center gap-2"
               >
                 ՀԱՍԿԱՑԱ, ՍԿՍԵՆՔ <ChevronRight className="w-5 h-5" />
               </button>
            </div>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="z-10 max-w-lg w-full p-6 flex flex-col gap-6"
          >
             {/* HUD */}
             <div className="flex justify-between items-center mb-4">
                <div className="flex gap-2">
                   {[...Array(5)].map((_, i) => (
                     <Heart key={i} className={`w-6 h-6 ${i < lives ? 'text-rose-500 fill-rose-500' : 'text-slate-300'}`} />
                   ))}
                </div>
                <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2">
                   <Zap className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                   <span className="font-black text-slate-900">{score}</span>
                </div>
             </div>

             {/* Progress */}
             <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden mb-8">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentIndex / shuffledQuestions.length) * 100}%` }}
                  className="h-full bg-blue-500"
                />
             </div>

             {/* Question Card */}
             <AnimatePresence mode="wait">
                <motion.div 
                  key={currentQuestion.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className="bg-white rounded-[3.5rem] p-10 md:p-14 shadow-2xl border border-slate-100 text-center relative overflow-hidden"
                >
                   {currentQuestion.isException && (
                     <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 bg-yellow-100 text-yellow-700 text-[10px] font-black uppercase tracking-tighter rounded-full border border-yellow-200">
                        <ShieldAlert className="w-3 h-3" /> Exception
                     </div>
                   )}

                   <div className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs mb-4">Choose properly:</div>
                   <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-4 tracking-tighter">
                     {currentQuestion.word}
                   </h2>
                   <p className="text-slate-400 font-medium italic text-lg mb-12">
                     ({currentQuestion.translation})
                   </p>

                   <div className="grid grid-cols-2 gap-6 relative z-10">
                      <button 
                        onClick={() => handleAnswer('El')}
                        disabled={!!feedback}
                        className={`h-24 md:h-32 rounded-[2rem] text-3xl font-black transition-all flex items-center justify-center shadow-lg border-b-8 ${
                          feedback === 'correct' && currentQuestion.target === 'El' 
                            ? 'bg-emerald-500 text-white border-emerald-700' 
                            : feedback === 'incorrect' && currentQuestion.target !== 'El'
                            ? 'bg-rose-500 text-white border-rose-700 opacity-50'
                            : 'bg-blue-500 text-white border-blue-700 hover:scale-[1.05] active:scale-95'
                        }`}
                      >
                        El
                      </button>
                      <button 
                        onClick={() => handleAnswer('La')}
                        disabled={!!feedback}
                        className={`h-24 md:h-32 rounded-[2rem] text-3xl font-black transition-all flex items-center justify-center shadow-lg border-b-8 ${
                          feedback === 'correct' && currentQuestion.target === 'La' 
                            ? 'bg-emerald-500 text-white border-emerald-700' 
                            : feedback === 'incorrect' && currentQuestion.target !== 'La'
                            ? 'bg-rose-500 text-white border-rose-700 opacity-50'
                            : 'bg-orange-500 text-white border-orange-700 hover:scale-[1.05] active:scale-95'
                        }`}
                      >
                        La
                      </button>
                   </div>

                   {/* Feedback Overlay */}
                   <AnimatePresence>
                      {feedback && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 z-20 flex items-center justify-center bg-white/80 backdrop-blur-sm"
                        >
                           {feedback === 'correct' ? (
                             <div className="flex flex-col items-center gap-4">
                               <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
                                  <Sparkles className="w-10 h-10 text-emerald-500" />
                               </div>
                               <div className="text-3xl font-black text-emerald-600 uppercase tracking-tighter">Correct!</div>
                             </div>
                           ) : (
                             <div className="flex flex-col items-center gap-4">
                               <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center">
                                  <RotateCcw className="w-10 h-10 text-rose-500" />
                               </div>
                               <div className="text-3xl font-black text-rose-600 uppercase tracking-tighter">Incorrect!</div>
                               <div className="text-slate-500 font-bold">It's {currentQuestion.target} {currentQuestion.word}</div>
                             </div>
                           )}
                        </motion.div>
                      )}
                   </AnimatePresence>
                </motion.div>
             </AnimatePresence>
          </motion.div>
        )}

        {gameState === 'end' && (
          <motion.div 
            key="end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 text-center max-w-lg w-full p-8"
          >
             <div className="bg-white rounded-[4rem] p-12 shadow-2xl border border-slate-100">
                <Trophy className="w-24 h-24 text-yellow-400 mx-auto mb-8 animate-bounce" />
                <h2 className="text-4xl font-black text-slate-900 mb-2">Խաղն Ավարտվեց:</h2>
                <p className="text-slate-500 mb-8 font-medium italic">Դուք փայլուն գիտելիքներ ցույց տվեցիք:</p>
                
                <div className="text-6xl font-black text-indigo-600 mb-12 flex items-center justify-center gap-4">
                   <Zap className="w-12 h-12 fill-indigo-200 text-indigo-400" />
                   {score}
                </div>

                <button 
                  onClick={restart}
                  className="w-full py-6 bg-slate-900 text-white rounded-[2.5rem] font-black text-xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl flex items-center justify-center gap-3"
                >
                  <RotateCcw className="w-6 h-6" /> ԿՐԿՆԵԼ
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
