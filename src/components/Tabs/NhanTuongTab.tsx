import React, { useState } from "react";
import { UserCheck, Sparkles, Upload, Eye, CheckCircle2, Layers, RefreshCw, Compass } from "lucide-react";
import { callGeminiWithSystemInstructions } from "../../services/geminiService";
import CopyableMarkdown from "../CopyableMarkdown";

interface FeatureOption {
  label: string;
  desc: string;
}

const TAM_DINH = [
  { id: "thuong", name: "Thượng Đình (Trán)", age: "1 - 30 Tuổi", desc: "Chủ tiền vận, di truyền tổ tiên, trí tuệ học vấn, tư duy phát triển và cơ hội ban đầu." },
  { id: "trung", name: "Trung Đình (Mũi & Lưỡng Quyền)", age: "31 - 50 Tuổi", desc: "Chủ trung vận, nghị lực tự thân, lập nghiệp, tài bạch, hôn nhân và danh vị xã hội." },
  { id: "ha", name: "Hạ Đình (Nhân Trung & Cằm)", age: "51 Tuổi trở đi", desc: "Chủ hậu vận, gia đạo, con cháu sum vầy, bất động sản điền trạch và tuổi thọ an nhàn." }
];

const NGU_QUAN = [
  { id: "tai", name: "Tai (Thái Thính Quan)", element: "Thủy", role: "Trí huệ, thọ mệnh, tuổi thơ, phúc đức tổ phụ" },
  { id: "mat", name: "Mắt (Giám Sát Quan)", element: "Hỏa", role: "Thần thái, trí lực, tâm địa thiện ác, uy phong lãnh đạo" },
  { id: "mui", name: "Mũi (Thẩm Biện Quan)", element: "Thổ", role: "Tài khố (kho tài lộc), lòng tự tôn, sự nghiệp tự lập" },
  { id: "mieng", name: "Miệng (Xuất Nạp Quan)", element: "Thủy", role: "Tín nghĩa, khẩu tài thuyết phục, phúc lộc ẩm thực" },
  { id: "may", name: "Mày (Bảo Thọ Quan)", element: "Mộc", role: "Tình nghĩa bạn bè bè bạn, thọ mệnh, tính khí cương nhu" }
];

export default function NhanTuongTab() {
  const [selectedTamDinh, setSelectedTamDinh] = useState("trung");
  const [selectedNguQuan, setSelectedNguQuan] = useState("mui");
  const [foreheadType, setForeheadType] = useState("rộng_cao");
  const [eyeType, setEyeType] = useState("sáng_dài");
  const [noseType, setNoseType] = useState("thẳng_chuẩn_đầu_tròn");
  const [mouthType, setMouthType] = useState("môi_dày_khóe_cười");
  const [chinType, setChinType] = useState("đầy_đặn");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [customNotes, setCustomNotes] = useState("");
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setUploadedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAiConsult = async () => {
    setIsAnalyzing(true);
    setAiReport(null);

    const prompt = `Bạn là một chuyên gia Nhân Tướng Học phương Đông (Ma Y Thần Tướng, Liễu Trang Tướng Pháp) uyên bác, khoa học và tinh tế.
Đương số đang khảo sát tướng mạo khuôn mặt:
- Tam Đình quan sát: ${selectedTamDinh}
- Ngũ Quan trọng điểm: ${selectedNguQuan}
- Hình dáng Trán: ${foreheadType}
- Hình dáng Mắt: ${eyeType}
- Hình dáng Mũi: ${noseType}
- Hình dáng Miệng: ${mouthType}
- Hình dáng Cằm / Địa các: ${chinType}
- Ghi chú thêm: ${customNotes || "Khảo sát tổng quan tướng mạo, sự nghiệp, tài lộc và hậu vận."}
${uploadedImage ? "[Người dùng đã tải ảnh diện mạo]" : "[Khảo sát qua hệ quy chiếu các bộ vị tướng pháp]"}

Hãy viết bản luận giải Nhân Tướng Học toàn diện gồm:
1. **Phân Tích Tam Đình (Tiền vận, Trung vận, Hậu vận)**: Đánh giá độ cân xứng, vận trình các giai đoạn cuộc đời.
2. **Khảo Luận Ngũ Quan Chi Tiết**:
   - Khí sắc và hình tướng của Mắt, Mũi, Miệng, Tai, Lông mày.
   - Luận điểm mạnh nổi trội và nhược điểm cần tiết chế.
3. **Luận Về Tài Vận & Quan Lộc**: Khả năng tích lũy tài chính, khởi nghiệp, giữ gìn tài sản.
4. **Luận Về Tình Duyên & Gia Đạo**: Nhân duyên hòa hợp, đối nhân xử thế.
5. **Cốt Lõi 'Tâm Sinh Tướng' & Lời Khuyên Hành Động**:
   - Cách dưỡng thần, luyện khí sắc, cười mở rộng lượng.
   - Các hành động thiện lành cụ thể để cải biến dung mạo ngày càng phúc hậu, sáng sủa.`;

    try {
      const response = await callGeminiWithSystemInstructions(prompt, "Bạn là Bậc thầy Nhân Tướng Học Phương Đông.");
      setAiReport(response);
    } catch (err: any) {
      setAiReport("Lỗi khi kết nối AI Luận Giải: " + (err.message || String(err)));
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
            <UserCheck className="w-7 h-7 text-amber-800" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-amber-950 font-serif uppercase tracking-tight">
              Nhân Tướng Học Phương Đông
            </h2>
            <p className="text-amber-800/70 text-xs sm:text-sm font-semibold mt-0.5">
              Khảo sát Tam Đình, Ngũ Quan, Thập Nhị Cung diện mạo — Đọc vị tâm tính và xu hướng vận mệnh
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-sm cursor-pointer transition-all">
            <Upload className="w-3.5 h-3.5" />
            Tải Ảnh Chân Dung
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        </div>
      </div>

      {/* Tam Dinh & Ngu Quan Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tam Dinh Box */}
        <div className="bg-white/95 rounded-3xl p-4 sm:p-5 border border-amber-800/15 shadow-md flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-amber-700" />
            Tam Đình Khuôn Mặt (3 Vùng Vận Mệnh):
          </h3>
          <div className="flex flex-col gap-2">
            {TAM_DINH.map((td) => {
              const isSelected = selectedTamDinh === td.id;
              return (
                <button
                  key={td.id}
                  onClick={() => setSelectedTamDinh(td.id)}
                  className={`p-3 rounded-2xl border text-left flex flex-col gap-0.5 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-amber-800 text-white border-amber-900 shadow-sm ring-2 ring-amber-500/25"
                      : "bg-[#FAF7F2] hover:bg-amber-50 text-slate-800 border-amber-800/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-xs uppercase tracking-tight">{td.name}</span>
                    <span className={`text-[10px] font-bold ${isSelected ? "text-amber-200" : "text-amber-800"}`}>
                      {td.age}
                    </span>
                  </div>
                  <p className={`text-[11px] leading-relaxed ${isSelected ? "text-amber-100" : "text-slate-600"}`}>
                    {td.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ngu Quan Box */}
        <div className="bg-white/95 rounded-3xl p-4 sm:p-5 border border-amber-800/15 shadow-md flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-amber-700" />
            Ngũ Quan Diện Mạo:
          </h3>
          <div className="flex flex-col gap-1.5">
            {NGU_QUAN.map((nq) => {
              const isSelected = selectedNguQuan === nq.id;
              return (
                <button
                  key={nq.id}
                  onClick={() => setSelectedNguQuan(nq.id)}
                  className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? "bg-amber-800 text-white border-amber-900 shadow-xs"
                      : "bg-[#FAF7F2] hover:bg-amber-50 text-slate-800 border-amber-800/10"
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-xs uppercase tracking-tight">{nq.name}</span>
                    <span className={`text-[10.5px] ${isSelected ? "text-amber-100" : "text-slate-500"}`}>
                      {nq.role}
                    </span>
                  </div>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                    isSelected ? "bg-amber-700 text-white" : "bg-amber-100 text-amber-900"
                  }`}>
                    Hành {nq.element}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Feature Selector Controls */}
      <div className="bg-white/95 rounded-3xl p-4 sm:p-6 border border-amber-800/15 shadow-md flex flex-col gap-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-amber-700" />
          Chọn Chi Tiết Đặc Điểm Bộ Vị Trên Khuôn Mặt:
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-slate-700">Dạng Trán (Thượng Đình):</label>
            <select
              value={foreheadType}
              onChange={(e) => setForeheadType(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none"
            >
              <option value="rộng_cao">Rộng cao, phẳng phiu (Thông tuệ)</option>
              <option value="tròn_đầy">Tròn trịa đầy đặn (Phú quý)</option>
              <option value="gồ_chữ_m">Trán chữ M (Nghệ thuật, sáng tạo)</option>
              <option value="hẹp_thấp">Hơi hẹp hoặc thấp (Thực tế, kiên nhẫn)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-slate-700">Đôi Mắt (Giám Sát Quan):</label>
            <select
              value={eyeType}
              onChange={(e) => setEyeType(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none"
            >
              <option value="sáng_dài">Mắt dài, đen trắng phân minh (Thần quang)</option>
              <option value="mắt_phượng">Mắt phượng đuôi mắt vút (Uy quyền)</option>
              <option value="tròn_long_lanh">Mắt tròn to (Chân thành, cảm xúc)</option>
              <option value="mắt_sâu">Mắt sâu trầm lắng (Thâm trầm, kín đáo)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-slate-700">Sống Mũi (Tài Khố):</label>
            <select
              value={noseType}
              onChange={(e) => setNoseType(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none"
            >
              <option value="thẳng_chuẩn_đầu_tròn">Sống mũi thẳng, đầu mũi tròn (Tài lộc vượng)</option>
              <option value="mũi_rồng">Mũi rồng cân đối (Đại phú quý)</option>
              <option value="mũi_khoằm">Sống mũi gồ hoặc khoằm (Ý chí kiên cường)</option>
              <option value="mũi_thấp_nhỏ">Mũi nhỏ gọn thanh tú (Khéo léo tích lũy)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-slate-700">Khuôn Miệng (Xuất Nạp Quan):</label>
            <select
              value={mouthType}
              onChange={(e) => setMouthType(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none"
            >
              <option value="môi_dày_khóe_cười">Môi hồng hào, khóe miệng cười (Phúc lộc)</option>
              <option value="miệng_chữ_tứ">Miệng vuông chữ Tứ (Tín nghĩa, lãnh đạo)</option>
              <option value="môi_trái_tim">Môi trái tim (Duyên dáng, thu hút)</option>
              <option value="môi_mỏng">Môi mỏng lanh lợi (Hoạt ngôn, sắc sảo)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[11px] font-bold text-slate-700">Cằm & Địa Các (Hạ Đình):</label>
            <select
              value={chinType}
              onChange={(e) => setChinType(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none"
            >
              <option value="đầy_đặn">Cằm đầy đặn, tròn dầy (Hậu vận vững chãi)</option>
              <option value="cằm_chẻ">Cằm chẻ đôi (Nghệ sĩ, quyến rũ)</option>
              <option value="cằm_vuông">Cằm vuông vắn (Kiên trì, kỷ luật)</option>
              <option value="cằm_thon_nhọn">Cằm thon gọn V-line (Linh hoạt, nhạy bén)</option>
            </select>
          </div>
        </div>

        {/* Upload preview if any */}
        {uploadedImage && (
          <div className="flex items-center gap-3 bg-[#FAF7F2] p-3 rounded-2xl border border-amber-800/10">
            <img src={uploadedImage} alt="Chân dung" className="w-14 h-14 object-cover rounded-xl border border-slate-300" />
            <div className="flex-1">
              <span className="text-xs font-bold text-slate-800 block">Đã nhận ảnh diện mạo đương số</span>
              <span className="text-[11px] text-emerald-700 font-semibold">Sẵn sàng để Đại Sư AI luận tướng đối chiếu</span>
            </div>
            <button
              onClick={() => setUploadedImage(null)}
              className="text-xs text-rose-700 font-bold hover:underline cursor-pointer"
            >
              Xóa ảnh
            </button>
          </div>
        )}

        {/* Notes & Submit */}
        <div className="flex flex-col gap-2 mt-1">
          <label className="text-xs font-bold text-slate-700">Ghi chú thêm về nốt ruồi, vết sẹo hoặc băn khoăn:</label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="Ví dụ: Có nốt ruồi son ở cánh mũi phải, ấn đường rộng rãi không có nếp nhăn..."
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-amber-500/20"
            />
            <button
              onClick={handleAiConsult}
              disabled={isAnalyzing}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-amber-950 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Đang Luận Tướng...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Đại Sư AI Luận Tướng Pháp
                </>
              )}
            </button>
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
                Luận Giải Nhân Tướng Học Chuyên Sâu
              </h3>
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-200/60 text-amber-900">
              Tướng Pháp Phương Đông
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
