// 청담리온 X 수멕스 납품 데이터 (환자명은 가운데 글자 마스킹)
window.CONFIG = {
  api: "https://script.google.com/macros/s/AKfycbytxuRVtFAS7JspLvc92OJrqfpf-GbUcYNq1qDmUTGnaXqt78DXo8qr94zTmbyjXwCE/exec",
  owner: "최은성",
  ownerTel: "010-7908-3240",
  bj: { name: "(주)비엔제이홀딩스", mail: "bnjholdings@naver.com" },
  supplier: "(주)수멕스"
};

// 병원 거래명세서 품명/규격 그대로, 단가는 VAT 포함
window.PRODUCTS = {
  C65:   { ins: "D1213031", name: "DRI-LOK Threaded Cannula", spec: "6.5mm", ec: "3910075650", },
  C80:   { ins: "D1213031", name: "DRI-LOK Threaded Cannula", spec: "8.0mm", ec: "3910075800", },
  SP:    { ins: "D0303031", name: "ICONIX ANCHOR Speed", spec: "2.3mm", ec: "3910500931", },
  S3:    { ins: "D0303031", name: "ICONIX ANCHOR 3 Strands", spec: "2.3mm", ec: "3910500532", },
  S2:    { ins: "D0303031", name: "ICONIX ANCHOR 2 Strands", spec: "2.3mm", ec: "3910500522", },
  S1:    { ins: "D0303031", name: "ICONIX ANCHOR 1 Strands", spec: "1.4mm", ec: "3910500512", },
  TT:    { ins: "D0303031", name: "ICONIX ANCHOR 1 TT (XBraid TT)", spec: "1.4mm", ec: "3910500312", },
  ND:    { ins: "D0303031", name: "ICONIX ANCHOR Needles", spec: "2.3mm", ec: "3910500422", },
  AFF:   { ins: "D0301831", name: "Alphavent (Force Fiber)", spec: "4.75mm", ec: "3910947032" },
  ATT:   { ins: "D0301831", name: "Alphavent (Tape Type)", spec: "4.75mm", ec: "3910947031" },
  BLM:   { ins: "-", name: "Precision Thin 소골 톱날 MEDIUM", spec: "9.0x0.38x18.5mm", ec: "2296003105" },
  BLL:   { ins: "-", name: "Precision Thin 소골 톱날 LONG MEDIUM", spec: "9.0x0.38x31.0mm", ec: "2296003125" },
  TPS:   { ins: "-", name: "TPS Footswitch (발판)", spec: "-", ec: "5100008000" },
  DRILL: { ins: "-", name: "ICONIX 1.4MM DISPOSABLE DRILL", spec: "1.4mm", ec: "3910500568", }
};

window.DELIVERIES = [
  {
    id: "2026-12-31",
    date: "2026-12-31",
    title: "12/31(목) 납품 (12/30 사용분)",
    patients: [
      { date: "2026-12-30", name: "김O석", chart: "29050", lines: [["ND", 1]] },
      { date: "2026-12-30", name: "김O겸", chart: "30779", lines: [["C65", 1], ["C80", 2], ["S1", 4], ["ATT", 2]] },
      { date: "2026-12-30", name: "이O옥", chart: "23850", lines: [["C65", 1], ["C80", 2], ["AFF", 1], ["ATT", 1]] }
    ],
    extra: []
  },
  {
    id: "2026-12-29",
    date: "2026-12-29",
    title: "12/29(화) 납품 (12/22·12/23·12/24·12/29 사용분)",
    patients: [
      { date: "2026-12-22", name: "문O민", chart: "30536", lines: [["S3", 1], ["SP", 1]] },
      { date: "2026-12-23", name: "정O찬", chart: "29712", lines: [["C65", 1], ["C80", 2], ["S1", 4]] },
      { date: "2026-12-23", name: "김O연", chart: "30791", lines: [["SP", 1], ["S3", 1]] },
      { date: "2026-12-24", name: "정O성", chart: "30845", lines: [["C65", 1], ["C80", 2], ["S1", 2], ["ATT", 2]] },
      { date: "2026-12-24", name: "정O재", chart: "25923", lines: [["C65", 1], ["C80", 2], ["S1", 3], ["ATT", 2]] },
      { date: "2026-12-29", name: "김O주", chart: "30820", lines: [["S3", 1], ["SP", 1]] }
    ],
    extra: []
  },
  {
    id: "2026-12-22",
    date: "2026-12-22",
    title: "12/22(화) 납품 (12/15·12/16·12/17·12/18 사용분 + 유효기간 교환 7개)",
    patients: [
      { date: "2026-12-15", name: "박O자", chart: "30126", lines: [["SP", 2], ["S3", 1]] },
      { date: "2026-12-15", name: "유O서", chart: "30616", lines: [["C65", 1], ["C80", 2], ["SP", 2], ["S1", 4]] },
      { date: "2026-12-16", name: "김O익", chart: "30407", lines: [["ND", 1]] },
      { date: "2026-12-16", name: "심O선", chart: "30757", lines: [["S3", 1]] },
      { date: "2026-12-16", name: "임O준", chart: "7487", lines: [["C65", 1], ["C80", 2], ["S1", 3]] },
      { date: "2026-12-16", name: "김O택", chart: "20440", lines: [["C65", 1], ["C80", 2], ["ATT", 1], ["AFF", 1]] },
      { date: "2026-12-17", name: "김O서", chart: "17236", lines: [["C65", 1], ["C80", 2], ["ATT", 2], ["SP", 1], ["S1", 1]] },
      { date: "2026-12-18", name: "안O환", chart: "30602", lines: [["C65", 1], ["C80", 2], ["AFF", 1], ["ATT", 1]] },
      { date: "2026-12-18", name: "조O우", chart: "28006", lines: [["C65", 1], ["C80", 2]] },
      { date: "2026-12-18", name: "양O영", chart: "30325", lines: [["C65", 1], ["C80", 2], ["AFF", 1], ["ATT", 1]] }
    ],
    extra: [
      { p: "S2", kind: "교환", qty: 7, note: "유효기간 지난 ICONIX 2 2.3mm 7개 회수 후 새 제품으로 교환 (마감 제외)" }
    ]
  },
  {
    id: "2026-12-15",
    date: "2026-12-15",
    title: "12/15(화) 납품 (12/8·12/9·12/15 김O경 사용분 + 교환)",
    fixed: { status: "done", by: "최은성", at: "2026-12-15" },
    patients: [
      { date: "2026-12-08", name: "장O희", chart: "30504", lines: [["SP", 1]] },
      { date: "2026-12-09", name: "임O진", chart: "30693", lines: [["S3", 1]] },
      { date: "2026-12-15", name: "김O경", chart: "30255", lines: [["ND", 1]] }
    ],
    extra: [
      { p: "TT", kind: "교환", qty: 1, note: "ICONIX 1 (512) 1개 회수 후 ICONIX 1 TT (312)로 교환" }
    ]
  },
  {
    id: "2026-12-11b",
    date: "2026-12-15",
    title: "12/15(화) 납품 (12/11 사용분)",
    fixed: { status: "done", by: "최은성", at: "2026-12-15" },
    patients: [
      { date: "2026-12-11", name: "고O숙", chart: "26765", lines: [["C65", 1], ["C80", 2], ["AFF", 1], ["ATT", 1]] }
    ],
    extra: []
  },
  {
    id: "2026-12-11",
    date: "2026-12-15",
    title: "12/15(화) 납품 (12/10 사용분)",
    fixed: { status: "done", by: "최은성", at: "2026-12-15" },
    patients: [
      { date: "2026-12-10", name: "최O종", chart: "30072", lines: [["C65", 1], ["C80", 2], ["AFF", 1], ["ATT", 1]] },
      { date: "2026-12-10", name: "이O영", chart: "15219", lines: [["SP", 2]] },
      { date: "2026-12-10", name: "신O창", chart: "30694", lines: [["SP", 1], ["S3", 1]] }
    ],
    extra: []
  },
  {
    id: "2026-12-10b",
    date: "2026-12-15",
    title: "12/15(화) 납품 (12/9 박O현 사용분)",
    fixed: { status: "done", by: "최은성", at: "2026-12-15" },
    patients: [
      { date: "2026-12-09", name: "박O현", chart: "30645", lines: [["C80", 2], ["ATT", 2], ["TT", 2]] }
    ],
    extra: []
  },
  {
    id: "2026-12-09",
    date: "2026-12-10",
    title: "12/10(목) 납품 (12/8·12/9 사용분)",
    fixed: { status: "done", by: "최은성", at: "2026-12-10" },
    patients: [
      { date: "2026-12-08", name: "김O민", chart: "29997", lines: [["ND", 1]] },
      { date: "2026-12-09", name: "강O규", chart: "29724", lines: [["C65", 1], ["C80", 2], ["SP", 1], ["AFF", 1], ["ATT", 1]] },
      { date: "2026-12-09", name: "김O연", chart: "30250", lines: [["C65", 1], ["C80", 2], ["AFF", 1], ["ATT", 1]] },
      { date: "2026-12-09", name: "정O재", chart: "30560", lines: [["C80", 2], ["SP", 1], ["S1", 6], ["ATT", 2]] }
    ],
    extra: []
  },
  {
    id: "2026-12-04",
    date: "2026-12-10",
    title: "12/10(목) 납품 (12/3·12/4 사용분)",
    fixed: { status: "done", by: "최은성", at: "2026-12-10" },
    patients: [
      { date: "2026-12-03", name: "정O우", chart: "30495", lines: [["C65", 1], ["ATT", 1]] },
      { date: "2026-12-04", name: "리O", chart: "30614", lines: [["C65", 1], ["C80", 2], ["AFF", 1], ["ATT", 1]] }
    ],
    extra: []
  },
  {
    id: "2026-12-03",
    date: "2026-12-03",
    title: "12/3(목) 납품 예정 (11/25·11/26·12/1·12/2 사용분)",
    patients: [
      { date: "2026-11-25", name: "이O호", chart: "30223", lines: [["S3", 1], ["SP", 1]] },
      { date: "2026-11-25", name: "김O권", chart: "30014", lines: [["SP", 2], ["ATT", 1]] },
      { date: "2026-11-26", name: "박O송", chart: "30225", lines: [["SP", 1], ["ATT", 1]] },
      { date: "2026-12-01", name: "이O욱", chart: "30278", lines: [["C65", 1], ["C80", 2], ["AFF", 1], ["ATT", 1]] },
      { date: "2026-12-01", name: "기O화", chart: "30322", lines: [["C65", 1], ["C80", 2], ["SP", 2], ["S1", 5]] },
      { date: "2026-12-02", name: "류O산", chart: "30292", lines: [["C65", 1], ["C80", 2], ["S1", 1]] },
      { date: "2026-12-02", name: "조O준", chart: "30203", lines: [["C65", 1], ["C80", 2], ["S1", 5]] }
    ],
    extra: []
  },
  {
    id: "2026-11-25",
    date: "2026-11-25",
    title: "11/25(수) 납품 예정 (11/19·11/20·11/24 사용분)",
    patients: [
      { date: "2026-11-19", name: "박O후", chart: "30410", lines: [["S3", 1], ["SP", 1]] },
      { date: "2026-11-20", name: "이O신", chart: "30253", lines: [["S3", 1], ["ATT", 1]] },
      { date: "2026-11-24", name: "박O순", chart: "29860", lines: [["C65", 1], ["C80", 2], ["AFF", 1]] }
    ],
    extra: [
      { p: "BLM", kind: "샘플", qty: 1, note: "샘플 (마감 제외)" },
      { p: "BLL", kind: "샘플", qty: 1, note: "샘플 (마감 제외)" },
      { p: "TPS", kind: "샘플", qty: 1, note: "샘플 (마감 제외)" }
    ]
  },
  {
    id: "2026-11-19",
    date: "2026-11-19",
    title: "11/19(목) 납품 (11/13·11/17·11/18 사용분 4명 + 11/11 전O민 보충분)",
    patients: [
      { date: "2026-11-13", name: "김O혁", chart: "30178", lines: [["C65", 1], ["C80", 2], ["SP", 1], ["S1", 2]] },
      { date: "2026-11-17", name: "박O철", chart: "30288", lines: [["SP", 2], ["S3", 1]] },
      { date: "2026-11-17", name: "이O균", chart: "30122", lines: [["C65", 1], ["C80", 2]] },
      { date: "2026-11-18", name: "구O숙", chart: "29831", lines: [["C65", 1], ["C80", 2], ["ATT", 2], ["AFF", 1]] }
    ],
    extra: [
      { p: "S1", kind: "보충분", qty: 2, note: "11/11 전O민 ICONIX 1 1.4mm 2개 (알파벤트 회수 대체분)" }
    ]
  },
  {
    id: "2026-11-17",
    date: "2026-11-16",
    title: "11/16(월) 납품 예정 (11/10·11/11 미출고 보충 포함)",
    patients: [
      { date: "2026-11-12", name: "장O준", chart: "29494", lines: [["C80", 2], ["S1", 4], ["SP", 2]] },
      { date: "2026-11-12", name: "이O직", chart: "29864", lines: [["C65", 1], ["C80", 2], ["ATT", 1], ["AFF", 1], ["SP", 1]] },
      { date: "2026-11-13", name: "신O훈", chart: "18542", lines: [["C65", 1], ["C80", 2], ["ATT", 1], ["AFF", 1]] }
    ],
    extra: [
      { p: "ND", kind: "보충분", qty: 1, note: "11/10 이O화 미출고분" },
      { p: "SP", kind: "보충분", qty: 2, note: "11/10 강O훈 미출고분" },
      { p: "C80", kind: "보충분", qty: 2, note: "11/10 강O훈 미출고분" },
      { p: "S1", kind: "보충분", qty: 5, note: "11/10 강O훈 미출고분" },
      { p: "AFF", kind: "회수", qty: 2, note: "11/11 전O민 ICONIX 1 대신 잘못 들어간 알파벤트 #2 회수 (11/16 회수 완료)" }
    ]
  },
  {
    id: "2026-11-11",
    date: "2026-11-11",
    title: "11/11 납품 예정",
    patients: [
      { date: "2026-11-10", name: "김O웅", chart: "30230", lines: [["S3", 1], ["SP", 1]] },
      { date: "2026-11-10", name: "박O자", chart: "29639", lines: [["C65", 1], ["C80", 2], ["S2", 1], ["AFF", 1]] },
      { date: "2026-11-10", name: "이O화", chart: "29451", lines: [["ND", 1]] },
      { date: "2026-11-10", name: "강O훈", chart: "30229", lines: [["C80", 2], ["SP", 2], ["S1", 5]] },
      { date: "2026-11-11", name: "전O민", chart: "28972", lines: [["C65", 1], ["C80", 2], ["S1", 2, "메모: ICONIX 1 대신 알파벤트 #2 2개가 잘못 들어가 11/16 회수함 · ICONIX 1 2개는 다음 납품 때 전달 예정"]] }
    ],
    extra: [
      { p: "TT", kind: "교환", qty: 1, note: "1줄 테이프타입 불량 교환" },
      { p: "TT", kind: "가납랜딩", qty: 5, note: "랜딩 5개 추가" }
    ]
  },
  {
    id: "2026-11-04",
    date: "2026-11-04",
    fixed: { status: "done", by: "최은성", at: "2026-11-04" },
    patients: [
      { date: "2026-11-03", name: "김O재", chart: "29945", lines: [["ND", 1]] },
      { date: "2026-11-03", name: "이O명", chart: "763",   lines: [["ND", 1]] }
    ],
    extra: []
  },
  {
    id: "2026-11-10",
    date: "2026-11-10",
    patients: [
      { date: "2026-11-03", name: "김O준", chart: "29011", lines: [["C65", 1], ["C80", 2], ["SP", 1]] },
      { date: "2026-11-04", name: "김O영", chart: "30111", lines: [["C80", 1], ["S3", 1], ["SP", 1]] },
      { date: "2026-11-04", name: "박O현", chart: "29841", lines: [["C80", 2], ["S1", 2], ["S2", 1]] },
      { date: "2026-11-04", name: "박O성", chart: "20708", lines: [["C65", 1], ["C80", 2], ["S1", 2]] },
      { date: "2026-11-06", name: "전O빈", chart: "29851", lines: [["C65", 1], ["C80", 2], ["SP", 2], ["TT", 4]] }
    ],
    extra: [
      { p: "S1", kind: "보충분", qty: 1, note: "간호사 요청" },
      { p: "DRILL", kind: "샘플", qty: 3, note: "샘플" }
    ]
  }
];
