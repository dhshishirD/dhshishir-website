"use client";

import React, { useState } from "react";

type Topology = "bus" | "ring" | "star" | "mesh";
type TxMode = "simplex" | "half" | "full";

export default function Chapter2Labs() {
  const [topo, setTopo] = useState<Topology>("star");
  const [brokenNode, setBrokenNode] = useState<number | null>(null);
  const [txMode, setTxMode] = useState<TxMode>("simplex");
  const [fileSizeMb, setFileSizeMb] = useState<number>(50);
  const [speedMbps, setSpeedMbps] = useState<number>(10);

  // Mesh Cable Math Practice
  const [meshN, setMeshN] = useState<number>(6);
  const [meshAns, setMeshAns] = useState<string>("");
  const [meshMsg, setMeshMsg] = useState<string | null>(null);

  // Async vs Sync Efficiency Math
  const [syncBytes, setSyncBytes] = useState<number>(100);
  const asyncEff = (8 / 10) * 100; // 1 start + 1 stop bit per 8-bit char
  const syncEff = ((syncBytes * 8) / (syncBytes * 8 + 32)) * 100; // 4-byte header/trailer

  // Bandwidth math: 1 MB = 8 Megabits
  const totalMegabits = Math.max(1, fileSizeMb || 1) * 8;
  const seconds = totalMegabits / Math.max(1, speedMbps || 1);

  const topoInfo: Record<
    Topology,
    { name: string; desc: string; failRule: string }
  > = {
    bus: {
      name: "Bus Topology",
      desc: "একটি মূল তারের (Backbone) সাথে সব PC যুক্ত।",
      failRule:
        "একটি PC নষ্ট হলে সমস্যা নেই, কিন্তু মূল তার (Node 0) কাটলে পুরো নেটওয়ার্ক বন্ধ!",
    },
    ring: {
      name: "Ring Topology",
      desc: "প্রতিটি PC গোলাকার রিংয়ের মতো পরের PC-র সাথে যুক্ত।",
      failRule:
        "রিংয়ের যেকোনো ১টি PC নষ্ট হলেই পুরো নেটওয়ার্ক অচল হয়ে যায়!",
    },
    star: {
      name: "Star Topology",
      desc: "মাঝখানে ১টি Switch/Hub, চারপাশে সব PC যুক্ত।",
      failRule:
        "যেকোনো PC নষ্ট হলেও বাকিগুলো চলবে; শুধু মাঝের Switch (Node 0) নষ্ট হলে সব বন্ধ!",
    },
    mesh: {
      name: "Mesh Topology",
      desc: "প্রতিটি PC অন্য সব PC-র সাথে সরাসরি যুক্ত (n(n-1)/2 তার)।",
      failRule:
        "সবচেয়ে শক্তিশালী! ১টা কেন, ২টা তার/PC নষ্ট হলেও বিকল্প পথে ডেটা চলে যাবে।",
    },
  };

  const isNetworkDown =
    (topo === "bus" && brokenNode === 0) ||
    (topo === "ring" && brokenNode !== null) ||
    (topo === "star" && brokenNode === 0);

  return (
    <div className="space-y-6">
      {/* 1. Interactive Topology Simulator */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-slate-950 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold">
              ১) ইন্টারেক্টিভ নেটওয়ার্ক টপোলজি ল্যাব
            </h3>
            <p className="text-xs text-slate-500">
              টপোলজি বেছে নাও, তারপর যেকোনো PC বা Switch-এ ক্লিক করে &quot;নষ্ট&quot; করে দেখো কী হয়!
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["bus", "ring", "star", "mesh"] as Topology[]).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTopo(t);
                  setBrokenNode(null);
                }}
                className={`px-3 py-1 rounded-lg text-xs uppercase cursor-pointer ${
                  topo === t
                    ? "bg-indigo-600 text-white font-bold"
                    : "border border-slate-300 dark:border-slate-700 font-semibold"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <svg
            viewBox="0 0 280 180"
            className="w-full h-48 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800"
          >
            {topo === "bus" && (
              <>
                <line
                  x1="30"
                  y1="90"
                  x2="250"
                  y2="90"
                  stroke={brokenNode === 0 ? "#ef4444" : "#4f46e5"}
                  strokeWidth="4"
                  onClick={() => setBrokenNode(brokenNode === 0 ? null : 0)}
                  className="cursor-pointer"
                />
                <text
                  x="140"
                  y="108"
                  textAnchor="middle"
                  fontSize="11"
                  fill="currentColor"
                  className="cursor-pointer"
                  onClick={() => setBrokenNode(brokenNode === 0 ? null : 0)}
                >
                  মূল তার (Backbone) - ক্লিক করো
                </text>
                {[60, 140, 220].map((x, idx) => {
                  const id = idx + 1;
                  const down = brokenNode === 0 || brokenNode === id;
                  return (
                    <g
                      key={id}
                      onClick={() => setBrokenNode(brokenNode === id ? null : id)}
                      className="cursor-pointer"
                    >
                      <line
                        x1={x}
                        y1="50"
                        x2={x}
                        y2="90"
                        stroke={down ? "#ef4444" : "#10b981"}
                        strokeWidth="2.5"
                      />
                      <circle
                        cx={x}
                        cy="40"
                        r="14"
                        fill={down ? "#ef4444" : "#10b981"}
                      />
                      <text
                        x={x}
                        y="44"
                        textAnchor="middle"
                        fill="white"
                        fontSize="11"
                        fontWeight="bold"
                      >
                        PC{id}
                      </text>
                    </g>
                  );
                })}
              </>
            )}

            {topo === "ring" && (
              <>
                <circle
                  cx="140"
                  cy="90"
                  r="52"
                  fill="none"
                  stroke={isNetworkDown ? "#ef4444" : "#4f46e5"}
                  strokeWidth="3"
                />
                {[
                  [140, 38],
                  [192, 90],
                  [140, 142],
                  [88, 90],
                ].map(([cx, cy], idx) => {
                  const id = idx + 1;
                  const down = isNetworkDown;
                  return (
                    <g
                      key={id}
                      onClick={() => setBrokenNode(brokenNode === id ? null : id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r="15"
                        fill={
                          brokenNode === id
                            ? "#ef4444"
                            : down
                              ? "#f59e0b"
                              : "#10b981"
                        }
                      />
                      <text
                        x={cx}
                        y={cy + 4}
                        textAnchor="middle"
                        fill="white"
                        fontSize="11"
                        fontWeight="bold"
                      >
                        PC{id}
                      </text>
                    </g>
                  );
                })}
              </>
            )}

            {topo === "star" && (
              <>
                {[
                  [70, 45],
                  [210, 45],
                  [70, 135],
                  [210, 135],
                ].map(([x, y], idx) => {
                  const id = idx + 1;
                  const down = brokenNode === 0 || brokenNode === id;
                  return (
                    <g
                      key={id}
                      onClick={() => setBrokenNode(brokenNode === id ? null : id)}
                      className="cursor-pointer"
                    >
                      <line
                        x1="140"
                        y1="90"
                        x2={x}
                        y2={y}
                        stroke={down ? "#ef4444" : "#10b981"}
                        strokeWidth="2.5"
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r="15"
                        fill={down ? "#ef4444" : "#10b981"}
                      />
                      <text
                        x={x}
                        y={y + 4}
                        textAnchor="middle"
                        fill="white"
                        fontSize="11"
                        fontWeight="bold"
                      >
                        PC{id}
                      </text>
                    </g>
                  );
                })}
                <g
                  onClick={() => setBrokenNode(brokenNode === 0 ? null : 0)}
                  className="cursor-pointer"
                >
                  <rect
                    x="116"
                    y="74"
                    width="48"
                    height="32"
                    rx="8"
                    fill={brokenNode === 0 ? "#ef4444" : "#4f46e5"}
                  />
                  <text
                    x="140"
                    y="94"
                    textAnchor="middle"
                    fill="white"
                    fontSize="11"
                    fontWeight="bold"
                  >
                    Switch
                  </text>
                </g>
              </>
            )}

            {topo === "mesh" && (
              <>
                {[
                  [75, 45],
                  [205, 45],
                  [75, 135],
                  [205, 135],
                ].map((p1, i, arr) =>
                  arr.slice(i + 1).map((p2, j) => (
                    <line
                      key={`${i}-${j}`}
                      x1={p1[0]}
                      y1={p1[1]}
                      x2={p2[0]}
                      y2={p2[1]}
                      stroke="#4f46e5"
                      strokeOpacity="0.6"
                      strokeWidth="2"
                    />
                  ))
                )}
                {[
                  [75, 45],
                  [205, 45],
                  [75, 135],
                  [205, 135],
                ].map(([x, y], idx) => {
                  const id = idx + 1;
                  const isB = brokenNode === id;
                  return (
                    <g
                      key={id}
                      onClick={() => setBrokenNode(isB ? null : id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r="15"
                        fill={isB ? "#ef4444" : "#10b981"}
                      />
                      <text
                        x={x}
                        y={y + 4}
                        textAnchor="middle"
                        fill="white"
                        fontSize="11"
                        fontWeight="bold"
                      >
                        PC{id}
                      </text>
                    </g>
                  );
                })}
              </>
            )}
          </svg>

          <div className="space-y-2.5 text-xs sm:text-sm">
            <div className="font-bold text-indigo-600 dark:text-indigo-400">
              {topoInfo[topo].name}
            </div>
            <p>{topoInfo[topo].desc}</p>
            <div
              className={`p-3 rounded-xl border ${
                isNetworkDown
                  ? "border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300"
                  : "border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300"
              }`}
            >
              <strong>অবস্থা:</strong>{" "}
              {isNetworkDown
                ? "পুরো নেটওয়ার্ক বন্ধ হয়ে গেছে!"
                : brokenNode !== null
                  ? `শুধু PC${brokenNode} বন্ধ, বাকি নেটওয়ার্ক চালু আছে!`
                  : "সব সচল আছে। যেকোনো PC-তে ক্লিক করে টেস্ট করো।"}
            </div>
            <p className="text-xs text-slate-500">{topoInfo[topo].failRule}</p>
          </div>
        </div>
      </div>

      {/* 2. Transmission Mode & Bandwidth Math */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-950 space-y-3">
          <h3 className="text-sm font-bold">২) ডেটা ট্রান্সমিশন মোড</h3>
          <div className="flex gap-2">
            {(
              [
                ["simplex", "Simplex"],
                ["half", "Half-Duplex"],
                ["full", "Full-Duplex"],
              ] as [TxMode, string][]
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setTxMode(k)}
                className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer ${
                  txMode === k
                    ? "bg-indigo-600 text-white font-bold"
                    : "border border-slate-300 dark:border-slate-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1.5">
            {txMode === "simplex" && (
              <>
                <div className="font-bold text-indigo-600">
                  A ──────────► B (শুধু একদিকে)
                </div>
                <p>উদাহরণ: টিভি, রেডিও, কীবোর্ড থেকে মনিটর।</p>
              </>
            )}
            {txMode === "half" && (
              <>
                <div className="font-bold text-amber-600">
                  A ──► B অথবা A ◄── B (পালা করে দুদিকে)
                </div>
                <p>উদাহরণ: পুলিশের ওয়াকি-টকি (Walkie-Talkie)।</p>
              </>
            )}
            {txMode === "full" && (
              <>
                <div className="font-bold text-emerald-600">
                  A ◄════════► B (একসাথে দুদিকেই!)
                </div>
                <p>উদাহরণ: মোবাইল ফোন কল, ভিডিও কল।</p>
              </>
            )}
          </div>
        </div>

        {/* Bandwidth Math */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-950 space-y-3">
          <h3 className="text-sm font-bold">
            ৩) ব্যান্ডউইথ অঙ্ক ক্যালকুলেটর (ফাইল ডাউনলোড সময়)
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <label className="space-y-1">
              <span>ফাইলের সাইজ (MB):</span>
              <input
                type="number"
                min={1}
                value={fileSizeMb}
                onChange={(e) => setFileSizeMb(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
              />
            </label>
            <label className="space-y-1">
              <span>নেট স্পিড (Mbps):</span>
              <input
                type="number"
                min={1}
                value={speedMbps}
                onChange={(e) => setSpeedMbps(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono font-bold"
              />
            </label>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono space-y-1">
            <div>
              মোট বিট = {fileSizeMb} MB × 8 ={" "}
              <strong>{totalMegabits} Megabits</strong>
            </div>
            <div className="text-emerald-600 font-bold">
              সময় = {totalMegabits} ÷ {speedMbps} = {seconds.toFixed(1)} সেকেন্ড!
            </div>
          </div>
        </div>
      </div>

      {/* 4. Board Exam Math: Mesh Cables & Async vs Sync Efficiency */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="border border-teal-200 dark:border-teal-900 rounded-2xl p-4 bg-teal-50/40 dark:bg-teal-950/20 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-teal-800 dark:text-teal-300">
              ৪) বোর্ড গণিত: Mesh টপোলজিতে কয়টি তার?
            </h3>
            <button
              onClick={() => {
                setMeshN(Math.floor(Math.random() * 9) + 4);
                setMeshAns("");
                setMeshMsg(null);
              }}
              className="px-2.5 py-1 rounded bg-teal-700 text-white text-xs font-bold cursor-pointer"
            >
              নতুন অঙ্ক ↻
            </button>
          </div>
          <p className="text-xs">
            <strong>প্রশ্ন:</strong> একটি Mesh নেটওয়ার্কে{" "}
            <strong className="font-mono">{meshN}</strong>টি কম্পিউটার যুক্ত করতে মোট কয়টি তার লাগবে? (সূত্র: n(n-1)/2)
          </p>
          <div className="flex gap-2">
            <input
              type="number"
              value={meshAns}
              onChange={(e) => setMeshAns(e.target.value)}
              placeholder="উত্তর লিখো"
              className="w-28 px-2.5 py-1.5 rounded-lg border bg-white dark:bg-slate-900 font-mono text-xs"
            />
            <button
              onClick={() => {
                const exp = (meshN * (meshN - 1)) / 2;
                setMeshMsg(
                  Number(meshAns) === exp
                    ? `✅ সঠিক! ${meshN}×(${meshN}-1)/2 = ${exp}টি তার`
                    : `❌ সঠিক উত্তর: ${meshN}×(${meshN}-1)/2 = ${exp}টি তার`
                );
              }}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              চেক করো
            </button>
          </div>
          {meshMsg && <p className="text-xs font-bold">{meshMsg}</p>}
        </div>

        <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-4 bg-slate-50 dark:bg-slate-950 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold">
              ৫) Async বনাম Sync দক্ষতা (Efficiency)
            </h3>
            <input
              type="number"
              min={10}
              max={1000}
              value={syncBytes}
              onChange={(e) => setSyncBytes(Math.max(10, Number(e.target.value) || 100))}
              className="w-20 px-2 py-1 rounded border bg-white dark:bg-slate-900 font-mono text-xs text-center"
            />
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border text-xs font-mono space-y-1">
            <div>
              <strong>Async (10-bit/char):</strong> 8 ÷ 10 ={" "}
              <span className="text-amber-600 font-bold">{asyncEff.toFixed(1)}%</span>
            </div>
            <div>
              <strong>Sync ({syncBytes}B + 4B header):</strong>{" "}
              <span className="text-emerald-600 font-bold">{syncEff.toFixed(1)}%</span>
            </div>
            <p className="font-sans text-[11px] text-slate-500 pt-1">
              * তাই বড় ফাইল পাঠাতে Synchronous পদ্ধতি অনেক বেশি কার্যকর।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
