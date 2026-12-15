import React, { useState, useMemo } from "react";
import { Hash, Sparkles, User, Calendar, RefreshCw, BookOpen, Layers, Award, Target, Heart, Zap } from "lucide-react";
import { NUMEROLOGY_KNOWLEDGE_BASE } from "../../constants/numerologyKnowledge";
import { callGeminiWithSystemInstructions } from "../../services/geminiService";
import CopyableMarkdown from "../CopyableMarkdown";

const PYTHAGORAS_MAP: Record<string, number> = {
  a: 1, j: 1, s: 1,
  b: 2, k: 2, t: 2,
  c: 3, l: 3, u: 3,
  d: 4, m: 4, v: 4,
  e: 5, n: 5, w: 5,
  f: 6, o: 6, x: 6,
  g: 7, p: 7, y: 7,
  h: 8, q: 8, z: 8,
  i: 9, r: 9
};

const VOWELS = new Set(["a", "e", "i", "o", "u", "y"]);

function cleanString(str: string) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");
}

function reduceToSingleOrMaster(num: number): number {
  while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
    num = String(num).split("").reduce((acc, digit) => acc + parseInt(digit, 10), 0);
  }
  return num;
}

export default function ThanSoHocTab() {
  const [fullName, setFullName] = useState("Nguyễn Văn An");
  const [birthDate, setBirthDate] = useState("1995-10-15");
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Calculations
  const calculated = useMemo(() => {
    const [yearStr, monthStr, dayStr] = birthDate.split("-");
    const day = parseInt(dayStr || "1", 10);
    const month = parseInt(monthStr || "1", 10);
    const year = parseInt(yearStr || "2000", 10);

    // 1. Life Path (Số Chủ Đạo)
    const redDay = reduceToSingleOrMaster(day);
    const redMonth = reduceToSingleOrMaster(month);
    const redYear = reduceToSingleOrMaster(
      String(year).split("").reduce((a, b) => a + parseInt(b, 10), 0)
    );
    const lifePath = reduceToSingleOrMaster(redDay + redMonth + redYear);

    // 2. Name values: Destiny, Soul Urge, Personality
    const cleaned = cleanString(fullName);
    let totalDestiny = 0;
    let totalSoul = 0;
    let totalPersonality = 0;

    for (let char of cleaned) {
      const val = PYTHAGORAS_MAP[char] || 0;
      totalDestiny += val;
      if (VOWELS.has(char)) {
        totalSoul += val;
      } else {
        totalPersonality += val;
      }
    }

    const destinyNumber = reduceToSingleOrMaster(totalDestiny);
    const soulUrgeNumber = reduceToSingleOrMaster(totalSoul);
    const personalityNumber = reduceToSingleOrMaster(totalPersonality);

    // 3. Personal Year (Năm cá nhân)
    const currentYear = new Date().getFullYear();
    const personalYear = reduceToSingleOrMaster(
      reduceToSingleOrMaster(day) + reduceToSingleOrMaster(month) + reduceToSingleOrMaster(currentYear)
    );

    // 4. Matrix of numbers in birthdate (Birth Chart)
    const allDigits = `${dayStr}${monthStr}${yearStr}`.replace(/\D/g, "");
    const counts: Record<number, number> = {};
    for (let i = 1; i <= 9; i++) counts[i] = 0;
    for (let d of allDigits) {
      const digit = parseInt(d, 10);
      if (digit >= 1 && digit <= 9) counts[digit]++;
    }

    // Check arrows
    const arrows: { name: string; type: "strength" | "weakness"; desc: string }[] = [];
    if (counts[1] && counts[2] && counts[3]) arrows.push({ name: "1-2-3 Kế hoạch", type: "strength", desc: "Giỏi lập kế hoạch, ngăn nắp, tuần tự." });
    if (counts[4] && counts[5] && counts[6]) arrows.push({ name: "4-5-6 Ý chí", type: "strength", desc: "Ý chí kiên định, tự lập, quyết tâm cao." });
    if (counts[7] && counts[8] && counts[9]) arrows.push({ name: "7-8-9 Hoạt động", type: "strength", desc: "Năng nổ xông xáo, giàu năng lượng trải nghiệm." });
    if (counts[1] && counts[4] && counts[7]) arrows.push({ name: "1-4-7 Thực tế", type: "strength", desc: "Khéo tay, thực tiễn, làm nhiều hơn nói." });
    if (counts[2] && counts[5] && counts[8]) arrows.push({ name: "2-5-8 Cân bằng cảm xúc", type: "strength", desc: "Nội tâm phong phú, trực giác nhạy bén, sâu sắc." });
    if (counts[3] && counts[6] && counts[9]) arrows.push({ name: "3-6-9 Sáng suốt", type: "strength", desc: "Trí tuệ minh mẫn, ghi nhớ tốt, ham học hỏi." });
    if (counts[1] && counts[5] && counts[9]) arrows.push({ name: "1-5-9 Quyết tâm", type: "strength", desc: "Kiên trì tới cùng, không chịu khuất phục." });
    if (counts[3] && counts[5] && counts[7]) arrows.push({ name: "3-5-7 Tâm linh / Nhạy cảm", type: "strength", desc: "Có giác quan thứ 6, thấu cảm nhân sinh." });

    // Missing arrows
    if (!counts[1] && !counts[2] && !counts[3]) arrows.push({ name: "Trống 1-2-3", type: "weakness", desc: "Dễ làm việc tùy hứng, thiếu kế hoạch." });
    if (!counts[4] && !counts[5] && !counts[6]) arrows.push({ name: "Trống 4-5-6", type: "weakness", desc: "Dễ nản chí trước khó khăn, thiếu kiên nhẫn." });
    if (!counts[7] && !counts[8] && !counts[9]) arrows.push({ name: "Trống 7-8-9", type: "weakness", desc: "Dễ thụ động, ngại dấn thân thử thách mới." });

    return {
      lifePath,
      destinyNumber,
      soulUrgeNumber,
      personalityNumber,
      personalYear,
      counts,
      arrows
    };
  }, [fullName, birthDate]);

  const handleAiConsult = async () => {
    setIsAnalyzing(true);
    setAiReport(null);

    const prompt = `Bạn là một chuyên gia Thần Số Học Pythagoras Khoa Học & Tâm Lý Học Hành Vi thực chiến.
Áp dụng nền tảng kiến thức sau:
${NUMEROLOGY_KNOWLEDGE_BASE}

Dữ kiện đương số:
- Họ và tên: ${fullName}
- Ngày tháng năm sinh: ${birthDate}
- Số Chủ Đạo (Life Path Lp): ${calculated.lifePath}
- Số Sứ Mệnh (Destiny De): ${calculated.destinyNumber}
- Số Linh Hồn (Soul Urge Su): ${calculated.soulUrgeNumber}
- Số Nhân Cách (Personality Ps): ${calculated.personalityNumber}
- Năm Cá Nhân Hiện Tại: Năm số ${calculated.personalYear}
- Các mũi tên / khoảng trống: ${calculated.arrows.map(a => `${a.name} (${a.type})`).join(", ")}

Yêu cầu phân tích chi tiết theo quy trình 4 bước chuẩn khoa học:
1. **Giải Thích Logic & Xung Đột Quản Trị Số**: Đối chiếu Lp và De, Su và Ps. Phân tích vùng quân bình, quá ngưỡng hay dưới ngưỡng.
2. **Đối Chiếu Biểu Đồ & Cơ Chế Bồi Đắp Số Khuyết**: Chỉ ra những con số thiếu trong biểu đồ và các bài tập hành vi thực tế hàng ngày để điền khuyết tự thân.
3. **Dự Phóng Năm Cá Nhân ${calculated.personalYear}**: Chu kỳ vận hành năm nay nên tập trung tăng trưởng, đào sâu tri thức, thanh lọc hay kiến tạo nền tảng.
4. **Bộ 3 Lời Khuyên Hành Động Cấp Bách (Actionable Advice)**: Các bước hành động cụ thể, khoa học, thực chứng không mê tín dị đoan.`;

    try {
      const response = await callGeminiWithSystemInstructions(prompt, "Bạn là Chuyên gia Thần Số Học Pythagoras Khoa Học.");
      setAiReport(response);
    } catch (err: any) {
      setAiReport("Lỗi khi kết nối AI: " + (err.message || String(err)));
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto gap-5 animate-in fade-in duration-700 pb-12">
      {/* Header */}
      <div className="bg-[#faf6ee] rounded-3xl p-4 sm:p-6 shadow-lg border-2 border-amber-800/15 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-2xl bg-amber-800/5 border-2 border-amber-800/15 flex items-center justify-center shrink-0 shadow-inner">
            <Hash className="w-7 h-7 text-amber-800" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-950 font-serif uppercase tracking-tight">
              Thần Số Học Pythagoras Khoa Học
            </h2>
            <p className="text-amber-800/70 text-xs sm:text-sm font-semibold mt-0.5">
              Tâm lý học hành vi, ma trận tần số năng lượng số và quy luật chu kỳ 9 năm
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-950 border border-amber-300 shadow-2xs">
            Pythagoras Chuẩn
          </span>
        </div>
      </div>

      {/* Input controls */}
      <div className="bg-white/95 rounded-3xl p-4 sm:p-6 border border-amber-800/15 shadow-md flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-amber-700" />
              Họ và tên đầy đủ:
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold outline-none focus:ring-2 focus:ring-amber-500/20"
              placeholder="Nhập họ tên..."
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-700" />
              Ngày tháng năm sinh (Dương lịch):
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleAiConsult}
              disabled={isAnalyzing}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-amber-950 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Đang Luận Giải Số...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Đại Sư AI Luận Thần Số Học
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Core Numbers Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-amber-800/15 shadow-sm flex flex-col items-center text-center">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Số Chủ Đạo (Lp)</span>
          <span className="text-3xl sm:text-4xl font-black text-amber-800 my-1 font-serif">
            {calculated.lifePath}
          </span>
          <span className="text-[11px] text-slate-600 font-medium">Con đường bài học cuộc đời</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-amber-800/15 shadow-sm flex flex-col items-center text-center">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Số Sứ Mệnh (De)</span>
          <span className="text-3xl sm:text-4xl font-black text-blue-700 my-1 font-serif">
            {calculated.destinyNumber}
          </span>
          <span className="text-[11px] text-slate-600 font-medium">Vũ khí & sở trường bẩm sinh</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-amber-800/15 shadow-sm flex flex-col items-center text-center">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Số Linh Hồn (Su)</span>
          <span className="text-3xl sm:text-4xl font-black text-rose-700 my-1 font-serif">
            {calculated.soulUrgeNumber}
          </span>
          <span className="text-[11px] text-slate-600 font-medium">Khao khát đứa trẻ bên trong</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-amber-800/15 shadow-sm flex flex-col items-center text-center">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Số Nhân Cách (Ps)</span>
          <span className="text-3xl sm:text-4xl font-black text-emerald-700 my-1 font-serif">
            {calculated.personalityNumber}
          </span>
          <span className="text-[11px] text-slate-600 font-medium">Mặt nạ thể hiện xã hội</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-amber-800/15 shadow-sm flex flex-col items-center text-center col-span-2 sm:col-span-1">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Năm Cá Nhân</span>
          <span className="text-3xl sm:text-4xl font-black text-purple-700 my-1 font-serif">
            Năm {calculated.personalYear}
          </span>
          <span className="text-[11px] text-slate-600 font-medium">Chu kỳ 9 năm phát triển</span>
        </div>
      </div>

      {/* Birth Chart Matrix & Arrows */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 3x3 Matrix */}
        <div className="bg-white/95 rounded-3xl p-5 border border-amber-800/15 shadow-md flex flex-col items-center">
          <h3 className="text-xs font-black uppercase tracking-wider text-amber-950 mb-3 self-start flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-amber-700" />
            Biểu Đồ Ngày Sinh (Ma Trận 3x3):
          </h3>
          <div className="grid grid-cols-3 gap-2 w-full max-w-[280px]">
            {/* Row 1: 3, 6, 9 (Trí tuệ) */}
            {[3, 6, 9, 2, 5, 8, 1, 4, 7].map((num) => {
              const count = calculated.counts[num] || 0;
              return (
                <div
                  key={num}
                  className={`h-20 rounded-2xl border flex flex-col items-center justify-center transition-all ${
                    count > 0
                      ? "bg-amber-500/15 border-amber-600/30 text-amber-950 font-black shadow-xs"
                      : "bg-slate-50 border-slate-200 text-slate-300 font-semibold"
                  }`}
                >
                  <span className="text-xs text-slate-400">Ô {num}</span>
                  <span className="text-base sm:text-lg">
                    {count > 0 ? Array(count).fill(num).join("") : "—"}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-3 text-[11px] text-slate-500 text-center font-medium">
            Trục trên: Trí Tuệ (3-6-9) | Trục giữa: Tâm Hồn (2-5-8) | Trục dưới: Thể Chất (1-4-7)
          </div>
        </div>

        {/* Arrows List */}
        <div className="bg-white/95 rounded-3xl p-5 border border-amber-800/15 shadow-md flex flex-col">
          <h3 className="text-xs font-black uppercase tracking-wider text-amber-950 mb-3 flex items-center gap-1.5">
            <Target className="w-4 h-4 text-amber-700" />
            Mũi Tên Cá Tính & Khoảng Trống:
          </h3>
          <div className="flex flex-col gap-2 flex-1">
            {calculated.arrows.length > 0 ? (
              calculated.arrows.map((arr, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-xl border flex items-start justify-between gap-2 ${
                    arr.type === "strength"
                      ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
                      : "bg-amber-50/70 border-amber-200 text-amber-950"
                  }`}
                >
                  <div>
                    <span className="font-bold text-xs uppercase block">{arr.name}</span>
                    <span className="text-[11px] text-slate-600">{arr.desc}</span>
                  </div>
                  <span className={`text-[9.5px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider ${
                    arr.type === "strength" ? "bg-emerald-200 text-emerald-900" : "bg-amber-200 text-amber-900"
                  }`}>
                    {arr.type === "strength" ? "Ưu Thế" : "Cần Rèn Luyện"}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                Biểu đồ hài hòa, không hình thành mũi tên đặc thù nổi trội.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Report Markdown */}
      {aiReport && (
        <div className="bg-gradient-to-br from-amber-50/90 to-[#FAF6EE] rounded-3xl p-5 sm:p-7 border-2 border-amber-800/20 shadow-lg flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-amber-800/15 pb-3">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-amber-700" />
              <h3 className="text-base sm:text-lg font-black text-amber-950 uppercase font-serif tracking-tight">
                Luận Giải Thần Số Học Khoa Học
              </h3>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-200/60 text-amber-900">
              Pythagoras System
            </span>
          </div>

          <div className="prose prose-amber max-w-none text-slate-800 text-xs sm:text-sm leading-relaxed">
            <CopyableMarkdown content={aiReport} />
          </div>
        </div>
      )}
    </div>
  );
}
