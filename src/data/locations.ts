/**
 * ============================================================================
 * DỮ LIỆU TRUNG TÂM – BẢN ĐỒ SỐ TRƯỜNG THPT BÌNH SƠN
 * ============================================================================
 * Bạn có thể dễ dàng chỉnh sửa:
 *   1. Ảnh sơ đồ nền: thay đổi hằng số `SCHOOL_MAP_IMAGE` bên dưới.
 *   2. Tọa độ ghim (top, left theo đơn vị %): bật chế độ "Lấy tọa độ (%)"
 *      trên trang Bản đồ, click đúng vị trí phòng rồi dán vào `coords`.
 *   3. Ảnh minh họa thật của trường: điền đường dẫn ảnh vào trường `imageUrl`
 *      (ví dụ: "/assets/ho-boi.jpg"). Nếu để trống "", web sẽ tự hiển thị
 *      hình minh họa đồ họa sạch đẹp phù hợp từng khu vực.
 * ============================================================================
 */

export const SCHOOL_MAP_IMAGE =
  '/assets/aistudio/1797520896116_598258779514016147_598258779514016147_b42d3eb9a59e124d2b9eadaaf151974e_5cf56790.jpg';

export type LocationCategory = 'hoc-tap' | 'the-thao' | 'hanh-chinh' | 'tien-ich';

export type IllustrationType =
  | 'pool'
  | 'football'
  | 'gym'
  | 'stage'
  | 'classroom'
  | 'interactive'
  | 'lab'
  | 'computer'
  | 'admin'
  | 'media'
  | 'hall'
  | 'parking'
  | 'wc'
  | 'gate';

export interface CategoryMeta {
  id: LocationCategory;
  label: string;
  shortLabel: string;
  description: string;
  pinBg: string;       // Màu nền ghim trên bản đồ
  pinRing: string;     // Màu vòng pulse
  accentText: string;  // Màu chữ nhấn (WCAG AA)
  surfaceTint: string; // Nền nhạt cho thẻ minh họa / legend
}

export const CATEGORIES: Record<LocationCategory, CategoryMeta> = {
  'hoc-tap': {
    id: 'hoc-tap',
    label: 'Học tập & Thực hành',
    shortLabel: 'Học tập',
    description: 'Các dãy phòng học, phòng tương tác, phòng thực hành và thư viện.',
    pinBg: 'bg-[#16a34a]',
    pinRing: 'bg-[#16a34a]',
    accentText: 'text-[#15803d]',
    surfaceTint: 'bg-emerald-50 text-[#15803d]',
  },
  'the-thao': {
    id: 'the-thao',
    label: 'Thể thao & Sự kiện',
    shortLabel: 'Thể thao & Sự kiện',
    description: 'Không gian rèn luyện thể chất, giao lưu văn nghệ và sự kiện toàn trường.',
    pinBg: 'bg-[#ea580c]',
    pinRing: 'bg-[#ea580c]',
    accentText: 'text-[#c2410c]',
    surfaceTint: 'bg-orange-50 text-[#c2410c]',
  },
  'hanh-chinh': {
    id: 'hanh-chinh',
    label: 'Hành chính & Hỗ trợ',
    shortLabel: 'Hành chính',
    description: 'Khu Hiệu bộ, Đoàn trường, Y tế, phòng truyền thông và hội đồng giáo viên.',
    pinBg: 'bg-[#0284c7]',
    pinRing: 'bg-[#0284c7]',
    accentText: 'text-[#0369a1]',
    surfaceTint: 'bg-sky-50 text-[#0369a1]',
  },
  'tien-ich': {
    id: 'tien-ich',
    label: 'Tiện ích',
    shortLabel: 'Tiện ích',
    description: 'Nhà xe học sinh, khu vệ sinh và lối ra vào chính của nhà trường.',
    pinBg: 'bg-[#475569]',
    pinRing: 'bg-[#475569]',
    accentText: 'text-slate-700',
    surfaceTint: 'bg-slate-100 text-slate-700',
  },
};

export const CATEGORY_LIST: CategoryMeta[] = [
  CATEGORIES['hoc-tap'],
  CATEGORIES['the-thao'],
  CATEGORIES['hanh-chinh'],
  CATEGORIES['tien-ich'],
];

export interface SchoolLocation {
  /** Mã định danh duy nhất (không dấu, không khoảng trắng) */
  id: string;
  /** Ký hiệu ngắn hiển thị trên ghim bản đồ */
  shortCode: string;
  /** 1. Tên địa điểm */
  name: string;
  /** Nhóm khu vực dùng để lọc */
  category: LocationCategory;
  /** Tọa độ tương đối (%) trên ảnh sơ đồ mặt bằng gốc */
  coords: {
    top: number;
    left: number;
  };
  /** 2. Đường dẫn ảnh thật của trường (để trống "" để dùng hình minh họa đồ họa) */
  imageUrl: string;
  /** Chú thích dưới hình minh họa trong Modal */
  imageCaption: string;
  /** Kiểu hình minh họa đồ họa khi chưa có ảnh thật */
  illustrationType: IllustrationType;
  /** Tóm tắt tầng/vị trí ngắn trên thẻ danh mục */
  floorSummary: string;
  /** 3. Vị trí chi tiết trên sơ đồ */
  locationOnMap: string;
  /** 4. Chức năng chính của khu vực */
  functionDesc: string;
  /** 5. Những hoạt động học sinh có thể tham gia */
  activities: string[];
  /** 6. Ý nghĩa đối với việc kết nối bạn bè */
  connectionMeaning: string;
  /** Từ khóa hỗ trợ tìm kiếm nhanh (mã phòng, tên gọi khác...) */
  keywords: string[];
}

/**
 * MẢNG DỮ LIỆU LOCATIONS – Dễ dàng chỉnh sửa tên, nội dung, ảnh và tọa độ (top, left)
 */
export const LOCATIONS: SchoolLocation[] = [
  // ================= THỂ THAO & SỰ KIỆN =================
  {
    id: 'ho-boi',
    shortCode: 'HB',
    name: 'Hồ bơi',
    category: 'the-thao',
    coords: { top: 6.2, left: 8.3 },
    imageUrl: '',
    imageCaption: 'Hình minh họa khu vực Hồ bơi — bạn có thể thay bằng ảnh thật qua trường imageUrl trong src/data/locations.ts.',
    illustrationType: 'pool',
    floorSummary: 'Góc Tây Bắc · Khu thể thao',
    locationOnMap: 'Khu vực phía Tây Bắc (góc trên bên trái sơ đồ), nằm liền kề phía trên Sân bóng đá.',
    functionDesc: 'Phục vụ các tiết học giáo dục thể chất môn bơi lội, tập huấn kỹ năng phòng chống đuối nước và rèn luyện thể lực cho học sinh.',
    activities: [
      'Tham gia tiết học bơi và thực hành kỹ năng an toàn dưới nước.',
      'Luyện tập cùng câu lạc bộ bơi lội sau giờ học chính khóa.',
      'Cổ vũ và thi đấu các giải bơi truyền thống giữa các khối lớp.',
    ],
    connectionMeaning: 'Môi trường thể thao dưới nước giúp học sinh rũ bỏ áp lực học tập, biết hỗ trợ nhau khi tập luyện và xây dựng tinh thần đồng đội bền chặt.',
    keywords: ['ho boi', 'boi loi', 'the thao', 'ky nang song'],
  },
  {
    id: 'san-bong-da',
    shortCode: 'SBD',
    name: 'Sân bóng đá',
    category: 'the-thao',
    coords: { top: 28.2, left: 8.3 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Sân bóng đá — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'football',
    floorSummary: 'Phía Tây · Khu thể thao',
    locationOnMap: 'Mặt phía Tây của trường (cột bên trái sơ đồ), nằm giữa Hồ bơi và Nhà thi đấu.',
    functionDesc: 'Sân vận động ngoài trời dành cho môn Giáo dục thể chất, luyện tập thể thao tự do và tổ chức các giải đấu giao lưu toàn trường.',
    activities: [
      'Đá bóng giao hữu giữa các lớp và các nhóm bạn vào cuối buổi học.',
      'Tập luyện chạy bền, khởi động và các trò chơi vận động tập thể.',
      'Cổ vũ các trận đấu vòng loại, chung kết giải thể thao học đường.',
    ],
    connectionMeaning: 'Nơi kết nối sôi nổi nhất giữa học sinh các khóa khác nhau — nơi mỗi đường chuyền và tiếng reo hò trên đường biên đều kéo gần khoảng cách bạn bè.',
    keywords: ['san bong', 'bong da', 'the duc', 'van dong'],
  },
  {
    id: 'nha-thi-dau',
    shortCode: 'NTD',
    name: 'Nhà thi đấu',
    category: 'the-thao',
    coords: { top: 66.2, left: 4.2 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Nhà thi đấu — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'gym',
    floorSummary: 'Góc Tây Nam · Có mái che',
    locationOnMap: 'Khu vực phía Tây Nam (góc dưới bên trái sơ đồ), nằm song song bên trái Khu Hiệu bộ.',
    functionDesc: 'Không gian thể thao có mái che dành cho cầu lông, bóng chuyền, bóng rổ, võ thuật và các hội thi thể dục thể thao trong nhà.',
    activities: [
      'Chơi cầu lông, bóng chuyền hoặc bóng bàn cùng nhóm bạn giờ ra chơi.',
      'Sinh hoạt các câu lạc bộ thể thao trong nhà không lo thời tiết mưa nắng.',
      'Tham dự lễ khai mạc hội khỏe Phù Đổng và các giải đấu liên lớp.',
    ],
    connectionMeaning: 'Tạo không gian gặp gỡ đều đặn cho các bạn có cùng đam mê thể thao, khuyến khích lối sống năng động và tinh thần fair-play.',
    keywords: ['nha thi dau', 'cau long', 'bong chuyen', 'bong ro', 'hoi khoe'],
  },
  {
    id: 'san-khau',
    shortCode: 'SK',
    name: 'Sân khấu trung tâm',
    category: 'the-thao',
    coords: { top: 46.7, left: 56.8 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Sân khấu trung tâm — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'stage',
    floorSummary: 'Trung tâm sân trường · Ngoài trời',
    locationOnMap: 'Khu vực màu cam ngay chính giữa sơ đồ, sát phía trước tầng Trệt dãy Phòng Tương tác.',
    functionDesc: 'Điểm tổ chức lễ chào cờ đầu tuần, chương trình văn nghệ, lễ khai giảng – bế giảng và các hoạt động ngoại khóa quy mô toàn trường.',
    activities: [
      'Tập luyện và biểu diễn văn nghệ, nhảy flashmob, kịch sân khấu.',
      'Tham gia dẫn chương trình, hỗ trợ âm thanh và tổ chức sự kiện cùng Đoàn trường.',
      'Gặp gỡ, giao lưu trong các buổi sinh hoạt chuyên đề dưới cờ.',
    ],
    connectionMeaning: 'Là “trái tim” kết nối cả trường — nơi những kỷ niệm thanh xuân, tiếng vỗ tay chung và sự tự tin thể hiện bản thân được lan tỏa.',
    keywords: ['san khau', 'van nghe', 'chao co', 'su kien', 'trung tam'],
  },

  // ================= HỌC TẬP & THỰC HÀNH =================
  {
    id: 'day-bac-p23-p24',
    shortCode: 'P23-24',
    name: 'Dãy phòng học phía Bắc (P.23, P.24)',
    category: 'hoc-tap',
    coords: { top: 2.2, left: 70.4 },
    imageUrl: '',
    imageCaption: 'Hình minh họa dãy phòng học phía Bắc — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'classroom',
    floorSummary: 'Phía Bắc · Lầu & Trệt',
    locationOnMap: 'Dãy nhà trên cùng (phía Bắc sơ đồ), gồm hai cầu thang; phòng P.24 và P.23 nằm ở tầng Lầu.',
    functionDesc: 'Khu vực phòng học chính khóa yên tĩnh ở rìa Bắc khuôn viên, thoáng gió và tách biệt với khu vui chơi sôi nổi.',
    activities: [
      'Học tập các môn văn hóa theo thời khóa biểu hàng ngày.',
      'Tự học, trao đổi bài tập nhóm trước giờ kiểm tra tại hành lang thoáng mát.',
      'Cùng nhau chăm sóc, trang trí lớp học xanh – sạch – đẹp.',
    ],
    connectionMeaning: 'Không gian học tập yên bình giúp các bạn trong lớp dễ tập trung lắng nghe nhau, cùng chia sẻ ghi chép và tiến bộ trong học tập.',
    keywords: ['p.23', 'p23', 'p.24', 'p24', 'day bac', 'phong hoc', 'lau', 'tret'],
  },
  {
    id: 'day-giua-p12-p22',
    shortCode: 'P12-22',
    name: 'Dãy phòng học giữa (P.12–P.22)',
    category: 'hoc-tap',
    coords: { top: 16.5, left: 56.8 },
    imageUrl: '',
    imageCaption: 'Hình minh họa dãy phòng học giữa P.12–P.22 — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'classroom',
    floorSummary: 'Khu giữa · Lầu (P.12–17) & Trệt (P.18–22)',
    locationOnMap: 'Dãy nhà ngang thứ hai từ trên xuống ở trung tâm bản đồ. Tầng Lầu gồm P.12 đến P.17; tầng Trệt gồm P.18 đến P.22.',
    functionDesc: 'Cụm lớp học lớn nhất ở khu trung tâm, kết nối thuận tiện giữa khu thể thao phía Tây và khu thực hành – thư viện phía Đông.',
    activities: [
      'Học chính khóa và thảo luận nhóm theo tổ ngay tại lớp.',
      'Trò chuyện, giao lưu với bạn bè các lớp kế cận trong giờ ra chơi.',
      'Cùng di chuyển nhanh sang sân bóng đá, thư viện hoặc sân khấu.',
    ],
    connectionMeaning: 'Vị trí trung tâm khiến hành lang dãy này luôn nhộn nhịp những câu chuyện giờ giải lao — nơi tình bạn liên lớp nảy nở tự nhiên mỗi ngày.',
    keywords: ['p.12', 'p.13', 'p.14', 'p.15', 'p.16', 'p.17', 'p.18', 'p.19', 'p.20', 'p.21', 'p.22', 'day giua', 'phong hoc'],
  },
  {
    id: 'phong-tuong-tac',
    shortCode: 'PTT',
    name: 'Phòng Tương tác & Phòng Dạy Tiếng Anh',
    category: 'hoc-tap',
    coords: { top: 36.5, left: 49.0 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Phòng Tương tác & Dạy Tiếng Anh — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'interactive',
    floorSummary: 'Trung tâm · Tầng Lầu',
    locationOnMap: 'Dãy nhà giữa sân trường, ngay phía trên Sân khấu trung tâm; gồm tổ hợp Phòng Tương tác và Phòng Dạy Tiếng Anh ở tầng Lầu.',
    functionDesc: 'Phòng học hiện đại phục vụ giảng dạy ngoại ngữ, thuyết trình tương tác, thảo luận nhóm và học tập ứng dụng công nghệ.',
    activities: [
      'Luyện giao tiếp tiếng Anh, đóng vai tình huống và tranh biện theo nhóm.',
      'Thuyết trình dự án học tập bằng màn hình tương tác và thiết bị trình chiếu.',
      'Sinh hoạt câu lạc bộ Tiếng Anh và chia sẻ phương pháp học hiệu quả.',
    ],
    connectionMeaning: 'Khuyến khích học sinh mạnh dạn mở lời, lắng nghe quan điểm của bạn bè và tự tin hợp tác trong các dự án sáng tạo.',
    keywords: ['phong tuong tac', 'tieng anh', 'ngoai ngu', 'thuyet trinh', 'lau'],
  },
  {
    id: 'cum-p07-p08',
    shortCode: 'P07-08',
    name: 'Cụm phòng học P.07 & P.08',
    category: 'hoc-tap',
    coords: { top: 36.5, left: 72.5 },
    imageUrl: '',
    imageCaption: 'Hình minh họa cụm phòng học P.07 & P.08 — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'classroom',
    floorSummary: 'Cánh phải dãy giữa · Tầng Lầu',
    locationOnMap: 'Nằm ở phía Đông của dãy Phòng Tương tác (qua cầu thang bên phải), tầng Lầu gồm phòng P.07 và P.08.',
    functionDesc: 'Cụm phòng học liền kề Phòng Tương tác và gần khu Thực hành – Thư viện, thuận lợi cho các tiết học kết hợp tra cứu và thuyết trình.',
    activities: [
      'Học tập chính khóa và chuẩn bị bài thuyết trình nhóm.',
      'Dễ dàng kết nối với bạn bè ở dãy P.01–P.06 và khu Thư viện.',
      'Tổ chức ôn tập theo cặp đôi hoặc nhóm nhỏ sau giờ học.',
    ],
    connectionMeaning: 'Nằm ở nút giao giữa nhiều dãy nhà, giúp học sinh dễ gặp gỡ, trao đổi tài liệu và hỗ trợ học tập lẫn nhau.',
    keywords: ['p.07', 'p07', 'p.08', 'p08', 'phong hoc', 'lau'],
  },
  {
    id: 'thuc-hanh-thu-vien',
    shortCode: 'TH-TV',
    name: 'Khu Thực hành (Sinh, Lý, Hóa) & Thư viện',
    category: 'hoc-tap',
    coords: { top: 26.8, left: 89.1 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Khu Thực hành & Thư viện — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'lab',
    floorSummary: 'Dãy Đông trên · Sinh, Lý, Hóa & Thư viện',
    locationOnMap: 'Khu nhà phía Đông Bắc (dưới khu WC và bên trái Nhà xe học sinh), gồm phòng Thực hành Sinh, Lý, Hóa, phòng Giám thị và Thư viện.',
    functionDesc: 'Trung tâm thí nghiệm khoa học tự nhiên và không gian đọc sách, mượn tài liệu, ôn thi yên tĩnh dành cho học sinh toàn trường.',
    activities: [
      'Thực hiện thí nghiệm nhóm các môn Vật lý, Hóa học và Sinh học.',
      'Mượn sách tham khảo, truyện, tài liệu ôn thi và đọc sách cùng bạn.',
      'Lập nhóm ôn bài, giải đề thi thử trong không gian yên tĩnh của Thư viện.',
    ],
    connectionMeaning: 'Nơi những niềm yêu thích khám phá khoa học và văn hóa đọc gắn kết các học sinh có cùng chí hướng thành những nhóm học tập thân thiết.',
    keywords: ['thuc hanh', 'sinh', 'ly', 'hoa', 'thu vien', 'giam thi', 'doc sach', 'thi nghiem'],
  },
  {
    id: 'day-p01-p11',
    shortCode: 'P01-11',
    name: 'Dãy phòng học P.01–P.11',
    category: 'hoc-tap',
    coords: { top: 58.0, left: 92.1 },
    imageUrl: '',
    imageCaption: 'Hình minh họa dãy phòng học P.01–P.11 — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'classroom',
    floorSummary: 'Dãy Đông dưới · Lầu (P.01–06) & Trệt (P.09–11)',
    locationOnMap: 'Dãy nhà dọc phía Đông Nam (sát Nhà xe học sinh). Tầng Lầu gồm P.01 đến P.06; tầng Trệt gồm P.09, P.10, P.11.',
    functionDesc: 'Dãy phòng học dọc thoáng mát nằm ngay gần khu Nhà xe, thuận tiện di chuyển ra vào lớp mỗi đầu giờ và cuối buổi học.',
    activities: [
      'Học tập các môn chính khóa và sinh hoạt lớp hàng tuần.',
      'Cùng bạn bè rủ nhau xuống nhà xe và cổng trường sau tiết học cuối.',
      'Trao đổi bài vở nhanh chóng giữa các phòng kế cận qua hai cụm cầu thang.',
    ],
    connectionMeaning: 'Gắn liền với nhịp sinh hoạt quen thuộc đầu giờ sáng và tan học buổi chiều — nơi những lời chào hỏi thân tình khởi đầu ngày mới.',
    keywords: ['p.01', 'p.02', 'p.03', 'p.04', 'p.05', 'p.06', 'p.09', 'p.10', 'p.11', 'day dong', 'phong hoc'],
  },
  {
    id: 'phong-may',
    shortCode: 'PM',
    name: 'Phòng máy (P.M1, P.M2)',
    category: 'hoc-tap',
    coords: { top: 83.6, left: 89.1 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Phòng máy tính P.M1 & P.M2 — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'computer',
    floorSummary: 'Góc Đông Nam · P.M1 (Lầu) & P.M2 (Trệt)',
    locationOnMap: 'Nằm ở đầu phía Nam của dãy nhà phía Đông (sát góc dưới bên phải sơ đồ): P.M1 ở tầng Lầu, P.M2 ở tầng Trệt.',
    functionDesc: 'Khu vực thực hành Tin học, lập trình, thiết kế sản phẩm số và kiểm tra đánh giá trực tuyến cho học sinh.',
    activities: [
      'Thực hành kỹ năng tin học văn phòng, lập trình và sáng tạo nội dung số.',
      'Hợp tác xây dựng bài thuyết trình, dự án STEM và sản phẩm công nghệ nhóm.',
      'Hỗ trợ nhau sửa lỗi và hoàn thiện sản phẩm học tập ngay tại máy.',
    ],
    connectionMeaning: 'Nuôi dưỡng tinh thần cộng tác trong thời đại số — nơi những bạn giỏi công nghệ sẵn sàng hướng dẫn và đồng hành cùng cả nhóm.',
    keywords: ['phong may', 'p.m1', 'p.m2', 'pm1', 'pm2', 'tin hoc', 'may tinh', 'lap trinh'],
  },

  // ================= HÀNH CHÍNH & HỖ TRỢ HỌC SINH =================
  {
    id: 'khu-hieu-bo',
    shortCode: 'HBỘ',
    name: 'Khu Hiệu bộ / P. Hội đồng 2',
    category: 'hanh-chinh',
    coords: { top: 73.5, left: 19.2 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Khu Hiệu bộ & P. Hội đồng 2 — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'admin',
    floorSummary: 'Tây Nam · Khối Hành chính & Hỗ trợ',
    locationOnMap: 'Tòa nhà phía Tây Nam (bên phải Nhà thi đấu, phía trái lối vào chính). Gồm: P. Hội đồng 2, P. Hiệu trưởng, P.H.Tr, Giáo vụ, Kế toán, Văn thư, Kho, Đoàn, Y tế, Đảng ủy, Công đoàn, TL HĐ và P. Truyền thông.',
    functionDesc: 'Trung tâm điều hành nhà trường, tiếp nhận thủ tục học vụ, chăm sóc sức khỏe học đường và tổ chức công tác Đoàn – phong trào thanh niên.',
    activities: [
      'Liên hệ Văn phòng Đoàn để đăng ký câu lạc bộ, chiến dịch tình nguyện và hoạt động phong trào.',
      'Nhận tư vấn học vụ, giấy tờ tại Giáo vụ – Văn thư và chăm sóc sức khỏe tại phòng Y tế.',
      'Tham gia họp ban cán sự lớp, ban chấp hành chi đoàn tại P. Hội đồng 2.',
    ],
    connectionMeaning: 'Là cầu nối tin cậy giữa thầy cô và học sinh — giúp mỗi học sinh cảm thấy được lắng nghe, hỗ trợ và tự tin tham gia đời sống tập thể.',
    keywords: ['hieu bo', 'hoi dong 2', 'van phong', 'doan', 'y te', 'hieu truong', 'giao vu', 'ke toan', 'van thu', 'dang uy', 'cong doan', 'tl hd', 'p.h.tr', 'kho'],
  },
  {
    id: 'phong-truyen-thong',
    shortCode: 'PTT-TT',
    name: 'Phòng Truyền thông & Đoàn thể',
    category: 'hanh-chinh',
    coords: { top: 50.2, left: 19.2 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Phòng Truyền thông — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'media',
    floorSummary: 'Tầng trên khu Hiệu bộ · Tây Nam',
    locationOnMap: 'Phần phía Bắc của khối nhà Hiệu bộ (gần P. Công đoàn, TL HĐ, Đảng ủy và Giáo vụ).',
    functionDesc: 'Không gian biên tập tin tức học đường, chụp ảnh, thiết kế ấn phẩm, quản lý kênh truyền thông và kết nối các câu lạc bộ học sinh.',
    activities: [
      'Lên ý tưởng bài viết, podcast, video ngắn ghi lại khoảnh khắc trường lớp.',
      'Phối hợp với Ban Chấp hành Đoàn quảng bá các sự kiện, cuộc thi học sinh.',
      'Giao lưu, chia sẻ kỹ năng thiết kế đồ họa, nhiếp ảnh và dẫn chương trình.',
    ],
    connectionMeaning: 'Lan tỏa những câu chuyện tích cực, tôn vinh tinh thần đoàn kết và giúp mọi lớp đều nhìn thấy dấu ấn của nhau trong cộng đồng THPT Bình Sơn.',
    keywords: ['truyen thong', 'p.truyen thong', 'clb', 'bao chi', 'thiet ke', 'nhiep anh', 'doan'],
  },
  {
    id: 'phong-hoi-dong-1',
    shortCode: 'HĐ1',
    name: 'Phòng Hội đồng 1',
    category: 'hanh-chinh',
    coords: { top: 44.3, left: 86.2 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Phòng Hội đồng 1 — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'hall',
    floorSummary: 'Dãy Đông dưới · Giáp P.05–P.06',
    locationOnMap: 'Nằm ở phía trên bên trái của dãy phòng học P.01–P.11, ngay sát cầu thang nối lên khu Thực hành & Thư viện.',
    functionDesc: 'Phòng họp chuyên môn của giáo viên, nơi tổ chức sinh hoạt tổ bộ môn, gặp gỡ phụ huynh và trao đổi hướng dẫn học sinh giỏi.',
    activities: [
      'Liên hệ thầy cô bộ môn để trao đổi câu hỏi khó hoặc xin tài liệu bồi dưỡng.',
      'Tham gia các buổi họp định hướng học tập, tư vấn hướng nghiệp quy mô nhỏ.',
      'Phối hợp cùng giáo viên chuẩn bị cho các hội thi học thuật.',
    ],
    connectionMeaning: 'Thu hẹp khoảng cách thầy – trò, tạo không gian trao đổi gần gũi để học sinh chủ động tìm sự đồng hành trong hành trình học tập.',
    keywords: ['hoi dong 1', 'giao vien', 'phong hop', 'ho tro'],
  },

  // ================= TIỆN ÍCH =================
  {
    id: 'nha-xe',
    shortCode: 'NX',
    name: 'Nhà xe học sinh',
    category: 'tien-ich',
    coords: { top: 20.5, left: 97.4 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Nhà xe học sinh — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'parking',
    floorSummary: 'Dọc biên phía Đông trường',
    locationOnMap: 'Hai dãy dài chạy dọc sát hàng rào phía Đông (mép phải sơ đồ), ngay phía sau khu Thực hành – Thư viện và dãy phòng P.01–P.11.',
    functionDesc: 'Bãi giữ xe đạp, xe máy điện và xe gắn máy của học sinh, được bố trí gọn gàng tách biệt khỏi lối đi lại ở sân trường chính.',
    activities: [
      'Gửi và lấy xe theo đúng khu vực lớp, giữ gìn trật tự giờ cao điểm.',
      'Đợi nhóm bạn cùng tuyến đường để đi học hoặc ra về chung an toàn.',
      'Nhắc nhở nhau dựng xe ngay ngắn, thể hiện văn hóa học đường.',
    ],
    connectionMeaning: 'Điểm hẹn quen thuộc của những “hội đi học cùng nhau” — nơi tình bạn gắn bó từ những buổi sáng đạp xe đến trường cho tới chiều tan học.',
    keywords: ['nha xe', 'gui xe', 'xe dap', 'xe dien', 'tien ich'],
  },
  {
    id: 'khu-wc',
    shortCode: 'WC',
    name: 'Khu WC (GV / HS)',
    category: 'tien-ich',
    coords: { top: 10.4, left: 89.1 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Khu WC (GV/HS) — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'wc',
    floorSummary: 'Góc Đông Bắc · Cạnh khu Thực hành',
    locationOnMap: 'Khu vực màu xanh dương ở góc Đông Bắc sơ đồ, gồm WC.HS tại đầu dãy phía Bắc (Lầu & Trệt) và cụm WC GV / WC HS ngay phía trên khu Thực hành Sinh – Lý.',
    functionDesc: 'Khu vệ sinh tách biệt dành riêng cho giáo viên và học sinh, đảm bảo thuận tiện cho cả dãy phía Bắc lẫn dãy phía Đông.',
    activities: [
      'Sử dụng đúng khu vực WC học sinh và giữ vệ sinh chung sạch sẽ.',
      'Rửa tay, chỉnh trang trang phục trước giờ chào cờ hoặc thuyết trình.',
      'Phối hợp cùng lớp trong các đợt trực nhật, giữ gìn cảnh quan học đường.',
    ],
    connectionMeaning: 'Không gian tiện ích thiết yếu góp phần xây dựng môi trường học đường văn minh, sạch đẹp và ý thức tôn trọng cộng đồng chung.',
    keywords: ['wc', 've sinh', 'nha ve sinh', 'wc.hs', 'wc gv', 'tien ich'],
  },
  {
    id: 'cong-chinh',
    shortCode: 'CỔNG',
    name: 'Cổng / Lối vào chính',
    category: 'tien-ich',
    coords: { top: 92.5, left: 49.4 },
    imageUrl: '',
    imageCaption: 'Hình minh họa Cổng & Lối vào chính — thay thế bằng ảnh thật của trường trong src/data/locations.ts.',
    illustrationType: 'gate',
    floorSummary: 'Phía Nam · Hai hướng mũi tên lối vào',
    locationOnMap: 'Phía dưới cùng của sơ đồ, được đánh dấu bằng hai mũi tên lớn dẫn thẳng vào khu sân trung tâm giữa Khu Hiệu bộ và dãy Phòng máy.',
    functionDesc: 'Cửa ngõ chính đón học sinh, giáo viên và phụ huynh mỗi ngày; nơi triển khai các hoạt động an toàn giao thông và đón tân học sinh.',
    activities: [
      'Chào hỏi bạn bè, thầy cô và đội cờ đỏ mỗi buổi sáng.',
      'Tham gia đội tình nguyện hướng dẫn học sinh mới trong ngày tựu trường.',
      'Hẹn gặp nhau cùng vào trường hoặc đợi phụ huynh đón cuối buổi.',
    ],
    connectionMeaning: 'Là điểm khởi đầu cho mỗi ngày đến trường và nơi lưu giữ những cái vẫy tay, lời chúc tốt lành cuối mỗi buổi học.',
    keywords: ['cong', 'cong chinh', 'loi vao', 'tien ich', 'phia nam'],
  },
];

// ================= DỮ LIỆU HOẠT ĐỘNG KẾT NỐI =================
export type ActivityGroup = 'hoc-tap' | 'the-thao' | 'giao-luu';

export interface ActivityGroupMeta {
  id: ActivityGroup;
  label: string;
  description: string;
  accentText: string;
  surfaceTint: string;
}

export const ACTIVITY_GROUPS: Record<ActivityGroup, ActivityGroupMeta> = {
  'hoc-tap': {
    id: 'hoc-tap',
    label: 'Học tập',
    description: 'Cùng nhau ôn bài, thực hành khoa học và phát triển kỹ năng học tập chủ động.',
    accentText: 'text-[#15803d]',
    surfaceTint: 'bg-emerald-50 text-[#15803d]',
  },
  'the-thao': {
    id: 'the-thao',
    label: 'Thể thao',
    description: 'Rèn luyện sức khỏe, lan tỏa tinh thần đồng đội và năng lượng tích cực.',
    accentText: 'text-[#c2410c]',
    surfaceTint: 'bg-orange-50 text-[#c2410c]',
  },
  'giao-luu': {
    id: 'giao-luu',
    label: 'Giao lưu & Sáng tạo',
    description: 'Hoạt động Đoàn, văn nghệ sân khấu và truyền thông học đường sôi nổi.',
    accentText: 'text-[#0369a1]',
    surfaceTint: 'bg-sky-50 text-[#0369a1]',
  },
};

export interface CampusActivity {
  id: string;
  group: ActivityGroup;
  title: string;
  timeHint: string;
  summary: string;
  locationId: string; // ID khớp chính xác với mảng LOCATIONS
  participants: string;
}

export const ACTIVITIES: CampusActivity[] = [
  // Nhóm Học tập
  {
    id: 'act-on-bai-thu-vien',
    group: 'hoc-tap',
    title: 'Nhóm ôn bài & đọc sách cùng nhau',
    timeHint: 'Giờ ra chơi · Sau giờ học',
    summary: 'Lập nhóm 3–5 bạn để mượn tài liệu, giải bài tập khó và chia sẻ mẹo ghi nhớ hiệu quả trước mỗi kỳ thi.',
    locationId: 'thuc-hanh-thu-vien',
    participants: 'Nhóm 3–6 học sinh',
  },
  {
    id: 'act-thao-luan-tuong-tac',
    group: 'hoc-tap',
    title: 'Thảo luận dự án & giao tiếp Tiếng Anh',
    timeHint: 'Theo tiết học · Câu lạc bộ',
    summary: 'Tự tin thuyết trình nhóm, tranh biện chủ đề thú vị và luyện phản xạ ngoại ngữ cùng bạn bè.',
    locationId: 'phong-tuong-tac',
    participants: 'Cả lớp hoặc CLB Tiếng Anh',
  },
  {
    id: 'act-sang-tao-phong-may',
    group: 'hoc-tap',
    title: 'Thiết kế sản phẩm số & thực hành Tin học',
    timeHint: 'Tiết thực hành · Dự án nhóm',
    summary: 'Cùng hoàn thiện bài trình chiếu, bản đồ số, bài lập trình và hỗ trợ lẫn nhau về kỹ năng công nghệ.',
    locationId: 'phong-may',
    participants: 'Cặp đôi hoặc nhóm 4 bạn',
  },

  // Nhóm Thể thao
  {
    id: 'act-giao-luu-bong-da',
    group: 'the-thao',
    title: 'Giao lưu bóng đá liên lớp',
    timeHint: 'Chiều sau giờ học · Cuối tuần',
    summary: 'Tổ chức trận đá giao hữu giữa các lớp để rèn thể lực, giải tỏa căng thẳng và gắn kết tinh thần tập thể.',
    locationId: 'san-bong-da',
    participants: 'Đội hình 5–7 người / lớp',
  },
  {
    id: 'act-tap-boi-ho-boi',
    group: 'the-thao',
    title: 'Rèn luyện bơi lội & kỹ năng an toàn nước',
    timeHint: 'Tiết Thể dục · CLB Bơi',
    summary: 'Tập kỹ thuật bơi đúng cách, hỗ trợ bạn chưa tự tin dưới nước và chuẩn bị cho giải bơi học đường.',
    locationId: 'ho-boi',
    participants: 'Nhóm lớp / CLB thể thao',
  },
  {
    id: 'act-nha-thi-dau',
    group: 'the-thao',
    title: 'Cầu lông & bóng chuyền tại Nhà thi đấu',
    timeHint: 'Giờ giải lao · Chiều ngoại khóa',
    summary: 'Không gian có mái che lý tưởng để đánh cầu lông đôi, tập bóng chuyền và cổ vũ giải đấu nội bộ.',
    locationId: 'nha-thi-dau',
    participants: 'Từ 2 người đến toàn khối',
  },

  // Nhóm Giao lưu & Sáng tạo
  {
    id: 'act-hoat-dong-doan',
    group: 'giao-luu',
    title: 'Sinh hoạt Đoàn & chiến dịch tình nguyện',
    timeHint: 'Đầu tuần · Đợt cao điểm',
    summary: 'Đăng ký chương trình thiện nguyện, bảo vệ môi trường và hoạt động phong trào cùng Văn phòng Đoàn.',
    locationId: 'khu-hieu-bo',
    participants: 'Đoàn viên & các chi đoàn',
  },
  {
    id: 'act-van-nghe-san-khau',
    group: 'giao-luu',
    title: 'Tập văn nghệ & tổ chức sự kiện sân khấu',
    timeHint: 'Dịp lễ lớn · Chào cờ đầu tuần',
    summary: 'Dàn dựng tiết mục ca múa nhạc, kịch học đường và rèn luyện kỹ năng làm việc nhóm hậu trường.',
    locationId: 'san-khau',
    participants: 'Đội văn nghệ & tập thể lớp',
  },
  {
    id: 'act-truyen-thong',
    group: 'giao-luu',
    title: 'Ghi hình & sáng tạo nội dung học đường',
    timeHint: 'Theo sự kiện nhà trường',
    summary: 'Chụp ảnh kỷ niệm, viết bản tin, dựng video ngắn và lan tỏa năng lượng tích cực của học sinh Bình Sơn.',
    locationId: 'phong-truyen-thong',
    participants: 'CLB Truyền thông & học sinh yêu sáng tạo',
  },
];

// ================= THÔNG TIN NHÓM NGHIÊN CỨU (DỄ CHỈNH SỬA) =================
export interface TeamMember {
  name: string;
  className: string;
  role: string;
}

export const PROJECT_INFO = {
  schoolName: 'Trường THPT Bình Sơn',
  projectTitle: 'Bản đồ số “Kết nối xã hội trong trường học”',
  academicYear: 'Năm học 2025 – 2026',
  advisor: {
    name: '[Tên Giáo viên hướng dẫn]',
    department: '[Tổ bộ môn / Chức vụ]',
  },
  members: [
    { name: '[Họ và tên thành viên 1]', className: 'Lớp [...]', role: 'Trưởng nhóm · Nội dung & khảo sát' },
    { name: '[Họ và tên thành viên 2]', className: 'Lớp [...]', role: 'Thu thập ảnh & tọa độ mặt bằng' },
    { name: '[Họ và tên thành viên 3]', className: 'Lớp [...]', role: 'Thiết kế giao diện & truyền thông' },
    { name: '[Họ và tên thành viên 4]', className: 'Lớp [...]', role: 'Kiểm thử & tổng hợp báo cáo' },
  ] as TeamMember[],
};
