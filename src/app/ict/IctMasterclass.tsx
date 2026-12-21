"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  BookMarked,
  BookOpen,
  Clock,
  FileText,
  FlaskConical,
  Home,
  Layers,
  LogOut,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { ChapterId } from "./data/types";
import {
  CH1_CQS,
  CH1_GLOSSARY,
  CH1_MCQS,
  CH1_TECH_CARDS,
} from "./data/ch1Data";
import { CH2_CQS, CH2_GLOSSARY, CH2_MCQS } from "./data/ch2Data";
import { CH3_CQS, CH3_GLOSSARY, CH3_MCQS } from "./data/ch3Data";
import Chapter2Labs from "./components/Chapter2Labs";
import Chapter3Labs from "./components/Chapter3Labs";
import {
  CqSection,
  FlashcardDeck,
  GlossarySection,
  McqCtuSection,
} from "./components/PracticeEngine";
import {
  AuthScreen,
  getDefaultSeedAccounts,
  getTodayKey,
  LeaderboardView,
} from "./components/AuthLeaderboard";
import type { UserAccount } from "./components/AuthLeaderboard";
import { setSoundEnabled } from "./utils/soundFx";

type TabKey = "lesson" | "lab" | "cq" | "mcq" | "glossary";
type ViewMode =
  | ChapterId
  | "home"
  | "mistakes"
  | "flashcards"
  | "model-test"
  | "leaderboard";

export default function IctMasterclass() {
  const [accounts, setAccounts] = useState<UserAccount[]>([]);
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [activeChapter, setActiveChapter] = useState<ViewMode>("home");
  const [activeTab, setActiveTab] = useState<TabKey>("lesson");
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [modelTestBest, setModelTestBest] = useState<number>(0);

  // Load Hind Siliguri + Montserrat Google Fonts & local accounts
  useEffect(() => {
    if (!document.getElementById("ict-google-fonts")) {
      const link = document.createElement("link");
      link.id = "ict-google-fonts";
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Montserrat:wght@600;700;800&display=swap";
      document.head.appendChild(link);
    }

    try {
      const rawAcc = localStorage.getItem("ict_accounts_v1");
      const parsed: UserAccount[] = rawAcc
        ? JSON.parse(rawAcc)
        : getDefaultSeedAccounts();
      setAccounts(parsed);
      if (!rawAcc) {
        localStorage.setItem("ict_accounts_v1", JSON.stringify(parsed));
      }
      const savedUid = localStorage.getItem("ict_active_user_id_v1");
      if (savedUid && parsed.some((a) => a.id === savedUid)) {
        setActiveUserId(savedUid);
      }
      const mt = localStorage.getItem("ict_model_test_best_v1");
      if (mt) setModelTestBest(Number(mt) || 0);
    } catch {
      setAccounts(getDefaultSeedAccounts());
    }
  }, []);

  const persistAccounts = (next: UserAccount[]) => {
    setAccounts(next);
    try {
      localStorage.setItem("ict_accounts_v1", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const currentUser = accounts.find((a) => a.id === activeUserId) || null;

  const updateCurrentUser = (updater: (u: UserAccount) => UserAccount) => {
    if (!currentUser) return;
    const next = accounts.map((a) =>
      a.id === currentUser.id ? updater(a) : a
    );
    persistAccounts(next);
  };

  const handleRegister = (name: string, password: string) => {
    const newAcc: UserAccount = {
      id: `user-${Date.now()}`,
      name,
      password,
      todayDate: getTodayKey(),
      todayScore: 0,
      highestScore: 0,
      lowestScore: null,
      totalQuizzes: 0,
      totalPoints: 0,
      mistakes: [],
      solvedCqs: [],
      chapterBest: { "1": 0, "2": 0, "3": 0 },
    };
    const next = [...accounts, newAcc];
    persistAccounts(next);
    setActiveUserId(newAcc.id);
    try {
      localStorage.setItem("ict_active_user_id_v1", newAcc.id);
    } catch {
      // ignore
    }
  };

  const handleLogin = (acc: UserAccount) => {
    setActiveUserId(acc.id);
    try {
      localStorage.setItem("ict_active_user_id_v1", acc.id);
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    setActiveUserId(null);
    setActiveChapter("home");
    try {
      localStorage.removeItem("ict_active_user_id_v1");
    } catch {
      // ignore
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const handleSaveScore = (ch: ChapterId, score: number) => {
    const today = getTodayKey();
    updateCurrentUser((u) => {
      const prevToday = u.todayDate === today ? u.todayScore : 0;
      const newLowest =
        u.lowestScore === null ? score : Math.min(u.lowestScore, score);
      return {
        ...u,
        todayDate: today,
        todayScore: prevToday + score,
        highestScore: Math.max(u.highestScore, score),
        lowestScore: newLowest,
        totalQuizzes: u.totalQuizzes + 1,
        totalPoints: u.totalPoints + score,
        chapterBest: {
          ...u.chapterBest,
          [ch]: Math.max(u.chapterBest[ch] || 0, score),
        },
      };
    });
  };

  const handleToggleCq = (cqId: string) => {
    updateCurrentUser((u) => {
      const exists = u.solvedCqs.includes(cqId);
      return {
        ...u,
        solvedCqs: exists
          ? u.solvedCqs.filter((id) => id !== cqId)
          : [...u.solvedCqs, cqId],
      };
    });
  };

  const recordMistake = (id: string) => {
    updateCurrentUser((u) =>
      u.mistakes.includes(id) ? u : { ...u, mistakes: [...u.mistakes, id] }
    );
  };

  const clearMistake = (id: string) => {
    updateCurrentUser((u) =>
      u.mistakes.includes(id)
        ? { ...u, mistakes: u.mistakes.filter((x) => x !== id) }
        : u
    );
  };

  if (!currentUser) {
    return (
      <div style={{ fontFamily: "'Hind Siliguri', 'Montserrat', sans-serif" }}>
        <AuthScreen
          accounts={accounts}
          onLogin={handleLogin}
          onRegister={handleRegister}
        />
      </div>
    );
  }

  const chaptersMeta = [
    {
      id: "1" as ChapterId,
      title: "Chapter 1: বিশ্ব ও বাংলাদেশ প্রেক্ষিত",
      desc: "VR, AI, Robotics, Cryosurgery, Biometrics, Nano & Ethics",
      mcqs: CH1_MCQS,
      cqs: CH1_CQS,
      glossary: CH1_GLOSSARY,
    },
    {
      id: "2" as ChapterId,
      title: "Chapter 2: কমিউনিকেশন ও নেটওয়ার্কিং",
      desc: "Topology Lab, Transmission Mode, Optical Fiber, Bandwidth Math",
      mcqs: CH2_MCQS,
      cqs: CH2_CQS,
      glossary: CH2_GLOSSARY,
    },
    {
      id: "3" as ChapterId,
      title: "Chapter 3: সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস",
      desc: "Binary Bulbs, Random Math, 2's Complement, PCB Logic Gates",
      mcqs: CH3_MCQS,
      cqs: CH3_CQS,
      glossary: CH3_GLOSSARY,
    },
  ];

  const currentMeta = chaptersMeta.find((c) => c.id === activeChapter);
  const todayScore =
    currentUser.todayDate === getTodayKey() ? currentUser.todayScore : 0;

  return (
    <div
      style={{ fontFamily: "'Hind Siliguri', 'Montserrat', sans-serif" }}
      className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100"
    >
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setActiveChapter("home")}
            className="flex items-center gap-3 cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center font-bold text-sm shadow-xs">
              ICT
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-tight">
                ICT সহজ পাঠ — Learning Studio
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                স্বাগতম, <strong>{currentUser.name}</strong> • আজকের স্কোর:{" "}
                <span className="font-mono font-bold text-teal-700 dark:text-teal-400">
                  {todayScore}
                </span>
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            <button
              onClick={() => setActiveChapter("home")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                activeChapter === "home"
                  ? "bg-teal-700 text-white"
                  : "border border-slate-200 dark:border-slate-700"
              }`}
            >
              <Home className="w-3.5 h-3.5" /> ড্যাশবোর্ড
            </button>

            <button
              onClick={() => setActiveChapter("leaderboard")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                activeChapter === "leaderboard"
                  ? "bg-amber-600 text-white"
                  : "border border-slate-200 dark:border-slate-700"
              }`}
            >
              <Trophy className="w-3.5 h-3.5" /> লিডারবোর্ড
            </button>

            <button
              onClick={toggleSound}
              title={soundOn ? "সাউন্ড বন্ধ করো" : "সাউন্ড চালু করো"}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
              )}
            </button>

            <button
              onClick={handleLogout}
              title="লগআউট"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-rose-50 dark:hover:bg-rose-950/40"
            >
              <LogOut className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6">
        {/* HOME DASHBOARD */}
        {activeChapter === "home" && (
          <div className="space-y-6">
            {/* Editorial Welcome Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
              <div className="space-y-1.5">
                <span className="inline-block px-3 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 text-xs font-bold">
                  HSC ICT • Chapters 1, 2 &amp; 3
                </span>
                <h2 className="text-2xl font-bold tracking-tight">
                  আজকের প্রস্তুতি শুরু করো, {currentUser.name}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  সঠিক উত্তরে পয়েন্ট পাবে, ভুলগুলো ভুলের খাতায় জমা হবে, আর দিন শেষে WhatsApp/Messenger Story কার্ড ডাউনলোড করতে পারবে।
                </p>
              </div>
              <button
                onClick={() => setActiveChapter("leaderboard")}
                className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shrink-0 shadow-xs"
              >
                <Trophy className="w-4 h-4" />
                লিডারবোর্ড ও Story কার্ড
              </button>
            </div>

            {/* Half-Yearly Exam Toolkit */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button
                onClick={() => setActiveChapter("model-test")}
                className="p-4 rounded-2xl border border-teal-200 dark:border-teal-900 bg-white dark:bg-slate-900 text-left space-y-1.5 cursor-pointer hover:border-teal-500 transition shadow-xs"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400">
                  <Clock className="w-4 h-4" /> Half-Yearly Model Test
                </div>
                <div className="text-sm font-bold">
                  Ch 1 ও 3 পূর্ণাঙ্গ পরীক্ষা (২৪ MCQ)
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  সেরা স্কোর: {modelTestBest} /{" "}
                  {CH1_MCQS.length + CH3_MCQS.length}
                </div>
              </button>

              <button
                onClick={() => setActiveChapter("mistakes")}
                className="p-4 rounded-2xl border border-rose-200 dark:border-rose-900 bg-white dark:bg-slate-900 text-left space-y-1.5 cursor-pointer hover:border-rose-500 transition shadow-xs"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                  <AlertCircle className="w-4 h-4" /> ভুলের খাতা (Mistake Bank)
                </div>
                <div className="text-sm font-bold">
                  ভুল হওয়া প্রশ্ন আবার প্র্যাকটিস
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  বাকি ভুল: {currentUser.mistakes.length}টি
                </div>
              </button>

              <button
                onClick={() => setActiveChapter("flashcards")}
                className="p-4 rounded-2xl border border-amber-200 dark:border-amber-900 bg-white dark:bg-slate-900 text-left space-y-1.5 cursor-pointer hover:border-amber-500 transition shadow-xs"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                  <Layers className="w-4 h-4" /> ক ও খ Flashcards
                </div>
                <div className="text-sm font-bold">
                  ১ ও ২ মার্কের ছোট সংজ্ঞা রিভিশন
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  মোট {(CH1_CQS.length + CH2_CQS.length + CH3_CQS.length) * 2}টি
                  কার্ড
                </div>
              </button>
            </div>

            {/* Active Chapters 1, 2, 3 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {chaptersMeta.map((ch) => {
                const best = currentUser.chapterBest[ch.id] || 0;
                const solvedCount = ch.cqs.filter((c) =>
                  currentUser.solvedCqs.includes(c.id)
                ).length;
                return (
                  <div
                    key={ch.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xs"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-lg bg-teal-700 text-white text-xs font-bold">
                          Chapter {ch.id}
                        </span>
                        <span className="text-xs font-mono font-semibold text-emerald-600">
                          CTU: {best}/{ch.mcqs.length}
                        </span>
                      </div>
                      <h3 className="text-base font-bold">{ch.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {ch.desc}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs text-slate-500 flex justify-between">
                        <span>CQ প্র্যাকটিস:</span>
                        <span className="font-mono">
                          {solvedCount} / {ch.cqs.length}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => {
                            setActiveChapter(ch.id);
                            setActiveTab("lesson");
                          }}
                          className="px-3 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold cursor-pointer hover:bg-teal-600"
                        >
                          পড়া শুরু করো
                        </button>
                        <button
                          onClick={() => {
                            setActiveChapter(ch.id);
                            setActiveTab("mcq");
                          }}
                          className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          CTU পরীক্ষা
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* LEADERBOARD VIEW */}
        {activeChapter === "leaderboard" && (
          <LeaderboardView
            accounts={accounts}
            currentUser={currentUser}
            onBack={() => setActiveChapter("home")}
          />
        )}

        {/* CHAPTER VIEW */}
        {currentMeta && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <button
                  onClick={() => setActiveChapter("home")}
                  className="text-xs text-teal-700 dark:text-teal-400 font-semibold cursor-pointer mb-1"
                >
                  ← ড্যাশবোর্ডে ফিরে যাও
                </button>
                <h2 className="text-xl sm:text-2xl font-bold">
                  {currentMeta.title}
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ["lesson", "সহজ পাঠ", BookOpen],
                    ["lab", "ল্যাব ও গণিত", FlaskConical],
                    ["cq", "CQ (সৃজনশীল)", FileText],
                    ["mcq", "MCQ ও CTU", Clock],
                    ["glossary", "বাংলা Glossary", BookMarked],
                  ] as [TabKey, string, React.ElementType][]
                ).map(([key, label, Icon]) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer ${
                      activeTab === key
                        ? "bg-teal-700 text-white font-bold"
                        : "border border-slate-200 dark:border-slate-700 font-semibold"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {activeTab === "lesson" && (
              <div className="space-y-4">
                {currentMeta.id === "1" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
                    {CH1_TECH_CARDS.map((card) => (
                      <div
                        key={card.title}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2"
                      >
                        <div className="font-bold text-sm text-teal-700 dark:text-teal-400">
                          {card.title}
                        </div>
                        <div className="font-semibold">{card.bn}</div>
                        <p className="text-slate-600 dark:text-slate-400">
                          {card.simple}
                        </p>
                        <div className="pt-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                          ক্লু: {card.clue}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {currentMeta.id === "2" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                      <h3 className="font-bold text-teal-700">
                        ১) তারযুক্ত মাধ্যম (Guided Media)
                      </h3>
                      <p>
                        <strong>Twisted Pair:</strong> বাসা ও অফিসের LAN (Cat6)।
                      </p>
                      <p>
                        <strong>Optical Fiber:</strong> কাঁচের সুতায় আলোর গতিতে ডেটা।
                      </p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                      <h3 className="font-bold text-emerald-600">
                        ২) ওয়্যারলেস ও ডিভাইস
                      </h3>
                      <p>
                        <strong>Bluetooth (802.15):</strong> PAN |{" "}
                        <strong>Wi-Fi (802.11):</strong> LAN |{" "}
                        <strong>WiMAX (802.16):</strong> MAN।
                      </p>
                      <p>
                        <strong>Switch:</strong> LAN-এ PC যুক্ত করে।{" "}
                        <strong>Router:</strong> IP দেখে ইন্টারনেটের পথ দেখায়।
                      </p>
                    </div>
                  </div>
                )}

                {currentMeta.id === "3" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                      <h3 className="font-bold text-teal-700">
                        ১) সংখ্যা পদ্ধতি ও ২-এর পরিপূরক
                      </h3>
                      <p>
                        মানুষের ১০ আঙুল তাই Decimal, কম্পিউটারের ২ সুইচ তাই Binary।
                      </p>
                      <p>
                        কম্পিউটার বিয়োগ করতে দ্বিতীয় সংখ্যাকে উল্টে +1 করে (২-এর পরিপূরক) যোগ করে!
                      </p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                      <h3 className="font-bold text-emerald-600">
                        ২) লজিক গেট (দারোয়ান ও LEGO)
                      </h3>
                      <p>
                        <strong>AND:</strong> দুজনই 1 হলে 1।{" "}
                        <strong>OR:</strong> যেকোনো ১টি 1 হলে 1।
                      </p>
                      <p>
                        <strong>NAND ও NOR:</strong> LEGO ব্লকের মতো সর্বজনীন গেট।
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "lab" && (
              <div>
                {currentMeta.id === "1" && (
                  <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-center space-y-3">
                    <h3 className="text-base font-bold">
                      Chapter 1 হলো থিওরি ও বাস্তব প্রযুক্তির অধ্যায়
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
                      সহজ পাঠ দেখে নিয়ে সরাসরি <strong>MCQ ও CTU পরীক্ষা</strong>{" "}
                      অথবা <strong>CQ (সৃজনশীল)</strong> প্র্যাকটিস করো!
                    </p>
                    <button
                      onClick={() => setActiveTab("mcq")}
                      className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold cursor-pointer"
                    >
                      CTU পরীক্ষা শুরু করো →
                    </button>
                  </div>
                )}
                {currentMeta.id === "2" && <Chapter2Labs />}
                {currentMeta.id === "3" && <Chapter3Labs />}
              </div>
            )}

            {activeTab === "cq" && (
              <CqSection
                cqs={currentMeta.cqs}
                solvedCqs={currentUser.solvedCqs}
                onToggleSolved={handleToggleCq}
              />
            )}

            {activeTab === "mcq" && (
              <McqCtuSection
                mcqs={currentMeta.mcqs}
                bestScore={currentUser.chapterBest[currentMeta.id] || 0}
                onSaveScore={(score) => handleSaveScore(currentMeta.id, score)}
                onRecordMistake={recordMistake}
                onClearMistake={clearMistake}
              />
            )}

            {activeTab === "glossary" && (
              <GlossarySection items={currentMeta.glossary} />
            )}
          </div>
        )}

        {/* MODEL TEST VIEW */}
        {activeChapter === "model-test" && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <button
                onClick={() => setActiveChapter("home")}
                className="text-xs text-teal-700 font-semibold cursor-pointer mb-1"
              >
                ← ড্যাশবোর্ডে ফিরে যাও
              </button>
              <h2 className="text-xl font-bold">
                Half-Yearly Model Test (Chapter 1 &amp; 3)
              </h2>
            </div>
            <McqCtuSection
              mcqs={[...CH1_MCQS, ...CH3_MCQS]}
              bestScore={modelTestBest}
              onSaveScore={(score) => {
                if (score >= modelTestBest) {
                  setModelTestBest(score);
                  try {
                    localStorage.setItem("ict_model_test_best_v1", String(score));
                  } catch {
                    // ignore
                  }
                }
                handleSaveScore("3", score);
              }}
              onRecordMistake={recordMistake}
              onClearMistake={clearMistake}
            />
          </div>
        )}

        {/* MISTAKE BANK VIEW */}
        {activeChapter === "mistakes" && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <button
                onClick={() => setActiveChapter("home")}
                className="text-xs text-teal-700 font-semibold cursor-pointer mb-1"
              >
                ← ড্যাশবোর্ডে ফিরে যাও
              </button>
              <h2 className="text-xl font-bold">
                ভুলের খাতা (Mistake Bank)
              </h2>
            </div>
            {currentUser.mistakes.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <div className="font-bold">কোনো ভুল বাকি নেই!</div>
                <p className="text-xs text-slate-500">
                  CTU বা প্র্যাকটিসে কোনো MCQ ভুল হলে সেটি অটো এখানে জমা হবে।
                </p>
              </div>
            ) : (
              <McqCtuSection
                mcqs={[...CH1_MCQS, ...CH2_MCQS, ...CH3_MCQS].filter((q) =>
                  currentUser.mistakes.includes(q.id)
                )}
                bestScore={0}
                onSaveScore={() => {}}
                onRecordMistake={recordMistake}
                onClearMistake={clearMistake}
              />
            )}
          </div>
        )}

        {/* FLASHCARDS VIEW */}
        {activeChapter === "flashcards" && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5 shadow-xs">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <button
                onClick={() => setActiveChapter("home")}
                className="text-xs text-teal-700 font-semibold cursor-pointer mb-1"
              >
                ← ড্যাশবোর্ডে ফিরে যাও
              </button>
              <h2 className="text-xl font-bold">
                ক ও খ Flashcards (১ ও ২ মার্কস রিভিশন)
              </h2>
            </div>
            <FlashcardDeck
              cards={[...CH1_CQS, ...CH2_CQS, ...CH3_CQS].flatMap((cq) => [
                {
                  front: `ক) ${cq.parts.ka}`,
                  back: cq.answers.ka,
                  tag: `${cq.title} • ১ মার্ক`,
                },
                {
                  front: `খ) ${cq.parts.kha}`,
                  back: cq.answers.kha,
                  tag: `${cq.title} • ২ মার্ক`,
                },
              ])}
            />
          </div>
        )}
      </main>
    </div>
  );
}
