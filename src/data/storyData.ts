export interface BilingualText {
  vi: string;
  kr: string;
}

export type BossExpression =
  | 'serious'
  | 'shocked'
  | 'stressed'
  | 'sweating'
  | 'helpless'
  | 'crying_laughing'
  | 'caring'
  | 'happy';

export interface ChoiceOption {
  id: 'A' | 'B' | 'C' | 'D';
  emoji: string;
  label: BilingualText;
  memeBadge: string;
  reactionTitle: BilingualText;
  reactionBody: BilingualText;
  extraLine?: BilingualText;
  bossExpression: BossExpression;
  soundEffect: 'excelError' | 'meetingDoor' | 'alarm' | 'phoneRing' | 'memeWrong';
  visualType:
    | 'excel_errors'
    | 'meeting_spotlight'
    | 'qc_warnings'
    | 'coffee_drop'
    | 'staff_questions'
    | 'report_tower'
    | 'deadline_same'
    | 'emergency_call';
}

export const SCENE_META = [
  { id: 1, title: { vi: 'SẾP BỊ GIÁNG CHỨC!', kr: '팀장님 강등 사건!' } },
  { id: 2, title: { vi: 'NHIỆM VỤ ĐẦU TIÊN', kr: '첫 번째 미션 선택!' } },
  { id: 3, title: { vi: 'CƠN BÃO DEADLINE', kr: '마감 시간 공격!' } },
  { id: 4, title: { vi: 'TÌM ĐƯỜNG THOÁT?', kr: '탈출구를 찾아라?' } },
  { id: 5, title: { vi: 'ÁC MỘNG EXCEL', kr: '엑셀 지옥!' } },
  { id: 6, title: { vi: 'CUỘC HỌP KINH HOÀNG', kr: '공포의 QC 회의' } },
  { id: 7, title: { vi: 'NGHIÊM KHẮC NHƯNG ẤM ÁP', kr: '엄격하지만 따뜻한 팀장님' } },
  { id: 8, title: { vi: 'ĐỘNG VIÊN CẢ ĐỘI', kr: '마지막 미션: 파이팅!' } },
  { id: 9, title: { vi: 'CHÚC MỪNG SINH NHẬT!', kr: '생신 축하드립니다!' } },
];

export const SCENE_01_DATA = {
  alertTitle: {
    vi: '🚨 QC DEPARTMENT – THÔNG BÁO KHẨN CẤP!',
    kr: '🚨 QC 부서 긴급 공지!',
  },
  lines: [
    {
      vi: 'Nhân dịp sinh nhật Sếp Kwon, tập thể QC quyết định dành tặng Sếp một trải nghiệm đặc biệt!',
      kr: '권 팀장님의 생신을 맞아 QC팀에서 특별한 체험을 준비했습니다!',
    },
    {
      vi: 'Hôm nay, toàn bộ quyền quản lý của Sếp sẽ bị tạm khóa!',
      kr: '오늘 하루, 팀장님의 모든 관리자 권한이 일시 정지됩니다!',
    },
  ],
  newRole: {
    vi: 'QC NEW EMPLOYEE – NHÂN VIÊN QC TẬP SỰ',
    kr: 'QC 신입사원!',
  },
  themeTag: {
    vi: 'HÔM NAY SẾP CŨNG LÀ NHÂN VIÊN MỚI!',
    kr: '오늘은 팀장님도 막내입니다!',
  },
  startButton: {
    vi: 'BẮT ĐẦU ĐI LÀM!',
    kr: '출근하기!',
  },
};

export const SCENE_02_DATA = {
  greeting: {
    vi: 'Chào buổi sáng, nhân viên Kwon! Hôm nay Sếp có 4 công việc cần xử lý. Vui lòng lựa chọn công việc đầu tiên!',
    kr: '좋은 아침입니다, 권 사원님! 오늘 처리해야 할 업무가 4개 있습니다. 첫 번째 업무를 선택해 주세요!',
  },
  systemRule: {
    vi: 'Hệ thống lựa chọn không có đáp án đúng!',
    kr: '선택해도 답이 없는 시스템!',
  },
  closingBanner: {
    vi: 'Chúc mừng! Sếp đã nhận thêm nhiệm vụ!',
    kr: '축하합니다! 새로운 업무가 추가되었습니다!',
  },
  choices: [
    {
      id: 'A',
      emoji: '📊',
      label: { vi: 'Làm báo cáo trước', kr: '보고서를 먼저 작성한다' },
      memeBadge: 'MORE WORK UNLOCKED!',
      reactionTitle: {
        vi: 'Mở file Excel... 847 dòng dữ liệu & lỗi công thức liên hoàn!',
        kr: '엑셀을 열자마자... 수백 줄 데이터 & 연속 수식 오류!',
      },
      reactionBody: {
        vi: 'Rất tốt! Nhưng báo cáo này cần sửa thêm 3 lần nhé!',
        kr: '좋습니다! 그런데 이 보고서는 3번 더 수정해야 합니다!',
      },
      bossExpression: 'stressed',
      soundEffect: 'excelError',
      visualType: 'excel_errors',
    },
    {
      id: 'B',
      emoji: '📅',
      label: { vi: 'Đi họp trước', kr: '회의에 먼저 참석한다' },
      memeBadge: 'WRONG CHOICE!',
      reactionTitle: {
        vi: 'Đèn chiếu phòng họp bật sáng! Mọi ánh nhìn đổ dồn về phía Sếp...',
        kr: '회의실 조명 ON! 모든 시선이 팀장님에게 집중됩니다...',
      },
      reactionBody: {
        vi: 'Vậy báo cáo và dữ liệu cải tiến đâu rồi?',
        kr: '그럼 보고서와 개선 데이터는 어디 있습니까?',
      },
      bossExpression: 'sweating',
      soundEffect: 'meetingDoor',
      visualType: 'meeting_spotlight',
    },
    {
      id: 'C',
      emoji: '🔍',
      label: { vi: 'Kiểm tra dữ liệu QC trước', kr: 'QC 데이터를 먼저 확인한다' },
      memeBadge: 'BOSS LEVEL UP!',
      reactionTitle: {
        vi: 'Vừa mở bảng dữ liệu QC, hàng loạt cảnh báo đỏ nhấp nháy!',
        kr: 'QC 데이터 표를 열자마자 빨간 경고등이 연달아 깜빡입니다!',
      },
      reactionBody: {
        vi: 'Phát hiện thêm 5 vấn đề cần xác nhận!',
        kr: '추가 확인이 필요한 문제 5건이 발견되었습니다!',
      },
      bossExpression: 'shocked',
      soundEffect: 'alarm',
      visualType: 'qc_warnings',
    },
    {
      id: 'D',
      emoji: '☕',
      label: { vi: 'Nghỉ uống cà phê trước', kr: '커피 한잔 마시고 시작한다' },
      memeBadge: 'COFFEE BREAK DENIED!',
      reactionTitle: {
        vi: 'Sếp ơi! Có vấn đề khẩn cấp ạ! (Choang! Cốc cà phê rơi xuống bàn)',
        kr: '팀장님! 급한 문제가 생겼습니다! (커피 컵이 책상에 떨어짐)',
      },
      reactionBody: {
        vi: 'Thời gian nghỉ đã hết trước khi bắt đầu!',
        kr: '휴식 시간은 시작하기도 전에 끝났습니다!',
      },
      bossExpression: 'helpless',
      soundEffect: 'memeWrong',
      visualType: 'coffee_drop',
    },
  ] as ChoiceOption[],
};

export const SCENE_03_DATA = {
  alerts: [
    { vi: 'Khách hàng cần báo cáo ngay!', kr: '고객사에서 보고서를 요청했습니다!' },
    { vi: 'Quản lý cần số liệu mới nhất!', kr: '최신 데이터가 필요합니다!' },
    { vi: 'Nhớ kiểm tra lại tỷ lệ RTY nhé!', kr: 'RTY 수율도 다시 확인해 주세요!' },
  ],
  bossLine: {
    vi: 'Cho tôi thở một chút được không?!',
    kr: '잠깐만 숨 좀 쉬면 안 되겠어?!',
  },
};

export const SCENE_04_DATA = {
  prompt: {
    vi: 'Bạn đã làm việc rất chăm chỉ! Bây giờ hãy chọn phương án tiếp theo!',
    kr: '열심히 일하셨습니다! 이제 다음 행동을 선택하세요!',
  },
  closingBanner: {
    vi: 'Đáng tiếc! Không có phương án nào giúp bạn thoát khỏi deadline!',
    kr: '아쉽게도! 어떤 선택도 마감 업무에서 벗어날 수 없습니다!',
  },
  choices: [
    {
      id: 'A',
      emoji: '👥',
      label: { vi: 'Giao việc cho nhân viên', kr: '직원들에게 업무를 맡긴다' },
      memeBadge: 'NO ESCAPE!',
      reactionTitle: {
        vi: 'Nhân viên QC đồng loạt vây quanh bàn làm việc:',
        kr: 'QC 직원들이 동시에 책상으로 몰려옵니다:',
      },
      reactionBody: {
        vi: 'Sếp ơi, phần này làm như thế nào ạ? (Cuối cùng Sếp vẫn phải hướng dẫn từng người!)',
        kr: '팀장님, 이 부분은 어떻게 하면 되나요? (결국 한 명씩 다 알려주는 중!)',
      },
      bossExpression: 'sweating',
      soundEffect: 'memeWrong',
      visualType: 'staff_questions',
    },
    {
      id: 'B',
      emoji: '🦸',
      label: { vi: 'Tự làm tất cả', kr: '모든 일을 직접 처리한다' },
      memeBadge: 'MORE WORK UNLOCKED!',
      reactionTitle: {
        vi: 'Một chồng báo cáo khổng lồ rơi xuống bàn làm việc!',
        kr: '거대한 보고서 더미가 책상 위로 떨어집니다!',
      },
      reactionBody: {
        vi: 'Bạn đã mở khóa 10 nhiệm vụ mới!',
        kr: '신규 업무 10개가 해금되었습니다!',
      },
      bossExpression: 'stressed',
      soundEffect: 'alarm',
      visualType: 'report_tower',
    },
    {
      id: 'C',
      emoji: '⏳',
      label: { vi: 'Xin gia hạn deadline', kr: '마감 시간 연장을 요청한다' },
      memeBadge: 'DEADLINE ATTACK!',
      reactionTitle: {
        vi: 'Yêu cầu được tiếp nhận.',
        kr: '요청이 접수되었습니다.',
      },
      reactionBody: {
        vi: 'Nhưng deadline vẫn giữ nguyên!',
        kr: '하지만 마감 시간은 그대로입니다!',
      },
      bossExpression: 'helpless',
      soundEffect: 'excelError',
      visualType: 'deadline_same',
    },
    {
      id: 'D',
      emoji: '🛋️',
      label: { vi: 'Nghỉ 5 phút', kr: '5분 휴식하기' },
      memeBadge: 'NO ESCAPE!',
      reactionTitle: {
        vi: 'Vừa ngồi xuống chưa kịp nhắm mắt thì chuông điện thoại reo vang!',
        kr: '자리에 앉자마자 전화벨이 울립니다!',
      },
      reactionBody: {
        vi: 'Có cuộc họp đột xuất trong 5 phút nữa!',
        kr: '5분 후 긴급 회의가 있습니다!',
      },
      bossExpression: 'shocked',
      soundEffect: 'phoneRing',
      visualType: 'emergency_call',
    },
  ] as ChoiceOption[],
};

export const SCENE_05_DATA = {
  title: {
    vi: 'EXCEL – KẺ THÙ KHÔNG ĐỘI TRỜI CHUNG CỦA SẾP!',
    kr: '엑셀 – 팀장님의 최악의 적!',
  },
  staffLine: {
    vi: 'Sếp kiểm tra lại file này giúp em nhé!',
    kr: '팀장님, 이 파일도 다시 확인해 주세요!',
  },
  bossLine: {
    vi: 'Tại sao tất cả lại đổ về tay tôi vậy?!',
    kr: '왜 모든 일이 나한테 몰리는 거야?!',
  },
  badge: 'EXCEL BOSS LEVEL: IMPOSSIBLE!',
};

export const SCENE_06_DATA = {
  title: {
    vi: 'HỌP 30 PHÚT – CẢM GIÁC NHƯ 3 TIẾNG!',
    kr: '회의 30분 – 체감상 3시간!',
  },
  questions: [
    { vi: 'Tại sao tỷ lệ lỗi tăng?', kr: '왜 불량률이 증가했습니까?' },
    { vi: 'Kế hoạch cải tiến là gì?', kr: '개선 계획은 무엇입니까?' },
    { vi: 'Khi nào hoàn thành?', kr: '언제 완료됩니까?' },
  ],
  nextMeeting: {
    vi: 'Cuộc họp tiếp theo bắt đầu sau 5 phút!',
    kr: '다음 회의는 5분 후 시작됩니다!',
  },
};

export const SCENE_07_DATA = {
  staffLine: {
    vi: 'Sếp ơi, em chưa hiểu phần này ạ...',
    kr: '팀장님, 이 부분이 아직 이해가 안 돼요...',
  },
  bossStrictLine: {
    vi: 'Đã hướng dẫn bao nhiêu lần rồi mà vẫn chưa hiểu à?!',
    kr: '몇 번이나 설명했는데 아직도 모르겠어?!',
  },
  narration1: {
    vi: 'Miệng thì thường xuyên nhắc nhân viên phải làm việc cẩn thận, có trách nhiệm và không được để xảy ra sai sót...',
    kr: '항상 직원들에게 꼼꼼하고 책임감 있게 일하며 실수하지 말라고 말씀하시지만...',
  },
  narration2: {
    vi: 'Nhưng khi nhân viên gặp khó khăn, Sếp vẫn luôn là người đứng ra giúp đỡ.',
    kr: '하지만 직원들이 힘들 때면 언제나 먼저 나서서 도와주시는 분입니다.',
  },
};

export const SCENE_08_DATA = {
  bossMotivate: {
    vi: 'Mọi người cố lên! Hãy cùng hoàn thành công việc!',
    kr: '여러분, 힘내세요! 우리 함께 업무를 마무리합시다!',
  },
  staffCheer: {
    vi: 'Sếp cũng cố lên ạ!',
    kr: '팀장님도 힘내세요!',
  },
  survivedBanner: {
    vi: 'THE BOSS HAS SURVIVED!',
    kr: '팀장님, 오늘도 살아남으셨습니다!',
  },
};

export const SCENE_09_DATA = {
  wishes: [
    {
      vi: 'Trải qua deadline, báo cáo, Excel và những cuộc họp căng thẳng...',
      kr: '수많은 마감 업무와 보고서, 엑셀 작업과 긴장되는 회의를 지나...',
    },
    {
      vi: 'Chúng em hiểu rằng công việc của Sếp chưa bao giờ dễ dàng.',
      kr: '팀장님의 하루가 결코 쉽지 않다는 것을 잘 알고 있습니다.',
    },
    {
      vi: 'Cảm ơn Sếp đã luôn tận tâm, quan tâm, hướng dẫn và đồng hành cùng tập thể QC.',
      kr: '항상 저희 QC팀을 위해 애써 주시고, 챙겨 주시고, 이끌어 주셔서 감사합니다.',
    },
    {
      vi: 'Dù đôi lúc nghiêm khắc, đôi lúc hơi cọc cằn, nhưng Sếp luôn là người mà chúng em rất quý mến.',
      kr: '가끔은 엄격하고, 가끔은 조금 무뚝뚝하시지만, 저희에게는 정말 소중하고 든든한 팀장님입니다.',
    },
    {
      vi: 'Chúc Sếp Kwon luôn mạnh khỏe, hạnh phúc, thành công và có thật nhiều niềm vui!',
      kr: '권 팀장님, 항상 건강하시고 행복과 성공이 가득하시길 바랍니다!',
    },
  ],
  headline: {
    vi: 'HAPPY BIRTHDAY, BOSS KWON!',
    kr: '권 팀장님, 생신 축하드립니다!',
  },
  fromTeam: 'WITH LOVE FROM QC DEPARTMENT – OPTRONTEC VINA',
  finalJoke: {
    vi: 'Ngày mai Sếp lại được làm Sếp rồi ạ!',
    kr: '내일부터는 다시 팀장님입니다!',
  },
  replayButton: {
    vi: 'CHƠI LẠI TỪ ĐẦU',
    kr: '다시 하기 (REPLAY)',
  },
};
