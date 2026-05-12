import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiChevronRight, FiChevronLeft, FiClock, FiCheck, FiX, FiEye } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import { interviewCategories, mockQuestions } from '../data/mockData';

function CategoryCard({ cat, onSelect }) {
  return (
    <motion.div whileHover={{ y: -4, scale: 1.01 }} onClick={() => onSelect(cat)}
      className="glass-card p-5 cursor-pointer hover:border-primary-500/30 transition-all duration-300">
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{cat.icon}</span>
        <span className="text-xs px-2 py-0.5 rounded-full font-medium"
          style={{ background: 'rgba(88,101,242,0.15)', color: '#7a90ff', border: '1px solid rgba(88,101,242,0.25)' }}>
          {cat.tag}
        </span>
      </div>
      <h3 className="font-semibold text-white mb-1">{cat.title}</h3>
      <p className="text-slate-500 text-xs mb-3 leading-relaxed">{cat.desc}</p>
      <div className="flex items-center justify-between">
        <span className="text-slate-500 text-xs">{cat.questions} questions</span>
        <span className={`text-xs px-2 py-0.5 rounded-full ${cat.difficulty === 'Hard' ? 'text-red-400 bg-red-400/10' : cat.difficulty === 'Medium' ? 'text-yellow-400 bg-yellow-400/10' : 'text-green-400 bg-green-400/10'}`}>
          {cat.difficulty}
        </span>
      </div>
    </motion.div>
  );
}

function InterviewSession({ category, onExit }) {
  const questions = mockQuestions.react.concat(mockQuestions.javascript);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completed, setCompleted] = useState([]);
  const [timeLeft, setTimeLeft] = useState(120);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft, current]);

  useEffect(() => { setTimeLeft(120); setAnswer(''); setShowHint(false); setShowAnswer(false); }, [current]);

  const q = questions[current];
  const progress = ((current + 1) / questions.length) * 100;
  const mins = Math.floor(timeLeft / 60);
  const secs = (timeLeft % 60).toString().padStart(2, '0');

  const handleNext = () => {
    setCompleted(prev => [...prev, { id: q.id, answered: answer.length > 30 }]);
    if (current < questions.length - 1) setCurrent(c => c + 1);
    else setFinished(true);
  };

  if (finished) {
    const score = Math.round((completed.filter(c => c.answered).length / questions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-10 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold text-white mb-2">Interview Complete!</h2>
          <p className="text-slate-400 mb-8">Great job finishing the {category.title} session</p>
          <div className="w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{ background: 'conic-gradient(#5865f2 0% ' + score + '%, rgba(255,255,255,0.05) ' + score + '% 100%)', boxShadow: '0 0 40px rgba(88,101,242,0.3)' }}>
            <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: '#080b14' }}>
              <span className="text-3xl font-bold text-white">{score}%</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="glass p-4 rounded-xl"><p className="text-slate-400 text-xs mb-1">Answered</p><p className="text-white font-bold text-xl">{completed.filter(c => c.answered).length}/{questions.length}</p></div>
            <div className="glass p-4 rounded-xl"><p className="text-slate-400 text-xs mb-1">Category</p><p className="text-white font-bold text-xl">{category.title}</p></div>
          </div>
          <div className="flex gap-3">
            <button onClick={onExit} className="btn-secondary flex-1 justify-center">Back to Categories</button>
            <button onClick={() => { setCurrent(0); setCompleted([]); setFinished(false); }} className="btn-primary flex-1 justify-center">Retry</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onExit} className="text-slate-400 hover:text-white text-sm flex items-center gap-1 transition-colors">
          <FiChevronLeft size={16} /> Back
        </button>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-mono font-semibold ${timeLeft < 30 ? 'text-red-400 bg-red-400/10' : 'text-white bg-white/5'}`}>
            <FiClock size={14} /> {mins}:{secs}
          </div>
          <span className="text-slate-400 text-sm">{current + 1} / {questions.length}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 rounded-full bg-white/5">
        <motion.div animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }}
          className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, #5865f2, #00d4aa)' }} />
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div key={current} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
          className="glass-card p-7">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs px-3 py-1 rounded-full font-medium bg-primary-500/15 text-primary-400 border border-primary-500/25">{q.category}</span>
            <span className={`text-xs px-3 py-1 rounded-full ${q.difficulty === 'Hard' ? 'text-red-400 bg-red-400/10' : q.difficulty === 'Medium' ? 'text-yellow-400 bg-yellow-400/10' : 'text-green-400 bg-green-400/10'}`}>{q.difficulty}</span>
          </div>
          <h2 className="text-xl font-semibold text-white mb-6 leading-relaxed">{q.question}</h2>

          <textarea value={answer} onChange={e => setAnswer(e.target.value)}
            placeholder="Type your answer here... Be as detailed as possible. Aim for 3-5 sentences minimum."
            rows={5} className="input-field resize-none mb-4 leading-relaxed text-sm" />

          {/* Hint */}
          {showHint && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl mb-4 text-sm text-yellow-300" style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}>
              💡 {q.hint}
            </motion.div>
          )}

          {/* Answer reveal */}
          {showAnswer && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl mb-4 text-sm text-green-300 leading-relaxed" style={{ background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.2)' }}>
              <p className="font-semibold text-green-400 mb-1">Model Answer:</p>
              {q.answer}
            </motion.div>
          )}

          <div className="flex items-center gap-3">
            <button onClick={() => setShowHint(!showHint)} className="btn-secondary py-2 px-4 text-xs">
              💡 {showHint ? 'Hide' : 'Show'} Hint
            </button>
            <button onClick={() => setShowAnswer(!showAnswer)} className="btn-secondary py-2 px-4 text-xs">
              <FiEye size={14} /> {showAnswer ? 'Hide' : 'Show'} Answer
            </button>
            <div className="flex-1" />
            {current > 0 && (
              <button onClick={() => setCurrent(c => c - 1)} className="btn-secondary py-2 px-4 text-xs">
                <FiChevronLeft size={14} /> Prev
              </button>
            )}
            <button onClick={handleNext} className="btn-primary py-2 px-5 text-sm">
              {current === questions.length - 1 ? <><FiCheck size={14} /> Finish</> : <>Next <FiChevronRight size={14} /></>}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function PracticePage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <DashboardLayout>
      {selectedCategory ? (
        <InterviewSession category={selectedCategory} onExit={() => setSelectedCategory(null)} />
      ) : (
        <div className="max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Mock Interview Practice</h1>
            <p className="text-slate-400">Choose a category to start your practice session</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {interviewCategories.map((cat, i) => (
              <motion.div key={cat.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}>
                <CategoryCard cat={cat} onSelect={setSelectedCategory} />
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="mt-8 glass-card p-6 flex flex-col md:flex-row items-center gap-5"
            style={{ background: 'linear-gradient(135deg, rgba(88,101,242,0.1), rgba(0,212,170,0.06))', borderColor: 'rgba(88,101,242,0.2)' }}>
            <div className="text-4xl">🎯</div>
            <div className="flex-1">
              <h3 className="font-bold text-white mb-1">Full Stack Interview Simulator</h3>
              <p className="text-slate-400 text-sm">Combines React + Java + SQL + HR rounds. Simulates a real 90-minute full-stack interview.</p>
            </div>
            <button onClick={() => setSelectedCategory(interviewCategories[4])} className="btn-primary shrink-0">
              <FiPlay size={16} /> Start Full Stack Round
            </button>
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  );
}
