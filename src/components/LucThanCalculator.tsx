import React, { useState, useMemo } from "react";
import { Activity, ShieldCheck, AlertCircle, HeartPulse, Sparkles, RefreshCw, Zap } from "lucide-react";
import { MERIDIANS, PULSE_TYPES, LUC_THAN_Y_LY } from "../constants/medicalData";

interface Props {
  onAnalyzeAi?: (prompt: string) => void;
}

const BODY_LEVELS = [
  { level: 6, name: "Hào 6 (Thượng)", part: "Đỉnh đầu, não bộ, tóc, tinh thần tối cao" },
  { level: 5, name: "Hào 5", part: "Mặt, mắt mũi tai miệng, họng, đường hô hấp trên" },
  { level: 4, name: "Hào 4", part: "Ngực, tim, phổi, vai gáy, lồng ngực" },
  { level: 3, name: "Hào 3", part: "Bụng trên, dạ dày, gan, lách, thắt lưng" },
  { level: 2, name: "Hào 2", part: "Bụng dưới, thận, bàng quang, ruột non ruột già, tử cung" },
  { level: 1, name: "Hào 1 (Sơ)", part: "Bàn chân, cẳng chân, ngón chân, gót chân" }
];

const LUC_THAN_LIST = [
  { id: "Quan Quỷ", name: "Quan Quỷ (Bệnh Tà)", color: "rose", desc: "Chủ tà khí xâm lấn, viêm nhiễm, gốc rễ sinh bệnh" },
  { id: "Tử Tôn", name: "Tử Tôn (Phúc Thần)", color: "emerald", desc: "Chủ thuốc men, thầy thuốc, kháng thể và phục hồi" },
  { id: "Phụ Mẫu", name: "Phụ Mẫu (Che Chở)", color: "blue", desc: "Chủ đầu não, khung xương, da lông, đường hô hấp" },
  { id: "Huynh Đệ", name: "Huynh Đệ (Trở Ngại)", color: "amber", desc: "Chủ khí trệ, cơ bắp, can đởm, tiêu hao tân dịch" },
  { id: "Thê Tài", name: "Thê Tài (Dinh Dưỡng)", color: "purple", desc: "Chủ ẩm thực, máu huyết, tân dịch, dinh dưỡng" }
];

export function LucThanCalculator({ onAnalyzeAi }: Props) {
  const [selectedOrgan, setSelectedOrgan] = useState<string>("liver");
  const [selectedPulse, setSelectedPulse] = useState<string>("huyen");
  const [activeHao, setActiveHao] = useState<number>(3);
  const [selectedLucThan, setSelectedLucThan] = useState<string>("Quan Quỷ");

  const currentMeridian = useMemo(() => {
    return MERIDIANS.find(m => m.id === selectedOrgan) || MERIDIANS[0];
  }, [selectedOrgan]);

  const currentPulse = useMemo(() => {
    return PULSE_TYPES.find(p => p.id === selectedPulse) || PULSE_TYPES[0];
  }, [selectedPulse]);

  const activeLevelInfo = useMemo(() => {
    return BODY_LEVELS.find(b => b.level === activeHao) || BODY_LEVELS[2];
  }, [activeHao]);

  return (
    <div className="w-full flex flex-col gap-5 bg-white/90 backdrop-blur-sm rounded-3xl p-4 sm:p-6 border border-amber-800/15 shadow-md">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-amber-800/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-700/10 border border-amber-700/20 flex items-center justify-center text-amber-900 shadow-inner">
            <HeartPulse className="w-5 h-5 text-amber-700" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-amber-950 font-serif uppercase tracking-tight">
              Lục Thân Y Lý & Đoán Bệnh Vị Trí
            </h3>
            <p className="text-xs text-amber-800/70 font-medium">
              Ứng dụng nguyên lý Dịch học kết hợp tạng phủ 12 kinh lạc và 6 hào thân thể
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-500/15 text-amber-900 border border-amber-500/25">
            Dịch Y Khảo Luận
          </span>
        </div>
      </div>

      {/* Grid selector: Meridian & Pulse */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Organ / Meridian Selector */}
        <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-amber-800/10 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-amber-700" />
              Tạng Phủ & Kinh Lạc Liên Hệ:
            </label>
            <span className="text-[11px] font-bold text-amber-800 bg-amber-200/50 px-2 py-0.5 rounded-md">
              Hành: {currentMeridian.element}
            </span>
          </div>
          <select
            value={selectedOrgan}
            onChange={(e) => setSelectedOrgan(e.target.value)}
            className="w-full px-3 py-2 bg-white rounded-xl border border-amber-800/20 text-xs sm:text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-amber-600/30 shadow-xs"
          >
            {MERIDIANS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} — {m.organ} ({m.timeSlot})
              </option>
            ))}
          </select>
          <div className="text-[11px] text-slate-700 bg-white/80 p-2.5 rounded-xl border border-amber-800/10 space-y-1">
            <div className="font-semibold text-amber-900">
              Triệu chứng thường gặp: {currentMeridian.symptoms.join(", ")}
            </div>
            <div className="text-slate-600">
              <span className="font-bold text-amber-950">Phép trị liệu y học:</span> {currentMeridian.treatmentPrinciple}
            </div>
          </div>
        </div>

        {/* Pulse characteristic */}
        <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-amber-800/10 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
              <HeartPulse className="w-3.5 h-3.5 text-rose-700" />
              Mạch Tượng Thái Tố Chẩn Đoán:
            </label>
            <span className="text-[11px] font-bold text-rose-800 bg-rose-200/50 px-2 py-0.5 rounded-md">
              Tính chất: {currentPulse.nature}
            </span>
          </div>
          <select
            value={selectedPulse}
            onChange={(e) => setSelectedPulse(e.target.value)}
            className="w-full px-3 py-2 bg-white rounded-xl border border-amber-800/20 text-xs sm:text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-amber-600/30 shadow-xs"
          >
            {PULSE_TYPES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <div className="text-[11px] text-slate-700 bg-white/80 p-2.5 rounded-xl border border-amber-800/10 space-y-1">
            <div className="font-semibold text-rose-900">{currentPulse.description}</div>
            <div className="text-slate-600">
              <span className="font-bold text-amber-950">Lời khuyên:</span> {currentPulse.advice}
            </div>
          </div>
        </div>
      </div>

      {/* 6 Hào tương ứng bộ vị cơ thể */}
      <div className="bg-[#F8F5EE] p-4 rounded-2xl border border-amber-800/15 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
          <span className="text-xs font-black uppercase tracking-wider text-amber-950">
            Khảo Sát Vị Trí Thân Thể Qua 6 Hào:
          </span>
          <span className="text-[11px] text-amber-800 font-bold">
            Chọn hào để đối chiếu điểm phát tác của tà khí / thuốc trị
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {BODY_LEVELS.map((b) => {
            const isSelected = activeHao === b.level;
            return (
              <button
                key={b.level}
                onClick={() => setActiveHao(b.level)}
                className={`flex flex-col p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-amber-800 text-amber-50 border-amber-900 shadow-sm ring-2 ring-amber-500/30 scale-[1.02]"
                    : "bg-white hover:bg-amber-50 text-slate-800 border-amber-800/15"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[11px] font-black uppercase ${isSelected ? "text-amber-200" : "text-amber-800"}`}>
                    Hào {b.level}
                  </span>
                  {isSelected && <Zap className="w-3 h-3 text-amber-300" />}
                </div>
                <span className={`text-[11px] font-semibold line-clamp-2 leading-tight ${isSelected ? "text-white" : "text-slate-600"}`}>
                  {b.part}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lục thân Y Lý phân tích */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {LUC_THAN_Y_LY.map((lt, idx) => (
          <div key={idx} className="bg-white p-3.5 rounded-2xl border border-amber-800/10 shadow-xs flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-amber-950 uppercase">{lt.name}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                {lt.organ}
              </span>
            </div>
            <p className="text-[11px] text-slate-700 leading-relaxed">{lt.meaning}</p>
            <div className="mt-auto pt-1 border-t border-slate-100 text-[10.5px] font-medium text-amber-900/80">
              🎯 {lt.role}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LucThanCalculator;
