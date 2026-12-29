export type PhotoCategory = "Chân dung" | "Phim cuộn" | "Ánh sáng đỏ";

export type PhotoLayout = "wide" | "portrait" | "square" | "offset";

export type Photo = {
  id: number;
  src: string;
  alt: string;
  title: string;
  note: string;
  category: PhotoCategory;
  layout: PhotoLayout;
  position?: string;
};

// Thay src bằng đường dẫn ảnh của bạn, rồi sửa chú thích ngay tại đây.
export const photos: Photo[] = [
  {
    id: 1,
    src: "./photos/photo-01.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 01",
    title: "Một chiều rất nhẹ",
    note: "Ánh sáng dịu và những phút thật chậm",
    category: "Phim cuộn",
    layout: "wide",
    position: "center 35%",
  },
  {
    id: 2,
    src: "./photos/photo-02.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 02",
    title: "Bên khung cửa cũ",
    note: "Một khoảng lặng rất riêng",
    category: "Chân dung",
    layout: "portrait",
    position: "center 35%",
  },
  {
    id: 3,
    src: "./photos/photo-03.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 03",
    title: "Tự họa bằng ánh sáng",
    note: "Một lần thử nhìn mình khác đi",
    category: "Phim cuộn",
    layout: "square",
    position: "center 32%",
  },
  {
    id: 4,
    src: "./photos/photo-04.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 04",
    title: "Đỏ như một ký ức",
    note: "Sắc ấm còn ở lại sau khung hình",
    category: "Ánh sáng đỏ",
    layout: "portrait",
    position: "center 35%",
  },
  {
    id: 5,
    src: "./photos/photo-05.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 05",
    title: "Không vội",
    note: "Một buổi chiều không có lịch hẹn",
    category: "Phim cuộn",
    layout: "square",
    position: "center 32%",
  },
  {
    id: 6,
    src: "./photos/photo-06.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 06",
    title: "Sau lớp hạt film",
    note: "Khoảnh khắc giữ lại cho riêng mình",
    category: "Chân dung",
    layout: "portrait",
    position: "center 30%",
  },
  {
    id: 7,
    src: "./photos/photo-07.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 07",
    title: "Ánh chiều nghiêng",
    note: "Một chút ngẫu hứng giữa ngày",
    category: "Ánh sáng đỏ",
    layout: "wide",
    position: "center 35%",
  },
  {
    id: 8,
    src: "./photos/photo-08.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 08",
    title: "Không hẹn trước",
    note: "Một ngày để mình đi thật chậm",
    category: "Chân dung",
    layout: "offset",
    position: "center 30%",
  },
  {
    id: 9,
    src: "./photos/photo-09.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 09",
    title: "Thành phố lên đèn",
    note: "Khoảnh khắc ở giữa ngày và đêm",
    category: "Ánh sáng đỏ",
    layout: "portrait",
    position: "center 35%",
  },
  {
    id: 10,
    src: "./photos/photo-10.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 10",
    title: "Một khoảng lặng",
    note: "Những ngày trời trở gió",
    category: "Chân dung",
    layout: "square",
    position: "center 33%",
  },
  {
    id: 11,
    src: "./photos/photo-11.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 11",
    title: "Màu của bóng tối",
    note: "Một chút kịch tính, vừa đủ thôi",
    category: "Ánh sáng đỏ",
    layout: "portrait",
    position: "center 30%",
  },
  {
    id: 12,
    src: "./photos/photo-12.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 12",
    title: "Đêm cũng dịu dàng",
    note: "Một tông màu muốn giữ lại",
    category: "Phim cuộn",
    layout: "offset",
    position: "center 35%",
  },
  {
    id: 13,
    src: "./photos/photo-13.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 13",
    title: "Thì thầm cùng ánh sáng",
    note: "Thử nghiệm với sắc hồng và bóng tối",
    category: "Ánh sáng đỏ",
    layout: "wide",
    position: "center 38%",
  },
  {
    id: 14,
    src: "./photos/photo-14.jpg",
    alt: "Khung hình Nguyễn Thùy Châm 14",
    title: "Khung hình cuối ngày",
    note: "Giữ lại một chút nắng còn vương",
    category: "Phim cuộn",
    layout: "portrait",
    position: "center 35%",
  },
];

export const filmRows = [
  [1, 5, 8, 3, 11, 6, 14, 9],
  [9, 7, 2, 12, 10, 5, 13, 3],
  [4, 14, 10, 8, 6, 12, 7, 11],
];

export const profile = {
  name: "nguyễn thùy châm",
  descriptor: "NHẬT KÝ HÌNH ẢNH CÁ NHÂN",
  archiveTitle: "Tôi, qua từng khung hình.",
  archiveDescription:
    "Một cuốn nhật ký bằng hình ảnh — gom lại những sắc màu, tâm trạng và phiên bản rất riêng của mình.",
  aboutTitle: "Nơi tôi được là mình.",
  aboutParagraphs: [
    "Không phải lúc nào cũng cần một lý do để chụp lại mình. Có khi chỉ là chút nắng trên vai, một màu son yêu thích, hay phiên bản muốn giữ lại của ngày hôm ấy.",
    "Đây là cuốn nhật ký đang mở: những bức ảnh tự chụp, những lần thử màu và các khoảnh khắc nhỏ xíu mà mình không muốn quên.",
  ],
  email: "",
  instagramUrl: "",
};

export const photoFilters = [
  "Tất cả",
  "Chân dung",
  "Phim cuộn",
  "Ánh sáng đỏ",
] as const;
