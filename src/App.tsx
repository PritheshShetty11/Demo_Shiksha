/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Brain, MessageCircle, ChevronRight, ArrowLeft, RefreshCcw, Sparkles, Languages, Users, Info, Mic, MicOff, Search, Calculator, Leaf, Atom, CloudRain, Wand2, CheckCircle2, LogIn, LogOut, Send, MessageSquare, History, Scroll } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Lesson, SAMPLE_LESSONS, AssessmentResult, MisunderstandingType, Language, SUPPORTED_LANGUAGES, SUBJECT_CATEGORIES } from './types.ts';
import { analyzeComprehension, generateVisualExplanation, translateText, generateDynamicLesson } from './services/geminiService.ts';
import { PREDEFINED_LESSONS } from './i18n/lessons.ts';
import { auth, db, signInWithGoogle } from './firebase.ts';
import { onAuthStateChanged, User as FirebaseUser, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot, collection, query, orderBy, limit, addDoc, serverTimestamp, getDocs, where } from 'firebase/firestore';

// UI Dictionary Type
interface UIDictionary {
  welcome: string;
  missionDesc: string;
  startLearning: string;
  backToLibrary: string;
  comprehensionCheck: string;
  checkUnderstanding: string;
  analyzing: string;
  retry: string;
  nextLesson: string;
  discussPeer: string;
  generatingVisual: string;
  placeholderVisual: string;
  missionTitle: string;
  visualIllustrationGuide: string;
  perfect: string;
  theResult: string;
  offlineReady: string;
  syncConnected: string;
  multiLingual: string;
  peerLearning: string;
  exploreSubjects: string;
  selectSubject: string;
  generateLesson: string;
  voiceListen: string;
  voiceStop: string;
  math: string;
  biology: string;
  physics: string;
  history: string;
  env: string;
  beginner: string;
  intermediate: string;
  advanced: string;
  filterByDifficulty: string;
  allLevels: string;
  topicChoice: string;
  readTopic: string;
  takeQuiz: string;
  solvePuzzle: string;
  backToChoice: string;
  puzzleHint: string;
  submit: string;
}

const DEFAULT_UI: UIDictionary = {
  welcome: "Welcome back, Learner.",
  missionDesc: "We focus on \"Comprehension vs Rote Learning\". Our AI detects if you've misunderstood a core principle or simply forgot a word, giving you tailored visual stories to fix the gap.",
  startLearning: "Start Learning",
  backToLibrary: "Back to Library",
  comprehensionCheck: "Comprehension Check",
  checkUnderstanding: "Check Understanding",
  analyzing: "Analyzing...",
  retry: "Re-try Explanation",
  nextLesson: "Next Lesson",
  discussPeer: "Discuss with a Friend",
  generatingVisual: "Generating Visual Story...",
  placeholderVisual: "A visual storytelling link will appear if a concept needs more clarity.",
  missionTitle: "BridgeLearn's Mission",
  visualIllustrationGuide: "Visual Illustration Guide",
  perfect: "Perfect! You've grasped the core concept fully.",
  theResult: "The Result",
  offlineReady: "Offline Ready",
  syncConnected: "Syncs when connected.",
  multiLingual: "Multi-lingual",
  peerLearning: "Peer Learning",
  exploreSubjects: "Explore More Subjects",
  selectSubject: "Select a Subject to Explore Topics",
  generateLesson: "Generate Custom Lesson",
  voiceListen: "Click to speak...",
  voiceStop: "Listening... (Click to stop)",
  math: "Mathematics",
  biology: "Biology",
  physics: "Physics",
  history: "History",
  env: "Environment",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  filterByDifficulty: "Filter by Difficulty",
  allLevels: "All Levels",
  topicChoice: "Choose Your Path",
  readTopic: "Read & Explore",
  takeQuiz: "Challenge Quiz",
  solvePuzzle: "Word Puzzle",
  backToChoice: "Back to Choice",
  puzzleHint: "Hint",
  submit: "Submit"
};

// Components
const Navbar = ({ onHome, language, onLanguageChange, isTranslating, ui, user, onLogin, onLogout }: { 
  onHome: () => void, 
  language: Language, 
  onLanguageChange: (l: Language) => void,
  isTranslating: boolean,
  ui: UIDictionary,
  user: FirebaseUser | null,
  onLogin: () => void,
  onLogout: () => void
}) => (
  <nav className="flex items-center justify-between p-4 md:p-6 max-w-7xl mx-auto w-full gap-2">
    <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={onHome} id="logo">
      <div className="bg-brand-olive p-1.5 md:p-2 rounded-xl text-white">
        <Brain size={20} className="md:w-6 md:h-6" />
      </div>
      <h1 className="text-xl md:text-2xl font-bold tracking-tight">BridgeLearn</h1>
    </div>
    
    <div className="flex items-center gap-2 md:gap-4 shrink-0">
      {isTranslating && (
        <div className="hidden sm:flex items-center gap-2 text-[10px] md:text-xs font-bold text-brand-clay animate-pulse whitespace-nowrap">
          <RefreshCcw size={12} className="animate-spin" /> ...
        </div>
      )}
      
      <div className="flex items-center gap-1 md:gap-2 bg-white border border-stone-200 px-2 py-1.5 md:px-4 md:py-2 rounded-full shadow-sm">
        <Languages size={14} className="text-brand-olive" />
        <select 
          value={language}
          onChange={(e) => onLanguageChange(e.target.value as Language)}
          disabled={isTranslating}
          className="bg-transparent text-[11px] md:text-sm font-bold focus:outline-none cursor-pointer appearance-none pr-1 disabled:opacity-50"
          id="language-selector"
        >
          {SUPPORTED_LANGUAGES.map(lang => (
            <option key={lang.value} value={lang.value}>{lang.label}</option>
          ))}
        </select>
      </div>

      {user ? (
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <img src={user.photoURL || ''} alt={user.displayName || ''} className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-stone-200" />
          <button onClick={onLogout} className="p-1 md:p-2 text-stone-400 hover:text-brand-clay transition-colors">
            <LogOut size={18} className="md:w-5 md:h-5" />
          </button>
        </div>
      ) : (
        <button 
          onClick={onLogin}
          className="flex items-center gap-1 bg-black text-white px-2.5 py-1.5 md:px-4 md:py-2 rounded-full text-[11px] md:text-sm font-bold hover:bg-black/90 transition-all shadow-sm shrink-0 whitespace-nowrap"
        >
          <LogIn size={14} /> <span>Login</span>
        </button>
      )}
    </div>
  </nav>
);

// Components
const PuzzleView = ({ lesson, onBack, onComplete, ui }: { lesson: Lesson, onBack: () => void, onComplete: () => void, ui: UIDictionary }) => {
  const [guess, setGuess] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (isCorrect) {
      onComplete();
    }
  }, [isCorrect]);

  const puzzleData = lesson.puzzle || {
    type: "scramble",
    question: "Unscramble this core concept:",
    answer: lesson.title.split(" ").slice(-1)[0].toUpperCase(),
    hint: "It is in the title of this topic!"
  };

  const scrambled = puzzleData.answer
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");

  const handleCheck = () => {
    if (guess.toUpperCase() === puzzleData.answer.toUpperCase()) {
      setIsCorrect(true);
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-12 bg-white p-12 rounded-[3.5rem] border border-stone-200 shadow-sm text-center"
    >
      <button onClick={onBack} className="flex items-center gap-2 text-stone-500 font-medium hover:text-brand-olive mb-12 transition-colors mx-auto">
        <ArrowLeft size={18} /> {ui.backToChoice}
      </button>

      <div className="bg-brand-navy p-4 rounded-full w-20 h-20 flex items-center justify-center text-white mx-auto mb-8">
        <Sparkles size={40} />
      </div>

      <h2 className="text-3xl font-bold mb-4">{ui.solvePuzzle}</h2>
      <p className="text-xl text-stone-500 mb-8 font-serif italic">{puzzleData.question}</p>

      <div className="text-5xl font-mono tracking-widest text-brand-olive bg-stone-100 py-10 rounded-3xl mb-10 border-2 border-dashed border-stone-200">
        {scrambled}
      </div>

      {!isCorrect ? (
        <div className="max-w-md mx-auto space-y-6">
          <input 
            type="text" 
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
            placeholder="Type your answer..."
            className="w-full text-center text-2xl font-bold p-6 bg-stone-50 border-2 border-stone-200 rounded-2xl focus:border-brand-olive focus:outline-none transition-all uppercase"
          />
          <div className="flex gap-4">
            <button 
              onClick={() => setShowHint(!showHint)}
              className="flex-1 py-4 border-2 border-stone-200 text-stone-500 font-bold rounded-2xl hover:bg-stone-50 transition-all"
            >
              {ui.puzzleHint}
            </button>
            <button 
              onClick={handleCheck}
              className="flex-[2] btn-primary py-6 text-xl rounded-2xl"
            >
              {ui.submit}
            </button>
          </div>
          {showHint && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-brand-clay font-medium italic">
              {puzzleData.hint}
            </motion.p>
          )}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 p-10 rounded-3xl border border-green-200"
        >
          <div className="bg-green-500 text-white p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={24} />
          </div>
          <h4 className="text-2xl font-bold text-green-800 mb-2">Excellent!</h4>
          <p className="text-green-700 mb-8">You correctly solved for: <strong>{puzzleData.answer}</strong></p>
          <button onClick={onBack} className="bg-green-600 text-white font-bold px-10 py-4 rounded-xl hover:bg-green-700 transition-all">
            Proceed
          </button>
        </motion.div>
      )}
    </motion.section>
  );
};

const SubjectIcon = ({ id, size = 20 }: { id: string, size?: number }) => {
  switch (id) {
    case 'math': return <Calculator size={size} />;
    case 'biology': return <Leaf size={size} />;
    case 'physics': return <Atom size={size} />;
    case 'history': return <Scroll size={size} />;
    case 'env': return <CloudRain size={size} />;
    default: return <BookOpen size={size} />;
  }
};

const LessonCard = ({ lesson, onSelect, btnLabel, ui, isCompleted }: { lesson: Lesson, onSelect: (l: Lesson) => void, btnLabel: string, ui: UIDictionary, isCompleted?: boolean }) => (
  <motion.div 
    layoutId={`lesson-${lesson.id}`}
    className={`lesson-card cursor-pointer group ${isCompleted ? 'border-green-200 bg-green-50/30' : ''}`}
    onClick={() => onSelect(lesson)}
    id={`lesson-card-${lesson.id}`}
  >
    <div className="flex justify-between items-start mb-4">
      <div className="flex items-center gap-2">
        <div className={`p-1.5 rounded text-brand-olive ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-stone-100'}`}>
          {isCompleted ? <CheckCircle2 size={14} /> : <SubjectIcon id={lesson.subjectId?.toLowerCase()} size={14} />}
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-brand-olive opacity-80">{lesson.subject}</span>
      </div>
      <div className="flex items-center gap-2">
        {isCompleted && <span className="text-[10px] font-bold text-green-600 uppercase bg-green-100 px-2 py-0.5 rounded">Completed</span>}
        <span className="text-xs font-medium px-2 py-1 bg-stone-100 rounded-lg">
          {lesson.difficulty === 'Beginner' ? ui.beginner : 
           lesson.difficulty === 'Intermediate' ? ui.intermediate : 
           ui.advanced}
        </span>
      </div>
    </div>
    <h3 className="text-2xl font-semibold mb-2 group-hover:text-brand-olive transition-colors">{lesson.title}</h3>
    <p className="text-stone-500 mb-6 line-clamp-2">{lesson.description}</p>
    <div className="flex items-center text-brand-olive font-semibold gap-1 group-hover:gap-2 transition-all">
      {btnLabel} <ChevronRight size={18} />
    </div>
  </motion.div>
);

const CommentList = ({ lessonId }: { lessonId: string }) => {
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'lessons', lessonId, 'comments'),
      orderBy('createdAt', 'desc'),
      limit(20)
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setComments(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [lessonId]);

  if (loading) return <div className="text-center py-4 text-stone-400">Loading comments...</div>;
  if (comments.length === 0) return <div className="text-center py-10 text-stone-400 font-serif italic">No tips here yet. Be the first to help your peers!</div>;

  return (
    <div className="space-y-6">
      {comments.map(c => (
        <div key={c.id} className="flex gap-4">
          <img src={c.photoURL} alt={c.displayName} className="w-10 h-10 rounded-full border border-stone-100" />
          <div className="flex-1 bg-stone-50 p-4 rounded-2xl rounded-tl-none border border-stone-100">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-sm">{c.displayName}</span>
              <span className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">
                {c.createdAt?.toDate ? c.createdAt.toDate().toLocaleDateString() : 'Just now'}
              </span>
            </div>
            <p className="text-stone-700 text-sm leading-relaxed">{c.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

const CommentInput = ({ lessonId, user }: { lessonId: string, user: FirebaseUser }) => {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async () => {
    if (!text.trim() || busy) return;
    setBusy(true);
    try {
      await addDoc(collection(db, 'lessons', lessonId, 'comments'), {
        lessonId,
        uid: user.uid,
        displayName: user.displayName,
        photoURL: user.photoURL,
        text: text.trim(),
        createdAt: serverTimestamp()
      });
      setText("");
    } catch (e) {
      console.error(e);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex gap-4 mt-8 pt-8 border-t border-stone-100">
      <img src={user.photoURL || ''} alt={user.displayName || ''} className="w-10 h-10 rounded-full" />
      <div className="flex-1 group relative">
        <textarea 
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share a tip or ask a question..."
          className="w-full bg-stone-50 border border-stone-200 rounded-2xl p-4 pr-12 focus:ring-2 focus:ring-brand-olive/20 focus:border-brand-olive focus:outline-none transition-all resize-none text-sm"
          rows={2}
        />
        <button 
          onClick={handleSubmit}
          disabled={!text.trim() || busy}
          className="absolute right-3 bottom-3 p-2 bg-brand-olive text-white rounded-xl hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 transition-all shadow-sm"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [contentMode, setContentMode] = useState<'choice' | 'read' | 'quiz' | 'puzzle'>('choice');
  const [language, setLanguage] = useState<Language>("English");
  const [isTranslating, setIsTranslating] = useState(false);
  const [uiStrings, setUiStrings] = useState<UIDictionary>(DEFAULT_UI);
  const [lessons, setLessons] = useState<Lesson[]>(SAMPLE_LESSONS);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  const [response, setResponse] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [visualUrl, setVisualUrl] = useState<string | null>(null);
  const [isGeneratingImg, setIsGeneratingImg] = useState(false);
  const [isGeneratingLesson, setIsGeneratingLesson] = useState(false);
  
  const [isListening, setIsListening] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  // Auth Effect
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) {
        // Sync progress when logging in
        syncProgressWithCloud(u);
      }
    });
    return () => unsubscribe();
  }, []);

  const syncProgressWithCloud = async (u: FirebaseUser) => {
    const userRef = doc(db, 'users', u.uid);
    const userSnap = await getDoc(userRef);
    
    let localProgress = [];
    const saved = localStorage.getItem('bridgelearn_progress');
    if (saved) {
      try {
        localProgress = JSON.parse(saved);
      } catch (e) {}
    }

    if (userSnap.exists()) {
      const cloudProgress = userSnap.data().completedLessons || [];
      // Merge unique ones
      const merged = Array.from(new Set([...localProgress, ...cloudProgress]));
      setCompletedLessons(merged);
      
      // Update cloud if local had more
      if (localProgress.length > cloudProgress.length) {
        await setDoc(userRef, {
          completedLessons: merged,
          completedCount: merged.length,
          lastActive: serverTimestamp()
        }, { merge: true });
      }
    } else {
      // First time user
      await setDoc(userRef, {
        uid: u.uid,
        displayName: u.displayName,
        photoURL: u.photoURL,
        completedLessons: localProgress,
        completedCount: localProgress.length,
        lastActive: serverTimestamp()
      });
      setCompletedLessons(localProgress);
    }
  };

  // Leaderboard Effect
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'users'), orderBy('completedCount', 'desc'), limit(5));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(d => d.data());
      setLeaderboard(data);
    });
    return () => unsubscribe();
  }, [user]);

  // Load progress
  useEffect(() => {
    if (user) return; // Managed by cloud sync if logged in
    const saved = localStorage.getItem('bridgelearn_progress');
    if (saved) {
      try {
        setCompletedLessons(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load progress", e);
      }
    }
  }, [user]);

  // Save progress
  useEffect(() => {
    localStorage.setItem('bridgelearn_progress', JSON.stringify(completedLessons));
    
    // Also save to cloud if logged in
    if (user) {
      const userRef = doc(db, 'users', user.uid);
      setDoc(userRef, {
        completedLessons: completedLessons,
        completedCount: completedLessons.length,
        lastActive: serverTimestamp()
      }, { merge: true });
    }
  }, [completedLessons, user]);

  const markLessonComplete = (lessonId: string) => {
    setCompletedLessons(prev => {
      if (prev.includes(lessonId)) return prev;
      return [...prev, lessonId];
    });
  };

  // Web Speech API check
  const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  if (recognition) {
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setResponse(prev => prev + (prev ? " " : "") + transcript);
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);
  }

  const toggleVoiceInput = () => {
    if (!recognition) return alert("Speech recognition not supported in this browser.");
    if (isListening) {
      recognition.stop();
    } else {
      setIsListening(true);
      recognition.start();
    }
  };

  const handleCustomLesson = async (subject: string) => {
    setIsGeneratingLesson(true);
    try {
      const lesson = await generateDynamicLesson(subject, language);
      handleSelectLesson(lesson);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingLesson(false);
    }
  };

  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);

  const filteredLessons = lessons.filter(l => {
    const matchesSubject = !selectedSubjectId || l.subjectId.toLowerCase() === selectedSubjectId.toLowerCase();
    const matchesDifficulty = !selectedDifficulty || l.difficulty === selectedDifficulty;
    return matchesSubject && matchesDifficulty;
  });

  // Handle translation when language changes
  useEffect(() => {
    // Clear state on language change
    setResult(null);
    setVisualUrl(null);
    setResponse('');
    setSelectedSubjectId(null);
    setSelectedDifficulty(null);

    async function performTranslation() {
      // 1. Set predefined lessons immediately
      const localizedLessons = PREDEFINED_LESSONS[language] || PREDEFINED_LESSONS.English;
      setLessons(localizedLessons);

      if (language === "English") {
        setUiStrings(DEFAULT_UI);
        return;
      }

      setIsTranslating(true);
      try {
        // 2. Translate UI
        const uiPrompt = JSON.stringify(DEFAULT_UI);
        const translatedUiJson = await translateText(
          `Translate this JSON dictionary of UI strings into ${language}. Keep the same keys. \n ${uiPrompt}`,
          language
        );
        
        try {
          // Clean the JSON response just in case
          const cleaned = translatedUiJson.replace(/```json|```/g, '');
          setUiStrings(JSON.parse(cleaned));
        } catch (e) {
          console.error("UI Translation Parse Error", e);
        }
      } catch (error) {
        console.error("Overall Translation Error", error);
      } finally {
        setIsTranslating(false);
      }
    }

    performTranslation();
  }, [language]);

  const handleSelectLesson = async (l: Lesson) => {
    // Since we now have PREDEFINED_LESSONS for all supported languages,
    // we can find the localized version of the lesson immediately if it's a sample lesson.
    const localized = PREDEFINED_LESSONS[language]?.find(p => p.id === l.id) || l;
    
    setCurrentLesson(localized);
    setActiveLesson(localized);
    setContentMode('choice');
  };

  const handleAnalyzeWithSelection = async (selection: string) => {
    if (!activeLesson) return;
    
    setIsAnalyzing(true);
    try {
      const analysis = await analyzeComprehension(
        activeLesson.quiz.question,
        activeLesson.quiz.correctAnswer,
        selection,
        activeLesson.content,
        language
      );
      setResult(analysis);
      
      if (analysis.detectedGap === MisunderstandingType.NONE) {
        markLessonComplete(activeLesson.id);
      } else {
        setIsGeneratingImg(true);
        const url = await generateVisualExplanation(analysis.visualPrompt);
        setVisualUrl(url);
        setIsGeneratingImg(false);
      }
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAnalyze = async () => {
    handleAnalyzeWithSelection(response);
  };

  const resetState = () => {
    setCurrentLesson(null);
    setActiveLesson(null);
    setResponse('');
    setResult(null);
    setVisualUrl(null);
    setContentMode('choice');
  };

  return (
    <div className="min-h-screen bg-brand-cream pb-20">
      <Navbar 
      onHome={resetState} 
      language={language} 
      onLanguageChange={setLanguage} 
      isTranslating={isTranslating} 
      ui={uiStrings} 
      user={user}
      onLogin={signInWithGoogle}
      onLogout={() => signOut(auth)}
    />
      
      <main className="max-w-4xl mx-auto px-6">
        <AnimatePresence mode="wait">
          {currentLesson && contentMode === 'choice' ? (
            <motion.section
              key="choice"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="mt-12 text-center"
            >
              <button 
                onClick={resetState}
                className="flex items-center gap-2 text-stone-500 font-medium hover:text-brand-olive mb-12 transition-colors mx-auto"
              >
                <ArrowLeft size={18} /> {uiStrings.backToLibrary}
              </button>

              <h2 className="text-4xl font-bold mb-4">{currentLesson.title}</h2>
              <p className="text-xl text-stone-600 mb-12 font-serif max-w-xl mx-auto">
                {uiStrings.topicChoice}
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                <button
                  onClick={() => setContentMode('read')}
                  className="flex flex-col items-center gap-6 p-10 bg-white rounded-[2rem] border border-stone-200 hover:border-brand-olive hover:shadow-xl transition-all group"
                >
                  <div className="p-5 bg-brand-olive/10 text-brand-olive rounded-2xl group-hover:scale-110 transition-transform">
                    <BookOpen size={36} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{uiStrings.readTopic}</h3>
                    <p className="text-sm text-stone-500 font-serif italic">The full explanation</p>
                  </div>
                </button>

                <button
                  onClick={() => setContentMode('quiz')}
                  className="flex flex-col items-center gap-6 p-10 bg-white rounded-[2rem] border border-stone-200 hover:border-brand-olive hover:shadow-xl transition-all group"
                >
                  <div className="p-5 bg-brand-clay/10 text-brand-clay rounded-2xl group-hover:scale-110 transition-transform">
                    <CheckCircle2 size={36} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{uiStrings.takeQuiz}</h3>
                    <p className="text-sm text-stone-500 font-serif italic">Test your knowledge</p>
                  </div>
                </button>

                <button
                  onClick={() => setContentMode('puzzle')}
                  className="flex flex-col items-center gap-6 p-10 bg-white rounded-[2rem] border border-stone-200 hover:border-brand-olive hover:shadow-xl transition-all group"
                >
                  <div className="p-5 bg-brand-navy/10 text-brand-navy rounded-2xl group-hover:scale-110 transition-transform">
                    <Sparkles size={36} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{uiStrings.solvePuzzle}</h3>
                    <p className="text-sm text-stone-500 font-serif italic">Fun with concepts</p>
                  </div>
                </button>
              </div>
            </motion.section>
          ) : !currentLesson ? (
            <motion.section 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-12"
              id="home-section"
            >
              <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h2 className="text-5xl font-bold mb-4">{uiStrings.welcome}</h2>
                  <p className="text-xl text-stone-600 max-w-2xl font-serif">
                    {uiStrings.missionDesc}
                  </p>
                </div>
                {completedLessons.length > 0 && (
                  <div className="bg-white px-6 py-4 rounded-3xl border border-stone-200 shadow-sm flex items-center gap-4">
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90">
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="text-stone-100"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          strokeDasharray={2 * Math.PI * 20}
                          strokeDashoffset={2 * Math.PI * 20 * (1 - Math.min(completedLessons.length / lessons.length, 1))}
                          strokeLinecap="round"
                          className="text-brand-olive transition-all duration-1000"
                        />
                      </svg>
                      <span className="absolute text-[10px] font-bold text-brand-olive">
                        {Math.round((completedLessons.length / lessons.length) * 100)}%
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-stone-400">Total Progress</p>
                      <p className="text-lg font-bold text-brand-navy">{completedLessons.length} / {lessons.length} Lessons</p>
                    </div>
                  </div>
                )}
              </div>

              {leaderboard.length > 0 && (
                <div className="mb-16 bg-brand-navy text-white p-8 rounded-[2.5rem] shadow-xl overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-olive opacity-10 blur-3xl rounded-full -mr-20 -mt-20"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="bg-brand-olive p-2 rounded-lg"><Users size={20} /></div>
                      <h4 className="text-xl font-bold">Community Leaderboard</h4>
                    </div>
                    <div className="grid md:grid-cols-5 gap-6">
                      {leaderboard.map((peer, idx) => (
                        <div key={peer.uid} className="flex flex-col items-center gap-3 text-center group cursor-help">
                          <div className="relative">
                            <img src={peer.photoURL} alt={peer.displayName} className="w-14 h-14 rounded-full border-2 border-brand-olive group-hover:scale-110 transition-transform" />
                            <div className="absolute -bottom-1 -right-1 bg-brand-olive text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                              {idx + 1}
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-bold truncate w-24">{peer.displayName.split(' ')[0]}</p>
                            <p className="text-[10px] opacity-60 font-bold uppercase tracking-widest">{peer.completedCount} Lessons</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mb-16">
                <h4 className="text-xs font-bold uppercase tracking-widest text-brand-olive mb-6">{uiStrings.exploreSubjects}</h4>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                   {SUBJECT_CATEGORIES.map(cat => (
                     <button
                       key={cat.id}
                       onClick={() => setSelectedSubjectId(cat.id)}
                       className={`flex flex-col items-center gap-3 p-6 rounded-3xl border transition-all group ${selectedSubjectId === cat.id ? 'border-brand-olive bg-brand-olive/5 shadow-inner' : 'bg-white border-stone-200 hover:border-brand-olive hover:shadow-lg'}`}
                     >
                        <div className={`p-4 rounded-2xl ${cat.color} text-white group-hover:scale-110 transition-transform`}>
                          <SubjectIcon id={cat.id} size={28} />
                        </div>
                        <span className="font-bold text-sm">{(uiStrings as any)[cat.id] || cat.name}</span>
                     </button>
                   ))}
                </div>
              </div>
              
              {selectedSubjectId ? (
                <div className="space-y-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <h3 className="text-3xl font-bold">{(uiStrings as any)[selectedSubjectId] || selectedSubjectId} Topics</h3>
                    
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-widest text-stone-400">
                        {uiStrings.filterByDifficulty}
                      </span>
                      <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200">
                        {['all', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
                          <button
                            key={level}
                            onClick={() => setSelectedDifficulty(level === 'all' ? null : level)}
                            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                              (level === 'all' && !selectedDifficulty) || selectedDifficulty === level
                                ? 'bg-white text-brand-olive shadow-sm'
                                : 'text-stone-500 hover:text-stone-700'
                            }`}
                          >
                            {level === 'all' ? uiStrings.allLevels : 
                             level === 'Beginner' ? uiStrings.beginner : 
                             level === 'Intermediate' ? uiStrings.intermediate : 
                             uiStrings.advanced}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={() => handleCustomLesson((uiStrings as any)[selectedSubjectId] || selectedSubjectId)}
                      disabled={isGeneratingLesson}
                      className="flex items-center gap-2 text-brand-olive font-bold hover:gap-3 transition-all"
                    >
                      <Wand2 size={18} /> {uiStrings.generateLesson}
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {filteredLessons.map(lesson => (
                      <LessonCard 
                        key={lesson.id} 
                        lesson={lesson} 
                        onSelect={handleSelectLesson} 
                        btnLabel={uiStrings.startLearning} 
                        ui={uiStrings}
                        isCompleted={completedLessons.includes(lesson.id)}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-20 bg-stone-100/50 rounded-3xl border-2 border-dashed border-stone-200">
                  <BookOpen size={48} className="mx-auto mb-4 text-stone-300" />
                  <p className="text-stone-400 font-medium">{uiStrings.selectSubject}</p>
                </div>
              )}
              
              {isGeneratingLesson && (
                <div className="fixed inset-0 bg-brand-cream/80 backdrop-blur-sm flex items-center justify-center z-50">
                  <div className="text-center">
                    <Wand2 className="animate-bounce mx-auto text-brand-olive mb-4" size={48} />
                    <p className="text-2xl font-bold">Creating your custom lesson...</p>
                    <p className="text-stone-500 font-serif italic">Gemini is researching the best explanation for you.</p>
                  </div>
                </div>
              )}
              
              <div className="mt-20 p-8 rounded-3xl bg-brand-olive/5 border border-brand-olive/10 flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <h4 className="text-2xl font-bold mb-2">{uiStrings.missionTitle}</h4>
                  <p className="text-stone-600">
                    {uiStrings.missionDesc}
                  </p>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-stone-100 flex items-center gap-4">
                  <div className="bg-amber-100 p-2 rounded-lg text-amber-700"><Info size={20} /></div>
                  <div className="text-sm">
                    <p className="font-bold">{uiStrings.offlineReady}</p>
                    <p className="opacity-60">{uiStrings.syncConnected}</p>
                  </div>
                </div>
              </div>
            </motion.section>
          ) : contentMode === 'puzzle' && currentLesson ? (
            <PuzzleView 
              lesson={currentLesson} 
              onBack={() => setContentMode('choice')}
              onComplete={() => markLessonComplete(currentLesson.id)}
              ui={uiStrings}
            />
          ) : currentLesson && (contentMode === 'read' || contentMode === 'quiz') && !result ? (
            <motion.section 
              key="lesson-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="mt-12"
              id="lesson-section"
            >
              <button 
                onClick={() => setContentMode('choice')}
                className="flex items-center gap-2 text-stone-500 hover:text-brand-olive mb-8 font-medium transition-colors"
              >
                <ArrowLeft size={18} /> {uiStrings.backToChoice}
              </button>
              
              {isTranslating || !activeLesson ? (
                <div className="flex flex-col items-center justify-center p-20 text-stone-400 space-y-4">
                  <RefreshCcw className="animate-spin" size={40} />
                  <p className="font-medium animate-pulse">Building lesson in {language}...</p>
                </div>
              ) : (
                <>
                  {contentMode === 'read' && (
                    <div className="mb-12">
                      <span className="text-xs font-bold uppercase tracking-widest text-brand-olive mb-2 block">{activeLesson.subject}</span>
                      <h2 className="text-5xl font-bold mb-6">{activeLesson.title}</h2>
                      <div className="markdown-body font-serif text-stone-700 bg-white p-8 rounded-3xl border border-stone-200 shadow-sm leading-relaxed mb-6">
                        <ReactMarkdown>{activeLesson.content}</ReactMarkdown>
                      </div>
                      <div className="flex justify-center mb-12">
                        <button 
                          onClick={() => {
                            markLessonComplete(activeLesson.id);
                            setContentMode('choice');
                          }}
                          className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all ${completedLessons.includes(activeLesson.id) ? 'bg-green-100 text-green-700 border-2 border-green-200 cursor-default' : 'bg-brand-olive text-white shadow-lg hover:scale-105'}`}
                        >
                          {completedLessons.includes(activeLesson.id) ? (
                            <><CheckCircle2 size={20} /> Finished Reading</>
                          ) : (
                            <><Sparkles size={20} /> Mark as Read & Complete</>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <div className="bg-stone-900 text-white rounded-3xl p-10 relative overflow-hidden" id="quiz-section">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-olive opacity-20 blur-3xl rounded-full -mr-32 -mt-32"></div>
                    
                    <h4 className="text-brand-olive font-bold uppercase tracking-widest text-xs mb-4">{uiStrings.comprehensionCheck}</h4>
                    <p className="text-2xl font-medium mb-8 leading-snug">
                      {activeLesson.quiz.question}
                    </p>
                    
                    <div className="grid gap-4">
                      {activeLesson.quiz.options?.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setResponse(option);
                            handleAnalyzeWithSelection(option);
                          }}
                          disabled={isAnalyzing}
                          className={`w-full text-left p-6 rounded-2xl border-2 transition-all font-medium flex items-center justify-between group ${
                            response === option 
                              ? 'bg-brand-olive border-brand-olive text-white' 
                              : 'bg-stone-800 border-stone-700 text-stone-300 hover:border-brand-olive/50'
                          }`}
                        >
                          <span>{option}</span>
                          <ChevronRight className={`transition-transform ${response === option ? 'translate-x-1' : 'group-hover:translate-x-1 opacity-0 group-hover:opacity-100'}`} size={20} />
                        </button>
                      ))}
                    </div>

                    {isAnalyzing && (
                      <div className="mt-8 flex items-center justify-center gap-3 text-brand-olive font-bold animate-pulse">
                        <RefreshCcw className="animate-spin" size={20} /> {uiStrings.analyzing}
                      </div>
                    )}
                  </div>

                  {/* Peer Learning Discussion */}
                  <div className="mt-20">
                    <div className="flex items-center gap-3 mb-8">
                      <div className="bg-brand-olive/10 text-brand-olive p-2 rounded-lg">
                        <MessageSquare size={20} />
                      </div>
                      <h3 className="text-2xl font-bold">Peer Learning Hub</h3>
                    </div>
                    
                    <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm">
                      {!user ? (
                        <div className="text-center py-6">
                          <p className="text-stone-500 mb-4">Login to join the peer discussion!</p>
                          <button onClick={signInWithGoogle} className="btn-primary px-8 py-3 rounded-full text-sm">
                            Login with Google
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-8">
                           <CommentList lessonId={activeLesson.id} />
                           <CommentInput lessonId={activeLesson.id} user={user} />
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </motion.section>
          ) : result ? (
            <motion.section 
              key="assessment"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="mt-12"
              id="result-section"
            >
              <div className="flex items-center justify-between mb-8">
                 <button 
                  onClick={() => setResult(null)}
                  className="flex items-center gap-2 text-stone-500 hover:text-brand-ink font-medium"
                >
                  <ArrowLeft size={18} /> {uiStrings.retry}
                </button>
                <div className={`px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest ${result.detectedGap === MisunderstandingType.NONE ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  {result.gapLabel}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-8">
                  <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
                    <h4 className="text-stone-400 font-bold text-xs uppercase tracking-widest mb-4">{uiStrings.theResult}</h4>
                    <p className="text-xl font-medium leading-relaxed mb-6">
                      {result.detectedGap === MisunderstandingType.NONE 
                        ? uiStrings.perfect 
                        : result.explanation}
                    </p>
                    
                    {result.detectedGap !== MisunderstandingType.NONE && result.steps && result.steps.length > 0 && (
                      <div className="space-y-4 pt-6 border-t border-stone-100">
                        {result.steps.map((step, idx) => (
                          <div key={idx} className="flex gap-4 items-start">
                             <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-olive/10 text-brand-olive flex items-center justify-center text-xs font-bold mt-0.5">
                               {idx + 1}
                             </div>
                             <p className="text-stone-600 text-sm leading-relaxed">{step}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {result.detectedGap !== MisunderstandingType.NONE && (
                     <div className="bg-brand-olive/10 p-8 rounded-3xl border border-brand-olive/20">
                      <div className="flex items-center gap-3 mb-4 text-brand-olive">
                        <Users size={24} />
                        <h4 className="font-bold text-xs uppercase tracking-widest">{uiStrings.discussPeer}</h4>
                      </div>
                      <p className="text-lg text-stone-700 italic">
                        "{result.peerPrompt}"
                      </p>
                    </div>
                  )}

                <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">
                  <button 
                    onClick={() => { setContentMode('choice'); setResult(null); setResponse(''); setVisualUrl(null); }}
                    className="px-10 py-4 bg-white border-2 border-stone-200 rounded-2xl font-bold hover:border-brand-olive text-stone-600 transition-all flex items-center justify-center gap-2"
                  >
                    <ArrowLeft size={18} /> {uiStrings.backToChoice}
                  </button>
                  <button 
                    onClick={resetState}
                    className="px-10 py-4 bg-brand-olive text-white rounded-2xl font-bold shadow-lg shadow-brand-olive/20 hover:scale-105 transition-all w-full sm:w-auto"
                  >
                    {uiStrings.nextLesson}
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                {isGeneratingImg ? (
                  <div className="bg-stone-100 aspect-square rounded-3xl border border-stone-200 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <RefreshCcw className="animate-spin mx-auto text-stone-300" size={40} />
                      <p className="text-stone-400 font-medium">{uiStrings.generatingVisual}</p>
                    </div>
                  </div>
                ) : visualUrl ? (
                  <div className="space-y-4">
                    <div className="bg-stone-100 aspect-square rounded-3xl overflow-hidden border border-stone-200">
                      <img 
                        src={visualUrl} 
                        alt="Visual Explanation" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm font-serif">
                      <div className="flex items-center gap-1 text-brand-olive font-bold uppercase tracking-widest text-[10px] mb-2 opacity-70">
                        <Sparkles size={12} /> {uiStrings.visualIllustrationGuide}
                      </div>
                      <p className="text-sm text-stone-600 leading-relaxed italic">
                        {result.visualPrompt}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-stone-100 aspect-square rounded-3xl border border-stone-200 flex items-center justify-center p-8 text-stone-400">
                    <div className="text-center">
                      <MessageCircle size={48} className="mx-auto mb-4 opacity-20" />
                      <p>{uiStrings.placeholderVisual}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>
      </main>

      <div className="fixed bottom-8 right-8">
        <button className="bg-white text-brand-ink w-14 h-14 rounded-full shadow-2xl border border-stone-200 flex items-center justify-center hover:scale-110 hover:bg-stone-50 transition-all">
          <MessageCircle size={24} />
        </button>
      </div>
    </div>
  );
}
