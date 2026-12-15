// Re-export tách biệt rõ ràng hai hệ thống lý thuyết Tứ Trụ:
// 1. Tử Bình Chính Tông -> ./tuBinhTheory
// 2. Manh Phái Mệnh Lý  -> ./manhPhaiTheory

export {
  TU_BINH_DOCTRINE,
  TU_BINH_THIEN_KHAC_DIA_XUNG_DOCTRINE,
  TU_BINH_NAYIN_REFERENCE,
  TU_BINH_DOCTRINE as TU_BINH_CLASSICS_DOCTRINES,
  TU_BINH_THIEN_KHAC_DIA_XUNG_DOCTRINE as THIEN_KHAC_DIA_XUNG_DOCTRINE,
} from "./tuBinhTheory";

export {
  MANH_PHAI_DOCTRINE,
  MANH_PHAI_THIEN_KHAC_DIA_XUNG_DOCTRINE,
  MANH_PHAI_DOCTRINE as MANH_PHAI_CLASSICS_DOCTRINES,
} from "./manhPhaiTheory";
