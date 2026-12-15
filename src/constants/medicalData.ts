// Y Dịch & Mạch Pháp: Dữ liệu y học cổ truyền, kinh lạc và mạch tượng Thái Tố Mạch Pháp / Lục Hào Đoán Bệnh

export interface MeridianInfo {
  id: string;
  name: string;
  element: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
  organ: string;
  timeSlot: string; // Giờ vượng
  lucThan: string;
  symptoms: string[];
  treatmentPrinciple: string;
}

export const MERIDIANS: MeridianInfo[] = [
  {
    id: "lung",
    name: "Thủ Thái Âm Phế Kinh",
    element: "Kim",
    organ: "Phế (Phổi) & Đại Trường",
    timeSlot: "Dần (03:00 - 05:00)",
    lucThan: "Phụ Mẫu",
    symptoms: ["Ho suyễn, khó thở", "Tức ngực, khản tiếng", "Dị ứng mũi họng, khô da"],
    treatmentPrinciple: "Tuyên phế chỉ khái, bổ phế khí, nhuận táo kiện tỳ."
  },
  {
    id: "large_intestine",
    name: "Thủ Dương Minh Đại Trường Kinh",
    element: "Kim",
    organ: "Đại Trường (Ruột già)",
    timeSlot: "Mão (05:00 - 07:00)",
    lucThan: "Phụ Mẫu",
    symptoms: ["Táo bón, tiêu chảy", "Đau răng hàm dưới", "Đau họng, viêm xoang"],
    treatmentPrinciple: "Thanh nhiệt nhuận tràng, thông đạo lý khí."
  },
  {
    id: "stomach",
    name: "Túc Dương Minh Vị Kinh",
    element: "Thổ",
    organ: "Vị (Dạ dày)",
    timeSlot: "Thìn (07:00 - 09:00)",
    lucThan: "Tử Tôn",
    symptoms: ["Đau dạ dày, ợ chua", "Ăn không tiêu, đầy trướng", "Nóng rát vùng thượng vị"],
    treatmentPrinciple: "Hòa vị giáng nghịch, thanh vị nhiệt, kiện tỳ hóa ứ."
  },
  {
    id: "spleen",
    name: "Túc Thái Âm Tỳ Kinh",
    element: "Thổ",
    organ: "Tỳ (Lách / Tiêu hóa)",
    timeSlot: "Tỵ (09:00 - 11:00)",
    lucThan: "Tử Tôn",
    symptoms: ["Mệt mỏi vô lực, uể oải", "Đầy bụng sau ăn, phân sống", "Thủy thũng, sa phủ tạng"],
    treatmentPrinciple: "Kiện tỳ ích khí, thăng dương cử hãm, ôn trung kiện vận."
  },
  {
    id: "heart",
    name: "Thủ Thiếu Âm Tâm Kinh",
    element: "Hỏa",
    organ: "Tâm (Tim / Thần trí)",
    timeSlot: "Ngọ (11:00 - 13:00)",
    lucThan: "Quan Quỷ",
    symptoms: ["Hồi hộp, tim đập nhanh", "Mất ngủ, mộng mị nhiều", "Lo âu bồn chồn, đau thắt ngực"],
    treatmentPrinciple: "Dưỡng tâm an thần, bổ tâm huyết, thanh tâm hỏa."
  },
  {
    id: "small_intestine",
    name: "Thủ Thái Dương Tiểu Trường Kinh",
    element: "Hỏa",
    organ: "Tiểu Trường (Ruột non)",
    timeSlot: "Mùi (13:00 - 15:00)",
    lucThan: "Quan Quỷ",
    symptoms: ["Tiêu hóa kém, tiểu rắt", "Đau nhức bả vai cánh tay", "Lở loét niêm mạc miệng"],
    treatmentPrinciple: "Phân thanh giáng trọc, thông kinh hoạt lạc."
  },
  {
    id: "bladder",
    name: "Túc Thái Dương Bàng Quang Kinh",
    element: "Thủy",
    organ: "Bàng Quang",
    timeSlot: "Thân (15:00 - 17:00)",
    lucThan: "Thê Tài",
    symptoms: ["Đau mỏi thắt lưng, gáy", "Tiểu đêm nhiều lần, buốt rắt", "Đau dọc sống lưng xuống chân"],
    treatmentPrinciple: "Hóa khí thông phủ, thanh nhiệt lợi thấp bàng quang."
  },
  {
    id: "kidney",
    name: "Túc Thiếu Âm Thận Kinh",
    element: "Thủy",
    organ: "Thận (Thận âm / Thận dương)",
    timeSlot: "Dậu (17:00 - 19:00)",
    lucThan: "Thê Tài",
    symptoms: ["Mỏi gối ù tai, lạnh tay chân", "Suy giảm sinh lý, tóc bạc sớm", "Hụt hơi, lưng gối yếu mỏi"],
    treatmentPrinciple: "Tư bổ can thận, ôn bổ thận dương, cố tinh chỉ đới."
  },
  {
    id: "pericardium",
    name: "Thủ Quyết Âm Tâm Bào Kinh",
    element: "Hỏa",
    organ: "Tâm Bào (Màng ngoài tim)",
    timeSlot: "Tuất (19:00 - 21:00)",
    lucThan: "Quan Quỷ",
    symptoms: ["Tức ngực, bứt rứt trong tâm", "Huyết áp bất ổn, lòng bàn tay nóng", "Cảm xúc thất thường"],
    treatmentPrinciple: "Khoan hung lý khí, thanh tâm nhiệt, khai khiếu."
  },
  {
    id: "triple_burner",
    name: "Thủ Thiếu Dương Tam Tiêu Kinh",
    element: "Hỏa",
    organ: "Tam Tiêu (Thượng / Trung / Hạ tiêu)",
    timeSlot: "Hợi (21:00 - 23:00)",
    lucThan: "Huynh Đệ",
    symptoms: ["Rối loạn tuần hoàn tân dịch", "Đau thái dương, ù tai", "Lạnh ngực nóng bụng, đầy trướng"],
    treatmentPrinciple: "Thông lý tam tiêu, điều hòa khí cơ khí hóa toàn thân."
  },
  {
    id: "gallbladder",
    name: "Túc Thiếu Dương Đởm Kinh",
    element: "Mộc",
    organ: "Đởm (Mật / Quyết đoán)",
    timeSlot: "Tý (23:00 - 01:00)",
    lucThan: "Huynh Đệ",
    symptoms: ["Miệng đắng, hay thở dài", "Dễ giật mình, mất ngủ, hay sợ", "Đau hai bên mạng sườn"],
    treatmentPrinciple: "Sơ can lợi đởm, thanh nhiệt trục uất, an thần định chí."
  },
  {
    id: "liver",
    name: "Túc Quyết Âm Can Kinh",
    element: "Mộc",
    organ: "Can (Gan / Tàng huyết, Sơ tiết)",
    timeSlot: "Sửu (01:00 - 03:00)",
    lucThan: "Huynh Đệ",
    symptoms: ["Dễ cáu gắt, hoa mắt chóng mặt", "Đau tức sườn ngực, móng khô", "Kinh nguyệt không đều, mỏi mắt"],
    treatmentPrinciple: "Sơ can giải uất, dưỡng can huyết, bình can tiềm dương."
  }
];

export interface PulseCharacteristic {
  id: string;
  name: string;
  nature: 'Âm' | 'Dương' | 'Bình';
  description: string;
  primaryDiseases: string[];
  lucThanCorrelation: string;
  advice: string;
}

export const PULSE_TYPES: PulseCharacteristic[] = [
  {
    id: "phu",
    name: "Mạch Phù (Nổi ở biểu)",
    nature: "Dương",
    description: "Nhẹ tay ấn vào đã thấy mạch đập rõ, ấn sâu mạch yếu đi. Thuộc về biểu chứng, phong tà.",
    primaryDiseases: ["Cảm mạo phong hàn / phong nhiệt", "Bệnh tà xâm nhập ở biểu", "Dị ứng ngoài da, sốt gai rét"],
    lucThanCorrelation: "Quan Quỷ ở sơ hào hoặc xuất hiện lâm biểu.",
    advice: "Giải biểu phát hãn, giữ ấm cơ thể, tránh gió lạnh trực tiếp."
  },
  {
    id: "tram",
    name: "Mạch Trầm (Chìm ở lý)",
    nature: "Âm",
    description: "Nhẹ tay không thấy, ấn nặng tay sát xương mới thấy mạch đập. Thuộc về lý chứng, hàn tà ẩn sâu.",
    primaryDiseases: ["Nội thương tạng phủ", "Tỳ thận hư hàn, ứ trệ khí huyết bên trong", "Đau bụng lạnh, ăn chậm tiêu"],
    lucThanCorrelation: "Phụ Mẫu hoặc Thê Tài suy nhược nhập mộ.",
    advice: "Ôn trung tán hàn, bổ ích nguyên khí, dùng thực phẩm ấm nóng."
  },
  {
    id: "tri",
    name: "Mạch Trì (Chậm dưới 60 nhịp/phút)",
    nature: "Âm",
    description: "Nhịp mạch đập chậm chạp (dưới 4 nhịp trên một hơi thở). Chủ hàn chứng hoặc dương khí bất túc.",
    primaryDiseases: ["Tỳ thận hư nhược", "Dương hư nội hàn", "Lạnh tạng phủ, thủy dịch tích tụ"],
    lucThanCorrelation: "Tử Tôn hưu tù, Quan Quỷ hàn tà ngưng trệ.",
    advice: "Ôn dương ích khí, bổ hỏa trợ tỳ, kiêng khem đồ sống lạnh."
  },
  {
    id: "sac",
    name: "Mạch Sác (Nhanh trên 90 nhịp/phút)",
    nature: "Dương",
    description: "Nhịp mạch đập dồn dập (trên 5-6 nhịp một hơi thở). Chủ nhiệt chứng, hỏa bốc, viêm nhiễm.",
    primaryDiseases: ["Nhiệt thịnh toàn thân", "Nhiễm trùng, sốt cao", "Tâm hỏa vượng, âm hư hỏa vượng"],
    lucThanCorrelation: "Quan Quỷ động sinh hỏa, lâm nhật nguyệt vượng tướng.",
    advice: "Thanh nhiệt giải độc, bổ âm tiềm dương, tránh cay nóng và kích thích."
  },
  {
    id: "hoat",
    name: "Mạch Hoạt (Trơn tru trôi chảy)",
    nature: "Dương",
    description: "Mạch đến đi tròn trịa, trơn nhẵn như hạt châu lăn dưới đầu ngón tay. Chủ đàm ẩm, thực tích hoặc có thai.",
    primaryDiseases: ["Đàm ẩm ứ đọng", "Tích trệ thức ăn", "Kỳ thai nghén cát tướng"],
    lucThanCorrelation: "Tử Tôn sinh vượng đắc vị (điềm lành sinh dưỡng).",
    advice: "Kiện tỳ hóa đàm, tiêu thực đạo trệ, duy trì chế độ thanh đạm."
  },
  {
    id: "sap",
    name: "Mạch Sáp (Rít rắm rụt rè)",
    nature: "Âm",
    description: "Mạch đến đi gian nan, sít rít như mũi dao cạo nhẹ trên thanh tre. Chủ huyết ứ, khí trệ, hao huyết.",
    primaryDiseases: ["Huyết ứ trệ, tắc mạch", "Thiếu máu, tân dịch khô kiệt", "Đau nhức cố định một chỗ"],
    lucThanCorrelation: "Huynh Đệ khắc tài, hào Quan Quỷ xung khắc hào Dụng.",
    advice: "Hoạt huyết hóa ứ, sinh tân nhuận táo, tăng cường vận động nhẹ."
  },
  {
    id: "huyen",
    name: "Mạch Huyền (Căng như dây đàn)",
    nature: "Dương",
    description: "Thẳng tắp, dài và căng dưới tay như chạm vào dây cung, dây đàn. Chủ bệnh ở Can Đởm, đau đớn, đàm ẩm.",
    primaryDiseases: ["Can khí uất kết, đau mạng sườn", "Tăng huyết áp, đau đầu chóng mặt", "Rối loạn chức năng gan mật"],
    lucThanCorrelation: "Quan Quỷ lâm Bạch Hổ phát động xung khắc.",
    advice: "Sơ can lý khí, thư giãn tâm trí, giải tỏa stress cảm xúc."
  },
  {
    id: "nhu",
    name: "Mạch Nhu / Nhược (Mềm nhược không lực)",
    nature: "Âm",
    description: "Mạch mềm yếu, lỏng lẻo, ấn nhẹ thấy lơ lửng, ấn mạnh mạch mất lực. Chủ khí huyết lưỡng hư.",
    primaryDiseases: ["Suy nhược cơ thể kéo dài", "Mất máu nhiều, thiếu dinh dưỡng", "Chức năng chuyển hóa suy giảm"],
    lucThanCorrelation: "Ngũ hành Dụng thần suy bại vô khí.",
    advice: "Đại bổ khí huyết, kiện tỳ dưỡng vị, nghỉ ngơi tĩnh dưỡng điều độ."
  }
];

export const LUC_THAN_Y_LY = [
  {
    name: "Tử Tôn (Phúc Thần)",
    organ: "Tạng Tỳ Vị & Hệ Miễn Dịch",
    meaning: "Khắc chế Quan Quỷ (bệnh tật), sinh tài ích thọ, giải độc tiêu viêm, chủ tiêu hóa và phục hồi sinh lực.",
    role: "Thần bảo vệ sức khỏe, thuốc thang hiệu nghiệm, đề kháng mạnh mẽ."
  },
  {
    name: "Quan Quỷ (Bệnh Tà)",
    organ: "Gốc Bệnh & Tà Khí",
    meaning: "Đại diện trực tiếp cho nguyên nhân gây bệnh, độc tố, khối u, viêm nhiễm hoặc tà khí xâm phạm cơ thể.",
    role: "Cần xem đóng ở hào nào, ngũ hành gì để định rõ bệnh tại tạng phủ tương ứng."
  },
  {
    name: "Phụ Mẫu (Khung Xương & Hô Hấp)",
    organ: "Phế, Đầu Mặt, Xương Khớp & Da",
    meaning: "Bảo hộ thân thể, tương ứng với lồng ngực, hệ hô hấp, da lông và cột sống sườn khớp.",
    role: "Nếu suy khắc: dễ mắc bệnh đường hô hấp, đau nhức xương khớp, khô da tóc."
  },
  {
    name: "Huynh Đệ (Khí Cơ & Gan Mật)",
    organ: "Can Đởm & Tứ Chi",
    meaning: "Chủ vận hành khí cơ, các khớp tay chân, cơ bắp và khả năng thanh lọc của gan mật.",
    role: "Động khắc Thê Tài làm hao tổn tân dịch, làm đau mỏi cơ bắp và đầy trướng."
  },
  {
    name: "Thê Tài (Tân Dịch & Huyết Dịch)",
    organ: "Thận, Bàng Quang & Máu Huyết",
    meaning: "Chủ huyết dịch, dinh dưỡng, tân dịch, mồ hôi, dịch vị và chức năng tạng Thận tàng tinh.",
    role: "Nếu vượng: khí huyết sung túc; nếu hưu tù: thiếu máu, kiệt dịch, thận suy."
  }
];
