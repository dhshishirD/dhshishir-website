"use client";

import React, { useEffect, useState } from "react";
import type { AllProgress, ChapterId } from "./data/types";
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

const DEFAULT_PROGRESS: AllProgress = {
  "1": { bestCtuScore: 0, ctuTotal: CH1_MCQS.length, solvedCqs: [] },
  "2": { bestCtuScore: 0, ctuTotal: CH2_MCQS.length, solvedCqs: [] },
  "3": { bestCtuScore: 0, ctuTotal: CH3_MCQS.length, solvedCqs: [] },
};

type TabKey = "lesson" | "lab" | "cq" | "mcq" | "glossary";

type ViewMode = ChapterId | "home" | "mistakes" | "flashcards" | "model-test";

export default function IctMasterclass() {
  const [activeChapter, setActiveChapter] = useState<ViewMode>("home");
  const [activeTab, setActiveTab] = useState<TabKey>("lesson");
  const [progress, setProgress] = useState<AllProgress>(DEFAULT_PROGRESS);
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [modelTestBest, setModelTestBest] = useState<number>(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ict_study_progress_v1");
      if (saved) setProgress(JSON.parse(saved));
      const m = localStorage.getItem("ict_mistakes_v1");
      if (m) setMistakeIds(JSON.parse(m));
      const mt = localStorage.getItem("ict_model_test_best_v1");
      if (mt) setModelTestBest(Number(mt) || 0);
    } catch {
      // ignore storage errors
    }
  }, []);

  const updateMistakes = (next: string[]) => {
    setMistakeIds(next);
    try {
      localStorage.setItem("ict_mistakes_v1", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const recordMistake = (id: string) => {
    if (!mistakeIds.includes(id)) updateMistakes([...mistakeIds, id]);
  };

  const clearMistake = (id: string) => {
    if (mistakeIds.includes(id))
      updateMistakes(mistakeIds.filter((x) => x !== id));
  };

  const updateProgress = (next: AllProgress) => {
    setProgress(next);
    try {
      localStorage.setItem("ict_study_progress_v1", JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleSaveScore = (ch: ChapterId, score: number, total: number) => {
    const prev = progress[ch];
    if (score >= prev.bestCtuScore) {
      updateProgress({
        ...progress,
        [ch]: { ...prev, bestCtuScore: score, ctuTotal: total },
      });
    }
  };

  const handleToggleCq = (ch: ChapterId, cqId: string) => {
    const prev = progress[ch];
    const exists = prev.solvedCqs.includes(cqId);
    const solvedCqs = exists
      ? prev.solvedCqs.filter((id) => id !== cqId)
      : [...prev.solvedCqs, cqId];
    updateProgress({ ...progress, [ch]: { ...prev, solvedCqs } });
  };

  const openChapter = (ch: ChapterId, tab: TabKey = "lesson") => {
    setActiveChapter(ch);
    setActiveTab(tab);
  };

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
      desc: "Binary Bulbs, Random Math Generator, 2's Comp, PCB Logic Gates",
      mcqs: CH3_MCQS,
      cqs: CH3_CQS,
      glossary: CH3_GLOSSARY,
    },
  ];

  const currentMeta = chaptersMeta.find((c) => c.id === activeChapter);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setActiveChapter("home")}
            className="flex items-center gap-3 cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
              ICT
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold">
                HSC ICT Learning Portal (Ch 1–6)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                সহজ পাঠ • গণিত ল্যাব • CQ • CTU MCQ • বাংলা Glossary
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            <button
              onClick={() => setActiveChapter("home")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                activeChapter === "home"
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 dark:border-slate-700"
              }`}
            >
              🏠 ড্যাশবোর্ড
            </button>
            {(["1", "2", "3"] as ChapterId[]).map((id) => (
              <button
                key={id}
                onClick={() => openChapter(id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  activeChapter === id
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 dark:border-slate-700"
                }`}
              >
                Ch {id}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6">
        {/* HOME DASHBOARD */}
        {activeChapter === "home" && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-2 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-bold">
                Phase 1 Ready: Chapters 1, 2 &amp; 3
              </span>
              <h2 className="text-2xl font-bold">
                স্বাগতম! আজ কোন অধ্যায় প্র্যাকটিস করবে?
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                প্রতিটি অধ্যায়ে সহজ পাঠ, ইন্টারঅ্যাক্টিভ ল্যাব, গণিত প্র্যাকটিস, সৃজনশীল (CQ) এবং টাইমারসহ CTU MCQ পরীক্ষা আছে। তোমার স্কোর অটো সেভ থাকবে।
              </p>
            </div>

            {/* Half-Yearly Exam Toolkit */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button
                onClick={() => setActiveChapter("model-test")}
                className="p-4 rounded-2xl border border-emerald-300 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 text-left space-y-1 cursor-pointer hover:opacity-90"
              >
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  ⏱️ Half-Yearly Model Test
                </div>
                <div className="text-sm font-bold">
                  Ch 1 ও 3 পূর্ণাঙ্গ পরীক্ষা (২৪ MCQ)
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  সেরা স্কোর: {modelTestBest} / {CH1_MCQS.length + CH3_MCQS.length}
                </div>
              </button>

              <button
                onClick={() => setActiveChapter("mistakes")}
                className="p-4 rounded-2xl border border-rose-300 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/30 text-left space-y-1 cursor-pointer hover:opacity-90"
              >
                <div className="text-xs font-bold text-rose-700 dark:text-rose-300">
                  📕 ভুলের খাতা (Mistake Bank)
                </div>
                <div className="text-sm font-bold">
                  ভুল হওয়া প্রশ্ন আবার প্র্যাকটিস
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  বাকি ভুল: {mistakeIds.length}টি
                </div>
              </button>

              <button
                onClick={() => setActiveChapter("flashcards")}
                className="p-4 rounded-2xl border border-amber-300 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/30 text-left space-y-1 cursor-pointer hover:opacity-90"
              >
                <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
                  🃏 ক ও খ Flashcards
                </div>
                <div className="text-sm font-bold">
                  ১ ও ২ মার্কের ছোট সংজ্ঞা রিভিশন
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  মোট {(CH1_CQS.length + CH2_CQS.length + CH3_CQS.length) * 2}টি কার্ড
                </div>
              </button>
            </div>

            {/* Active Chapters 1, 2, 3 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {chaptersMeta.map((ch) => {
                const p = progress[ch.id];
                return (
                  <div
                    key={ch.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold">
                          Chapter {ch.id}
                        </span>
                        <span className="text-xs font-mono font-semibold text-emerald-600">
                          CTU: {p.bestCtuScore}/{ch.mcqs.length}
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
                        <span>
                          {p.solvedCqs.length} / {ch.cqs.length}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => openChapter(ch.id, "lesson")}
                          className="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer hover:bg-indigo-500"
                        >
                          পড়া শুরু করো
                        </button>
                        <button
                          onClick={() => openChapter(ch.id, "mcq")}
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

            {/* Upcoming Chapters 4, 5, 6 */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-500">
                পরবর্তী ধাপ (Phase 2 — শীঘ্রই আসছে):
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 opacity-75">
                {[
                  [
                    "Chapter 4",
                    "ওয়েব ডিজাইন ও HTML",
                    "লাইভ Split-Screen HTML কোড এডিটর + টেবিল/লিস্ট প্র্যাকটিস।",
                  ],
                  [
                    "Chapter 5",
                    "প্রোগ্রামিং ভাষা (C)",
                    "Flowchart বিল্ডার ও C কোড Dry-Run ভিজ্যুয়ালাইজার।",
                  ],
                  [
                    "Chapter 6",
                    "ডেটাবেজ (DBMS & SQL)",
                    "ইন্টারেক্টিভ SQL কুয়েরি ও Primary/Foreign Key ল্যাব।",
                  ],
                ].map(([badge, title, desc]) => (
                  <div
                    key={badge}
                    className="p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 space-y-1.5"
                  >
                    <span className="text-xs font-bold text-slate-500">
                      {badge} (Coming Next)
                    </span>
                    <div className="text-sm font-bold">{title}</div>
                    <p className="text-xs text-slate-500">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CHAPTER VIEW */}
        {currentMeta && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <button
                  onClick={() => setActiveChapter("home")}
                  className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold cursor-pointer mb-1"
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
                    ["lesson", "📖 সহজ পাঠ"],
                    ["lab", "🧪 ল্যাব ও গণিত"],
                    ["cq", "📝 CQ (সৃজনশীল)"],
                    ["mcq", "⏱️ MCQ ও CTU"],
                    ["glossary", "📚 বাংলা Glossary"],
                  ] as [TabKey, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${
                      activeTab === key
                        ? "bg-indigo-600 text-white font-bold"
                        : "border border-slate-200 dark:border-slate-700 font-semibold"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* TAB 1: LESSON */}
            {activeTab === "lesson" && (
              <div className="space-y-4">
                {currentMeta.id === "1" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
                    {CH1_TECH_CARDS.map((card) => (
                      <div
                        key={card.title}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2"
                      >
                        <div className="text-2xl">{card.icon}</div>
                        <div className="font-bold text-sm text-indigo-600 dark:text-indigo-400">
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
                      <h3 className="font-bold text-indigo-600">
                        ১) তারযুক্ত মাধ্যম (Guided Media)
                      </h3>
                      <p>
                        <strong>Twisted Pair:</strong> বাসা ও অফিসের LAN (Cat6, ১০০ মিটার)।
                      </p>
                      <p>
                        <strong>Coaxial:</strong> ডিশ টিভি ও পুরনো নেটওয়ার্ক।
                      </p>
                      <p>
                        <strong>Optical Fiber:</strong> কাঁচের সুতায় আলোর গতিতে ডেটা (সর্বোচ্চ স্পিড, EMI মুক্ত)।
                      </p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                      <h3 className="font-bold text-emerald-600">
                        ২) ওয়্যারলেস ও নেটওয়ার্ক ডিভাইস
                      </h3>
                      <p>
                        <strong>Bluetooth (802.15):</strong> ১০ মিটার (PAN)।{" "}
                        <strong>Wi-Fi (802.11):</strong> ৫০–১০০ মিটার (LAN)।{" "}
                        <strong>WiMAX (802.16):</strong> শহরজুড়ে (MAN)।
                      </p>
                      <p>
                        <strong>Switch:</strong> একই নেটওয়ার্কে PC যুক্ত করে।{" "}
                        <strong>Router:</strong> IP দেখে ইন্টারনেটের পথ দেখায়।
                      </p>
                    </div>
                  </div>
                )}

                {currentMeta.id === "3" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                      <h3 className="font-bold text-indigo-600">
                        ১) সংখ্যা পদ্ধতি ও ২-এর পরিপূরক
                      </h3>
                      <p>
                        মানুষের ১০ আঙুল তাই Decimal (10), কম্পিউটারের ২ সুইচ তাই Binary (0, 1)।
                      </p>
                      <p>
                        কম্পিউটার বিয়োগ পারে না—দ্বিতীয় সংখ্যাকে উল্টে +1 করে (২-এর পরিপূরক) যোগ করে!
                      </p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                      <h3 className="font-bold text-emerald-600">
                        ২) লজিক গেট (দারোয়ান ও LEGO)
                      </h3>
                      <p>
                        <strong>AND:</strong> দুজনই 1 হলে 1। <strong>OR:</strong> যেকোনো ১টি 1 হলে 1। <strong>NOT:</strong> উল্টো করে।
                      </p>
                      <p>
                        <strong>NAND ও NOR:</strong> LEGO ব্লকের মতো সর্বজনীন গেট—এগুলো দিয়ে সব গেট বানানো যায়।
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: LABS & MATH */}
            {activeTab === "lab" && (
              <div>
                {currentMeta.id === "1" && (
                  <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-center space-y-3">
                    <div className="text-3xl">🧠</div>
                    <h3 className="text-base font-bold">
                      Chapter 1 হলো থিওরি ও বাস্তব প্রযুক্তির অধ্যায়
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
                      এই অধ্যায়ে কোনো গাণিতিক অঙ্ক নেই। সহজ পাঠ দেখে নিয়ে সরাসরি{" "}
                      <strong>MCQ ও CTU পরীক্ষা</strong> অথবা{" "}
                      <strong>CQ (সৃজনশীল)</strong> প্র্যাকটিস করো!
                    </p>
                    <button
                      onClick={() => setActiveTab("mcq")}
                      className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
                    >
                      CTU পরীক্ষা শুরু করো →
                    </button>
                  </div>
                )}
                {currentMeta.id === "2" && <Chapter2Labs />}
                {currentMeta.id === "3" && <Chapter3Labs />}
              </div>
            )}

            {/* TAB 3: CQ */}
            {activeTab === "cq" && (
              <CqSection
                cqs={currentMeta.cqs}
                solvedCqs={progress[currentMeta.id].solvedCqs}
                onToggleSolved={(cqId) => handleToggleCq(currentMeta.id, cqId)}
              />
            )}

            {/* TAB 4: MCQ & CTU */}
            {activeTab === "mcq" && (
              <McqCtuSection
                mcqs={currentMeta.mcqs}
                bestScore={progress[currentMeta.id].bestCtuScore}
                onSaveScore={(score, total) =>
                  handleSaveScore(currentMeta.id, score, total)
                }
                onRecordMistake={recordMistake}
                onClearMistake={clearMistake}
              />
            )}

            {/* TAB 5: GLOSSARY */}
            {activeTab === "glossary" && (
              <GlossarySection items={currentMeta.glossary} />
            )}
          </div>
        )}

        {/* MODEL TEST VIEW (CH 1 & 3) */}
        {activeChapter === "model-test" && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5 shadow-sm">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <button
                onClick={() => setActiveChapter("home")}
                className="text-xs text-indigo-600 font-semibold cursor-pointer mb-1"
              >
                ← ড্যাশবোর্ডে ফিরে যাও
              </button>
              <h2 className="text-xl font-bold">
                ⏱️ Half-Yearly Model Test (Chapter 1 &amp; 3)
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
              }}
              onRecordMistake={recordMistake}
              onClearMistake={clearMistake}
            />
          </div>
        )}

        {/* MISTAKE BANK VIEW */}
        {activeChapter === "mistakes" && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5 shadow-sm">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <button
                onClick={() => setActiveChapter("home")}
                className="text-xs text-indigo-600 font-semibold cursor-pointer mb-1"
              >
                ← ড্যাশবোর্ডে ফিরে যাও
              </button>
              <h2 className="text-xl font-bold">
                📕 ভুলের খাতা (Mistake Bank)
              </h2>
            </div>
            {mistakeIds.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <div className="text-3xl">🎉</div>
                <div className="font-bold">কোনো ভুল বাকি নেই!</div>
                <p className="text-xs text-slate-500">
                  CTU বা প্র্যাকটিসে কোনো MCQ ভুল হলে সেটি অটো এখানে জমা হবে।
                </p>
              </div>
            ) : (
              <McqCtuSection
                mcqs={[...CH1_MCQS, ...CH2_MCQS, ...CH3_MCQS].filter((q) =>
                  mistakeIds.includes(q.id)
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
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5 shadow-sm">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <button
                onClick={() => setActiveChapter("home")}
                className="text-xs text-indigo-600 font-semibold cursor-pointer mb-1"
              >
                ← ড্যাশবোর্ডে ফিরে যাও
              </button>
              <h2 className="text-xl font-bold">
                🃏 ক ও খ Flashcards (১ ও ২ মার্কস রিভিশন)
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
