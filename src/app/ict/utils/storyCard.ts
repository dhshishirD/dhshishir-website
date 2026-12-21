export interface StoryExportData {
  name: string;
  todayScore: number;
  highestScore: number;
  lowestScore: number | null;
  totalQuizzes: number;
  rank: number;
  dateStr: string;
}

export function downloadStoryCard(data: StoryExportData) {
  if (typeof window === "undefined") return;
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Clean Editorial Ed-Tech Background
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#0f172a");
  grad.addColorStop(0.55, "#115e59");
  grad.addColorStop(1, "#0f172a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle geometric grid
  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 2;
  for (let x = 0; x < W; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y < H; y += 90) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Top Pill
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  roundRect(ctx, 310, 140, 460, 66, 33);
  ctx.fill();
  ctx.fillStyle = "#5eead4";
  ctx.font = "700 28px Montserrat, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("HSC ICT • DAILY SCORE CARD", W / 2, 183);

  // Main White Card
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, 90, 270, W - 180, 1260, 44);
  ctx.fill();

  // Rank Badge
  ctx.fillStyle = "#fef3c7";
  roundRect(ctx, 360, 340, 360, 74, 37);
  ctx.fill();
  ctx.fillStyle = "#b45309";
  ctx.font = "800 32px Montserrat, sans-serif";
  ctx.fillText(`RANK #${data.rank} ON LEADERBOARD`, W / 2, 388);

  // Student Name
  ctx.fillStyle = "#0f172a";
  ctx.font = "800 62px 'Hind Siliguri', Montserrat, sans-serif";
  ctx.fillText(data.name, W / 2, 510);

  ctx.fillStyle = "#64748b";
  ctx.font = "600 30px 'Hind Siliguri', Montserrat, sans-serif";
  ctx.fillText(data.dateStr, W / 2, 565);

  // Today's Score Big Highlight
  ctx.fillStyle = "#f0fdfa";
  roundRect(ctx, 150, 630, W - 300, 310, 32);
  ctx.fill();
  ctx.strokeStyle = "#99f6e4";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = "#0f766e";
  ctx.font = "700 32px 'Hind Siliguri', Montserrat, sans-serif";
  ctx.fillText("আজকের স্কোর (Today's Score)", W / 2, 705);

  ctx.fillStyle = "#0f172a";
  ctx.font = "800 130px Montserrat, sans-serif";
  ctx.fillText(`${data.todayScore}`, W / 2, 860);

  // Stat Row: Highest / Lowest / Total Quizzes
  const boxes = [
    { label: "সর্বোচ্চ (Highest)", val: `${data.highestScore}`, color: "#059669" },
    {
      label: "সর্বনিম্ন (Lowest)",
      val: data.lowestScore !== null ? `${data.lowestScore}` : "—",
      color: "#d97706",
    },
    { label: "মোট কুইজ", val: `${data.totalQuizzes}`, color: "#0f766e" },
  ];

  boxes.forEach((b, idx) => {
    const bw = 240;
    const gap = 30;
    const startX = 150 + idx * (bw + gap);
    ctx.fillStyle = "#f8fafc";
    roundRect(ctx, startX, 1000, bw, 220, 24);
    ctx.fill();
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = b.color;
    ctx.font = "800 64px Montserrat, sans-serif";
    ctx.fillText(b.val, startX + bw / 2, 1110);

    ctx.fillStyle = "#475569";
    ctx.font = "600 24px 'Hind Siliguri', sans-serif";
    ctx.fillText(b.label, startX + bw / 2, 1170);
  });

  // Motivational Footer inside card
  ctx.fillStyle = "#334155";
  ctx.font = "600 32px 'Hind Siliguri', sans-serif";
  ctx.fillText("প্রতিদিন একটু একটু করে এগিয়ে যাওয়া!", W / 2, 1360);

  ctx.fillStyle = "#0f766e";
  ctx.font = "700 28px Montserrat, sans-serif";
  ctx.fillText("ict.dhshishir.com", W / 2, 1435);

  // Bottom Watermark
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = "600 26px Montserrat, sans-serif";
  ctx.fillText("Share on WhatsApp Status & Messenger Story", W / 2, 1740);

  const link = document.createElement("a");
  link.download = `ict-story-${data.name.toLowerCase().replace(/\s+/g, "-")}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
