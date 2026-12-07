import type { AppData, Biome } from '../types/game';

export const STORAGE_KEY = 'heli_rescue_vn_v1';

export const DEFAULT_DATA: AppData = {
  noRepeat: true,
  selectedClassId: 'cls_1',
  selectedQuizId: 'quiz_1',
  classSets: [
    {
      id: 'cls_1',
      name: 'Lớp 6A1 (Mẫu)',
      students: [
        'Nguyễn Minh Anh',
        'Trần Gia Bảo',
        'Lê Ngọc Diệp',
        'Phạm Đức Duy',
        'Hoàng Thảo Linh',
        'Vũ Quang Minh',
        'Đặng Khánh Ngân',
        'Bùi Tuấn Phong',
        'Đỗ Bảo Quyên',
        'Ngô Hải Sơn',
        'Dương Phương Thảo',
        'Phan Quốc Việt',
      ],
    },
    {
      id: 'cls_2',
      name: 'Tiểu đội Quyết Thắng',
      students: [
        'Nguyễn Văn Hùng',
        'Trần Thị Mai',
        'Lê Hoàng Nam',
        'Phạm Thu Hà',
        'Võ Thành Đạt',
        'Đinh Bảo Châu',
        'Hồ Anh Tú',
        'Tạ Minh Quân',
      ],
    },
  ],
  quizSets: [
    {
      id: 'quiz_1',
      name: 'Lịch sử & Truyền thống Quân đội Việt Nam',
      questions: [
        {
          q: 'Ngày thành lập Quân đội Nhân dân Việt Nam là ngày nào?',
          opts: ['22/12/1944', '02/09/1945', '19/05/1941', '30/04/1975'],
          ans: 0,
        },
        {
          q: 'Vị Đại tướng đầu tiên của Quân đội Nhân dân Việt Nam là ai?',
          opts: ['Nguyễn Chí Thanh', 'Võ Nguyên Giáp', 'Văn Tiến Dũng', 'Hoàng Văn Thái'],
          ans: 1,
        },
        {
          q: 'Chiến thắng Điện Biên Phủ diễn ra vào năm nào?',
          opts: ['1945', '1950', '1954', '1975'],
          ans: 2,
        },
        {
          q: 'Đội Việt Nam Tuyên truyền Giải phóng quân được thành lập tại tỉnh nào?',
          opts: ['Tuyên Quang', 'Thái Nguyên', 'Cao Bằng', 'Lạng Sơn'],
          ans: 2,
        },
        {
          q: 'Quốc kỳ nước Cộng hòa Xã hội Chủ nghĩa Việt Nam có hình ngôi sao mấy cánh?',
          opts: ['4 cánh', '5 cánh', '6 cánh', '8 cánh'],
          ans: 1,
        },
        {
          q: 'Chiến dịch Hồ Chí Minh lịch sử toàn thắng vào ngày tháng năm nào?',
          opts: ['30/04/1975', '07/05/1954', '19/08/1945', '27/01/1973'],
          ans: 0,
        },
        {
          q: 'Bài hát truyền thống "Tiến quân ca" do nhạc sĩ nào sáng tác?',
          opts: ['Phạm Tuyên', 'Đỗ Nhuận', 'Văn Cao', 'Hoàng Vân'],
          ans: 2,
        },
        {
          q: 'Tuyến đường vận tải chiến lược huyền thoại trong kháng chiến mang tên gì?',
          opts: ['Đường số 1', 'Đường Trường Sơn', 'Đường Tây Bắc', 'Đường Đông Dương'],
          ans: 1,
        },
      ],
    },
    {
      id: 'quiz_2',
      name: 'Địa lý & Kỹ năng sinh tồn',
      questions: [
        {
          q: 'Đỉnh núi cao nhất Việt Nam (nóc nhà Đông Dương) là đỉnh nào?',
          opts: ['Ngọc Linh', 'Fansipan', 'Bà Đen', 'Langbiang'],
          ans: 1,
        },
        {
          q: 'Khi bị lạc trong rừng, hướng nào giúp xác định phương hướng nhờ Mặt Trời mọc?',
          opts: ['Hướng Tây', 'Hướng Nam', 'Hướng Đông', 'Hướng Bắc'],
          ans: 2,
        },
        {
          q: 'Quần đảo Hoàng Sa và Trường Sa thuộc chủ quyền của quốc gia nào?',
          opts: ['Việt Nam', 'Thái Lan', 'Malaysia', 'Philippines'],
          ans: 0,
        },
        {
          q: 'Sông Mê Kông khi chảy vào miền Nam Việt Nam có tên gọi quen thuộc là gì?',
          opts: ['Sông Hồng', 'Sông Đà', 'Sông Cửu Long', 'Sông Hương'],
          ans: 2,
        },
        {
          q: 'Màu sắc đặc trưng của mũ cối và quân phục dã chiến Bộ đội Cụ Hồ thường là màu gì?',
          opts: ['Xanh rêu (xanh lá)', 'Tím than', 'Vàng cam', 'Trắng tuyết'],
          ans: 0,
        },
      ],
    },
  ],
};

export const BIOMES: Biome[] = [
  {
    id: 'jungle',
    name: 'Rừng núi Trường Sơn',
    skyTop: '#38bdf8',
    skyBot: '#bae6fd',
    sunColor: '#fde047',
    farMount: '#4d7c5f',
    nearMount: '#2f5a3e',
    groundTop: '#3f6212',
    groundBot: '#1a2e05',
    propType: 'jungle',
  },
  {
    id: 'desert',
    name: 'Sa mạc Nắng gió',
    skyTop: '#0284c7',
    skyBot: '#fed7aa',
    sunColor: '#fef08a',
    farMount: '#d97706',
    nearMount: '#b45309',
    groundTop: '#eab308',
    groundBot: '#a16207',
    propType: 'desert',
  },
  {
    id: 'meadow',
    name: 'Đồng cỏ Thảo nguyên',
    skyTop: '#2563eb',
    skyBot: '#e0f2fe',
    sunColor: '#fffbeb',
    farMount: '#65a30d',
    nearMount: '#4d7c0f',
    groundTop: '#65a30d',
    groundBot: '#365314',
    propType: 'meadow',
  },
  {
    id: 'sunset_hills',
    name: 'Đồi thông Chiều tà',
    skyTop: '#7c2d12',
    skyBot: '#fb923c',
    sunColor: '#fde047',
    farMount: '#57534e',
    nearMount: '#292524',
    groundTop: '#4d7c0f',
    groundBot: '#1c1917',
    propType: 'pine',
  },
];

export function cloneDefaultData(): AppData {
  return JSON.parse(JSON.stringify(DEFAULT_DATA)) as AppData;
}

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppData>;
      if (parsed && Array.isArray(parsed.classSets) && Array.isArray(parsed.quizSets)) {
        const classSets = parsed.classSets.length > 0 ? parsed.classSets : cloneDefaultData().classSets;
        const quizSets = parsed.quizSets.length > 0 ? parsed.quizSets : cloneDefaultData().quizSets;
        return {
          noRepeat: typeof parsed.noRepeat === 'boolean' ? parsed.noRepeat : true,
          selectedClassId: classSets.some((c) => c.id === parsed.selectedClassId)
            ? (parsed.selectedClassId as string)
            : classSets[0].id,
          selectedQuizId: quizSets.some((q) => q.id === parsed.selectedQuizId)
            ? (parsed.selectedQuizId as string)
            : quizSets[0].id,
          classSets,
          quizSets,
        };
      }
    }
  } catch {
    // Fall back cleanly to default Vietnamese classroom sets
  }
  return cloneDefaultData();
}

export function saveData(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export function shuffleArray<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickRandomBiome(excludeId: string): Biome {
  const pool = BIOMES.filter((b) => b.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)] ?? BIOMES[0];
}
