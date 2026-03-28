import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  RefreshCcw, 
  ArrowRight,
  Star,
  Flame,
  Zap,
  Clock,
  Backpack,
  School,
  Gamepad2,
  Sparkles,
  Info,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Data ---

const TENER_CONJUGATION = [
  { subject: 'Yo', form: 'tengo', translation: 'Ես ունեմ' },
  { subject: 'Tú', form: 'tienes', translation: 'Դու ունես' },
  { subject: 'Él/Ella/Usted', form: 'tiene', translation: 'Նա ունի' },
  { subject: 'Nosotros/as', form: 'tenemos', translation: 'Մենք ունենք' },
  { subject: 'Vosotros/as', form: 'tenéis', translation: 'Դուք ունեք' },
  { subject: 'Ellos/Ellas/Ustedes', form: 'tienen', translation: 'Նրանք ունեն' },
];

const EXERCISES = [
  {
    id: 1,
    sentence: "Yo ___ que estudiar para el examen.",
    options: ["tengo", "tienes", "tiene"],
    correct: "tengo",
    translation: "Ես պետք է սովորեմ քննության համար:",
    icon: <BookOpen className="w-8 h-8 text-blue-500" />
  },
  {
    id: 2,
    sentence: "Tú ___ que comer tus verduras.",
    options: ["tengo", "tienes", "tenemos"],
    correct: "tienes",
    translation: "Դու պետք է ուտես քո բանջարեղենը:",
    icon: <Flame className="w-8 h-8 text-orange-500" />
  },
  {
    id: 3,
    sentence: "Nosotros ___ que ir a la escuela.",
    options: ["tienen", "tenéis", "tenemos"],
    correct: "tenemos",
    translation: "Մենք պետք է գնանք դպրոց:",
    icon: <School className="w-8 h-8 text-blue-500" />
  },
  {
    id: 4,
    sentence: "Ella ___ que limpiar su habitación.",
    options: ["tengo", "tiene", "tienen"],
    correct: "tiene",
    translation: "Նա պետք է մաքրի իր սենյակը:",
    icon: <Sparkles className="w-8 h-8 text-yellow-500" />
  },
  {
    id: 5,
    sentence: "Ellos ___ que hacer la tarea.",
    options: ["tengo", "tienes", "tienen"],
    correct: "tienen",
    translation: "Նրանք պետք է անեն տնային աշխատանքը:",
    icon: <Clock className="w-8 h-8 text-emerald-500" />
  },
  {
    id: 6,
    sentence: "Vosotros ___ que escuchar al profesor.",
    options: ["tenéis", "tenemos", "tienen"],
    correct: "tenéis",
    translation: "Դուք պետք է լսեք ուսուցչին:",
    icon: <Info className="w-8 h-8 text-blue-600" />
  },
  {
    id: 7,
    sentence: "Usted ___ que firmar el documento.",
    options: ["tengo", "tiene", "tienes"],
    correct: "tiene",
    translation: "Դուք (հարգալից) պետք է ստորագրեք փաստաթուղթը:",
    icon: <FileText className="w-8 h-8 text-slate-500" />
  },
  {
    id: 8,
    sentence: "Las niñas ___ que jugar en el parque.",
    options: ["tienen", "tiene", "tenemos"],
    correct: "tienen",
    translation: "Աղջիկները պետք է խաղան այգում:",
    icon: <Gamepad2 className="w-8 h-8 text-pink-500" />
  },
  {
    id: 9,
    sentence: "Nosotros ___ que lavar los platos.",
    options: ["tenemos", "tenéis", "tienen"],
    correct: "tenemos",
    translation: "Մենք պետք է լվանանք ամանները:",
    icon: <Sparkles className="w-8 h-8 text-sky-400" />
  },
  {
    id: 10,
    sentence: "Yo ___ que comprar pan.",
    options: ["tengo", "tienes", "tiene"],
    correct: "tengo",
    translation: "Ես պետք է հաց գնեմ:",
    icon: <Backpack className="w-8 h-8 text-amber-600" />
  },
  {
    id: 11,
    sentence: "Tú ___ que dormir ocho horas.",
    options: ["tengo", "tienes", "tiene"],
    correct: "tienes",
    translation: "Դու պետք է քնես ութ ժամ:",
    icon: <Clock className="w-8 h-8 text-indigo-400" />
  },
  {
    id: 12,
    sentence: "Él ___ que correr rápido.",
    options: ["tiene", "tienen", "tengo"],
    correct: "tiene",
    translation: "Նա պետք է արագ վազի:",
    icon: <Zap className="w-8 h-8 text-yellow-500" />
  },
  {
    id: 13,
    sentence: "Ustedes ___ que escribir una carta.",
    options: ["tienen", "tenemos", "tenéis"],
    correct: "tienen",
    translation: "Դուք պետք է նամակ գրեք:",
    icon: <FileText className="w-8 h-8 text-blue-400" />
  },
  {
    id: 14,
    sentence: "Vosotras ___ que cantar una canción.",
    options: ["tenéis", "tenemos", "tienen"],
    correct: "tenéis",
    translation: "Դուք (իգական) պետք է երգ երգեք:",
    icon: <Sparkles className="w-8 h-8 text-purple-400" />
  },
  {
    id: 15,
    sentence: "Mi madre ___ que cocinar la cena.",
    options: ["tengo", "tiene", "tienen"],
    correct: "tiene",
    translation: "Մայրս պետք է ընթրիք պատրաստի:",
    icon: <Flame className="w-8 h-8 text-red-400" />
  },
  {
    id: 16,
    sentence: "Los estudiantes ___ que leer el libro.",
    options: ["tienen", "tenemos", "tiene"],
    correct: "tienen",
    translation: "Ուսանողները պետք է կարդան գիրքը:",
    icon: <BookOpen className="w-8 h-8 text-blue-700" />
  },
  {
    id: 17,
    sentence: "Nosotros ___ que limpiar el jardín.",
    options: ["tenemos", "tenéis", "tienen"],
    correct: "tenemos",
    translation: "Մենք պետք է մաքրենք այգին:",
    icon: <School className="w-8 h-8 text-green-600" />
  },
  {
    id: 18,
    sentence: "Yo ___ que beber agua.",
    options: ["tengo", "tienes", "tiene"],
    correct: "tengo",
    translation: "Ես պետք է ջուր խմեմ:",
    icon: <Zap className="w-8 h-8 text-sky-500" />
  },
  {
    id: 19,
    sentence: "Tú ___ que buscar las llaves.",
    options: ["tengo", "tienes", "tiene"],
    correct: "tienes",
    translation: "Դու պետք է փնտրես բանալիները:",
    icon: <Info className="w-8 h-8 text-yellow-600" />
  },
  {
    id: 20,
    sentence: "Ella ___ que abrir la ventana.",
    options: ["tengo", "tiene", "tienen"],
    correct: "tiene",
    translation: "Նա պետք է բացի պատուհանը:",
    icon: <Sparkles className="w-8 h-8 text-blue-300" />
  }
];

// --- Components ---

export default function TenerQueApp() {
  const [view, setView] = useState<'theory' | 'game' | 'result'>('theory');
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleAnswer = (option: string) => {
    if (feedback) return;
    setSelectedOption(option);
    
    if (option === EXERCISES[currentStep].correct) {
      setFeedback('correct');
      setScore(prev => prev + 5); // 5 points per question for 20 questions = 100 max
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      if (currentStep < EXERCISES.length - 1) {
        setCurrentStep(prev => prev + 1);
        setFeedback(null);
        setSelectedOption(null);
      } else {
        setView('result');
      }
    }, 1200);
  };

  const reset = () => {
    setView('theory');
    setCurrentStep(0);
    setScore(0);
    setFeedback(null);
    setSelectedOption(null);
  };

  return (
    <div className="min-h-screen bg-sky-100 text-slate-900 font-sans selection:bg-yellow-200">
      <div className="max-w-4xl mx-auto p-4 md:p-8 min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-[32px] shadow-md border border-blue-200">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-300 rotate-3">
              <Zap className="text-yellow-400 w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter uppercase italic text-blue-950">Tener Que</h1>
              <p className="text-[10px] font-extrabold text-blue-600 uppercase tracking-[0.2em]">Պարտականություն • Obligation</p>
            </div>
          </div>
          {view === 'game' && (
            <div className="flex items-center gap-3 px-6 py-2 bg-yellow-100 rounded-full border border-yellow-200 shadow-sm">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-black text-yellow-800">{score} PTS</span>
            </div>
          )}
        </header>

        <AnimatePresence mode="wait">
          {view === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Theory Card */}
              <div className="bg-white rounded-[48px] p-8 md:p-12 shadow-2xl border-b-8 border-blue-200 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-yellow-100 rounded-2xl text-yellow-600 shadow-sm">
                    <Info className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-black tracking-tighter text-blue-950 uppercase italic">Ի՞նչ է Tener Que-ն:</h2>
                </div>

                <p className="text-xl text-slate-700 leading-relaxed font-medium">
                  <b>Tener que + անորոշ դերբայ</b> կառույցը օգտագործվում է, երբ մենք ուզում ենք ասել, որ ինչ-որ բան <b>պետք է</b> անենք (պարտականություն):
                </p>

                <div className="bg-blue-50 p-8 rounded-[32px] border border-blue-100 shadow-inner">
                  <h3 className="text-blue-800 font-black mb-6 uppercase tracking-widest text-sm">Խոնարհում (Tener)</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {TENER_CONJUGATION.map((item) => (
                      <div key={item.subject} className="bg-white p-5 rounded-2xl flex justify-between items-center shadow-sm border border-blue-50 hover:border-blue-200 transition-colors">
                        <span className="font-bold text-slate-500">{item.subject}</span>
                        <span className="font-black text-blue-700 text-2xl">{item.form}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-black text-blue-950 uppercase tracking-widest text-sm">Օրինակներ՝</h3>
                  <div className="grid gap-3">
                    <div className="bg-yellow-50 p-5 rounded-2xl border border-yellow-100 flex items-center gap-4 shadow-sm">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm font-black text-yellow-600">1</div>
                      <p className="font-bold text-slate-800 text-lg"><b>Tengo que</b> estudiar. <span className="text-slate-500 font-medium">(Ես պետք է սովորեմ:)</span></p>
                    </div>
                    <div className="bg-yellow-50 p-5 rounded-2xl border border-yellow-100 flex items-center gap-4 shadow-sm">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm font-black text-yellow-600">2</div>
                      <p className="font-bold text-slate-800 text-lg"><b>Tienes que</b> comer. <span className="text-slate-500 font-medium">(Դու պետք է ուտես:)</span></p>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setView('game')}
                className="w-full group relative bg-blue-600 text-white p-8 rounded-[32px] font-black text-3xl shadow-2xl shadow-blue-300 hover:scale-[1.02] transition-all active:scale-95 flex items-center justify-center gap-4"
              >
                ՍԿՍԵԼ ԽԱՂԸ
                <ArrowRight className="group-hover:translate-x-2 transition-transform w-8 h-8" />
              </button>
            </motion.div>
          )}

          {view === 'game' && (
            <motion.div 
              key="game"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-[48px] p-8 md:p-16 shadow-2xl border-b-8 border-blue-200 text-center space-y-12">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-3 px-6 py-2 bg-blue-50 rounded-full border border-blue-100">
                    <Backpack className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-black uppercase tracking-widest text-blue-700">Mission {currentStep + 1} / {EXERCISES.length}</span>
                  </div>
                  <div className="flex justify-center py-4">
                    <div className="w-28 h-28 bg-yellow-50 rounded-[40px] flex items-center justify-center shadow-inner border border-yellow-100">
                      {EXERCISES[currentStep].icon}
                    </div>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black tracking-tight text-blue-950 leading-tight">
                    {EXERCISES[currentStep].sentence.split('___').map((part, i, arr) => (
                      <React.Fragment key={i}>
                        {part}
                        {i < arr.length - 1 && (
                          <span className="inline-block min-w-[180px] border-b-8 border-yellow-400 mx-2 text-blue-600 italic px-2">
                            {selectedOption || '?'}
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </h2>
                  <p className="text-2xl font-bold text-slate-400 italic">({EXERCISES[currentStep].translation})</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                  {EXERCISES[currentStep].options.map((opt) => (
                    <button
                      key={opt}
                      disabled={feedback !== null}
                      onClick={() => handleAnswer(opt)}
                      className={`p-8 rounded-[32px] font-black text-3xl transition-all border-4 shadow-sm ${
                        selectedOption === opt
                          ? (feedback === 'correct' ? 'bg-green-500 border-green-400 text-white shadow-green-200' : 'bg-red-500 border-red-400 text-white shadow-red-200')
                          : 'bg-white border-slate-100 text-blue-900 hover:border-yellow-400 hover:bg-yellow-50 hover:scale-105'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <AnimatePresence>
                  {feedback && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex items-center justify-center gap-4 text-4xl font-black uppercase italic ${
                        feedback === 'correct' ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {feedback === 'correct' ? <CheckCircle2 className="w-12 h-12" /> : <XCircle className="w-12 h-12" />}
                      {feedback === 'correct' ? 'ՃԻՇՏ Է!' : 'ՍԽԱԼ Է!'}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {view === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12"
            >
              <div className="relative">
                <div className="w-56 h-56 bg-blue-600 rounded-[48px] flex items-center justify-center shadow-2xl rotate-6 relative z-10">
                  <Gamepad2 className="w-28 h-28 text-yellow-400" />
                </div>
                <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-30 animate-pulse" />
              </div>

              <div className="space-y-6">
                <h2 className="text-6xl font-black tracking-tighter uppercase italic">ԱՎԱՐՏ!</h2>
                <div className="p-8 bg-white rounded-[32px] border border-blue-100 shadow-xl">
                  <p className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">Քո արդյունքը</p>
                  <p className="text-7xl font-black text-blue-600">{score} / 100</p>
                  <p className="mt-4 text-xl font-bold text-slate-600">
                    {score >= 80 ? 'Հիանալի է! Դու գիտես քո պարտականությունները:' : 'Լավ էր, բայց կարող ես ավելի լավ!'}
                  </p>
                </div>
              </div>

              <button 
                onClick={reset}
                className="bg-blue-600 text-white px-16 py-6 rounded-full font-black text-2xl shadow-2xl hover:scale-105 transition-all flex items-center gap-4"
              >
                <RefreshCcw />
                ՓՈՐՁԵԼ ՆՈՐԻՑ
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="mt-auto py-8 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-sm border border-blue-50">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
              Spanish Learning • Tener Que Edition
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
