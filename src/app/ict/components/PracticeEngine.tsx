"use client";

import React, { useEffect, useState } from "react";
import type { CqQuestion, GlossaryItem, McqQuestion } from "../data/types";
import {
  launchConfetti,
  playCelebrationSound,
  playCorrectSound,
  playPopSound,
  playWrongSound,
} from "../utils/soundFx";
import GlossaryModal from "./GlossaryModal";

export function McqCtuSection({
  mcqs,
  bestScore,
  onSaveScore,
  onRecordMistake,
  onClearMistake,
}: {
  mcqs: McqQuestion[];
  bestScore: number;
  onSaveScore: (score: number, total: number) => void;
  onRecordMistake?: (id: string) => void;
  onClearMistake?: (id: string) => void;
}) {
  const [mode, setMode] = useState<"practice" | "ctu">("practice");
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [ctuSubmitted, setCtuSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(mcqs.length * 45);

  useEffect(() => {
    if (mode !== "ctu" || ctuSubmitted) return;
    if (secondsLeft <= 0) {
      setCtuSubmitted(true);
      return;
    }
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [mode, ctuSubmitted, secondsLeft]);

  const currentScore = mcqs.reduce(
    (acc, q) => acc + (picked[q.id] === q.ans ? 1 : 0),
    0
  );

  const startCtu = () => {
    setMode("ctu");
    setPicked({});
    setCtuSubmitted(false);
    setSecondsLeft(mcqs.length * 45);
  };

  const finishCtu = () => {
    setCtuSubmitted(true);
    onSaveScore(currentScore, mcqs.length);
    if (currentScore / mcqs.length >= 0.75) {
      playCelebrationSound();
      launchConfetti();
    } else {
      playCorrectSound();
    }
    mcqs.forEach((q) => {
      if (picked[q.id] === q.ans) onClearMistake?.(q.id);
      else if (picked[q.id] !== undefined) onRecordMistake?.(q.id);
    });
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setMode("practice");
              setPicked({});
              setCtuSubmitted(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${
              mode === "practice"
                ? "bg-indigo-600 text-white font-bold"
                : "border border-slate-300 dark:border-slate-700"
            }`}
          >
            প্র্যাকটিস মোড
          </button>
          <button
            onClick={startCtu}
            className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${
              mode === "ctu"
                ? "bg-emerald-600 text-white font-bold"
                : "border border-slate-300 dark:border-slate-700"
            }`}
          >
            ⏱️ CTU পরীক্ষা দাও ({mcqs.length}টি)
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono font-bold">
          {mode === "ctu" && !ctuSubmitted && (
            <span className="px-2.5 py-1 rounded bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
              সময় বাকি: {mins}:{secs.toString().padStart(2, "0")}
            </span>
          )}
          <span className="px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700">
            সেরা CTU স্কোর: {bestScore} / {mcqs.length}
          </span>
        </div>
      </div>

      {mode === "ctu" && ctuSubmitted && (
        <div className="p-4 rounded-xl border border-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
            🎉 CTU পরীক্ষার ফলাফল: {currentScore} / {mcqs.length} (
            {Math.round((currentScore / mcqs.length) * 100)}%)
          </div>
          <button
            onClick={startCtu}
            className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
          >
            আবার পরীক্ষা দাও ↻
          </button>
        </div>
      )}

      <div className="space-y-3">
        {mcqs.map((item, idx) => {
          const p = picked[item.id];
          const showFeedback =
            (mode === "practice" && p !== undefined) ||
            (mode === "ctu" && ctuSubmitted);
          const isCorrect = p === item.ans;

          return (
            <div
              key={item.id}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2.5"
            >
              <div className="text-sm font-bold">
                {idx + 1}) {item.q}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.opts.map((opt, oi) => (
                  <button
                    key={opt}
                    disabled={mode === "ctu" && ctuSubmitted}
                    onClick={() => {
                      setPicked((prev) => ({ ...prev, [item.id]: oi }));
                      if (mode === "practice") {
                        if (oi === item.ans) {
                          playCorrectSound();
                          onClearMistake?.(item.id);
                        } else {
                          playWrongSound();
                          onRecordMistake?.(item.id);
                        }
                      }
                    }}
                    className={`px-3 py-2 rounded-lg border text-left text-xs font-semibold cursor-pointer transition ${
                      p === oi
                        ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60"
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    }`}
                  >
                    {["ক", "খ", "গ", "ঘ"][oi]}) {opt}
                  </button>
                ))}
              </div>
              {showFeedback && (
                <div
                  className={`text-xs font-semibold ${
                    isCorrect
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {isCorrect
                    ? `✅ সঠিক! ${item.exp}`
                    : `❌ সঠিক উত্তর: ${["ক", "খ", "গ", "ঘ"][item.ans]}) ${item.opts[item.ans]} — ${item.exp}`}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {mode === "ctu" && !ctuSubmitted && (
        <button
          onClick={finishCtu}
          className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold cursor-pointer hover:bg-emerald-500"
        >
          সাবমিট করো ও ফলাফল দেখো ({Object.keys(picked).length}/{mcqs.length}{" "}
          উত্তর দেওয়া হয়েছে)
        </button>
      )}
    </div>
  );
}

export function CqSection({
  cqs,
  solvedCqs,
  onToggleSolved,
}: {
  cqs: CqQuestion[];
  solvedCqs: string[];
  onToggleSolved: (id: string) => void;
}) {
  const [openSol, setOpenSol] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-4">
      {cqs.map((cq) => {
        const isSolved = solvedCqs.includes(cq.id);
        const isOpen = !!openSol[cq.id];
        return (
          <div
            key={cq.id}
            className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {cq.title}
              </span>
              <button
                onClick={() => onToggleSolved(cq.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  isSolved
                    ? "bg-emerald-600 text-white"
                    : "border border-slate-300 dark:border-slate-700"
                }`}
              >
                {isSolved ? "✓ প্র্যাকটিস শেষ" : "প্র্যাকটিস সম্পন্ন চিহ্ন দাও"}
              </button>
            </div>

            <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm leading-relaxed">
              <strong>উদ্দীপক:</strong> {cq.stem}
            </div>

            <div className="space-y-1 text-xs sm:text-sm">
              <div>
                <strong>ক)</strong> {cq.parts.ka}
              </div>
              <div>
                <strong>খ)</strong> {cq.parts.kha}
              </div>
              <div>
                <strong>গ)</strong> {cq.parts.ga}
              </div>
              <div>
                <strong>ঘ)</strong> {cq.parts.gha}
              </div>
            </div>

            <button
              onClick={() =>
                setOpenSol((prev) => ({ ...prev, [cq.id]: !prev[cq.id] }))
              }
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold cursor-pointer"
            >
              {isOpen ? "সমাধান লুকাও ▲" : "মডেল উত্তর দেখো ▼"}
            </button>

            {isOpen && (
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900 text-xs space-y-2 leading-relaxed">
                <div>
                  <strong>ক)</strong> {cq.answers.ka}
                </div>
                <div>
                  <strong>খ)</strong> {cq.answers.kha}
                </div>
                <div>
                  <strong>গ)</strong> {cq.answers.ga}
                </div>
                <div>
                  <strong>ঘ)</strong> {cq.answers.gha}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function GlossarySection({ items }: { items: GlossaryItem[] }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<GlossaryItem | null>(null);
  const filtered = items.filter((it) =>
    `${it.en} ${it.bn} ${it.simple} ${it.pc} ${it.prod}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="টার্ম খুঁজুন (বাংলা বা English) — ট্যাপ করলে অ্যানিমেটেড ভিজ্যুয়াল খুলবে..."
        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((item) => (
          <button
            key={item.en}
            onClick={() => {
              playPopSound();
              setSelected(item);
            }}
            className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-1.5 text-xs text-left cursor-pointer hover:border-teal-500 transition"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-sm text-teal-700 dark:text-teal-400">
                {item.en}
              </span>
              <span className="px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 font-semibold">
                {item.bn}
              </span>
            </div>
            <div>
              <strong>সহজ অর্থ:</strong> {item.simple}
            </div>
            <div className="text-teal-700 dark:text-teal-400 font-semibold pt-0.5">
              ✨ ট্যাপ করে অ্যানিমেটেড ভিজ্যুয়াল ও বিস্তারিত দেখো →
            </div>
          </button>
        ))}
      </div>
      {selected && (
        <GlossaryModal item={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

export function FlashcardDeck({
  cards,
}: {
  cards: { front: string; back: string; tag: string }[];
}) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (!cards.length) return null;
  const card = cards[idx];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>কার্ড {idx + 1} / {cards.length}</span>
        <span className="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 font-bold">
          {card.tag}
        </span>
      </div>

      <button
        onClick={() => setFlipped((f) => !f)}
        className="w-full min-h-[180px] p-6 rounded-2xl border-2 border-indigo-200 dark:border-indigo-900 bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center text-center gap-3 cursor-pointer transition hover:border-indigo-400"
      >
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {flipped ? "উত্তর (ক্লিক করে প্রশ্ন দেখো)" : "প্রশ্ন (ক্লিক করে উত্তর দেখো)"}
        </span>
        <div className="text-base sm:text-lg font-bold leading-relaxed">
          {flipped ? card.back : card.front}
        </div>
      </button>

      <div className="flex items-center justify-between">
        <button
          onClick={() => {
            setIdx((i) => Math.max(0, i - 1));
            setFlipped(false);
          }}
          disabled={idx === 0}
          className="px-4 py-2 rounded-xl border text-xs font-bold disabled:opacity-40 cursor-pointer"
        >
          ← আগের কার্ড
        </button>
        <button
          onClick={() => {
            setIdx((i) => Math.min(cards.length - 1, i + 1));
            setFlipped(false);
          }}
          disabled={idx === cards.length - 1}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
        >
          পরের কার্ড →
        </button>
      </div>
    </div>
  );
}
