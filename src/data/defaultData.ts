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
    {
      id: 'quiz_ls5_kntt',
      name: 'Lịch sử & Địa lí 5 (KNTT): Bắc thuộc - Lý - Trần (23 câu)',
      questions: [
        {
          q: 'Theo SGK, sau khi Triệu Đà thôn tính nước Âu Lạc (179 TCN), các triều đại phong kiến phương Bắc đã đô hộ nước ta trong bao lâu?',
          opts: ['Hơn 100 năm', 'Hơn 500 năm', 'Hơn 1 000 năm', 'Hơn 2 000 năm'],
          ans: 2,
        },
        {
          q: 'Dưới ách thống trị của phong kiến phương Bắc, nhân dân ta phải cống nạp những sản vật quý nào và bị ép theo điều gì?',
          opts: [
            'Lúa gạo và học chữ Quốc ngữ',
            'Ngà voi, tê giác, ngọc trai, đồi mồi...; theo phong tục và học chữ Hán',
            'Gốm sứ và mở trường Quốc Tử Giám',
            'Tơ lụa và xây dựng chùa Một Cột',
          ],
          ans: 1,
        },
        {
          q: 'Cuộc khởi nghĩa Hai Bà Trưng (40 – 43) đã phất cờ đấu tranh chống lại ách đô hộ của triều đại nào?',
          opts: ['Nhà Lương', 'Nhà Đường', 'Nhà Hán', 'Nhà Nam Hán'],
          ans: 2,
        },
        {
          q: 'Theo câu chuyện "Trưng Vương trừ giặc Hán", vì sao Trưng Trắc và Trưng Nhị phất cờ khởi nghĩa?',
          opts: [
            'Vì chồng bà Trưng Trắc là Thi Sách bị Thái thú Tô Định giết hại, muốn đền nợ nước, trả thù nhà',
            'Vì muốn mở mang kinh đô Thăng Long',
            'Vì quân Nam Hán kéo sang xâm lược',
            'Vì muốn giúp vua Lý Thái Tổ dời đô',
          ],
          ans: 0,
        },
        {
          q: 'Mùa xuân năm 544, sau khi đánh đuổi quân Lương, Lý Bí lên ngôi vua (Lý Nam Đế), đặt tên nước và dựng kinh đô ở đâu?',
          opts: [
            'Đại Cồ Việt – Hoa Lư (Ninh Bình)',
            'Đại Việt – Thăng Long (Hà Nội)',
            'Vạn Xuân – vùng cửa sông Tô Lịch (Hà Nội)',
            'Âu Lạc – Cổ Loa (Hà Nội)',
          ],
          ans: 2,
        },
        {
          q: 'Ngoài Hai Bà Trưng, Lý Bí và Ngô Quyền, SGK còn nhắc tới những cuộc đấu tranh tiêu biểu nào thời Bắc thuộc?',
          opts: [
            'Bà Triệu (248), Mai Thúc Loan (713–722), Phùng Hưng (766–779), Khúc Thừa Dụ (905)',
            'Lý Thường Kiệt (1075), Trần Quốc Tuấn (1288)',
            'Lý Công Uẩn (1010), Trần Cảnh (1226)',
            'Nguyễn Hiền, Chu Văn An, Trần Quốc Toản',
          ],
          ans: 0,
        },
        {
          q: 'Năm 938, vua Nam Hán sai con là Hoằng Tháo đem quân xâm lược nước ta theo đường biển tiến vào cửa sông nào?',
          opts: ['Cửa sông Tô Lịch', 'Cửa sông Như Nguyệt', 'Cửa sông Bạch Đằng', 'Cửa sông Hồng'],
          ans: 2,
        },
        {
          q: 'Ngô Quyền đã dùng kế sách gì để đánh tan quân Nam Hán năm 938, mở ra thời kì độc lập lâu dài?',
          opts: [
            'Xây dựng phòng tuyến trên bờ bắc sông',
            'Đóng cọc gỗ lớn vạt nhọn, đầu bịt sắt ngầm dưới sông và lợi dụng thủy triều lên xuống',
            'Cho quân mai phục trong đầm Dạ Trạch',
            'Đánh úp ban đêm vào thành Cổ Loa',
          ],
          ans: 1,
        },
        {
          q: 'Năm 1009, sau khi vua Lê Long Đĩnh mất, các quan trong Triều Tiền Lê đã tôn ai lên làm vua, lập ra Triều Lý?',
          opts: ['Lý Thường Kiệt', 'Lý Công Uẩn', 'Lý Thánh Tông', 'Lý Đạo Thành'],
          ans: 1,
        },
        {
          q: 'Năm 1010, vua Lý Thái Tổ quyết định dời kinh đô từ đâu về thành Đại La và đổi tên thành gì?',
          opts: [
            'Từ Cổ Loa về Luy Lâu',
            'Từ Hoa Lư (Ninh Bình) về Đại La và đổi tên là Thăng Long',
            'Từ Thăng Long về phủ Thiên Trường',
            'Từ Ái Châu về Long Biên',
          ],
          ans: 1,
        },
        {
          q: 'Trong "Chiếu dời đô", vua Lý Thái Tổ ca ngợi vùng đất Đại La có lợi thế gì nổi bật?',
          opts: [
            'Ở giữa khu vực trời đất, được thế rồng cuộn hổ ngồi, đất rộng bằng phẳng, cao ráo sáng sủa',
            'Có nhiều núi đá hiểm trở dễ phòng thủ',
            'Nằm sát cửa biển Bạch Đằng thuận tiện thủy chiến',
            'Là quê hương châu Cổ Pháp của nhà vua',
          ],
          ans: 0,
        },
        {
          q: 'Công trình kiến trúc tiêu biểu nào của Triều Lý được giới thiệu ở phần Khởi động Bài 9 tại Hà Nội?',
          opts: ['Tháp Bà Pô Na-ga', 'Văn Miếu – Quốc Tử Giám', 'Chùa Một Cột', 'Chùa Khai Quốc'],
          ans: 2,
        },
        {
          q: 'Dưới thời Lý, người phụ nữ nào ở làng Thổ Lỗi (Gia Lâm, Hà Nội) được sử sách ghi nhận có nhiều đóng góp giúp vua trị nước?',
          opts: ['Trưng Trắc', 'Bà Triệu', 'Lý Chiêu Hoàng', 'Nguyên phi Ỷ Lan'],
          ans: 3,
        },
        {
          q: 'Trong cuộc kháng chiến chống quân Tống (1075–1077), Thái úy Lý Thường Kiệt đã đề ra chủ trương nào?',
          opts: [
            'Nhử giặc vào bãi cọc lúc thủy triều rút',
            '"Ngồi yên đợi giặc không bằng đem quân đánh trước để chặn mũi nhọn của giặc"',
            'Thực hiện chính sách "ngụ binh ư nông"',
            'Đóng cửa thành cố thủ chờ viện binh',
          ],
          ans: 1,
        },
        {
          q: 'Năm 1076–1077, Lý Thường Kiệt xây dựng phòng tuyến bên bờ bắc dòng sông nào và cho ngâm vang bài thơ gì?',
          opts: [
            'Sông Bạch Đằng – bài "Hịch tướng sĩ"',
            'Sông Hồng – bài "Chiếu dời đô"',
            'Sông Như Nguyệt (tỉnh Bắc Ninh) – bài thơ "Nam quốc sơn hà"',
            'Sông Tô Lịch – bài thơ của Từ Đạo Hạnh',
          ],
          ans: 2,
        },
        {
          q: 'Năm 1226, sự kiện nào đã đánh dấu việc thành lập Triều đại nhà Trần?',
          opts: [
            'Lý Chiêu Hoàng nhường ngôi cho chồng là Trần Cảnh',
            'Trần Quốc Tuấn đánh tan quân Nguyên trên sông Bạch Đằng',
            'Lý Công Uẩn viết Chiếu dời đô',
            'Ngô Quyền trị tội Kiều Công Tiễn',
          ],
          ans: 0,
        },
        {
          q: 'Trong bộ máy nhà nước thời Trần, các vua Trần thường thực hiện điều gì để cùng quản lí đất nước?',
          opts: [
            'Lập hai ban Văn, Võ và mở chùa Khai Quốc',
            'Nhường ngôi sớm cho con và xưng là Thượng hoàng',
            'Chỉ cử quan văn trông coi triều đình',
            'Đóng đô cố định ở Hoa Lư',
          ],
          ans: 1,
        },
        {
          q: 'Về quân sự và khoa cử dưới Triều Trần, những chính sách và danh hiệu tiêu biểu nào được thực hiện?',
          opts: [
            '"Ngụ binh ư nông"; đặt danh hiệu "Tam khôi" (Trạng nguyên, Bảng nhãn, Thám hoa)',
            'Bắt nhân dân học chữ Hán theo phương Bắc',
            'Xây dựng phòng tuyến sông Như Nguyệt',
            'Tổ chức bãi cọc ở cửa sông Tô Lịch',
          ],
          ans: 0,
        },
        {
          q: 'Nhân tài nào thời Trần đỗ Trạng nguyên năm 13 tuổi và giải được câu đố xâu sợi chỉ qua vỏ ốc xoắn?',
          opts: ['Mạc Đĩnh Chi', 'Chu Văn An', 'Nguyễn Hiền', 'Trần Quốc Toản'],
          ans: 2,
        },
        {
          q: 'Người thầy giáo mẫu mực nào thời Trần làm Tư nghiệp Quốc Tử Giám dạy các hoàng tử và từng dâng "Thất trảm sớ"?',
          opts: ['Nhà sư Vạn Hạnh', 'Thiền sư Từ Đạo Hạnh', 'Thầy giáo Chu Văn An', 'Thái sư Trần Thủ Độ'],
          ans: 2,
        },
        {
          q: 'Quân và dân nhà Trần đã ba lần đánh thắng quân xâm lược Mông – Nguyên vào những năm nào?',
          opts: ['1075, 1076, 1077', '1226, 1258, 1285', '1258, 1285, 1287 – 1288', '40, 248, 938'],
          ans: 2,
        },
        {
          q: 'Những sự kiện và nhân vật nào trong SGK thể hiện quyết tâm chống giặc Mông – Nguyên của Triều Trần?',
          opts: [
            'Hội nghị Bình Than, Hội nghị Diên Hồng ("Đánh!"), Thái sư Trần Thủ Độ và Trần Quốc Toản',
            'Trận Luy Lâu và đầm Dạ Trạch',
            'Chùa Một Cột và Đền Đô',
            'Phùng Hưng và Khúc Thừa Dụ',
          ],
          ans: 0,
        },
        {
          q: 'Trong trận thủy chiến sông Bạch Đằng năm 1288 do Trần Quốc Tuấn chỉ huy, quân dân ta đã giành chiến thắng như thế nào?',
          opts: [
            'Dùng tượng binh do Dã Tượng chỉ huy đánh thắng trên bộ',
            'Nhử đoàn thuyền giặc vào bãi cọc ngầm khi thủy triều rút, bắt sống tướng Ô Mã Nhi',
            'Kí hòa ước nhường đất cho quân Nguyên',
            'Phá tan kho lương ở thành Long Biên',
          ],
          ans: 1,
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

const LS5_KNTT_SEED_FLAG = 'heli_rescue_vn_ls5_kntt_seeded_v2';

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppData>;
      if (parsed && Array.isArray(parsed.classSets) && Array.isArray(parsed.quizSets)) {
        const classSets = parsed.classSets.length > 0 ? parsed.classSets : cloneDefaultData().classSets;
        const quizSets = parsed.quizSets.length > 0 ? [...parsed.quizSets] : cloneDefaultData().quizSets;

        let selectedQuizId = quizSets.some((q) => q.id === parsed.selectedQuizId)
          ? (parsed.selectedQuizId as string)
          : quizSets[0].id;

        if (!localStorage.getItem(LS5_KNTT_SEED_FLAG)) {
          const builtInLs5 = DEFAULT_DATA.quizSets.find((q) => q.id === 'quiz_ls5_kntt');
          if (builtInLs5) {
            const existingIdx = quizSets.findIndex((q) => q.id === builtInLs5.id);
            const copy = JSON.parse(JSON.stringify(builtInLs5));
            if (existingIdx >= 0) {
              quizSets[existingIdx] = copy;
            } else {
              quizSets.push(copy);
            }
            selectedQuizId = builtInLs5.id;
          }
          localStorage.setItem(LS5_KNTT_SEED_FLAG, '1');
        }

        const nextData: AppData = {
          noRepeat: typeof parsed.noRepeat === 'boolean' ? parsed.noRepeat : true,
          selectedClassId: classSets.some((c) => c.id === parsed.selectedClassId)
            ? (parsed.selectedClassId as string)
            : classSets[0].id,
          selectedQuizId,
          classSets,
          quizSets,
        };
        saveData(nextData);
        return nextData;
      }
    }
  } catch {
    // Fall back cleanly to default Vietnamese classroom sets
  }
  const initial = cloneDefaultData();
  initial.selectedQuizId = 'quiz_ls5_kntt';
  try {
    localStorage.setItem(LS5_KNTT_SEED_FLAG, '1');
  } catch {
    // Ignore storage errors
  }
  return initial;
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
