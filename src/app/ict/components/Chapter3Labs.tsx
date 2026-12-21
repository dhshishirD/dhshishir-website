"use client";

import React, { useState } from "react";

type GateName = "AND" | "OR" | "NOT" | "NAND" | "NOR" | "XOR";

const GATES: Record<
  GateName,
  { eq: string; fn: (a: number, b: number) => number; single?: boolean; story: string }
> = {
  AND: {
    eq: "Y = A · B",
    fn: (a, b) => a & b,
    story: "কঠোর দারোয়ান: মা (A) এবং বাবা (B) দুজনই রাজি (1) হলেই বাতি জ্বলবে!",
  },
  OR: {
    eq: "Y = A + B",
    fn: (a, b) => a | b,
    story: "সহজ দারোয়ান: যেকোনো একজন রাজি (1) হলেই বাতি জ্বলবে!",
  },
  NOT: {
    eq: "Y = A'",
    fn: (a) => (a ? 0 : 1),
    single: true,
    story: "উল্টো দাদা: সুইচ বন্ধ (0) রাখলে বাতি জ্বলবে (1)!",
  },
  NAND: {
    eq: "Y = (A · B)'",
    fn: (a, b) => (a & b ? 0 : 1),
    story: "AND-এর উল্টো: দুজনই 1 হলেই কেবল বাতি নিভবে!",
  },
  NOR: {
    eq: "Y = (A + B)'",
    fn: (a, b) => (a | b ? 0 : 1),
    story: "OR-এর উল্টো: দুজনই 0 হলে তবেই বাতি জ্বলবে!",
  },
  XOR: {
    eq: "Y = A ⊕ B",
    fn: (a, b) => a ^ b,
    story: "ঝগড়াটে গেট: দুজন আলাদা হলেই বাতি জ্বলবে!",
  },
};

export default function Chapter3Labs() {
  const [bits, setBits] = useState([0, 1, 0, 1]);
  const [convVal, setConvVal] = useState(25);
  const [twosA, setTwosA] = useState(12);
  const [twosB, setTwosB] = useState(5);
  const [activeGate, setActiveGate] = useState<GateName>("AND");
  const [inA, setInA] = useState(1);
  const [inB, setInB] = useState(0);

  // Random Math Practice Generator
  const [probNum, setProbNum] = useState(19);
  const [userAns, setUserAns] = useState("");
  const [checkMsg, setCheckMsg] = useState<string | null>(null);

  // Binary Addition Practice
  const [binAddA, setBinAddA] = useState(11);
  const [binAddB, setBinAddB] = useState(13);
  const [binAddAns, setBinAddAns] = useState("");
  const [binAddMsg, setBinAddMsg] = useState<string | null>(null);

  // Fractional Decimal -> Binary
  const [fracDec, setFracDec] = useState<number>(12.625);

  // Step-by-Step 2's Complement Practice
  const [tcA, setTcA] = useState(14);
  const [tcB, setTcB] = useState(6);
  const [in1s, setIn1s] = useState("");
  const [in2s, setIn2s] = useState("");
  const [inSum, setInSum] = useState("");
  const [tcResult, setTcResult] = useState<{
    ok1: boolean;
    ok2: boolean;
    okSum: boolean;
    exp1: string;
    exp2: string;
    expSum: string;
  } | null>(null);

  const weights = [8, 4, 2, 1];
  const decimalOut = bits.reduce((acc, b, i) => acc + (b ? weights[i] : 0), 0);

  // Conversion Ladder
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

  // 2's Complement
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
  const res8 = (twosSum & 0xff).toString(2).padStart(8, "0");

  // Gate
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

  const expectedBin = probNum.toString(2);
  const handleCheckPractice = () => {
    const cleaned = userAns.trim().replace(/\s+/g, "");
    if (!cleaned) return;
    if (cleaned === expectedBin) {
      setCheckMsg(`✅ একদম সঠিক! (${probNum})₁₀ = (${expectedBin})₂`);
    } else {
      setCheckMsg(
        `❌ আরেকটু চেষ্টা করো! সঠিক উত্তর: (${expectedBin})₂`
      );
    }
  };
  const nextProblem = () => {
    setProbNum(Math.floor(Math.random() * 55) + 8);
    setUserAns("");
    setCheckMsg(null);
  };

  const checkTwosPractice = () => {
    const bBin = tcB.toString(2).padStart(8, "0");
    const exp1 = bBin
      .split("")
      .map((c) => (c === "0" ? "1" : "0"))
      .join("");
    const exp2 = ((parseInt(exp1, 2) + 1) & 0xff).toString(2).padStart(8, "0");
    const expSum = ((tcA + parseInt(exp2, 2)) & 0xff)
      .toString(2)
      .padStart(8, "0");
    setTcResult({
      ok1: in1s.trim().replace(/\s+/g, "") === exp1,
      ok2: in2s.trim().replace(/\s+/g, "") === exp2,
      okSum: inSum.trim().replace(/\s+/g, "") === expSum,
      exp1,
      exp2,
      expSum,
    });
  };

  const nextTwosProblem = () => {
    const a = Math.floor(Math.random() * 25) + 10;
    const b = Math.floor(Math.random() * (a - 3)) + 2;
    setTcA(a);
    setTcB(b);
    setIn1s("");
    setIn2s("");
    setInSum("");
    setTcResult(null);
  };

  return (
    <div className="space-y-6">
      {/* 1. Interactive Binary Bulbs */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-slate-950 space-y-4">
        <h3 className="text-base font-bold">
          ১) ৪-বিট জাদুর বাল্ব (8 - 4 - 2 - 1)
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {bits.map((bit, i) => (
            <button
              key={weights[i]}
              onClick={() =>
                setBits((prev) =>
                  prev.map((v, idx) => (idx === i ? (v ? 0 : 1) : v))
                )
              }
              className={`p-3 rounded-xl border cursor-pointer flex flex-col items-center gap-1 bg-white dark:bg-slate-900 ${
                bit
                  ? "border-amber-500 shadow-sm"
                  : "border-slate-200 dark:border-slate-800 opacity-75"
              }`}
            >
              <span className="text-xs font-mono text-slate-500">
                মান: {weights[i]}
              </span>
              <span className="text-2xl">{bit ? "💡" : "🔌"}</span>
              <span
                className={`px-2 py-0.5 rounded font-mono text-xs font-bold ${
                  bit ? "bg-amber-500 text-white" : "text-slate-500"
                }`}
              >
                {bit} ({bit ? "ON" : "OFF"})
              </span>
            </button>
          ))}
        </div>
        <div className="flex items-center justify-center gap-6 text-sm font-mono font-bold">
          <span className="text-indigo-600 dark:text-indigo-400">
            Binary: {bits.join("")}
          </span>
          <span>=</span>
          <span className="text-emerald-600 dark:text-emerald-400">
            Decimal: {decimalOut}
          </span>
        </div>
      </div>

      {/* 2. Random Math Practice Generator */}
      <div className="border border-indigo-200 dark:border-indigo-900 rounded-2xl p-4 sm:p-5 bg-indigo-50/50 dark:bg-indigo-950/20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-indigo-700 dark:text-indigo-300">
            ২) অঙ্ক প্র্যাকটিস জেনারেটর (খাতায় করে উত্তর যাচাই করো)
          </h3>
          <button
            onClick={nextProblem}
            className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold cursor-pointer"
          >
            নতুন অঙ্ক দাও ↻
          </button>
        </div>
        <p className="text-sm font-semibold">
          প্রশ্ন: <span className="font-mono">({probNum})₁₀</span> সংখ্যাটিকে Binary-তে রূপান্তর করো:
        </p>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={userAns}
            onChange={(e) => setUserAns(e.target.value)}
            placeholder="যেমন: 10011"
            className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
          />
          <button
            onClick={handleCheckPractice}
            className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
          >
            চেক করো
          </button>
        </div>
        {checkMsg && <p className="text-xs font-bold">{checkMsg}</p>}
      </div>

      {/* 2B. Step-by-Step 2's Complement Practice Checker */}
      <div className="border border-emerald-200 dark:border-emerald-900 rounded-2xl p-4 sm:p-5 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-emerald-700 dark:text-emerald-300">
            ২ক) ধাপে ধাপে ২-এর পরিপূরক চেকার (৮-বিট)
          </h3>
          <button
            onClick={nextTwosProblem}
            className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
          >
            নতুন বিয়োগ দাও ↻
          </button>
        </div>
        <p className="text-sm font-semibold">
          প্রশ্ন: ২-এর পরিপূরক পদ্ধতিতে{" "}
          <span className="font-mono">
            {tcA} - {tcB}
          </span>{" "}
          নির্ণয় করো (সাহায্য:{" "}
          <span className="font-mono text-xs">
            +{tcA}={tcA.toString(2).padStart(8, "0")}, +{tcB}=
            {tcB.toString(2).padStart(8, "0")}
          </span>
          )
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <input
            type="text"
            value={in1s}
            onChange={(e) => setIn1s(e.target.value)}
            placeholder={`ধাপ ১: ${tcB}-এর ১-এর পরিপূরক`}
            className="px-3 py-1.5 rounded-lg border bg-white dark:bg-slate-900 font-mono"
          />
          <input
            type="text"
            value={in2s}
            onChange={(e) => setIn2s(e.target.value)}
            placeholder={`ধাপ ২: ${tcB}-এর ২-এর পরিপূরক`}
            className="px-3 py-1.5 rounded-lg border bg-white dark:bg-slate-900 font-mono"
          />
          <input
            type="text"
            value={inSum}
            onChange={(e) => setInSum(e.target.value)}
            placeholder="ধাপ ৩: ৮-বিট যোগফল (ক্যারি বাদে)"
            className="px-3 py-1.5 rounded-lg border bg-white dark:bg-slate-900 font-mono"
          />
        </div>
        <button
          onClick={checkTwosPractice}
          className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
        >
          সব ধাপ চেক করো ✓
        </button>
        {tcResult && (
          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border text-xs font-mono space-y-1">
            <div className={tcResult.ok1 ? "text-emerald-600" : "text-rose-600"}>
              {tcResult.ok1 ? "✅" : "❌"} ১-এর পরিপূরক: সঠিক = {tcResult.exp1}
            </div>
            <div className={tcResult.ok2 ? "text-emerald-600" : "text-rose-600"}>
              {tcResult.ok2 ? "✅" : "❌"} ২-এর পরিপূরক (-{tcB}): সঠিক ={" "}
              {tcResult.exp2}
            </div>
            <div
              className={tcResult.okSum ? "text-emerald-600" : "text-rose-600"}
            >
              {tcResult.okSum ? "✅" : "❌"} যোগফল ({tcA - tcB}): সঠিক ={" "}
              {tcResult.expSum}
            </div>
          </div>
        )}
      </div>

      {/* 3. Live Division Ladder & 2's Complement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-950 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold">৩) ভাগ-সিঁড়ি ক্যালকুলেটর</h3>
            <input
              type="number"
              min={1}
              max={255}
              value={convVal}
              onChange={(e) => setConvVal(Number(e.target.value))}
              className="w-20 px-2 py-1 rounded border border-indigo-500 bg-white dark:bg-slate-900 font-mono text-xs font-bold text-center"
            />
          </div>
          <div className="space-y-1 font-mono text-xs">
            {ladderRows.map((row, idx) => (
              <div
                key={idx}
                className="flex justify-between px-2.5 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <span>
                  2 | {row.temp} → {row.q}
                </span>
                <span className="font-bold text-emerald-600">
                  ভাগশেষ = {row.r}
                </span>
              </div>
            ))}
          </div>
          <div className="text-center font-mono text-xs font-bold text-indigo-600">
            ({safeConv})₁₀ = ({convBin})₂
          </div>
        </div>

        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-950 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold">৪) ২-এর পরিপূরক (A - B)</h3>
            <div className="flex items-center gap-1 font-mono text-xs">
              <input
                type="number"
                min={1}
                max={120}
                value={twosA}
                onChange={(e) => setTwosA(Number(e.target.value))}
                className="w-12 px-1 py-0.5 rounded border bg-white dark:bg-slate-900 text-center"
              />
              <span>-</span>
              <input
                type="number"
                min={1}
                max={120}
                value={twosB}
                onChange={(e) => setTwosB(Number(e.target.value))}
                className="w-12 px-1 py-0.5 rounded border bg-white dark:bg-slate-900 text-center"
              />
            </div>
          </div>
          <div className="space-y-1.5 font-mono text-xs bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              +{safeA} (8-bit) = <strong className="text-emerald-600">{binA}</strong>
            </div>
            <div>
              +{safeB} (8-bit) = {binB} → 1&apos;s = {onesB}
            </div>
            <div>
              -{safeB} (2&apos;s) = <strong className="text-rose-600">{twosBVal}</strong>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-800 pt-1">
              যোগফল ={" "}
              <strong className="text-indigo-600">
                {res8} ({safeA - safeB})
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* 4. PCB Logic Gate Lab */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-slate-950 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold">৫) PCB লজিক গেট সিমুলেটর</h3>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(GATES) as GateName[]).map((name) => (
              <button
                key={name}
                onClick={() => setActiveGate(name)}
                className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer ${
                  activeGate === name
                    ? "bg-indigo-600 text-white font-bold"
                    : "border border-slate-300 dark:border-slate-700"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="space-y-2">
            <button
              onClick={() => setInA((v) => (v ? 0 : 1))}
              className="w-full flex justify-between px-3 py-2 rounded-lg border bg-white dark:bg-slate-900 font-mono text-xs font-bold cursor-pointer"
            >
              <span>ইনপুট A</span>
              <span className={inA ? "text-emerald-600" : "text-slate-400"}>
                {inA} ({inA ? "ON" : "OFF"})
              </span>
            </button>
            {!gateInfo.single && (
              <button
                onClick={() => setInB((v) => (v ? 0 : 1))}
                className="w-full flex justify-between px-3 py-2 rounded-lg border bg-white dark:bg-slate-900 font-mono text-xs font-bold cursor-pointer"
              >
                <span>ইনপুট B</span>
                <span className={inB ? "text-emerald-600" : "text-slate-400"}>
                  {inB} ({inB ? "ON" : "OFF"})
                </span>
              </button>
            )}
            <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border text-xs">
              {gateInfo.story}
            </div>
          </div>

          <div className="text-center space-y-1">
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border">
              <span className="font-mono font-bold text-indigo-600">
                {activeGate}
              </span>
              <span>→</span>
              <span
                className={`px-3 py-1 rounded-lg font-mono font-bold ${
                  gateOut
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-200 dark:bg-slate-800 text-slate-500"
                }`}
              >
                Y = {gateOut}
              </span>
            </div>
            <div className="text-xs font-mono font-bold text-indigo-600">
              {gateInfo.eq}
            </div>
          </div>

          <div className="rounded-xl border bg-white dark:bg-slate-900 overflow-hidden text-xs font-mono">
            <div
              className={`grid ${
                gateInfo.single ? "grid-cols-2" : "grid-cols-3"
              } bg-slate-100 dark:bg-slate-800 py-1 font-bold text-center`}
            >
              <div>A</div>
              {!gateInfo.single && <div>B</div>}
              <div>Y</div>
            </div>
            {truthRows.map((r, ri) => {
              const match = gateInfo.single
                ? r[0] === inA
                : r[0] === inA && r[1] === inB;
              return (
                <div
                  key={ri}
                  className={`grid ${
                    gateInfo.single ? "grid-cols-2" : "grid-cols-3"
                  } py-1 text-center border-t ${
                    match ? "bg-indigo-50 dark:bg-indigo-950 font-bold text-indigo-600" : ""
                  }`}
                >
                  <div>{r[0]}</div>
                  {!gateInfo.single && <div>{r[1]}</div>}
                  <div>{gateInfo.fn(r[0], r[1] ?? 0)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 6. Binary Addition Practice & Fractional Decimal -> Binary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="border border-amber-200 dark:border-amber-900 rounded-2xl p-4 bg-amber-50/40 dark:bg-amber-950/20 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-amber-800 dark:text-amber-300">
              ৬) বাইনারি যোগ প্র্যাকটিস
            </h3>
            <button
              onClick={() => {
                setBinAddA(Math.floor(Math.random() * 14) + 5);
                setBinAddB(Math.floor(Math.random() * 14) + 5);
                setBinAddAns("");
                setBinAddMsg(null);
              }}
              className="px-2.5 py-1 rounded bg-amber-600 text-white text-xs font-bold cursor-pointer"
            >
              নতুন যোগ ↻
            </button>
          </div>
          <p className="text-xs font-mono font-bold">
            ({binAddA.toString(2)})₂ + ({binAddB.toString(2)})₂ = (?)₂
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={binAddAns}
              onChange={(e) => setBinAddAns(e.target.value)}
              placeholder="যেমন: 11000"
              className="px-3 py-1.5 rounded-lg border bg-white dark:bg-slate-900 font-mono text-xs"
            />
            <button
              onClick={() => {
                const exp = (binAddA + binAddB).toString(2);
                setBinAddMsg(
                  binAddAns.trim() === exp
                    ? `✅ দারুণ! সঠিক উত্তর (${exp})₂`
                    : `❌ সঠিক উত্তর: (${exp})₂`
                );
              }}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              চেক করো
            </button>
          </div>
          {binAddMsg && <p className="text-xs font-bold">{binAddMsg}</p>}
        </div>

        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-950 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold">
              ৭) ভগ্নাংশ Decimal → Binary
            </h3>
            <input
              type="number"
              step="0.125"
              min={0.125}
              max={63.875}
              value={fracDec}
              onChange={(e) => setFracDec(Number(e.target.value) || 12.625)}
              className="w-24 px-2 py-1 rounded border bg-white dark:bg-slate-900 font-mono text-xs text-center"
            />
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border text-xs font-mono space-y-1">
            {(() => {
              const intPart = Math.floor(Math.max(0, fracDec));
              let f = Math.max(0, fracDec) - intPart;
              const steps: string[] = [];
              let fracBin = "";
              for (let i = 0; i < 4 && f > 0.0001; i++) {
                const prod = f * 2;
                const bit = Math.floor(prod);
                fracBin += bit;
                steps.push(`${f.toFixed(3)} × 2 = ${prod.toFixed(3)} → ${bit}`);
                f = prod - bit;
              }
              return (
                <>
                  <div>পূর্ণাংশ: ({intPart})₁₀ = ({intPart.toString(2)})₂</div>
                  {steps.map((s, idx) => (
                    <div key={idx} className="text-slate-500">
                      {s}
                    </div>
                  ))}
                  <div className="text-teal-700 dark:text-teal-400 font-bold pt-1">
                    উত্তর: ({intPart.toString(2)}.{fracBin || "0"})₂
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}
