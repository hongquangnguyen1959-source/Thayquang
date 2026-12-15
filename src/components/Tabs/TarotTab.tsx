import React, { useState } from "react";
import { Sparkles, RefreshCw, HelpCircle, Layers, Eye, BookOpen, AlertCircle, Compass, Shield } from "lucide-react";
import { TAROT_DECK, TAROT_SPREADS, TarotCard, TarotSpread, getTarotCardFallback, CARD_BACK_FALLBACK } from "../../constants/tarotData";
import { callGeminiWithSystemInstructions } from "../../services/geminiService";
import CopyableMarkdown from "../CopyableMarkdown";

interface DrawnCard {
  card: TarotCard;
  isReversed: boolean;
  positionTitle: string;
  positionDesc: string;
}

export default function TarotTab() {
  const [selectedSpreadId, setSelectedSpreadId] = useState<string>("draw_3");
  const [question, setQuestion] = useState("");
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [isRevealed, setIsRevealed] = useState<boolean[]>([]);
  const [isShuffling, setIsShuffling] = useState(false);
  const [aiReading, setAiReading] = useState<string | null>(null);
  const [isAnalyzingAi, setIsAnalyzingAi] = useState(false);

  const currentSpread = TAROT_SPREADS.find(s => s.id === selectedSpreadId) || TAROT_SPREADS[2];

  const handleDraw = () => {
    setIsShuffling(true);
    setDrawnCards([]);
    setIsRevealed([]);
    setAiReading(null);

    setTimeout(() => {
      // Shuffle deck
      const shuffled = [...TAROT_DECK].sort(() => Math.random() - 0.5);
      const chosen = shuffled.slice(0, currentSpread.cardCount);

      const drawn: DrawnCard[] = chosen.map((card, idx) => ({
        card,
        isReversed: Math.random() < 0.35, // 35% chance reversed
        positionTitle: currentSpread.positions[idx]?.title || `Vị trí ${idx + 1}`,
        positionDesc: currentSpread.positions[idx]?.description || ""
      }));

      setDrawnCards(drawn);
      setIsRevealed(new Array(drawn.length).fill(true));
      setIsShuffling(false);
    }, 600);
  };

  const handleAiReading = async () => {
    if (drawnCards.length === 0) return;
    setIsAnalyzingAi(true);

    const cardsSummary = drawnCards.map((d, i) => {
      const stateStr = d.isReversed ? "Ngược (Reversed)" : "Xuôi (Upright)";
      const meaningStr = d.isReversed ? d.card.reversedMeaning : d.card.uprightMeaning;
      return `Lá ${i + 1} - ${d.positionTitle}:
- Tên lá bài: ${d.card.name} (${d.card.vietnameseName})
- Chiều: ${stateStr}
- Ý nghĩa cốt lõi: ${meaningStr}
- Lời khuyên: ${d.card.advice}
- Từ khóa: ${d.isReversed ? d.card.keywordsReversed.join(", ") : d.card.keywordsUpright.join(", ")}`;
    }).join("\n\n");

    const prompt = `Bạn là một Tarot Reader chuyên nghiệp, sâu sắc, trực giác tinh tế và thấu cảm tâm lý.
Người hỏi băn khoăn: "${question || "Xin thông điệp chỉ dẫn tổng quan về năng lượng và con đường phía trước"}"
Trải bài được chọn: ${currentSpread.name} (${currentSpread.description})

Các lá bài đã rút:
${cardsSummary}

Yêu cầu phân tích:
1. **Thông Điệp Tổng Quan**: Đọc vị trường năng lượng chung của toàn bộ trải bài.
2. **Luận Giải Từng Vị Trí**: Kết nối sâu sắc câu hỏi với ý nghĩa từng lá bài theo vị trí tương ứng.
3. **Mối Tương Quan & Dòng Chảy**: Cách các lá bài tương hỗ hoặc cảnh báo lẫn nhau.
4. **Lời Khuyên Hành Động Thực Tế (Actionable Advice)**: Hướng dẫn người hỏi cách chuyển hóa tâm thức và hành động để đạt kết quả tốt đẹp nhất.`;

    try {
      const response = await callGeminiWithSystemInstructions(prompt, "Bạn là Master Tarot Reader thấu cảm và chân thật.");
      setAiReading(response);
    } catch (err: any) {
      setAiReading("Lỗi khi kết nối AI: " + (err.message || String(err)));
    } finally {
      setIsAnalyzingAi(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto gap-5 animate-in fade-in duration-700 pb-12">
      {/* Header */}
      <div className="bg-[#faf6ee] rounded-3xl p-4 sm:p-6 shadow-lg border-2 border-amber-800/15 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-2xl bg-amber-800/5 border-2 border-amber-800/15 flex items-center justify-center shrink-0 shadow-inner">
            <Sparkles className="w-7 h-7 text-amber-800" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-950 font-serif uppercase tracking-tight">
              Bói Bài Tarot Chiêm Tinh
            </h2>
            <p className="text-amber-800/70 text-xs sm:text-sm font-semibold mt-0.5">
              78 lá bài Rider-Waite truyền thống — Thấu thị trực giác, dẫn lối tâm thức
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-950 border border-amber-300 shadow-2xs">
            78 Lá Rider-Waite
          </span>
        </div>
      </div>

      {/* Configuration & Controls */}
      <div className="bg-white/95 rounded-3xl p-4 sm:p-6 border border-amber-800/15 shadow-md flex flex-col gap-4">
        {/* Spread Selector */}
        <div>
          <label className="text-xs font-black text-amber-950 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-amber-700" />
            Chọn Kiểu Trải Bài:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {TAROT_SPREADS.map((spread) => {
              const isSelected = selectedSpreadId === spread.id;
              return (
                <button
                  key={spread.id}
                  onClick={() => {
                    setSelectedSpreadId(spread.id);
                    setDrawnCards([]);
                    setAiReading(null);
                  }}
                  className={`p-3 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-amber-800 text-white border-amber-900 shadow-md ring-2 ring-amber-500/30"
                      : "bg-[#FAF7F2] hover:bg-amber-50 text-slate-800 border-amber-800/15"
                  }`}
                >
                  <span className="font-black text-xs uppercase tracking-tight">{spread.name}</span>
                  <span className={`text-[11px] leading-tight line-clamp-2 ${isSelected ? "text-amber-100" : "text-slate-600"}`}>
                    {spread.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Input */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-black text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-amber-700" />
            Vấn Đề / Câu Hỏi Của Bạn (Tùy chọn):
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="Ví dụ: Công việc tháng này của tôi sẽ ra sao? Tôi nên đưa ra quyết định thế nào..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-amber-500/20"
            />
            <button
              onClick={handleDraw}
              disabled={isShuffling}
              className="px-6 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
            >
              {isShuffling ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Đang Xáo Bài...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Xáo & Rút Bài
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Drawn Cards Display */}
      {drawnCards.length > 0 && (
        <div className="flex flex-col gap-5 animate-in fade-in duration-500">
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-black text-amber-950 uppercase tracking-wide flex items-center gap-2">
              <Eye className="w-4 h-4 text-amber-700" />
              Kết Quả Trải Bài: {currentSpread.name}
            </h3>
            <button
              onClick={handleAiReading}
              disabled={isAnalyzingAi}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-amber-950 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              {isAnalyzingAi ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Đang Luận Giải...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  Đại Sư AI Luận Quẻ Bài
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {drawnCards.map((item, idx) => {
              const fallbackUrl = getTarotCardFallback(item.card.id);
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-amber-800/15 shadow-md overflow-hidden flex flex-col transition-all hover:shadow-lg"
                >
                  {/* Position banner */}
                  <div className="bg-[#F8F5EE] border-b border-amber-800/10 p-2.5 text-center">
                    <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest block">
                      Vị trí {idx + 1}
                    </span>
                    <h4 className="text-xs font-black text-amber-950 leading-tight">
                      {item.positionTitle}
                    </h4>
                  </div>

                  {/* Card Image */}
                  <div className="p-3 bg-slate-900/5 flex flex-col items-center justify-center relative min-h-[220px]">
                    <img
                      src={fallbackUrl}
                      alt={item.card.name}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = CARD_BACK_FALLBACK;
                      }}
                      className={`w-32 h-auto object-cover rounded-xl shadow-md border border-slate-300 transition-transform duration-500 ${
                        item.isReversed ? "rotate-180" : ""
                      }`}
                    />
                    <div className="mt-2 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        item.isReversed ? "bg-rose-100 text-rose-800 border border-rose-300" : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                      }`}>
                        {item.isReversed ? "Chiều Ngược" : "Chiều Xuôi"}
                      </span>
                    </div>
                  </div>

                  {/* Card Meanings */}
                  <div className="p-3 flex flex-col gap-2 flex-1">
                    <div>
                      <h4 className="font-serif font-black text-sm text-amber-950">
                        {item.card.vietnameseName}
                      </h4>
                      <p className="text-[10px] font-semibold text-slate-500 uppercase">
                        {item.card.name} • {item.card.element}
                      </p>
                    </div>

                    <div className="text-[11px] text-slate-700 leading-relaxed bg-[#FAF8F5] p-2 rounded-xl border border-amber-800/10">
                      <span className="font-bold text-amber-900">Ý nghĩa: </span>
                      {item.isReversed ? item.card.reversedMeaning : item.card.uprightMeaning}
                    </div>

                    <div className="text-[10.5px] text-amber-900 font-medium mt-auto pt-1 border-t border-slate-100">
                      💡 <span className="font-bold">Khuyên: </span> {item.card.advice}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* AI Reading Markdown */}
      {aiReading && (
        <div className="bg-gradient-to-br from-amber-50/90 to-[#FAF6EE] rounded-3xl p-5 sm:p-7 border-2 border-amber-800/20 shadow-lg flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-amber-800/15 pb-3">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-amber-700" />
              <h3 className="text-base sm:text-lg font-black text-amber-950 uppercase font-serif tracking-tight">
                Đại Sư AI Luận Quẻ Bài Tarot
              </h3>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-200/60 text-amber-900">
              Chiêm Tinh Tarot
            </span>
          </div>

          <div className="prose prose-amber max-w-none text-slate-800 text-xs sm:text-sm leading-relaxed">
            <CopyableMarkdown content={aiReading} />
          </div>
        </div>
      )}
    </div>
  );
}
