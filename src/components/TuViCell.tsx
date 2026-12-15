import React from 'react';
import { getStarBrightness } from '../lib/tuviLogic';

interface TuViCellProps {
  label: string;
  isThan: boolean;
  isLaiNhanCung?: boolean;
  zodiac: string;
  canChi: string;
  trangSinh: string;
  daiHan: number;
  tieuHanChi?: string;
  nguyetHan?: string;
  luuDaiHanAges?: number[];
  viewingAge?: number;
  isDongHan?: boolean;
  chinhTinh: string[];
  phuTinh: string[];
  tuanTriet: string[];
  index: number;
  options?: {
    showPhuTinh: boolean;
    showThienHinh: boolean;
    showLuuTieuVan: boolean;
    showLuuNienKhac: boolean;
    showCungTieuVan: boolean;
    showLuuTuHoa: boolean;
    showLuuDaiVan: boolean;
    showCungDaiVan: boolean;
  };
  isCungDaiVan?: boolean;
  isCungTieuVan?: boolean;
  isLuuDaiVan?: boolean;
}

export const TuViCell: React.FC<TuViCellProps> = ({
  label,
  isThan,
  isLaiNhanCung,
  zodiac,
  canChi,
  trangSinh,
  daiHan,
  tieuHanChi,
  nguyetHan,
  luuDaiHanAges,
  viewingAge,
  isDongHan,
  chinhTinh,
  phuTinh,
  tuanTriet,
  index,
  options,
  isCungDaiVan,
  isCungTieuVan,
  isLuuDaiVan
}) => {
  const ttSet = Array.from(new Set(tuanTriet));
  const ttDisplay = ttSet.join(' - ');

  const visiblePhuTinh = phuTinh.filter(star => {
    if (!options) return true;
    
    // Tùy chọn độc lập
    if (!options.showThienHinh && star === 'Thiên Hình') return false;
    
    // Lưu ý: options.showLuuTieuVan là dành cho LƯU Lộc, LƯU Kình, LƯU Đà. Không được ẩn gốc.
    if (!options.showLuuTieuVan && ['Lưu Lộc Tồn', 'Lưu Kình Dương', 'Lưu Đà La'].includes(star)) return false;
    
    // Tứ Hóa Lưu Niên
    if (!options.showLuuTuHoa && star.startsWith('Lưu Hóa')) return false;

    // Lưu Niên Khác (Lưu Thái Tuế, Lưu Tang Môn, Lưu Bạch Hổ, Lưu Thiên Khốc, Lưu Thiên Hư, Lưu Thiên Mã)
    if (!options.showLuuNienKhac && ['Lưu Thái Tuế', 'Lưu Tang Môn', 'Lưu Bạch Hổ', 'Lưu Thiên Khốc', 'Lưu Thiên Hư', 'Lưu Thiên Mã'].includes(star)) {
      return false;
    }

    // Tùy chọn "Các phụ tinh" (Lưu Hà là sao gốc, không phải sao Lưu Niên)
    if (!options.showPhuTinh) {
      const alwaysVisibleStars = [
        'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ',
        'Tả Phụ', 'Tả Phù', 'Hữu Bật',
        'Thiên Khôi', 'Thiên Việt',
        'Văn Xương', 'Văn Khúc',
        'Kình Dương', 'Đà La',
        'Hỏa Tinh', 'Linh Tinh',
        'Địa Không', 'Địa Kiếp',
        'Lộc Tồn', 'Thiên Mã',
        'Thiên Hình' // Thiên Hình có toggle riêng nên bypass ở đây
      ];
      const isLuuNien = star.startsWith('Lưu ') && star !== 'Lưu Hà';
      if (!alwaysVisibleStars.includes(star) && !isLuuNien) {
        return false;
      }
    }
    
    return true;
  });

  const getStarColor = (rawStar: string) => {
    // Giữ nguyên sao gốc "Lưu Hà", chỉ cắt tiền tố "Lưu " cho các sao Lưu Niên
    const star = rawStar === 'Lưu Hà' ? rawStar : rawStar.replace(/^Lưu\s+/, '');
    // Hỏa: Đỏ
    if (['Thái Dương', 'Liêm Trinh', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thiên Khôi', 'Thiên Việt', 'Hoa Cái', 'Thiên Mã', 'Thiên Hình', 'Hồng Loan', 'Cô Thần', 'Quả Tú', 'Kiếp Sát', 'Quan Phù', 'Quan Phủ', 'Tử Phù', 'Bệnh Phù', 'Điếu Khách', 'Phục Binh', 'Phi Liêm', 'Thiên Giải', 'Thiên Đức', 'Nguyệt Đức', 'Thiếu Dương', 'Thiên Không'].includes(star)) return 'text-red-600';
    // Thủy: Đen
    if (['Thiên Đồng', 'Thái Âm', 'Cự Môn', 'Thiên Tướng', 'Phá Quân', 'Hóa Kỵ', 'Văn Khúc', 'Thiên Riêu', 'Thiên Diêu', 'Thiên Hỷ', 'Thiên Y', 'Lưu Hà', 'Phá Toái', 'Thiên Khốc', 'Thiên Hư', 'Đại Hao', 'Tiểu Hao', 'Thiên Sứ', 'Thanh Long', 'Long Trì', 'Bác Sĩ', 'Thiếu Âm'].includes(star)) return 'text-slate-900';
    // Thổ: Vàng (Amber)
    if (['Tử Vi', 'Thiên Phủ', 'Lộc Tồn', 'Hóa Lộc', 'Tả Phụ', 'Hữu Bật', 'Thiên Quan', 'Thiên Phúc', 'Đường Phù', 'Quốc Ấn', 'Thai Phụ', 'Phong Cáo', 'Tam Thai', 'Bát Tọa', 'Ân Quang', 'Thiên Quý', 'Thiên Tài', 'Thiên Thọ', 'Thiên Thương', 'Địa Giải', 'Thiên Trù', 'Thiên La', 'Địa Võng', 'Long Đức', 'Phúc Đức'].includes(star)) return 'text-amber-600';
    // Kim: Xám (Slate)
    if (['Vũ Khúc', 'Thất Sát', 'Kình Dương', 'Đà La', 'Văn Xương', 'Bạch Hổ', 'Tướng Quân', 'Phượng Các', 'Giải Thần', 'Đẩu Quân', 'Lực Sĩ', 'Tấu Thư'].includes(star)) return 'text-slate-500';
    // Mộc: Xanh lá (Green)
    if (['Thiên Cơ', 'Thiên Lương', 'Tham Lang', 'Hóa Khoa', 'Hóa Quyền', 'Đào Hoa', 'Tang Môn', 'Hỷ Thần', 'Trực Phù', 'Tuế Phá', 'Thái Tuế'].includes(star)) return 'text-green-600';

    return 'text-slate-700';
  };

  const goodStarsFull = [
    'Lộc Tồn', 'Thiên Khôi', 'Thiên Việt', 'Tả Phụ', 'Hữu Bật', 'Văn Xương', 'Văn Khúc',
    'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Ân Quang', 'Thiên Quý', 'Long Trì', 'Phượng Các',
    'Thiên Quan', 'Thiên Phúc', 'Đường Phù', 'Quốc Ấn', 'Thai Phụ', 'Phong Cáo',
    'Tam Thai', 'Bát Tọa', 'Hồng Loan', 'Thiên Hỷ', 'Đào Hoa', 'Hoa Cái', 'Thiên Mã',
    'Giải Thần', 'Thiên Giải', 'Địa Giải', 'Thiên Đức', 'Nguyệt Đức', 'Thiên Y',
    'Thanh Long', 'Thiếu Dương', 'Thiếu Âm', 'Long Đức', 'Phúc Đức', 'Hỷ Thần',
    'Thiên Trù', 'Thiên Tài', 'Thiên Thọ', 'Bác Sĩ', 'Tấu Thư',
    'Lưu Lộc Tồn', 'Lưu Thiên Mã', 'Lưu Hóa Lộc', 'Lưu Hóa Quyền', 'Lưu Hóa Khoa'
  ];
  
  const goodPhuTinh = visiblePhuTinh.filter(s => goodStarsFull.includes(s));
  const badPhuTinh = visiblePhuTinh.filter(s => !goodStarsFull.includes(s));

  return (
    <div className="w-full h-full bg-[#fdfdf7] relative p-1.5 flex flex-col justify-between group hover:bg-amber-50 transition-colors font-serif overflow-hidden border border-amber-100/20">
      <div className="flex flex-col gap-0.5">
        {/* Top Corners: Can Chi, Lai Nhân, Lưu Đại Hạn ages, Đại Hạn */}
        <div className="flex items-center gap-1 z-10 w-full justify-between">
          <div className="flex items-center gap-1 min-w-0">
            <span className="text-[12.5px] font-bold text-slate-800 tracking-wide whitespace-nowrap">
              {canChi || zodiac}
            </span>
            {isLaiNhanCung && (
              <span
                className="text-[9px] font-black text-purple-700 bg-purple-50 border border-purple-200 px-1 py-[0.5px] rounded leading-none whitespace-nowrap"
                title="Lai Nhân Cung (Bắc Phái Khâm Thiên)"
              >
                LAI NHÂN
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            {options?.showLuuDaiVan && luuDaiHanAges && luuDaiHanAges.length > 0 && (
              <span
                className="text-[9.5px] font-sans font-bold text-blue-700 bg-blue-50/90 border border-blue-200 px-1 py-[0.5px] rounded leading-none whitespace-nowrap"
                title={`Tuổi Lưu Đại Hạn: ${luuDaiHanAges.join(', ')}`}
              >
                LĐH:{luuDaiHanAges.map((age, i) => (
                  <React.Fragment key={age}>
                    {i > 0 && ','}
                    <span className={age === viewingAge ? 'text-rose-600 font-black underline' : ''}>{age}</span>
                  </React.Fragment>
                ))}
              </span>
            )}
            {daiHan > 0 && (
              <span className="text-[11.5px] font-sans font-black text-rose-800 bg-rose-50 px-1 py-[1px] rounded flex-shrink-0 border border-rose-200/80 leading-none">
                {daiHan}
              </span>
            )}
          </div>
        </div>

        {/* Tuần Triệt Row */}
        {ttDisplay && (
          <div className="w-full flex justify-center items-center z-10">
            <span className="text-[11px] font-black text-white bg-slate-800 px-1.5 py-[1px] rounded-sm uppercase tracking-widest shadow-sm leading-tight">
              {ttDisplay}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 justify-start pt-0.5 pb-0.5 overflow-hidden">
        {/* Major Stars (Chính tinh) */}
        <div className="flex flex-col items-center gap-0 mb-1 z-10">
          {chinhTinh.map((star, idx) => {
            const brightness = getStarBrightness(star, index);
            return (
              <span key={idx} className={`text-[15px] font-black uppercase tracking-wide text-center leading-[1.15] drop-shadow-sm ${getStarColor(star)}`}>
                {star}
                {brightness && (
                  <span className="text-[12px] font-bold normal-case ml-0.5 opacity-90">
                    {brightness}
                  </span>
                )}
              </span>
            );
          })}
        </div>

        {/* Minor Stars (Phụ tinh) - 2 Columns without truncation */}
        <div className="grid grid-cols-2 gap-x-1 gap-y-0 text-[11px] z-10 w-full overflow-hidden content-start">
          <div className="flex flex-col items-start gap-y-[1px] content-start min-w-0">
            {goodPhuTinh.map((star, idx) => {
              const brightness = getStarBrightness(star, index);
              return (
                <span key={idx} className={`leading-[1.12] tracking-tight break-words w-full font-semibold ${getStarColor(star)}`} title={brightness ? `${star} ${brightness}` : star}>
                  {star}
                  {brightness && (
                    <span className="text-[10px] font-bold normal-case ml-0.5 opacity-85">
                      {brightness}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
          <div className="flex flex-col items-start gap-y-[1px] content-start min-w-0">
            {badPhuTinh.map((star, idx) => {
              const brightness = getStarBrightness(star, index);
              return (
                <span key={idx} className={`leading-[1.12] tracking-tight break-words w-full font-semibold ${getStarColor(star)}`} title={brightness ? `${star} ${brightness}` : star}>
                  {star}
                  {brightness && (
                    <span className="text-[10px] font-bold normal-case ml-0.5 opacity-85">
                      {brightness}
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Footer Area with Palace Label, THÂN, Tràng Sinh, Tiểu Hạn Chi & Nguyệt Hạn */}
      <div className="mt-auto flex flex-col pt-0.5 z-20 w-full bg-white/95 border-t border-amber-100/70 rounded-t-md">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[9.5px] font-sans font-bold text-amber-700 leading-none">
            {tieuHanChi ? `TH:${tieuHanChi}` : ''}
          </span>
          <div className="text-[12.5px] font-black uppercase tracking-[0.04em] text-center truncate text-black leading-tight">
            {label}
          </div>
          <span className="text-[9.5px] font-sans font-bold text-indigo-700 leading-none">
            {nguyetHan || ''}
          </span>
        </div>
        
        <div className="flex items-center justify-between w-full relative z-10 px-0.5 pt-[1px]">
          <div className="flex items-center min-w-[28px]">
            {isThan && (
              <span className="text-[9px] font-black text-blue-700 bg-blue-50 border border-blue-200 px-1 py-[0.5px] rounded shadow-none leading-none">
                THÂN
              </span>
            )}
          </div>
          
          {trangSinh && (
            <span className="text-[11px] font-black text-slate-700 tracking-wide leading-none">
              {trangSinh}
            </span>
          )}

          <div className="text-[10px] text-slate-400 font-bold uppercase min-w-[28px] text-right leading-none">
            {zodiac}
          </div>
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] text-[55px] font-black text-slate-100 opacity-20 select-none uppercase z-0 pointer-events-none">
        {zodiac}
      </div>

      {options?.showCungDaiVan && isCungDaiVan && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[150%] text-[12px] font-black text-rose-500/75 uppercase z-0 pointer-events-none whitespace-nowrap rotate-[-12deg]">
          {isDongHan ? 'ĐỒNG HẠN' : 'ĐẠI VẬN'}
        </div>
      )}
      {options?.showCungTieuVan && isCungTieuVan && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[75%] text-[11.5px] font-black text-amber-600/75 uppercase z-0 pointer-events-none whitespace-nowrap rotate-[12deg]">
          TIỂU VẬN
        </div>
      )}
      {options?.showLuuDaiVan && isLuuDaiVan && !isDongHan && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-[5%] text-[11.5px] font-black text-blue-600/75 uppercase z-0 pointer-events-none whitespace-nowrap">
          LƯU ĐẠI VẬN
        </div>
      )}
    </div>
  );
};

export default TuViCell;