import React, { useState } from "react";
import { Hand, Sparkles, Upload, Eye, RefreshCw, BookOpen, Layers, CheckCircle2 } from "lucide-react";
import { PalmLineVisualizer } from "../PalmLineVisualizer";
import { callGeminiWithSystemInstructions } from "../../services/geminiService";
import CopyableMarkdown from "../CopyableMarkdown";

const PALM_SECTIONS = [
  { id: "1", name: "Các Gò Bàn Tay", sub: "Gò Kim, Mộc, Thổ, Thái Dương, Thủy, Nguyệt", desc: "Đo lường dung lượng năng lượng, phúc đức tổ tiên, chí hướng và danh vọng." },
  { id: "2", name: "Đường Sinh Đạo", sub: "Sinh Đạo & Sinh Đạo Đôi", desc: "Sức sống nguyên bản, thể chất, trường thọ và âm phúc gia hộ." },
  { id: "3", name: "Đường Trí Đạo", sub: "Trí Đạo & Chữ Thập Huyền Bí", desc: "Năng lực tư duy, trí tuệ trực giác, linh cảm và khả năng giải quyết thử thách." },
  { id: "4", name: "Đường Tâm Đạo", sub: "Tâm Đạo & Gạch Trở Ngại Rahu", desc: "Đời sống cảm xúc, nhân duyên phu thê và bài học nghiệp quả cần hóa giải." },
  { id: "5", name: "Đường Định Mệnh", sub: "Định Mệnh & Thuyền Bát Nhã", desc: "Con đường lập nghiệp, cơ hội thăng tiến, tài lộc và phước báu vượt bể khổ." },
  { id: "6", name: "Tổng Quan & Tu Tâm", sub: "Tướng Tùy Tâm Sinh", desc: "Nhận thức toàn diện: Đường chỉ tay thay đổi sau mỗi 3-6 tháng theo tâm niệm và việc thiện." }
];

export default function ChiTayTab() {
  const [activeSectionId, setActiveSectionId] = useState<string>("1");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [notes, setNotes] = useState("");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiConsult = async () => {
    setIsAnalyzing(true);
    setAiAnalysis(null);

    const section = PALM_SECTIONS.find(s => s.id === activeSectionId) || PALM_SECTIONS[0];
    const prompt = `Bạn là một chuyên gia xem Tướng Chỉ Tay và Nhân Tướng Học uyên bác.
Đương số đang khảo sát tướng lòng bàn tay:
- Trọng tâm khảo sát: ${section.name} (${section.sub}) - ${section.desc}
- Ghi chú / Cảm nhận của đương số: ${notes || "Xem tổng quan bàn tay, đường chỉ sinh đạo, trí đạo, tâm đạo và các gò."}
${uploadedImage ? "[Đương số có đính kèm ảnh bàn tay]" : "[Khảo sát trên mô hình đồ hình tướng tay chuẩn]"}

Hãy lập bản luận giải chuyên sâu gồm:
1. **Phân Tích Chi Tiết Về ${section.name}**: Đặc điểm nông sâu, đứt đoạn, phân nhánh, cù lao hay hình sao cát tường.
2. **Khảo Sát Khí Sắc & Các Gò**: Đánh giá độ đầy đặn, hồng hào và tính chất của các gò liên quan.
3. **Dự Đoán Vận Mệnh (Tài Lộc - Sự Nghiệp - Sức Khỏe - Tình Duyên)**: Các mốc vận hạn đáng lưu tâm theo độ tuổi trên các đường chỉ chính.
4. **Đạo Lý 'Tướng Tùy Tâm Sinh' & Lời Khuyên Hành Động**: Phương pháp tu dưỡng tâm tính, hướng thiện và tích lũy âm đức để chuyển hóa chỉ tay xấu thành cát tường.`;

    try {
      const response = await callGeminiWithSystemInstructions(prompt, "Bạn là Bậc thầy Xem Chỉ Tay và Tướng Pháp Phương Đông.");
      setAiAnalysis(response);
    } catch (err: any) {
      setAiAnalysis("Lỗi khi kết nối AI Luận Giải: " + (err.message || String(err)));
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
            <Hand className="w-7 h-7 text-amber-800" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-950 font-serif uppercase tracking-tight">
              Khảo Sát & Luận Tướng Chỉ Tay
            </h2>
            <p className="text-amber-800/70 text-xs sm:text-sm font-semibold mt-0.5">
              Tâm sinh tướng, tướng tùy tâm diệt — Giải mã đường sinh mệnh, sự nghiệp và phúc phận
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-sm cursor-pointer transition-all">
            <Upload className="w-3.5 h-3.5" />
            Tải Ảnh Bàn Tay
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Sections List */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="bg-white/95 rounded-3xl p-4 border border-amber-800/15 shadow-md flex flex-col gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-amber-950 px-1 flex items-center gap-1.5 mb-1">
              <Layers className="w-4 h-4 text-amber-700" />
              Chọn Bộ Vị Cần Quan Sát:
            </span>
            {PALM_SECTIONS.map((sec) => {
              const isSelected = activeSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => setActiveSectionId(sec.id)}
                  className={`p-3 rounded-2xl border text-left flex flex-col gap-0.5 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-amber-800 text-white border-amber-900 shadow-md ring-2 ring-amber-500/30"
                      : "bg-[#FAF7F2] hover:bg-amber-50 text-slate-800 border-amber-800/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-xs uppercase tracking-tight">{sec.name}</span>
                    <span className={`text-[10px] font-bold ${isSelected ? "text-amber-200" : "text-amber-800"}`}>
                      {sec.sub}
                    </span>
                  </div>
                  <p className={`text-[11px] leading-relaxed line-clamp-2 ${isSelected ? "text-amber-100" : "text-slate-600"}`}>
                    {sec.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Notes and AI button */}
          <div className="bg-white/95 rounded-3xl p-4 border border-amber-800/15 shadow-md flex flex-col gap-3">
            <label className="text-xs font-black text-amber-950 uppercase tracking-wider">
              Ghi chú thêm về bàn tay / thắc mắc:
            </label>
            <textarea
              rows={2}
              placeholder="Ví dụ: Tay phải có đường chỉ đôi, cuối đường trí đạo chẻ ba nhánh, gò thái dương cao..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium outline-none focus:ring-2 focus:ring-amber-500/20"
            />
            <button
              onClick={handleAiConsult}
              disabled={isAnalyzing}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-amber-950 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Đang Luận Chỉ Tay...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Đại Sư AI Luận Tướng Chỉ Tay
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Palm Visualizer Canvas */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center bg-white/95 rounded-3xl p-4 sm:p-6 border border-amber-800/15 shadow-md">
          <div className="w-full max-w-[480px]">
            <PalmLineVisualizer
              activeSectionId={activeSectionId}
              onSectionSelect={(id) => setActiveSectionId(id)}
              selectedImage={uploadedImage}
            />
          </div>
          {uploadedImage && (
            <button
              onClick={() => setUploadedImage(null)}
              className="mt-3 text-xs font-bold text-rose-700 hover:text-rose-900 underline cursor-pointer"
            >
              Xóa ảnh đã tải để quay lại bàn tay chuẩn
            </button>
          )}
        </div>
      </div>

      {/* AI Analysis Markdown */}
      {aiAnalysis && (
        <div className="bg-gradient-to-br from-amber-50/90 to-[#FAF6EE] rounded-3xl p-5 sm:p-7 border-2 border-amber-800/20 shadow-lg flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-amber-800/15 pb-3">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-amber-700" />
              <h3 className="text-base sm:text-lg font-black text-amber-950 uppercase font-serif tracking-tight">
                Luận Giải Tướng Chỉ Tay Chuyên Sâu
              </h3>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-200/60 text-amber-900">
              Nhân Tướng Học
            </span>
          </div>

          <div className="prose prose-amber max-w-none text-slate-800 text-xs sm:text-sm leading-relaxed">
            <CopyableMarkdown content={aiAnalysis} />
          </div>
        </div>
      )}
    </div>
  );
}
