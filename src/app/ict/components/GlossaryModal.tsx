"use client";

import React from "react";
import { Cpu, Sparkles, Wrench, X } from "lucide-react";
import type { GlossaryItem } from "../data/types";

function AnimatedTermVisual({ term }: { term: string }) {
  const t = term.toLowerCase();

  // 1. Optical Fiber / Bandwidth / Duplex
  if (t.includes("fiber") || t.includes("bandwidth") || t.includes("duplex") || t.includes("topology") || t.includes("router")) {
    return (
      <svg viewBox="0 0 360 140" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
        <rect x="20" y="38" width="320" height="64" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
        <rect x="20" y="52" width="320" height="36" fill="#0f766e" fillOpacity="0.2" />
        {/* Total Internal Reflection zigzag light ray */}
        <path
          d="M 25 70 L 85 54 L 145 86 L 205 54 L 265 86 L 335 70"
          fill="none"
          stroke="#2dd4bf"
          strokeWidth="3"
          strokeDasharray="10 6"
        >
          <animate attributeName="stroke-dashoffset" from="32" to="0" dur="0.9s" repeatCount="indefinite" />
        </path>
        <circle r="6" fill="#fbbf24">
          <animateMotion
            dur="1.8s"
            repeatCount="indefinite"
            path="M 25 70 L 85 54 L 145 86 L 205 54 L 265 86 L 335 70"
          />
        </circle>
        <text x="180" y="25" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="bold">
          আলোর পূর্ণ অভ্যন্তরীণ প্রতিফলন ও হাই-স্পিড ডেটা প্রবাহ
        </text>
      </svg>
    );
  }

  // 2. Binary / Bit / Hex / 2's Complement / NAND / Adder / Encoder
  if (
    t.includes("bit") ||
    t.includes("hex") ||
    t.includes("complement") ||
    t.includes("nand") ||
    t.includes("adder") ||
    t.includes("encoder")
  ) {
    return (
      <svg viewBox="0 0 360 140" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
        {/* PCB traces */}
        <path d="M 30 48 L 120 48" stroke="#10b981" strokeWidth="3" strokeDasharray="8 5">
          <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.8s" repeatCount="indefinite" />
        </path>
        <path d="M 30 92 L 120 92" stroke="#f59e0b" strokeWidth="3" strokeDasharray="8 5">
          <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.8s" repeatCount="indefinite" />
        </path>
        <path d="M 240 70 L 330 70" stroke="#2dd4bf" strokeWidth="3.5" strokeDasharray="8 5">
          <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.8s" repeatCount="indefinite" />
        </path>
        {/* Silicon Chip */}
        <rect x="120" y="28" width="120" height="84" rx="12" fill="#1e293b" stroke="#2dd4bf" strokeWidth="2.5" />
        <text x="180" y="66" textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="bold" fontFamily="monospace">
          0101 → 1010
        </text>
        <text x="180" y="88" textAnchor="middle" fill="#5eead4" fontSize="11">
          Silicon Logic Core
        </text>
        <circle cx="30" cy="48" r="5" fill="#10b981">
          <animate attributeName="r" values="4;7;4" dur="1.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="330" cy="70" r="6" fill="#2dd4bf">
          <animate attributeName="r" values="5;8;5" dur="1.2s" repeatCount="indefinite" />
        </circle>
      </svg>
    );
  }

  // 3. Biometrics (Laser Scan)
  if (t.includes("biometric")) {
    return (
      <svg viewBox="0 0 360 140" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
        <ellipse cx="180" cy="70" rx="34" ry="48" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <ellipse cx="180" cy="70" rx="22" ry="34" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="6 3" />
        <ellipse cx="180" cy="70" rx="10" ry="18" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
        <line x1="125" y1="25" x2="235" y2="25" stroke="#10b981" strokeWidth="3">
          <animate attributeName="y1" values="25;115;25" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="y2" values="25;115;25" dur="2.2s" repeatCount="indefinite" />
        </line>
        <text x="180" y="132" textAnchor="middle" fill="#94a3b8" fontSize="11">
          3D / Fingerprint বায়োমেট্রিক স্ক্যানিং
        </text>
      </svg>
    );
  }

  // 4. Cryosurgery (-196C Frost)
  if (t.includes("cryo")) {
    return (
      <svg viewBox="0 0 360 140" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
        <rect x="70" y="58" width="120" height="24" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
        <polygon points="190,62 225,70 190,78" fill="#38bdf8" />
        <circle cx="255" cy="70" r="24" fill="#0284c7" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="2">
          <animate attributeName="r" values="20;28;20" dur="1.8s" repeatCount="indefinite" />
        </circle>
        <text x="255" y="74" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="bold">
          -196°C
        </text>
        <text x="180" y="26" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="bold">
          Cryoprobe দিয়ে তরল নাইট্রোজেন প্রয়োগ
        </text>
      </svg>
    );
  }

  // 5. Default (AI / VR / Bio / Nano / Global Village) — Orbital Pulse
  return (
    <svg viewBox="0 0 360 140" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
      <circle cx="180" cy="70" r="46" fill="none" stroke="#14b8a6" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 4">
        <animateTransform attributeName="transform" type="rotate" from="0 180 70" to="360 180 70" dur="10s" repeatCount="indefinite" />
      </circle>
      <circle cx="180" cy="70" r="26" fill="#0f766e" fillOpacity="0.35" stroke="#2dd4bf" strokeWidth="2.5">
        <animate attributeName="r" values="24;30;24" dur="2s" repeatCount="indefinite" />
      </circle>
      <text x="180" y="74" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="bold">
        {term.split(" ")[0]}
      </text>
      <circle cx="180" cy="24" r="5" fill="#fbbf24">
        <animateTransform attributeName="transform" type="rotate" from="0 180 70" to="360 180 70" dur="4s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export default function GlossaryModal({
  item,
  onClose,
}: {
  item: GlossaryItem;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-xs font-bold mb-1">
              {item.bn}
            </span>
            <h3 className="text-xl font-bold">{item.en}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Animated Realistic Visual */}
        <AnimatedTermVisual term={item.en} />

        <div className="space-y-3 text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 flex gap-2.5">
            <Sparkles className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-teal-800 dark:text-teal-300">
                সহজ কথায় অর্থ (Class 5 Style)
              </div>
              <p className="text-slate-700 dark:text-slate-300 mt-0.5">
                {item.simple}
              </p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex gap-2.5">
            <Cpu className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">আসল PC বা বাস্তব জগতে ব্যবহার</div>
              <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                {item.pc}
              </p>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex gap-2.5">
            <Wrench className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">আসলে কীভাবে তৈরি হয় (Production)</div>
              <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                {item.prod}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
