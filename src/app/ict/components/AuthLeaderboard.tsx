"use client";

import React, { useState } from "react";
import { Award, Download, Lock, LogIn, Trophy, UserPlus } from "lucide-react";
import type { ChapterId } from "../data/types";
import { downloadStoryCard } from "../utils/storyCard";

export interface UserAccount {
  id: string;
  name: string;
  password: string;
  todayDate: string;
  todayScore: number;
  highestScore: number;
  lowestScore: number | null;
  totalQuizzes: number;
  totalPoints: number;
  mistakes: string[];
  solvedCqs: string[];
  chapterBest: Record<ChapterId, number>;
  isSeed?: boolean;
}

export function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getDefaultSeedAccounts(): UserAccount[] {
  const today = getTodayKey();
  return [
    {
      id: "seed-1",
      name: "তাসনিম (Top Scholar)",
      password: "",
      todayDate: today,
      todayScore: 18,
      highestScore: 22,
      lowestScore: 10,
      totalQuizzes: 5,
      totalPoints: 74,
      mistakes: [],
      solvedCqs: [],
      chapterBest: { "1": 11, "2": 10, "3": 11 },
      isSeed: true,
    },
    {
      id: "seed-2",
      name: "রাফি (HSC Batch)",
      password: "",
      todayDate: today,
      todayScore: 12,
      highestScore: 16,
      lowestScore: 7,
      totalQuizzes: 3,
      totalPoints: 42,
      mistakes: [],
      solvedCqs: [],
      chapterBest: { "1": 8, "2": 7, "3": 9 },
      isSeed: true,
    },
  ];
}

export function AuthScreen({
  accounts,
  onLogin,
  onRegister,
}: {
  accounts: UserAccount[];
  onLogin: (acc: UserAccount) => void;
  onRegister: (name: string, password: string) => void;
}) {
  const [mode, setMode] = useState<"register" | "login">("register");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName || password.trim().length < 3) {
      setErr("নাম এবং কমপক্ষে ৩ অক্ষরের পাসওয়ার্ড দিন।");
      return;
    }

    if (mode === "register") {
      const exists = accounts.find(
        (a) => a.name.toLowerCase() === cleanName.toLowerCase() && !a.isSeed
      );
      if (exists) {
        setErr("এই নামে অ্যাকাউন্ট আছে—লগইন করুন।");
        return;
      }
      onRegister(cleanName, password.trim());
    } else {
      const found = accounts.find(
        (a) =>
          !a.isSeed &&
          a.name.toLowerCase() === cleanName.toLowerCase() &&
          a.password === password.trim()
      );
      if (!found) {
        setErr("নাম বা পাসওয়ার্ড মেলেনি।");
        return;
      }
      onLogin(found);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-700 text-white font-bold text-base shadow-sm">
            ICT
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            ICT সহজ পাঠ — স্টাডি পোর্টাল
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            তোমার নাম ও পাসওয়ার্ড দিয়ে অ্যাকাউন্ট খুলে স্কোর, ভুলের খাতা ও লিডারবোর্ড ট্র্যাক করো।
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setErr(null);
            }}
            className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
              mode === "register"
                ? "bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-xs"
                : "text-slate-500"
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" /> নতুন অ্যাকাউন্ট
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setErr(null);
            }}
            className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition ${
              mode === "login"
                ? "bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-xs"
                : "text-slate-500"
            }`}
          >
            <LogIn className="w-3.5 h-3.5" /> লগইন করো
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              তোমার নাম (Name)
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="যেমন: Ayesha / Mimi"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-teal-600"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
              <Lock className="w-3 h-3" /> পাসওয়ার্ড (Password)
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="কমপক্ষে ৩ অক্ষর"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-teal-600"
            />
          </div>

          {err && (
            <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs font-semibold text-rose-600 dark:text-rose-400">
              {err}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-bold cursor-pointer transition"
          >
            {mode === "register" ? "অ্যাকাউন্ট তৈরি করে শুরু করো" : "প্রবেশ করো"}
          </button>
        </form>
      </div>
    </div>
  );
}

export function LeaderboardView({
  accounts,
  currentUser,
  onBack,
}: {
  accounts: UserAccount[];
  currentUser: UserAccount;
  onBack: () => void;
}) {
  const today = getTodayKey();
  const sorted = [...accounts].sort((a, b) => {
    if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;
    return b.highestScore - a.highestScore;
  });

  const userRank = sorted.findIndex((a) => a.id === currentUser.id) + 1;
  const first = sorted[0];
  const second = sorted[1];
  const third = sorted[2];

  const todayUserScore =
    currentUser.todayDate === today ? currentUser.todayScore : 0;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <button
              onClick={onBack}
              className="text-xs text-teal-700 dark:text-teal-400 font-semibold cursor-pointer mb-1"
            >
              ← ড্যাশবোর্ডে ফিরে যাও
            </button>
            <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              লিডারবোর্ড ও স্কোর কার্ড
            </h2>
          </div>

          <button
            onClick={() =>
              downloadStoryCard({
                name: currentUser.name,
                todayScore: todayUserScore,
                highestScore: currentUser.highestScore,
                lowestScore: currentUser.lowestScore,
                totalQuizzes: currentUser.totalQuizzes,
                rank: userRank,
                dateStr: new Date().toLocaleDateString("bn-BD", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }),
              })
            }
            className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <Download className="w-4 h-4" />
            WhatsApp / Messenger Story ডাউনলোড
          </button>
        </div>

        {/* User Personal Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <div className="text-xs text-slate-500">আজকের স্কোর (Today)</div>
            <div className="text-2xl font-extrabold text-teal-700 dark:text-teal-400 mt-1">
              {todayUserScore}
            </div>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <div className="text-xs text-slate-500">সর্বোচ্চ (Highest)</div>
            <div className="text-2xl font-extrabold text-emerald-600 mt-1">
              {currentUser.highestScore}
            </div>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <div className="text-xs text-slate-500">সর্বনিম্ন (Lowest)</div>
            <div className="text-2xl font-extrabold text-amber-600 mt-1">
              {currentUser.lowestScore !== null ? currentUser.lowestScore : "—"}
            </div>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <div className="text-xs text-slate-500">তোমার অবস্থান (Rank)</div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              #{userRank}
            </div>
          </div>
        </div>

        {/* 1st / 2nd / 3rd Podium */}
        <div className="grid grid-cols-3 gap-3 items-end pt-4 pb-2 max-w-2xl mx-auto">
          {/* 2nd Place */}
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="text-xs font-bold truncate max-w-full px-1">
              {second?.name ?? "—"}
            </div>
            <div className="w-full h-24 rounded-t-2xl bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center p-2">
              <Award className="w-5 h-5 text-slate-500 mb-1" />
              <div className="text-sm font-extrabold">2nd</div>
              <div className="text-xs font-mono text-slate-600 dark:text-slate-300">
                {second?.totalPoints ?? 0} pts
              </div>
            </div>
          </div>

          {/* 1st Place */}
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="text-xs font-bold text-amber-600 truncate max-w-full px-1">
              {first?.name ?? "—"}
            </div>
            <div className="w-full h-32 rounded-t-2xl bg-amber-100 dark:bg-amber-950/60 border-2 border-amber-400 flex flex-col items-center justify-center p-2 shadow-sm">
              <Trophy className="w-6 h-6 text-amber-600 mb-1" />
              <div className="text-base font-extrabold text-amber-800 dark:text-amber-300">
                1st
              </div>
              <div className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400">
                {first?.totalPoints ?? 0} pts
              </div>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="text-xs font-bold truncate max-w-full px-1">
              {third?.name ?? "—"}
            </div>
            <div className="w-full h-20 rounded-t-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-300 dark:border-orange-800 flex flex-col items-center justify-center p-2">
              <Award className="w-5 h-5 text-orange-600 mb-1" />
              <div className="text-sm font-extrabold text-orange-700 dark:text-orange-400">
                3rd
              </div>
              <div className="text-xs font-mono text-orange-700 dark:text-orange-300">
                {third?.totalPoints ?? 0} pts
              </div>
            </div>
          </div>
        </div>

        {/* Full Standings Table */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden text-xs">
          <div className="grid grid-cols-5 bg-slate-100 dark:bg-slate-800 px-3 py-2 font-bold text-slate-600 dark:text-slate-300">
            <div>Rank</div>
            <div className="col-span-2">শিক্ষার্থী</div>
            <div className="text-center">আজকের</div>
            <div className="text-right">মোট পয়েন্ট</div>
          </div>
          {sorted.map((acc, idx) => {
            const isMe = acc.id === currentUser.id;
            const accToday = acc.todayDate === today ? acc.todayScore : 0;
            return (
              <div
                key={acc.id}
                className={`grid grid-cols-5 px-3 py-2.5 border-t border-slate-200 dark:border-slate-800 items-center ${
                  isMe
                    ? "bg-teal-50 dark:bg-teal-950/40 font-bold text-teal-800 dark:text-teal-300"
                    : ""
                }`}
              >
                <div className="font-mono">#{idx + 1}</div>
                <div className="col-span-2 truncate">
                  {acc.name} {isMe && "(তুমি)"}
                </div>
                <div className="text-center font-mono">{accToday}</div>
                <div className="text-right font-mono">{acc.totalPoints}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
