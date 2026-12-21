"use client";

import React, { useEffect, useState } from "react";
import { Cpu, Sparkles, Volume2, VolumeX, Wrench, X } from "lucide-react";
import type { GlossaryItem } from "../data/types";
import {
  playCorrectSound,
  playPopSound,
  speakExplanation,
  stopSpeaking,
} from "../utils/soundFx";

function TopicInteractiveVisual({ term }: { term: string }) {
  const t = term.toLowerCase();

  // Interactive states for task-based learning inside modal
  const [vrAngle, setVrAngle] = useState(0);
  const [aiPulse, setAiPulse] = useState(false);
  const [armGrab, setArmGrab] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [geneInserted, setGeneInserted] = useState(false);
  const [nanoDelivered, setNanoDelivered] = useState(false);
  const [bits, setBits] = useState([1, 0, 1, 0]);
  const [twosStep, setTwosStep] = useState<0 | 1 | 2>(0);
  const [gateA, setGateA] = useState(1);
  const [gateB, setGateB] = useState(1);
  const [encKey, setEncKey] = useState<"A" | "B" | "C">("A");
  const [packetSent, setPacketSent] = useState(false);

  // 1. Virtual Reality (VR) — Interactive 3D Horizon Tilt
  if (t.includes("virtual reality")) {
    return (
      <div className="space-y-2.5">
        <svg viewBox="0 0 360 135" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
          <g transform={`translate(${vrAngle * 2}, 0)`}>
            <polygon points="40,110 120,45 200,110" fill="#0f766e" fillOpacity="0.6" />
            <polygon points="150,110 240,35 330,110" fill="#14b8a6" fillOpacity="0.4" />
            <circle cx="270" cy="34" r="14" fill="#fbbf24" />
          </g>
          <rect x="16" y="12" width="328" height="111" rx="22" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <text x="180" y="128" textAnchor="middle" fill="#7dd3fc" fontSize="11">
            3D VR হেডসেট ভিউ (স্লাইডার ঘুরিয়ে চারপাশ দেখো)
          </text>
        </svg>
        <div className="flex items-center gap-3 text-xs">
          <span className="font-bold">মাথা ঘোরান:</span>
          <input
            type="range"
            min={-25}
            max={25}
            value={vrAngle}
            onChange={(e) => setVrAngle(Number(e.target.value))}
            className="flex-1 accent-teal-600"
          />
          <span className="font-mono">{vrAngle}°</span>
        </div>
      </div>
    );
  }

  // 2. Artificial Intelligence (AI) — Interactive Neural Network
  if (t.includes("artificial intelligence")) {
    return (
      <div className="space-y-2.5">
        <svg viewBox="0 0 360 135" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
          {[40, 95].map((y1) =>
            [35, 70, 105].map((y2) => (
              <line
                key={`${y1}-${y2}`}
                x1="70"
                y1={y1}
                x2="180"
                y2={y2}
                stroke={aiPulse ? "#2dd4bf" : "#334155"}
                strokeWidth={aiPulse ? "2.5" : "1.5"}
              />
            ))
          )}
          {[35, 70, 105].map((y2) => (
            <line
              key={y2}
              x1="180"
              y1={y2}
              x2="290"
              y2="68"
              stroke={aiPulse ? "#fbbf24" : "#334155"}
              strokeWidth={aiPulse ? "2.5" : "1.5"}
            />
          ))}
          {[40, 95].map((y, i) => (
            <circle key={i} cx="70" cy={y} r="12" fill={aiPulse ? "#10b981" : "#1e293b"} stroke="#2dd4bf" strokeWidth="2" />
          ))}
          {[35, 70, 105].map((y, i) => (
            <circle key={i} cx="180" cy={y} r="10" fill={aiPulse ? "#0f766e" : "#1e293b"} stroke="#38bdf8" strokeWidth="2" />
          ))}
          <circle cx="290" cy="68" r="16" fill={aiPulse ? "#f59e0b" : "#1e293b"} stroke="#fbbf24" strokeWidth="2.5" />
          <text x="290" y="72" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
            {aiPulse ? "উত্তর!" : "AI"}
          </text>
        </svg>
        <button
          onClick={() => {
            setAiPulse((p) => !p);
            playCorrectSound();
          }}
          className="w-full py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold cursor-pointer"
        >
          {aiPulse ? "নিউরাল নেটওয়ার্ক রিসেট করো" : "⚡ ইনপুট সিগন্যাল পাঠাও (Think!)"}
        </button>
      </div>
    );
  }

  // 3. Robotics — Interactive Robotic Arm
  if (t.includes("robot")) {
    return (
      <div className="space-y-2.5">
        <svg viewBox="0 0 360 135" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
          <rect x="45" y="105" width="70" height="16" rx="4" fill="#475569" />
          <line x1="80" y1="105" x2={armGrab ? 150 : 120} y2="50" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
          <line x1={armGrab ? 150 : 120} y1="50" x2={armGrab ? 245 : 195} y2={armGrab ? 75 : 42} stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
          <circle cx={armGrab ? 150 : 120} cy="50" r="7" fill="#f59e0b" />
          <rect x={armGrab ? 235 : 235} y={armGrab ? 82 : 95} width="26" height="26" rx="4" fill={armGrab ? "#10b981" : "#38bdf8"} />
          <text x="180" y="22" textAnchor="middle" fill="#cbd5e1" fontSize="11">
            {armGrab ? "✅ রোবট আর্ম বক্সটি তুলেছে!" : "বক্সটি তুলতে নিচের বাটনে ক্লিক করো"}
          </text>
        </svg>
        <button
          onClick={() => {
            setArmGrab((g) => !g);
            playPopSound();
          }}
          className="w-full py-1.5 rounded-lg bg-amber-600 text-white text-xs font-bold cursor-pointer"
        >
          {armGrab ? "বক্স নামিয়ে রাখো" : "🦾 রোবট দিয়ে বক্স তোলো"}
        </button>
      </div>
    );
  }

  // 4. Cryosurgery — Interactive Liquid Nitrogen Freeze
  if (t.includes("cryo")) {
    return (
      <div className="space-y-2.5">
        <svg viewBox="0 0 360 135" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
          <rect x="65" y="55" width="110" height="24" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
          <polygon points="175,59 210,67 175,75" fill="#38bdf8" />
          <circle cx="250" cy="67" r={frozen ? 28 : 22} fill={frozen ? "#0284c7" : "#e11d48"} fillOpacity="0.4" stroke={frozen ? "#38bdf8" : "#fb7185"} strokeWidth="2.5" />
          <text x="250" y="71" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold">
            {frozen ? "-196°C" : "টিউমার"}
          </text>
          <text x="180" y="24" textAnchor="middle" fill="#7dd3fc" fontSize="11">
            {frozen ? "❄️ কোষ বরফ হয়ে ধ্বংস হয়েছে (রক্তপাতহীন)" : "তরল নাইট্রোজেন স্প্রে করতে ক্লিক করো"}
          </text>
        </svg>
        <button
          onClick={() => {
            setFrozen((f) => !f);
            playCorrectSound();
          }}
          className="w-full py-1.5 rounded-lg bg-sky-600 text-white text-xs font-bold cursor-pointer"
        >
          {frozen ? "আগের অবস্থায় ফেরো" : "❄️ তরল নাইট্রোজেন (-196°C) স্প্রে করো"}
        </button>
      </div>
    );
  }

  // 5. Biometrics — Interactive Laser Scan
  if (t.includes("biometric")) {
    return (
      <div className="space-y-2.5">
        <svg viewBox="0 0 360 135" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
          <ellipse cx="180" cy="66" rx="30" ry="44" fill="none" stroke={scanned ? "#10b981" : "#38bdf8"} strokeWidth="2.5" />
          <ellipse cx="180" cy="66" rx="18" ry="30" fill="none" stroke={scanned ? "#10b981" : "#38bdf8"} strokeWidth="2" strokeDasharray="5 3" />
          <line x1="120" y1="26" x2="240" y2="26" stroke="#10b981" strokeWidth="3">
            <animate attributeName="y1" values="26;106;26" dur="2s" repeatCount="indefinite" />
            <animate attributeName="y2" values="26;106;26" dur="2s" repeatCount="indefinite" />
          </line>
          <text x="180" y="126" textAnchor="middle" fill={scanned ? "#34d399" : "#94a3b8"} fontSize="11" fontWeight="bold">
            {scanned ? "✅ পরিচয় নিশ্চিত! (99.8% Match)" : "স্ক্যান করতে নিচের বাটনে চাপো"}
          </text>
        </svg>
        <button
          onClick={() => {
            setScanned((s) => !s);
            playCorrectSound();
          }}
          className="w-full py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
        >
          {scanned ? "আবার স্ক্যান করো" : "☝️ ফিঙ্গারপ্রিন্ট / ফেস স্ক্যান করো"}
        </button>
      </div>
    );
  }

  // 6. Genetic Engineering / Bioinformatics — Interactive CRISPR DNA Splice
  if (t.includes("genetic") || t.includes("bioinformatics")) {
    return (
      <div className="space-y-2.5">
        <svg viewBox="0 0 360 135" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
          <path d="M 35 45 Q 90 15 145 45 T 255 45 T 325 45" fill="none" stroke="#38bdf8" strokeWidth="4" />
          <path d="M 35 90 Q 90 120 145 90 T 255 90 T 325 90" fill="none" stroke="#38bdf8" strokeWidth="4" />
          {geneInserted && (
            <rect x="148" y="42" width="64" height="50" rx="8" fill="#10b981" fillOpacity="0.35" stroke="#10b981" strokeWidth="2.5" />
          )}
          <text x="180" y="72" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="bold">
            {geneInserted ? "নতুন ইনসুলিন জিন যুক্ত!" : "মূল DNA চেইন"}
          </text>
        </svg>
        <button
          onClick={() => {
            setGeneInserted((g) => !g);
            playCorrectSound();
          }}
          className="w-full py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
        >
          {geneInserted ? "আগের DNA দেখাও" : "✂️ CRISPR দিয়ে নতুন জিন যুক্ত করো"}
        </button>
      </div>
    );
  }

  // 7. Nanotechnology — Interactive 3nm Medicine Delivery
  if (t.includes("nano")) {
    return (
      <div className="space-y-2.5">
        <svg viewBox="0 0 360 135" className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800">
          <circle cx="285" cy="68" r="30" fill={nanoDelivered ? "#10b981" : "#e11d48"} fillOpacity="0.25" stroke={nanoDelivered ? "#10b981" : "#fb7185"} strokeWidth="2.5" />
          <text x="285" y="72" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
            {nanoDelivered ? "সুস্থ কোষ" : "টার্গেট কোষ"}
          </text>
          <polygon
            points="60,56 72,63 72,77 60,84 48,77 48,63"
            fill="#fbbf24"
            transform={`translate(${nanoDelivered ? 210 : 0}, 0)`}
          />
          <text x="130" y="24" textAnchor="middle" fill="#fcd34d" fontSize="11">
            1 nm = 10⁻⁹ মিটার ন্যানো-ক্যাপসুল
          </text>
        </svg>
        <button
          onClick={() => {
            setNanoDelivered((n) => !n);
            playCorrectSound();
          }}
          className="w-full py-1.5 rounded-lg bg-amber-600 text-white text-xs font-bold cursor-pointer"
        >
          {nanoDelivered ? "রিসেট করো" : "🔬 ৩ ন্যানোমিটার ওষুধ কোষে পাঠাও"}
        </button>
      </div>
    );
  }

  // 8. Bit / Byte / Binary / Hex / Octal / ASCII — Interactive 4-bit Converter
  if (t.includes("bit") || t.includes("hex") || t.includes("octal") || t.includes("ascii")) {
    const dec = bits[0] * 8 + bits[1] * 4 + bits[2] * 2 + bits[3] * 1;
    const hex = dec.toString(16).toUpperCase();
    return (
      <div className="p-3 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-2.5">
        <div className="text-xs text-teal-300 font-bold text-center">
          ৪টি বিট ক্লিক করে দেখো Binary → Decimal ও Hex কীভাবে বদলায়:
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[8, 4, 2, 1].map((w, i) => (
            <button
              key={w}
              onClick={() => {
                setBits((b) => b.map((v, idx) => (idx === i ? (v ? 0 : 1) : v)));
                playPopSound();
              }}
              className={`py-2 rounded-lg font-mono text-sm font-bold cursor-pointer ${
                bits[i] ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-400"
              }`}
            >
              {bits[i]} <span className="text-[10px]">({w})</span>
            </button>
          ))}
        </div>
        <div className="flex justify-around font-mono text-xs pt-1">
          <span>Bin: {bits.join("")}</span>
          <span>Dec: {dec}</span>
          <span className="text-amber-400 font-bold">Hex: {hex}</span>
        </div>
      </div>
    );
  }

  // 9. 2's Complement — Interactive 2-step Flip + Add 1
  if (t.includes("complement")) {
    return (
      <div className="p-3.5 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-2.5 text-center font-mono">
        <div className="text-xs text-teal-300 font-sans font-bold">
          বাস্তবে +5 থেকে -5 যেভাবে তৈরি হয় (ধাপে ক্লিক করো):
        </div>
        <div className="text-base font-bold">
          {twosStep === 0 && "+5 = 00000101"}
          {twosStep === 1 && "1's Comp (সব উল্টে) = 11111010"}
          {twosStep === 2 && "2's Comp (+1 যোগ) = 11111011 (-5)"}
        </div>
        <button
          onClick={() => {
            setTwosStep((s) => ((s + 1) % 3) as 0 | 1 | 2);
            playPopSound();
          }}
          className="px-4 py-1.5 rounded-lg bg-teal-600 text-white text-xs font-sans font-bold cursor-pointer"
        >
          পরের ধাপ দেখো →
        </button>
      </div>
    );
  }

  // 10. NAND / NOR / Boolean / Half Adder / Full Adder — Interactive Gate
  if (t.includes("nand") || t.includes("boolean") || t.includes("adder")) {
    const out = gateA & gateB ? 0 : 1;
    return (
      <div className="p-3.5 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-2.5 text-center">
        <div className="text-xs text-teal-300 font-bold">
          সুইচ ক্লিক করে NAND গেটের আউটপুট দেখো:
        </div>
        <div className="flex items-center justify-center gap-3 font-mono text-xs">
          <button
            onClick={() => {
              setGateA((v) => (v ? 0 : 1));
              playPopSound();
            }}
            className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 cursor-pointer"
          >
            A = {gateA}
          </button>
          <button
            onClick={() => {
              setGateB((v) => (v ? 0 : 1));
              playPopSound();
            }}
            className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 cursor-pointer"
          >
            B = {gateB}
          </button>
          <span>→</span>
          <span
            className={`px-3 py-1.5 rounded font-bold ${
              out ? "bg-emerald-600" : "bg-rose-600"
            }`}
          >
            Y = {out}
          </span>
        </div>
      </div>
    );
  }

  // 11. Encoder / Decoder — Interactive Key Press to Binary
  if (t.includes("encoder") || t.includes("decoder")) {
    const map: Record<"A" | "B" | "C", string> = {
      A: "01000001 (65)",
      B: "01000010 (66)",
      C: "01000011 (67)",
    };
    return (
      <div className="p-3.5 rounded-xl bg-slate-900 text-white border border-slate-800 space-y-2 text-center">
        <div className="text-xs text-teal-300 font-bold">
          কীবোর্ডে অক্ষর চাপো → Encoder বাইনারি বানাবে:
        </div>
        <div className="flex justify-center gap-2">
          {(["A", "B", "C"] as const).map((k) => (
            <button
              key={k}
              onClick={() => {
                setEncKey(k);
                playPopSound();
              }}
              className={`px-3 py-1 rounded font-mono font-bold cursor-pointer ${
                encKey === k ? "bg-amber-500 text-slate-950" : "bg-slate-800"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="font-mono text-sm text-emerald-400 font-bold">
          {encKey} → {map[encKey]}
        </div>
      </div>
    );
  }

  // 12. Default Network / Fiber / Global Village / Cloud — Interactive Packet Flow
  return (
    <div className="space-y-2.5">
      <svg viewBox="0 0 360 120" className="w-full h-32 rounded-xl bg-slate-900 border border-slate-800">
        <circle cx="60" cy="60" r="22" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="60" y="64" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">PC</text>
        <line x1="82" y1="60" x2="278" y2="60" stroke="#2dd4bf" strokeWidth="3" strokeDasharray="8 5">
          <animate attributeName="stroke-dashoffset" from="26" to="0" dur="0.9s" repeatCount="indefinite" />
        </line>
        {packetSent && (
          <circle r="7" fill="#fbbf24">
            <animateMotion dur="1.1s" repeatCount="indefinite" path="M 82 60 L 278 60" />
          </circle>
        )}
        <circle cx="300" cy="60" r="22" fill="#0f766e" stroke="#2dd4bf" strokeWidth="2.5" />
        <text x="300" y="64" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">Server</text>
      </svg>
      <button
        onClick={() => {
          setPacketSent((p) => !p);
          playCorrectSound();
        }}
        className="w-full py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold cursor-pointer"
      >
        {packetSent ? "ডেটা প্রবাহ থামাও" : "🚀 ডেটা প্যাকেট পাঠিয়ে দেখো"}
      </button>
    </div>
  );
}

export default function GlossaryModal({
  item,
  onClose,
}: {
  item: GlossaryItem;
  onClose: () => void;
}) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleSpeak = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      setSpeaking(true);
      speakExplanation(
        `${item.en}, মানে ${item.bn}। সহজ কথায়: ${item.simple} আসল ব্যবহার: ${item.pc} কীভাবে তৈরি হয়: ${item.prod}`
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => {
        stopSpeaking();
        onClose();
      }}
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-xs font-bold mb-1">
              {item.bn}
            </span>
            <h3 className="text-xl font-bold">{item.en}</h3>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleSpeak}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer ${
                speaking
                  ? "bg-rose-600 text-white"
                  : "bg-teal-700 text-white hover:bg-teal-600"
              }`}
            >
              {speaking ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" /> থামান
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" /> শুনুন
                </>
              )}
            </button>
            <button
              onClick={() => {
                stopSpeaking();
                onClose();
              }}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Topic-Specific Interactive Visual */}
        <TopicInteractiveVisual term={item.en} />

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
