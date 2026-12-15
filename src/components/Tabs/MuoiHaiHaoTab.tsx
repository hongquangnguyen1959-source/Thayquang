import React, { useState } from "react";
import { Compass, RotateCcw, AlertTriangle, Sparkles, Layers, Sliders, Shield } from "lucide-react";
import Que12HaoPhongThuyNha from "../Que12HaoPhongThuyNha";

const MOUNTAINS = [
  "Tý", "Quý", "Sửu", "Cấn", "Dần", "Giáp", 
  "Mão", "Ất", "Thìn", "Tốn", "Tỵ", "Bính", 
  "Ngọ", "Đinh", "Mùi", "Khôn", "Thân", "Canh", 
  "Dậu", "Tân", "Tuất", "Càn", "Hợi", "Nhâm"
];

// Helper to get opposite sitting mountain
function getOppositeMountain(facing: string): string {
  const idx = MOUNTAINS.indexOf(facing);
  if (idx === -1) return "Ngọ";
  return MOUNTAINS[(idx + 12) % 24];
}

export default function MuoiHaiHaoTab() {
  const [facingM, setFacingM] = useState<string>("Tý");
  const sittingM = getOppositeMountain(facingM);

  // Sample grid numbers for 12 Hào calculation
  const sampleMainGrid = [
    ["4", "9", "2"],
    ["3", "5", "7"],
    ["8", "1", "6"]
  ];

  const sampleExtraGrid = [
    [["", ""], ["", ""], ["", ""]],
    [["", ""], ["", ""], ["", ""]],
    [["", ""], ["", ""], ["", ""]]
  ];

  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto gap-5 animate-in fade-in duration-700 pb-12">
      {/* Header */}
      <div className="bg-[#faf6ee] rounded-3xl p-4 sm:p-6 shadow-lg border-2 border-amber-800/15 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-2xl bg-amber-800/5 border-2 border-amber-800/15 flex items-center justify-center shrink-0 shadow-inner">
            <Layers className="w-7 h-7 text-amber-800" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-950 font-serif uppercase tracking-tight">
              Quẻ 12 Hào Phong Thủy
            </h2>
            <p className="text-amber-800/70 text-xs sm:text-sm font-semibold mt-0.5">
              Hệ thống 4 quẻ đơn phối 12 hào, 64 quẻ dịch, họ quẻ gốc và biến quẻ Liên Sơn Dịch
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-950 border border-amber-300 shadow-2xs">
            12 Hào Kinh Dịch
          </span>
        </div>
      </div>

      {/* Sơn Hướng Selection Controls */}
      <div className="bg-white/95 rounded-3xl p-4 sm:p-5 border border-amber-800/15 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <label className="text-xs font-black text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-amber-700" />
            Chọn Hướng Sơn (24 Sơn):
          </label>
          <select
            value={facingM}
            onChange={(e) => setFacingM(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-black text-amber-950 outline-none focus:ring-2 focus:ring-amber-500/20"
          >
            {MOUNTAINS.map((m) => (
              <option key={m} value={m}>
                Sơn {m}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2 bg-[#FAF7F2] px-3 py-1.5 rounded-xl border border-amber-800/10 text-xs">
            <span className="text-slate-500 font-semibold">Tọa Sơn đối ứng:</span>
            <span className="font-black text-rose-800 uppercase">Sơn {sittingM}</span>
          </div>
        </div>

        <div className="text-[11px] text-amber-800/70 font-semibold text-right">
          Tự động nạp 4 quẻ đơn và đối chiếu 12 hào tương ứng
        </div>
      </div>

      {/* Que 12 Hao Main Display */}
      <div className="w-full flex justify-center items-center">
        <Que12HaoPhongThuyNha
          facingM={facingM}
          sittingM={sittingM}
          rotation={0}
          mainGrid={sampleMainGrid}
          extraGrid={sampleExtraGrid}
        />
      </div>
    </div>
  );
}
