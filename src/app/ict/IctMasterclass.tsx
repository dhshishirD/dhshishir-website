"use client";

import React, { useEffect, useState } from "react";

type GateName = "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR";

interface GateDef {
  eq: string;
  fn: (a: number, b: number) => number;
  single?: boolean;
  story: string;
}

const GATES: Record<GateName, GateDef> = {
  AND: {
    eq: "Y = A · B",
    fn: (a, b) => a & b,
    story: "কঠোর দারোয়ান: মা (A) এবং বাবা (B) দুজনই রাজি (1) হলেই বাতি জ্বলবে!",
  },
  OR: {
    eq: "Y = A + B",
    fn: (a, b) => a | b,
    story: "সহজ দারোয়ান: মা (A) অথবা বাবা (B) যেকোনো একজন রাজি (1) হলেই বাতি জ্বলবে!",
  },
  NOT: {
    eq: "Y = A'",
    fn: (a) => (a ? 0 : 1),
    single: true,
    story: "উল্টো দাদা: সুইচ বন্ধ (0) রাখলে বাতি জ্বলবে (1), চালু করলে নিভবে!",
  },
  NAND: {
    eq: "Y = (A · B)'",
    fn: (a, b) => (a & b ? 0 : 1),
    story: "AND-এর উল্টো: দুজনই 1 হলেই কেবল বাতি নিভবে (0)!",
  },
  NOR: {
    eq: "Y = (A + B)'",
    fn: (a, b) => (a | b ? 0 : 1),
    story: "OR-এর উল্টো: দুজনই 0 হলে তবেই বাতি জ্বলবে (1)!",
  },
  XOR: {
    eq: "Y = A ⊕ B",
    fn: (a, b) => a ^ b,
    story: "ঝগড়াটে গেট: দুজন আলাদা (0,1 বা 1,0) হলেই বাতি জ্বলবে!",
  },
};

const GLOSSARY_DATA = [
  {
    ch: "3",
    en: "Bit & Byte",
    bn: "বিট ও বাইট",
    pc: "RAM ও CPU-র ক্ষুদ্রতম ট্রানজিস্টর সুইচ (0/1)। ৮ বিটে ১ বাইট (যেমন অক্ষর A)।",
    prod: "সিলিকন ওয়েফারে MOSFET ট্রানজিস্টর দিয়ে তৈরি।",
  },
  {
    ch: "3",
    en: "Binary (Base 2)",
    bn: "বাইনারি",
    pc: "পুরো PC হার্ডওয়্যার (CPU, RAM, SSD) শুধুই 0 (0V) আর 1 (1.2V) বোঝে।",
    prod: "ইলেকট্রনিক সুইচ ON/OFF অবস্থা।",
  },
  {
    ch: "3",
    en: "Hexadecimal (Base 16)",
    bn: "হেক্সাডেসিমেল",
    pc: "RAM অ্যাড্রেস (0x7FFE), Wi-Fi MAC অ্যাড্রেস এবং ওয়েবসাইটের রঙ কোড (#FF5733)।",
    prod: "৪টি বাইনারি বিটকে একসাথে ছোট করে লেখার পদ্ধতি।",
  },
  {
    ch: "3",
    en: "Octal (Base 8)",
    bn: "অক্টাল",
    pc: "Linux/Mac-এ ফাইল পারমিশন (chmod 755) দিতে ব্যবহৃত হয়।",
    prod: "৩টি বাইনারি বিট একসাথে করে তৈরি।",
  },
  {
    ch: "3",
    en: "2's Complement",
    bn: "২-এর পরিপূরক",
    pc: "CPU-র ALU বিয়োগ করার আলাদা সার্কিট ছাড়াই যোগের সার্কিট দিয়ে বিয়োগ করে!",
    prod: "NOT গেট + ফুল অ্যাডার দিয়ে তৈরি।",
  },
  {
    ch: "3",
    en: "NAND / NOR (Universal)",
    bn: "সর্বজনীন গেট",
    pc: "পেনড্রাইভ ও SSD-এর নামই NAND Flash! চিপে AND-এর চেয়ে কম ট্রানজিস্টর লাগে।",
    prod: "মাত্র ৪টি CMOS ট্রানজিস্টরে তৈরি।",
  },
  {
    ch: "3",
    en: "Full Adder",
    bn: "ফুল অ্যাডার",
    pc: "৬৪-বিট CPU-তে ৬৪টি ফুল অ্যাডার পাশাপাশি বসে ১ সেকেন্ডে শত কোটি যোগ করে।",
    prod: "২টি XOR, ২টি AND ও ১টি OR গেট দিয়ে তৈরি।",
  },
  {
    ch: "3",
    en: "Encoder / Decoder",
    bn: "এনকোডার / ডিকোডার",
    pc: "কীবোর্ডে A চাপলে Encoder বাইনারি বানায়; ডিজিটাল ঘড়িতে Decoder সংখ্যা দেখায়।",
    prod: "OR ও AND গেটের সমন্বয়ে তৈরি।",
  },
  {
    ch: "1",
    en: "Virtual Reality (VR)",
    bn: "ভার্চুয়াল রিয়েলিটি",
    pc: "পাইলট ট্রেনিং ও 3D গেমিং (Meta Quest, Apple Vision Pro)।",
    prod: "হাই-রেজুলেশন স্ক্রিন, লেন্স ও জাইরোস্কোপ সেন্সর।",
  },
  {
    ch: "1",
    en: "Artificial Intelligence (AI)",
    bn: "কৃত্রিম বুদ্ধিমত্তা",
    pc: "ChatGPT, Google Translate, স্বয়ংক্রিয় Tesla গাড়ি।",
    prod: "শক্তিশালী GPU চিপে কোটি ডেটা দিয়ে Neural Network ট্রেনিং।",
  },
  {
    ch: "1",
    en: "Cryosurgery",
    bn: "ক্রায়োসার্জারি",
    pc: "রক্তপাত ছাড়াই ত্বকের টিউমার বা আঁচিল চিকিৎসা।",
    prod: "Cryoprobe নল দিয়ে -196°C তরল নাইট্রোজেন স্প্রে।",
  },
  {
    ch: "1",
    en: "Biometrics",
    bn: "বায়োমেট্রিক্স",
    pc: "ফোনের Fingerprint ও Face ID (৩০,০০০ ইনফ্রারেড ডট দিয়ে 3D মুখ স্ক্যান)।",
    prod: "আল্ট্রাসনিক বা ইনফ্রারেড সেন্সর।",
  },
  {
    ch: "1",
    en: "Genetic Engineering",
    bn: "জেনেটিক ইঞ্জিনিয়ারিং",
    pc: "ডায়াবেটিসের ইনসুলিন, গোল্ডেন রাইস ও পাটের জীবনরহস্য।",
    prod: "CRISPR/এনজাইম দিয়ে DNA কাটা-জোড়া।",
  },
  {
    ch: "1",
    en: "Nanotechnology",
    bn: "ন্যানোটেকনোলজি",
    pc: "আপনার ফোন/PC-র 3nm CPU চিপ এবং ক্যানসারের ন্যানো-ওষুধ!",
    prod: "10⁻⁹ মিটার স্কেলে EUV ফটোলিথোগ্রাফি।",
  },
];

const QUIZ_DATA = [
  {
    q: "১) (1010)₂ বাইনারি সংখ্যার Decimal মান কত?",
    opts: ["8", "10", "12"],
    ans: 1,
    exp: "8 + 0 + 2 + 0 = 10!",
  },
  {
    q: "২) কোন গেটে সব ইনপুট 1 হলেই কেবল আউটপুট 1 হয়?",
    opts: ["OR Gate", "AND Gate", "XOR Gate"],
    ans: 1,
    exp: "AND হলো কঠোর দারোয়ান!",
  },
  {
    q: "৩) রক্তপাত ছাড়াই ঠান্ডা গ্যাসে অপারেশনকে কী বলে?",
    opts: ["Cryosurgery", "Robotics", "Biometrics"],
    ans: 0,
    exp: "Cryo মানেই বরফ/ঠান্ডা চিকিৎসা।",
  },
  {
    q: "৪) কোন দুটি সর্বজনীন গেট দিয়ে সব গেট বানানো যায়?",
    opts: ["AND ও OR", "NAND ও NOR", "XOR ও NOT"],
    ans: 1,
    exp: "NAND এবং NOR হলো সর্বজনীন গেট!",
  },
  {
    q: "৫) মানুষের ভাষা (কীবোর্ড) থেকে কম্পিউটারের ভাষায় নেয় কে?",
    opts: ["Decoder", "Encoder", "Half Adder"],
    ans: 1,
    exp: "Encoder (2ⁿ → n) মানুষের ভাষাকে বাইনারিতে নেয়।",
  },
];

const SLIDE_TITLES = [
  "১. মূল ধারণা",
  "২. Binary সুইচ",
  "৩. রূপান্তর ল্যাব",
  "৪. ২-এর পরিপূরক",
  "৫. লজিক গেট",
  "৬. LEGO ও সার্কিট",
  "৭. Chapter 1 (ছবি)",
  "৮. বাংলা Glossary",
  "৯. বোর্ড CQ",
  "১০. মিনি কুইজ",
];

export default function IctMasterclass() {
  const [slide, setSlide] = useState(0);
  const [bits, setBits] = useState<number[]>([0, 1, 0, 1]);
  const [convVal, setConvVal] = useState<number>(25);
  const [twosA, setTwosA] = useState<number>(12);
  const [twosB, setTwosB] = useState<number>(5);
  const [activeGate, setActiveGate] = useState<GateName>("AND");
  const [inA, setInA] = useState<number>(1);
  const [inB, setInB] = useState<number>(0);
  const [gFilter, setGFilter] = useState<"all" | "1" | "3">("all");
  const [gSearch, setGSearch] = useState<string>("");
  const [showSol1, setShowSol1] = useState(false);
  const [showSol2, setShowSol2] = useState(false);
  const [quizPicked, setQuizPicked] = useState<Record<number, number>>({});

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowRight") setSlide((s) => Math.min(9, s + 1));
      if (e.key === "ArrowLeft") setSlide((s) => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Binary Bulbs math
  const weights = [8, 4, 2, 1];
  const decimalOut = bits.reduce((acc, b, i) => acc + (b ? weights[i] : 0), 0);
  const activeParts = weights.filter((_, i) => bits[i] === 1);

  // Conversion Ladder math
  const safeConv = Math.max(1, Math.min(255, convVal || 1));
  const ladderRows: { temp: number; q: number; r: number }[] = [];
  let t = safeConv;
  while (t > 0) {
    ladderRows.push({ temp: t, q: Math.floor(t / 2), r: t % 2 });
    t = Math.floor(t / 2);
  }
  const convBin = ladderRows
    .map((x) => x.r)
    .reverse()
    .join("");
  const pad3 = convBin.padStart(Math.ceil(convBin.length / 3) * 3, "0");
  const octGroups: { g: string; v: number }[] = [];
  for (let i = 0; i < pad3.length; i += 3) {
    const g = pad3.slice(i, i + 3);
    octGroups.push({ g, v: parseInt(g, 2) });
  }
  const pad4 = convBin.padStart(Math.ceil(convBin.length / 4) * 4, "0");
  const hexGroups: { g: string; v: string }[] = [];
  for (let i = 0; i < pad4.length; i += 4) {
    const g = pad4.slice(i, i + 4);
    hexGroups.push({ g, v: parseInt(g, 2).toString(16).toUpperCase() });
  }

  // 2's Complement math
  const safeA = Math.max(1, Math.min(120, twosA || 12));
  const safeB = Math.max(1, Math.min(120, twosB || 5));
  const binA = safeA.toString(2).padStart(8, "0");
  const binB = safeB.toString(2).padStart(8, "0");
  const onesB = binB
    .split("")
    .map((c) => (c === "0" ? "1" : "0"))
    .join("");
  const twosBVal = ((parseInt(onesB, 2) + 1) & 0xff)
    .toString(2)
    .padStart(8, "0");
  const twosSum = safeA + parseInt(twosBVal, 2);
  const hasCarry = twosSum >= 256;
  const res8 = (twosSum & 0xff).toString(2).padStart(8, "0");

  // Gate Lab
  const gateInfo = GATES[activeGate];
  const gateOut = gateInfo.fn(inA, inB);
  const truthRows = gateInfo.single
    ? [[0], [1]]
    : [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1],
      ];

  // Quiz score
  const quizScore = QUIZ_DATA.reduce(
    (acc, item, idx) => acc + (quizPicked[idx] === item.ans ? 1 : 0),
    0
  );

  // Glossary filter
  const filteredGlossary = GLOSSARY_DATA.filter(
    (item) =>
      (gFilter === "all" || item.ch === gFilter) &&
      `${item.en} ${item.bn} ${item.pc} ${item.prod}`
        .toLowerCase()
        .includes(gSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
              ICT
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold truncate">
                HSC ICT সহজ পাঠ (Chapter 1 &amp; 3)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Class 5 Style Visuals • Real PC Glossary • Board CQ • Quiz
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSlide((s) => Math.max(0, s - 1))}
              disabled={slide === 0}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold hover:opacity-80 disabled:opacity-35 cursor-pointer"
            >
              ← আগের
            </button>
            <span className="text-xs font-mono tabular-nums px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              {slide + 1} / 10
            </span>
            <button
              onClick={() => setSlide((s) => Math.min(9, s + 1))}
              disabled={slide === 9}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 disabled:opacity-35 cursor-pointer"
            >
              পরের →
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-2.5 space-y-2">
          <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${((slide + 1) / 10) * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap pb-0.5">
            {SLIDE_TITLES.map((title, idx) => (
              <button
                key={title}
                onClick={() => setSlide(idx)}
                className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer transition ${
                  idx === slide
                    ? "bg-indigo-600 text-white font-bold"
                    : "border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {title}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Stage */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6">
        {/* SLIDE 1 */}
        {slide === 0 && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-6 shadow-sm">
            <div className="text-center space-y-2">
              <span className="inline-block px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/50 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Half-Yearly Exam Complete Pack
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold">
                ICT-এর ২টি জগতের গল্প
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                মুখস্থ করার আগে ছবি দেখে বুঝে নাও—আমাদের পুরো পরীক্ষায় শুধু এই ২টি জগৎ আছে।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-slate-50 dark:bg-slate-950 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-600 text-white">
                    Chapter 1
                  </span>
                  <span className="text-xs text-slate-500">সময় দেবে: ২০%</span>
                </div>
                <h3 className="text-lg font-bold">
                  বাইরের জাদুর জগৎ (Technology)
                </h3>
                <svg viewBox="0 0 320 140" className="w-full h-36">
                  <ellipse
                    cx="160"
                    cy="70"
                    rx="125"
                    ry="42"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.2"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="160"
                    cy="70"
                    r="44"
                    fill="#4f46e5"
                    fillOpacity="0.14"
                    stroke="#4f46e5"
                    strokeWidth="2.5"
                  />
                  <text
                    x="160"
                    y="75"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="13"
                    fontWeight="bold"
                  >
                    বিশ্বগ্রাম
                  </text>
                  <rect
                    x="18"
                    y="20"
                    width="70"
                    height="28"
                    rx="8"
                    fill="currentColor"
                    fillOpacity="0.06"
                    stroke="#4f46e5"
                    strokeWidth="1.5"
                  />
                  <text
                    x="53"
                    y="38"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    VR &amp; AI
                  </text>
                  <rect
                    x="232"
                    y="20"
                    width="72"
                    height="28"
                    rx="8"
                    fill="currentColor"
                    fillOpacity="0.06"
                    stroke="#4f46e5"
                    strokeWidth="1.5"
                  />
                  <text
                    x="268"
                    y="38"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    Robotics
                  </text>
                  <rect
                    x="18"
                    y="96"
                    width="76"
                    height="28"
                    rx="8"
                    fill="currentColor"
                    fillOpacity="0.06"
                    stroke="#4f46e5"
                    strokeWidth="1.5"
                  />
                  <text
                    x="56"
                    y="114"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    Biometrics
                  </text>
                  <rect
                    x="226"
                    y="96"
                    width="78"
                    height="28"
                    rx="8"
                    fill="currentColor"
                    fillOpacity="0.06"
                    stroke="#4f46e5"
                    strokeWidth="1.5"
                  />
                  <text
                    x="265"
                    y="114"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    Cryo/Nano
                  </text>
                </svg>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  মানুষের জীবন সহজ করতে বিজ্ঞান কী কী আধুনিক যন্ত্র ও চিকিৎসা তৈরি করেছে—গল্পের মতো বুঝে পড়বে।
                </p>
              </div>

              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-slate-50 dark:bg-slate-950 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-600 text-white">
                    Chapter 3
                  </span>
                  <span className="text-xs text-slate-500">
                    সময় দেবে: ৮০% (ম্যাথ + লজিক)
                  </span>
                </div>
                <h3 className="text-lg font-bold">
                  কম্পিউটারের ভেতরের মগজ (CPU)
                </h3>
                <svg viewBox="0 0 320 140" className="w-full h-36">
                  <path
                    d="M 30 45 L 95 45 L 115 60"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 30 95 L 95 95 L 115 80"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 205 60 L 235 45 L 290 45"
                    fill="none"
                    stroke="#4f46e5"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 205 80 L 235 95 L 290 95"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="115"
                    y="30"
                    width="90"
                    height="80"
                    rx="12"
                    fill="#4f46e5"
                    fillOpacity="0.1"
                    stroke="#4f46e5"
                    strokeWidth="2.5"
                  />
                  <text
                    x="160"
                    y="67"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="13"
                    fontWeight="bold"
                  >
                    0 &amp; 1
                  </text>
                  <text
                    x="160"
                    y="84"
                    textAnchor="middle"
                    fill="currentColor"
                    opacity="0.7"
                    fontSize="12"
                  >
                    Logic
                  </text>
                  <text
                    x="20"
                    y="36"
                    fill="#f59e0b"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    Binary
                  </text>
                  <text
                    x="20"
                    y="114"
                    fill="#10b981"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    2&apos;s Comp
                  </text>
                  <text
                    x="242"
                    y="36"
                    fill="#4f46e5"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    Gates
                  </text>
                  <text
                    x="242"
                    y="114"
                    fill="#10b981"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    Adder
                  </text>
                </svg>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  কম্পিউটার কীভাবে শুধু 0 আর 1 (সুইচ ON/OFF) দিয়ে সব হিসাব আর লজিকের সিদ্ধান্ত নেয়।
                </p>
              </div>
            </div>
          </section>
        )}

        {/* SLIDE 2: Binary Bulbs */}
        {slide === 1 && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-5 shadow-sm">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Chapter 3 • সংখ্যা পদ্ধতি (Interactive Lab)
              </span>
              <h2 className="text-xl sm:text-2xl font-bold">
                কম্পিউটারের ৪টি জাদুর বাল্ব (8 - 4 - 2 - 1)
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                বাল্বগুলোতে ক্লিক করে ON (1) বা OFF (0) করে দেখো সংখ্যা কীভাবে বদলায়!
              </p>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-slate-50 dark:bg-slate-950 space-y-5">
              <div className="grid grid-cols-4 gap-3 sm:gap-4">
                {bits.map((bit, i) => (
                  <button
                    key={weights[i]}
                    onClick={() =>
                      setBits((prev) =>
                        prev.map((v, idx) => (idx === i ? (v ? 0 : 1) : v))
                      )
                    }
                    className={`p-3 rounded-2xl border cursor-pointer transition flex flex-col items-center gap-1.5 bg-white dark:bg-slate-900 ${
                      bit
                        ? "border-amber-500 shadow-md"
                        : "border-slate-200 dark:border-slate-800 opacity-75"
                    }`}
                  >
                    <span className="text-xs font-mono font-bold text-slate-500">
                      মান: {weights[i]}
                    </span>
                    <svg
                      viewBox="0 0 60 76"
                      className={`w-12 h-16 ${
                        bit ? "drop-shadow-[0_0_12px_rgba(245,158,11,0.8)]" : ""
                      }`}
                    >
                      <path
                        d="M 30 8 C 16 8 10 20 12 31 C 14 39 20 43 20 49 L 40 49 C 40 43 46 39 48 31 C 50 20 44 8 30 8 Z"
                        fill="#f59e0b"
                        fillOpacity={bit ? 0.5 : 0.05}
                        stroke={bit ? "#f59e0b" : "#94a3b8"}
                        strokeWidth="2.2"
                      />
                      <path
                        d="M 24 49 L 25 32 L 30 37 L 35 32 L 36 49"
                        fill="none"
                        stroke={bit ? "currentColor" : "#94a3b8"}
                        strokeWidth="1.8"
                      />
                      <rect
                        x="21"
                        y="51"
                        width="18"
                        height="5"
                        rx="2"
                        fill="#94a3b8"
                      />
                      <rect
                        x="22"
                        y="58"
                        width="16"
                        height="5"
                        rx="2"
                        fill="#94a3b8"
                      />
                    </svg>
                    <span
                      className={`px-2.5 py-0.5 rounded-md font-mono text-sm font-bold ${
                        bit
                          ? "bg-amber-500 text-white"
                          : "border border-slate-300 dark:border-slate-700 text-slate-500"
                      }`}
                    >
                      {bit} ({bit ? "ON" : "OFF"})
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-around gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="text-center px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500">
                    Binary (কম্পিউটারের ভাষা)
                  </div>
                  <div className="text-2xl sm:text-3xl font-mono font-bold text-indigo-600 dark:text-indigo-400 tracking-widest">
                    {bits.join("")}
                  </div>
                </div>
                <div className="text-2xl font-bold text-slate-400">=</div>
                <div className="text-center px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500">
                    Decimal (আমাদের সংখ্যা)
                  </div>
                  <div className="text-2xl sm:text-3xl font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {decimalOut}
                  </div>
                </div>
              </div>
              <p className="text-center text-xs sm:text-sm font-mono font-semibold">
                {activeParts.length
                  ? `হিসাব: ${activeParts.join(" + ")} = ${decimalOut}`
                  : "সব সুইচ বন্ধ (OFF), তাই যোগফল = 0"}
              </p>
            </div>
          </section>
        )}

        {/* SLIDE 3: Live Conversion */}
        {slide === 2 && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-5 shadow-sm">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Chapter 3 • লাইভ রূপান্তর ক্যালকুলেটর
              </span>
              <h2 className="text-xl sm:text-2xl font-bold">
                যেকোনো সংখ্যা দাও — ২ দিয়ে ভাগ খেলা দেখো!
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-950 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-bold">
                    Decimal সংখ্যা লিখো (১–২৫৫):
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={255}
                    value={convVal}
                    onChange={(e) => setConvVal(Number(e.target.value))}
                    className="w-24 px-3 py-1.5 rounded-lg border border-indigo-500 bg-white dark:bg-slate-900 font-mono text-sm font-bold text-center"
                  />
                </div>
                <div className="space-y-1.5 font-mono text-xs sm:text-sm">
                  {ladderRows.map((row, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                    >
                      <span>
                        2 | <strong>{row.temp}</strong> → ভাগফল {row.q}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold">
                        ভাগশেষ = {row.r}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  নিচ থেকে উপরে: ({safeConv})₁₀ = ({convBin})₂
                </div>
              </div>

              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-950 space-y-4">
                <h3 className="text-sm font-bold">
                  অটো ৩-বিট (Octal) ও ৪-বিট (Hex) শর্টকাট
                </h3>
                <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    Octal = ডান থেকে ৩ বিট গ্রুপ (4 2 1)
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
                    {octGroups.map((og, i) => (
                      <div
                        key={i}
                        className="px-2.5 py-1.5 rounded-lg border border-indigo-500 text-center"
                      >
                        <div className="font-bold">{og.g}</div>
                        <div className="text-emerald-600 font-bold">
                          = {og.v}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-center text-xs font-bold">
                    Octal: ({octGroups.map((x) => x.v).join("")})₈
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                  <div className="text-xs font-bold text-amber-600 dark:text-amber-400">
                    Hexadecimal = ডান থেকে ৪ বিট গ্রুপ (8 4 2 1)
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
                    {hexGroups.map((hg, i) => (
                      <div
                        key={i}
                        className="px-2.5 py-1.5 rounded-lg border border-amber-500 text-center"
                      >
                        <div className="font-bold">{hg.g}</div>
                        <div className="text-emerald-600 font-bold">
                          = {hg.v}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="text-center text-xs font-bold">
                    Hexadecimal: ({hexGroups.map((x) => x.v).join("")})₁₆
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SLIDE 4: 2's Complement */}
        {slide === 3 && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  Chapter 3 • নিশ্চিত CQ টপিক
                </span>
                <h2 className="text-xl sm:text-2xl font-bold">
                  ২-এর পরিপূরক: &quot;উল্টো মুখোশ খেলা&quot;
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={twosA}
                  onChange={(e) => setTwosA(Number(e.target.value))}
                  className="w-16 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center font-bold"
                />
                <span className="font-bold">-</span>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={twosB}
                  onChange={(e) => setTwosB(Number(e.target.value))}
                  className="w-16 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-600 text-white">
                  ধাপ ১
                </span>
                <div className="text-sm font-bold">৮-বিট সাজানো</div>
                <div className="font-mono text-xs space-y-1">
                  <div>
                    +{safeA} ={" "}
                    <span className="text-emerald-600 font-bold">{binA}</span>
                  </div>
                  <div>
                    +{safeB} ={" "}
                    <span className="text-amber-600 font-bold">{binB}</span>
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-500 text-white">
                  ধাপ ২
                </span>
                <div className="text-sm font-bold">১-এর পরিপূরক</div>
                <div className="font-mono text-xs space-y-1">
                  <div>
                    উল্টে ={" "}
                    <span className="text-indigo-600 font-bold">{onesB}</span>
                  </div>
                  <div className="text-slate-500">সব 0→1 এবং 1→0</div>
                </div>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-600 text-white">
                  ধাপ ৩
                </span>
                <div className="text-sm font-bold">
                  ২-এর পরিপূরক (-{safeB})
                </div>
                <div className="font-mono text-xs space-y-1">
                  <div>
                    +1 যোগ ={" "}
                    <span className="text-rose-600 font-bold">{twosBVal}</span>
                  </div>
                  <div className="text-slate-500">কম্পিউটারের -{safeB}</div>
                </div>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-600 text-white">
                  ধাপ ৪
                </span>
                <div className="text-sm font-bold">যোগ ({safeA - safeB})</div>
                <div className="font-mono text-xs space-y-0.5">
                  <div>
                    {binA} (+{safeA})
                  </div>
                  <div>
                    {twosBVal} (-{safeB})
                  </div>
                  <div className="border-t border-slate-300 dark:border-slate-700 pt-1">
                    {hasCarry && (
                      <span className="line-through text-rose-500 mr-0.5">1</span>
                    )}
                    <span className="font-bold text-emerald-600">{res8}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SLIDE 5: PCB Gate Lab */}
        {slide === 4 && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-5 shadow-sm">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Chapter 3 • PCB সার্কিট ল্যাব
              </span>
              <h2 className="text-xl sm:text-2xl font-bold">
                লজিক গেট = বাস্তব সার্কিট ও দারোয়ান!
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(GATES) as GateName[]).map((name) => (
                <button
                  key={name}
                  onClick={() => setActiveGate(name)}
                  className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${
                    activeGate === name
                      ? "bg-indigo-600 text-white font-bold"
                      : "border border-slate-200 dark:border-slate-700 font-semibold"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-slate-950">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div className="space-y-3">
                  <div className="text-xs font-bold text-slate-500">
                    সুইচ টিপে দেখো:
                  </div>
                  <button
                    onClick={() => setInA((v) => (v ? 0 : 1))}
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm font-bold cursor-pointer"
                  >
                    <span>সুইচ A</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-md ${
                        inA
                          ? "bg-emerald-600 text-white"
                          : "border border-slate-300 dark:border-slate-700"
                      }`}
                    >
                      {inA} ({inA ? "ON" : "OFF"})
                    </span>
                  </button>
                  {!gateInfo.single && (
                    <button
                      onClick={() => setInB((v) => (v ? 0 : 1))}
                      className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm font-bold cursor-pointer"
                    >
                      <span>সুইচ B</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-md ${
                          inB
                            ? "bg-emerald-600 text-white"
                            : "border border-slate-300 dark:border-slate-700"
                        }`}
                      >
                        {inB} ({inB ? "ON" : "OFF"})
                      </span>
                    </button>
                  )}
                </div>

                <div className="flex flex-col items-center justify-center">
                  <svg viewBox="0 0 240 130" className="w-full max-w-[260px] h-32">
                    <line
                      x1="10"
                      y1={gateInfo.single ? 65 : 42}
                      x2="68"
                      y2={gateInfo.single ? 65 : 42}
                      stroke={inA ? "#10b981" : "#94a3b8"}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    {!gateInfo.single && (
                      <line
                        x1="10"
                        y1="88"
                        x2="68"
                        y2="88"
                        stroke={inB ? "#10b981" : "#94a3b8"}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    )}
                    <line
                      x1="152"
                      y1="65"
                      x2="195"
                      y2="65"
                      stroke={gateOut ? "#10b981" : "#94a3b8"}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    {(activeGate === "AND" || activeGate === "NAND") && (
                      <>
                        <path
                          d="M 68 28 L 108 28 A 37 37 0 0 1 108 102 L 68 102 Z"
                          fill="currentColor"
                          fillOpacity="0.06"
                          stroke="#4f46e5"
                          strokeWidth="3"
                        />
                        {activeGate === "NAND" && (
                          <circle
                            cx="150"
                            cy="65"
                            r="5"
                            fill="white"
                            stroke="#4f46e5"
                            strokeWidth="2.5"
                          />
                        )}
                      </>
                    )}
                    {(activeGate === "OR" ||
                      activeGate === "NOR" ||
                      activeGate === "XOR") && (
                      <>
                        {activeGate === "XOR" && (
                          <path
                            d="M 60 28 Q 76 65 60 102"
                            fill="none"
                            stroke="#4f46e5"
                            strokeWidth="3"
                          />
                        )}
                        <path
                          d="M 68 28 Q 84 65 68 102 Q 124 102 144 65 Q 124 28 68 28 Z"
                          fill="currentColor"
                          fillOpacity="0.06"
                          stroke="#4f46e5"
                          strokeWidth="3"
                        />
                        {activeGate === "NOR" && (
                          <circle
                            cx="150"
                            cy="65"
                            r="5"
                            fill="white"
                            stroke="#4f46e5"
                            strokeWidth="2.5"
                          />
                        )}
                      </>
                    )}
                    {activeGate === "NOT" && (
                      <>
                        <polygon
                          points="68,28 68,102 140,65"
                          fill="currentColor"
                          fillOpacity="0.06"
                          stroke="#4f46e5"
                          strokeWidth="3"
                        />
                        <circle
                          cx="146"
                          cy="65"
                          r="5"
                          fill="white"
                          stroke="#4f46e5"
                          strokeWidth="2.5"
                        />
                      </>
                    )}
                    <text
                      x="104"
                      y="69"
                      textAnchor="middle"
                      fill="currentColor"
                      fontSize="12"
                      fontWeight="bold"
                    >
                      {activeGate}
                    </text>
                    <circle
                      cx="212"
                      cy="65"
                      r="14"
                      fill={gateOut ? "#10b981" : "transparent"}
                      stroke={gateOut ? "#10b981" : "#94a3b8"}
                      strokeWidth="2.5"
                    />
                    <text
                      x="212"
                      y="69"
                      textAnchor="middle"
                      fill={gateOut ? "#ffffff" : "#94a3b8"}
                      fontSize="12"
                      fontWeight="bold"
                    >
                      {gateOut}
                    </text>
                  </svg>
                  <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {gateInfo.eq}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs leading-relaxed">
                    {gateInfo.story}
                  </div>
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden text-xs font-mono">
                    <div
                      className={`grid ${
                        gateInfo.single ? "grid-cols-2" : "grid-cols-3"
                      } bg-slate-100 dark:bg-slate-800 px-3 py-1.5 font-bold text-center`}
                    >
                      <div>A</div>
                      {!gateInfo.single && <div>B</div>}
                      <div>Y</div>
                    </div>
                    {truthRows.map((r, ri) => {
                      const match = gateInfo.single
                        ? r[0] === inA
                        : r[0] === inA && r[1] === inB;
                      const y = gateInfo.fn(r[0], r[1] ?? 0);
                      return (
                        <div
                          key={ri}
                          className={`grid ${
                            gateInfo.single ? "grid-cols-2" : "grid-cols-3"
                          } px-3 py-1 text-center border-t border-slate-200 dark:border-slate-800 ${
                            match
                              ? "bg-indigo-50 dark:bg-indigo-950/60 font-bold text-indigo-600 dark:text-indigo-400"
                              : "text-slate-500"
                          }`}
                        >
                          <div>{r[0]}</div>
                          {!gateInfo.single && <div>{r[1]}</div>}
                          <div>{y}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SLIDE 6: Universal Gates & Half Adder */}
        {slide === 5 && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-5 shadow-sm">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Chapter 3 • সর্বজনীন গেট ও কম্বিনেশনাল সার্কিট
              </span>
              <h2 className="text-xl sm:text-2xl font-bold">
                LEGO ব্লক (NAND) ও Half Adder সার্কিট
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3">
                <h3 className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  সর্বজনীন গেট (LEGO ট্রিক) ও ডি-মরগ্যানের সূত্র
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  শুধু <strong>NAND</strong> বা শুধু <strong>NOR</strong> দিয়েই দুনিয়ার সব গেট বানানো যায়।
                </p>
                <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-xs space-y-1">
                  <div className="font-bold">ডি-মরগ্যানের জাদুর সূত্র:</div>
                  <div>1) (A · B)&apos; = A&apos; + B&apos;</div>
                  <div>2) (A + B)&apos; = A&apos; · B&apos;</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3">
                <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  Half Adder, Encoder &amp; Decoder
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <strong>Half Adder:</strong>{" "}
                    <span className="font-mono">Sum = A ⊕ B</span> |{" "}
                    <span className="font-mono">Carry = A · B</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <strong>Encoder (2ⁿ → n):</strong> মানুষের ভাষা → কম্পিউটারের বাইনারি।
                  </div>
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <strong>Decoder (n → 2ⁿ):</strong> কম্পিউটারের বাইনারি → মানুষের বোঝার ভাষা।
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SLIDE 7: Chapter 1 Cards */}
        {slide === 6 && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-5 shadow-sm">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Chapter 1 • বিশ্ব ও বাংলাদেশ প্রেক্ষিত
              </span>
              <h2 className="text-xl sm:text-2xl font-bold">
                ভবিষ্যতের ৮টি জাদুর প্রযুক্তি (১ লাইনের ক্লু)
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
              {[
                ["🥽 Virtual Reality (VR)", "জাদুর চশমায় নকল 3D জগৎ। ক্লু: পাইলট ট্রেনিং।"],
                ["🧠 Artificial Intelligence", "যন্ত্রের মানুষের মতো বুদ্ধি। ক্লু: চ্যাটবট, অটো গাড়ি।"],
                ["🤖 Robotics", "কাজ করা যন্ত্রমানব। ক্লু: কারখানা ও ঝুঁকিপূর্ণ কাজ।"],
                ["❄️ Cryosurgery", "বরফ-ঠান্ডায় রক্তপাতহীন অপারেশন। ক্লু: তরল নাইট্রোজেন।"],
                ["☝️ Biometrics", "শরীর দিয়ে মানুষ শনাক্ত। ক্লু: আঙুলের ছাপ, Face ID।"],
                ["🧬 Bioinformatics", "কম্পিউটারে জীববিজ্ঞানের ডেটা। ক্লু: DNA সিকোয়েন্সিং।"],
                ["🌾 Genetic Engineering", "DNA বদলে উন্নত ফসল/ওষুধ। ক্লু: GMO ধান, ইনসুলিন।"],
                ["🔬 Nanotechnology", "10⁻⁹m পর্যায়ে কাজ। ক্লু: 3nm চিপ ও ন্যানো-ওষুধ।"],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-1.5"
                >
                  <div className="font-bold text-sm text-indigo-600 dark:text-indigo-400">
                    {title}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">{desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SLIDE 8: Searchable Real PC Glossary */}
        {slide === 7 && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  Glossary • বাংলা বানান ও আসল PC-তে ব্যবহার
                </span>
                <h2 className="text-xl sm:text-2xl font-bold">
                  সব টার্মের বাংলা বানান, উৎপাদন ও আসল উদাহরণ
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {(["all", "1", "3"] as const).map((k) => (
                  <button
                    key={k}
                    onClick={() => setGFilter(k)}
                    className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer ${
                      gFilter === k
                        ? "bg-indigo-600 text-white font-bold"
                        : "border border-slate-200 dark:border-slate-700 font-semibold"
                    }`}
                  >
                    {k === "all" ? "সব" : `Ch ${k}`}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="text"
              value={gSearch}
              onChange={(e) => setGSearch(e.target.value)}
              placeholder="টার্ম খুঁজুন (যেমন: Hex, NAND, Cryo, 2's)..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredGlossary.map((item) => (
                <div
                  key={item.en}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-indigo-600 dark:text-indigo-400">
                      {item.en}
                    </span>
                    <span className="px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 font-semibold">
                      {item.bn} (Ch {item.ch})
                    </span>
                  </div>
                  <div>
                    <strong>আসল ব্যবহার:</strong> {item.pc}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">
                    <strong>কীভাবে তৈরি:</strong> {item.prod}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SLIDE 9: Board CQ */}
        {slide === 8 && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-5 shadow-sm">
            <div>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Exam Prep • সৃজনশীল (CQ) প্র্যাকটিস
              </span>
              <h2 className="text-xl sm:text-2xl font-bold">
                পরীক্ষায় যেভাবে প্রশ্ন আসে (সমাধানসহ)
              </h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2.5">
                <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  নমুনা CQ ১ (Chapter 3 — ২-এর পরিপূরক)
                </div>
                <p className="text-xs sm:text-sm">
                  <strong>উদ্দীপক:</strong> রাহুল (25)₁₀ টাকা এবং করিম (15)₁₀ টাকা দিয়ে একটি বই কিনল। কম্পিউটারের ভাষায় যোগের মাধ্যমে তাদের টাকার পার্থক্য বের করো।
                </p>
                <button
                  onClick={() => setShowSol1((v) => !v)}
                  className="px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold cursor-pointer"
                >
                  {showSol1 ? "সমাধান লুকাও" : "সমাধান দেখো"}
                </button>
                {showSol1 && (
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono space-y-1">
                    <div>+25 (8-bit) = 00011001</div>
                    <div>
                      +15 (8-bit) = 00001111 → 1&apos;s = 11110000 → 2&apos;s (-15) = 11110001
                    </div>
                    <div>
                      যোগ: 00011001 + 11110001 = (1)00001010 → ক্যারি 1 বাদ দিয়ে উত্তর = 00001010₂ = (10)₁₀ টাকা।
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2.5">
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  নমুনা CQ ২ (Chapter 1 — প্রযুক্তি শনাক্তকরণ)
                </div>
                <p className="text-xs sm:text-sm">
                  <strong>উদ্দীপক:</strong> ডা. হাসান রক্তপাত ছাড়াই তরল নাইট্রোজেন ব্যবহার করে রোগীর ত্বকের আঁচিল অপসারণ করলেন। অন্যদিকে হাসপাতালের গেটে আঙুলের ছাপ দিয়ে চিকিৎসকরা প্রবেশ করেন।
                </p>
                <button
                  onClick={() => setShowSol2((v) => !v)}
                  className="px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold cursor-pointer"
                >
                  {showSol2 ? "সমাধান লুকাও" : "সমাধান দেখো"}
                </button>
                {showSol2 && (
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                    <div>
                      ১) রক্তপাত ছাড়া তরল নাইট্রোজেনের চিকিৎসা:{" "}
                      <strong>Cryosurgery (ক্রায়োসার্জারি)</strong>।
                    </div>
                    <div>
                      ২) গেটে আঙুলের ছাপ দিয়ে প্রবেশ:{" "}
                      <strong>Biometrics (বায়োমেট্রিক্স)</strong>।
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* SLIDE 10: Mini Quiz */}
        {slide === 9 && (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  Self-Check • নিজেই যাচাই করো
                </span>
                <h2 className="text-xl sm:text-2xl font-bold">
                  চলো দেখি কতটুকু শিখলাম!
                </h2>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-bold">
                স্কোর: {quizScore} / {QUIZ_DATA.length}
              </div>
            </div>

            <div className="space-y-3.5">
              {QUIZ_DATA.map((item, qi) => {
                const picked = quizPicked[qi];
                const isCorrect = picked === item.ans;
                return (
                  <div
                    key={qi}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2"
                  >
                    <div className="text-sm font-bold">{item.q}</div>
                    <div className="flex flex-wrap gap-2">
                      {item.opts.map((opt, oi) => (
                        <button
                          key={opt}
                          onClick={() =>
                            setQuizPicked((prev) => ({ ...prev, [qi]: oi }))
                          }
                          className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                            picked === oi
                              ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60"
                              : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {picked !== undefined && (
                      <div
                        className={`text-xs font-semibold ${
                          isCorrect
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {isCorrect
                          ? `✅ দারুণ! ${item.exp}`
                          : `❌ আরেকটু ভাবো! সঠিক: ${item.opts[item.ans]} (${item.exp})`}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
