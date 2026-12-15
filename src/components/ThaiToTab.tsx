import React, { useState } from "react";
import { Stethoscope, HeartPulse, Sparkles, BookOpen, User, Calendar, Clock, Activity, AlertCircle, RefreshCw } from "lucide-react";
import { LucThanCalculator } from "./LucThanCalculator";
import { MERIDIANS, PULSE_TYPES } from "../constants/medicalData";
import { callGeminiWithSystemInstructions } from "../services/geminiService";
import CopyableMarkdown from "./CopyableMarkdown";

interface Props {
  onRequireApiKey?: () => void;
}

export default function ThaiToTab({ onRequireApiKey }: Props) {
  const [patientName, setPatientName] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState<string>("32");
  const [pulseLocation, setPulseLocation] = useState<string>("thốn_hữu");
  const [pulseNature, setPulseNature] = useState<string>("huyền");
  const [mainSymptoms, setMainSymptoms] = useState("");
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAiConsult = async () => {
    setIsAnalyzing(true);
    setAiReport(null);

    const prompt = `Bạn là một bậc thầy Đông Y và Y Dịch Học (Thái Tố Mạch Pháp, Mạch Thái Tử Dịch, Lục Hào Đoán Bệnh).
Hãy luận giải bệnh trạng và mạch tượng cho đương số với dữ kiện sau:
- Họ tên đương số: ${patientName || "Chưa cung cấp"}
- Giới tính: ${gender === "male" ? "Nam" : "Nữ"}
- Tuổi: ${age} tuổi
- Vị trí mạch trọng điểm: ${pulseLocation}
- Mạch tượng ghi nhận: ${pulseNature}
- Triệu chứng mô tả: ${mainSymptoms || "Mệt mỏi, khí huyết bất điều hòa, cần tư vấn dưỡng sinh toàn diện"}

Yêu cầu phân tích chi tiết theo format chuẩn:
1. **Phân tích Bản Chất Mạch Tượng & Khí Cơ**: Giải nghĩa mạch tượng ${pulseNature} tại vị trí này, tạng phủ nào đang vượng/suy, biểu hay lý, hàn hay nhiệt.
2. **Khảo Luận Theo Y Dịch & Lục Thân**: Tương quan Dụng thần, Quan Quỷ (bệnh tà), Tử Tôn (phúc thần/thuốc), Thê Tài (tân dịch), Phụ Mẫu (khung xương/hô hấp), Huynh Đệ (khí trệ).
3. **Chẩn Đoán Tạng Phủ & Kinh Lạc**: Xác định tạng phủ gốc rễ cần bồi bổ hoặc sơ tiết.
4. **Phác Đồ Dưỡng Sinh & Đông Y Hóa Giải**:
   - Chế độ ăn uống, thảo dược / trà dưỡng sinh gia giảm
   - Giờ giấc sinh hoạt theo 12 canh giờ kinh lạc (Tý, Dần, Mão...)
   - Huyệt đạo tự xoa bóp bấm huyệt thông kinh lạc
   - Lời khuyên tu tâm dưỡng khí.`;

    try {
      const response = await callGeminiWithSystemInstructions(prompt, "Bạn là Đại sư Y Dịch và Đông Y danh tiếng, uyên bác mạch lý.");
      setAiReport(response);
    } catch (err: any) {
      setAiReport("Đã xảy ra lỗi khi kết nối AI Luận Giải: " + (err.message || String(err)));
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto gap-5 animate-in fade-in duration-700 pb-10">
      {/* Header banner */}
      <div className="bg-[#faf6ee] rounded-3xl p-4 sm:p-6 shadow-lg border-2 border-amber-800/15 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-2xl bg-amber-800/5 border-2 border-amber-800/15 flex items-center justify-center shrink-0 shadow-inner">
            <Stethoscope className="w-7 h-7 text-amber-800" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-950 font-serif uppercase tracking-tight">
              Mạch Thái Tử Dịch & Thái Tố Mạch Pháp
            </h2>
            <p className="text-amber-800/70 text-xs sm:text-sm font-semibold mt-0.5">
              Nghệ thuật chẩn đoán tạng phủ, khí huyết và định vị lục thân bệnh lý qua Dịch học
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-950 border border-amber-300 shadow-2xs">
            Y Dịch Tinh Hoa
          </span>
        </div>
      </div>

      {/* Patient Input & Pulse Reading */}
      <div className="bg-white/95 rounded-3xl p-4 sm:p-6 border border-amber-800/15 shadow-md flex flex-col gap-4">
        <div className="flex items-center gap-2 border-b border-amber-800/10 pb-3">
          <User className="w-4 h-4 text-amber-700" />
          <h3 className="text-sm sm:text-base font-black text-amber-950 uppercase tracking-wide">
            Thông Tin Khám Mạch & Triệu Chứng
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">Họ và tên:</label>
            <input
              type="text"
              placeholder="Nhập tên người khám..."
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">Giới tính & Tuổi:</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setGender("male")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                  gender === "male" ? "bg-amber-800 text-white shadow-xs" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Nam
              </button>
              <button
                type="button"
                onClick={() => setGender("female")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                  gender === "female" ? "bg-rose-700 text-white shadow-xs" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Nữ
              </button>
              <input
                type="number"
                placeholder="Tuổi"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-16 px-2 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-center outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">Bộ Mạch (Thốn/Quan/Xích):</label>
            <select
              value={pulseLocation}
              onChange={(e) => setPulseLocation(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold outline-none"
            >
              <option value="thốn_tả">Thốn Tả (Tâm / Tiểu Trường)</option>
              <option value="quan_tả">Quan Tả (Can / Đởm)</option>
              <option value="xích_tả">Xích Tả (Thận Thủy / Bàng Quang)</option>
              <option value="thốn_hữu">Thốn Hữu (Phế / Đại Trường)</option>
              <option value="quan_hữu">Quan Hữu (Tỳ / Vị)</option>
              <option value="xích_hữu">Xích Hữu (Mệnh Môn Hỏa / Tam Tiêu)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">Mạch Tượng Khảo Sát:</label>
            <select
              value={pulseNature}
              onChange={(e) => setPulseNature(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold outline-none"
            >
              {PULSE_TYPES.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1 mt-1">
          <label className="text-xs font-bold text-slate-700">Mô tả triệu chứng / Cảm giác trong người:</label>
          <textarea
            rows={2}
            placeholder="Ví dụ: Đau mỏi thắt lưng, hay lạnh bàn chân về đêm, ăn khó tiêu, dễ hồi hộp bồn chồn..."
            value={mainSymptoms}
            onChange={(e) => setMainSymptoms(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium outline-none focus:ring-2 focus:ring-amber-500/20"
          />
        </div>

        <div className="flex justify-end mt-1">
          <button
            type="button"
            onClick={handleAiConsult}
            disabled={isAnalyzing}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-amber-950 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                Đang Luận Mạch Pháp...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                Đại Sư AI Luận Mạch Pháp
              </>
            )}
          </button>
        </div>
      </div>

      {/* AI Report if generated */}
      {aiReport && (
        <div className="bg-gradient-to-br from-amber-50/90 to-[#FAF6EE] rounded-3xl p-5 sm:p-7 border-2 border-amber-800/20 shadow-lg flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-amber-800/15 pb-3">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-amber-700" />
              <h3 className="text-base sm:text-lg font-black text-amber-950 uppercase font-serif tracking-tight">
                Bản Luận Giải Y Dịch Thái Tố Mạch Pháp
              </h3>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-200/60 text-amber-900">
              AI Dịch Y Học
            </span>
          </div>

          <div className="prose prose-amber max-w-none text-slate-800 text-xs sm:text-sm leading-relaxed">
            <CopyableMarkdown content={aiReport} />
          </div>
        </div>
      )}

      {/* Interactive Luc Than and Meridians Component */}
      <LucThanCalculator onAnalyzeAi={(prompt) => {
        setMainSymptoms(prev => prev ? `${prev}\n${prompt}` : prompt);
        handleAiConsult();
      }} />
    </div>
  );
}
