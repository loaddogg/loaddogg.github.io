/* KORIBON STUDIO — homepage interactions
   - Language toggle (EN / 한국어 / ES) for nav, headings and key UI copy
   - Catalog category filter tabs
   - Mobile navigation + header scroll state
   - Gentle reveal animation (honours prefers-reduced-motion)
*/
(function () {
  'use strict';

  document.body.classList.remove('no-js');

  /* ------------------------------------------------------------------ i18n */
  var I18N = {
    ko: {
      'doc.title': '코리본 스튜디오 — S. C. Shin의 책 · 코리안 마스터 시리즈, 컬러링·퍼즐북',
      'doc.desc': 'S. C. Shin(코리본 스튜디오)의 공식 책 카탈로그 — 더 코리안 마스터 시리즈(레벨 1·2 세트 번들 포함), 한국 전래동화 & 설화 시리즈(3권 완전 번들 포함), 세계 랜드마크 컬러링북, 큰글씨 퍼즐북, K-컬처 활동 워크북과 무료 오디오 허브 13곳.',

      'brand.sub': '코리본 스튜디오 · S. C. Shin의 책',

      'nav.series': '코리안 시리즈',
      'nav.folktales': '전래동화',
      'nav.kdp': '아마존 도서',
      'nav.books': '전체 도서',
      'nav.audio': '무료 오디오 허브',
      'nav.about': '소개',

      'hero.eyebrow': '공식 책 카탈로그',
      'hero.title': '코리본 스튜디오',
      'hero.tagline': '한국인 작가가 직접 쓴 한국어 학습서, 세계 랜드마크 컬러링북, 큰글씨 퍼즐북',
      'hero.cta1': '코리안 시리즈 보기',
      'hero.cta2': '전체 도서 둘러보기',
      'hero.cta3': '무료 오디오 허브',
      'hero.stat1': '더 코리안 마스터 시리즈 완결 권수',
      'hero.stat2': '검로드에서 판매 중인 도서',
      'hero.stat3': '아마존 KDP 페이퍼백 출간 도서',
      'hero.stat4': '무료 오디오 트랙 · 허브 13곳',
      'hero.stat5': '스튜디오 카탈로그 도서',

      'km.eyebrow': '대표 시리즈',
      'km.title': '더 코리안 마스터 시리즈',
      'km.lead': '파트 1 · 시즌 1(레벨 1)은 기초 6권 세트 — 차례로 이어지는 5권과 Travel & Food 스페셜 에디션입니다. 파트 2 · 시즌 2(레벨 2)는 심화 라인을 완성합니다: 5권과 스페셜 에디션 Beyond the Subtitles: K-Drama Korean. 모든 책은 인쇄용 워크북 PDF이며 권마다 전용 무료 오디오 허브가 있고, 각 파트는 할인된 6권 세트 번들로도 판매합니다. 시리즈 흐름: 파트 1 기초 → 파트 2 심화(완결) → 한국 전래동화 & 설화(1·2·3권 검로드 판매 중 — 아래 섹션 참고) → 별도 TOPIK 대비 시리즈.',

      'path.read': '읽기', 'path.read.m': '14일 · Book 1',
      'path.speak': '말하기', 'path.speak.m': '21일 · Book 2',
      'path.write': '쓰기', 'path.write.m': '21일 · Book 3',
      'path.listen': '듣기', 'path.listen.m': '21일 · Book 4',
      'path.grammar': '문법 & 독해', 'path.grammar.m': '21일 · Book 5',
      'path.travel': '여행 & 음식', 'path.travel.m': '스페셜 에디션 · 14일',

      'km.b1': '1권', 'km.b1.edition': '딥 네이비 에디션',
      'km.b1.f1': '176쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.b1.f2': '오디오 120트랙 · 플래시카드 96장 · 로마자 없는 읽기 도전',
      'km.b2': '2권', 'km.b2.edition': '딥 버건디 에디션',
      'km.b2.f1': '180쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.b2.f2': '오디오 150트랙 · 문법 패턴 7개 · 실전 대화 10개',
      'km.b3': '3권', 'km.b3.edition': '포레스트 그린 에디션',
      'km.b3.f1': '180쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.b3.f2': '오디오 100트랙 · 원고지 10장 · 포켓 카드 60장',
      'km.b4': '4권', 'km.b4.edition': '로열 플럼 에디션',
      'km.b4.f1': '180쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.b4.f2': '오디오 150트랙 · 받아쓰기 시트 · 포켓 카드 60장',
      'km.b5': '5권', 'km.b5.edition': '웜 테라코타 에디션',
      'km.b5.f1': '180쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.b5.f2': '오디오 120트랙 · 핵심 단어 500개 · 짧은 이야기 7편',
      'km.se': '스페셜 에디션', 'km.se.edition': '딥 틸 에디션',
      'km.se.f1': '160쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.se.f2': '오디오 120트랙 · 꼭 쓰는 표현 70개 · 포켓 카드 96장',
      'km.l2b1': '레벨 2 · 1권', 'km.l2b1.edition': '미드나잇 차콜 에디션',
      'km.l2b1.f1': '190쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.l2b1.f2': '오디오 150트랙 · 실전 대화 25개 · 로마자 0%',
      'km.l2b2': '레벨 2 · 2권', 'km.l2b2.edition': '딥 슬레이트 와인 에디션',
      'km.l2b2.f1': '190쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.l2b2.f2': '오디오 150트랙 · 연결어 84개 체인 · 로마자 0%',
      'km.l2b3': '레벨 2 · 3권', 'km.l2b3.edition': '딥 올리브 그린 에디션',
      'km.l2b3.f1': '190쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.l2b3.f2': '오디오 120트랙 · 실전 글 30편 · 로마자 0%',
      'km.l2b4': '레벨 2 · 4권', 'km.l2b4.edition': '딥 미드나잇 인디고 에디션',
      'km.l2b4.f1': '190쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.l2b4.f2': '오디오 150트랙 · 실전 대화 30편 · 로마자 0%',
      'km.l2b5': '레벨 2 · 5권 · 피날레', 'km.l2b5.edition': '딥 브론즈 앰버 에디션',
      'km.l2b5.f1': '190쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.l2b5.f2': '오디오 120트랙 · 작문 드릴 300개 · 로마자 0%',
      'set.part1.kicker': '파트 1 · 시즌 1 · 레벨 1',
      'set.part1.title': '파트 1 · 시즌 1 — 레벨 1 · 6권 세트',
      'set.part1.sub': '읽기(Read Hangul) → 말하기(Speak & Build) → 쓰기(Write Korean Clearly) → 듣기(Understand & Listen) → 문법 & 독해(Master Korean Grammar & Reading) + Travel & Food 스페셜 에디션',
      'set.part2.kicker': '파트 2 · 시즌 2 · 레벨 2',
      'set.part2.title': '파트 2 · 시즌 2 — 레벨 2 · 6권 세트',
      'set.part2.sub': 'Real Korean Conversation & Nuance → Link & Flow Korean → Read Longer Korean Stories → Catch Fast Korean → Write Natural Korean + K-드라마 스페셜 에디션 Beyond the Subtitles',
      'bundle.p1.badge': '6권을 1개 번들로',
      'bundle.p1.title': '파트 1 완전 번들 — 6권 · 레벨 1',
      'bundle.p1.facts': '1,056쪽 · 오디오 760트랙 · 오디오 허브 6곳 · 로마자 0%',
      'bundle.p1.save': '35% 할인',
      'bundle.p1.note': '레벨 1 6권을 함께 사면 $18.50 절약($53.40 개별 가격 대비 34.6% 할인). 목차·권별 구분 페이지·PDF 북마크가 들어간 인쇄용 PDF 1개(1,064쪽).',
      'bundle.p1.btn': '파트 1 번들 구매 · $34.90',
      'bundle.p2.badge': '6권 + 삽화 32컷',
      'bundle.p2.title': '파트 2 완전 번들 — 6권 · 레벨 2',
      'bundle.p2.facts': '1,126쪽 · 오디오 830트랙 · 잉크 삽화 32컷 · 오디오 허브 6곳',
      'bundle.p2.save': '33% 할인',
      'bundle.p2.note': '레벨 2 6권을 함께 사면 $19.50 절약($59.40 개별 가격 대비 32.8% 할인). 목차·권별 구분 페이지·PDF 북마크가 들어간 인쇄용 PDF 1개(1,134쪽).',
      'bundle.p2.btn': '파트 2 번들 구매 · $39.90',
      'bundle.ft.badge': '3권 완전 번들',
      'bundle.ft.title': '한국 전래동화·신화·전설 — 3권 완전 번들',
      'bundle.ft.facts': '672쪽 · 75편 · 오리지널 수묵 삽화 300컷 · 핵심 어휘 450개 · 레벨 1–3(CEFR A1–B2)',
      'bundle.ft.save': '17% 할인',
      'bundle.ft.note': '1·2·3권을 함께 사면 $5.07 절약($29.97 개별 가격 대비 17% 할인). 레벨별 224쪽 인쇄용 6 × 9 in PDF 3개, 한글–영어 맞보기. 1권 무료 오디오 허브(50트랙)는 지금 열려 있고, 2·3권 오디오 허브와 아마존 KDP 종이책은 준비 중입니다.',
      'bundle.ft.btn': '3권 번들 구매 · $24.90',
      'km.l2spec': '레벨 2 · 스페셜 에디션', 'km.l2spec.edition': '딥 스틸 블루 에디션',
      'km.l2spec.f1': '176쪽 · 8.5 × 11 in · 인쇄용 PDF',
      'km.l2spec.f2': '오디오 140트랙 · 잉크 삽화 32컷 · 로마자 0%',
      'hub.l2spec.k': '레벨 2 · 스페셜 에디션 · 오디오 허브',
      'hub.l2spec.m': '140트랙 · 28장면 × 5: 전체 장면, 느린 말, 속뜻, 받아쓰기 & 섀도잉',
      'hub.ft1.k': '한국 전래동화 · 1권 · 오디오 허브',
      'hub.ft1.m': '50트랙 · 이야기 25편 × Track A 자연 속도 & Track B 느린 속도',
      'cat.kml2spec.kicker': '더 코리안 마스터 시리즈 · 레벨 2 · 스페셜 에디션',
      'cat.kml2spec.meta': '176쪽 · 오디오 140트랙 · 잉크 삽화 32컷',
      'cat.kml2spec.price': '검로드 $9.90 · KDP 페이퍼백 $14.99 출간 예정',
      'cat.bundle1.kicker': '더 코리안 마스터 시리즈 · 파트 1 번들 · 레벨 1',
      'cat.bundle1.title': '파트 1 완전 번들 — 6권',
      'cat.bundle1.meta': '1,056쪽 · 오디오 760트랙 · 6권을 PDF 1개로',
      'cat.bundle1.price': '검로드 $34.90 · 레벨 1 6권 35% 할인',
      'cat.bundle2.kicker': '더 코리안 마스터 시리즈 · 파트 2 번들 · 레벨 2',
      'cat.bundle2.title': '파트 2 완전 번들 — 6권',
      'cat.bundle2.meta': '1,126쪽 · 오디오 830트랙 · 잉크 삽화 32컷',
      'cat.bundle2.price': '검로드 $39.90 · 레벨 2 6권 33% 할인',
      'btn.buyBundle1Short': '번들 구매 · $34.90 ↗',
      'btn.buyBundle2Short': '번들 구매 · $39.90 ↗',

      'ft.eyebrow': '새 시리즈 · 검로드 판매 중',
      'ft.title': '한국 전래동화 & 설화',
      'ft.lead': '한글을 읽을 수 있는 학습자를 위한, 한국 전래동화·신화·전설 3권 삽화 리더스 시리즈입니다. 모든 이야기는 오리지널 수묵 삽화와 함께 한글·영어 맞보기로 읽도록 엮었습니다. 1·2·3권이 224쪽 PDF로 검로드에서 지금 판매 중이고, 3권을 한 번에 담은 3권 완전 번들($24.90 · $5.07 할인)도 함께 판매 중입니다. 아마존 KDP 종이책은 출간 예정입니다.',
      'ft.v1.ribbon': '1권',
      'ft.v1.edition': '한국 전래동화 & 설화 · 1권',
      'ft.v1.sub': '삽화 이야기 25편 · PDF 판매 중',
      'ft.v1.f1': '224쪽 · 6 × 9 in · 레벨 1(CEFR A1–A2)',
      'ft.v1.f2': '고전 설화 25편 · 오리지널 수묵 삽화 100컷',
      'ft.v1.f3': '한글–영어 맞보기 · 핵심 어휘 150개 · 무료 온라인 오디오 허브 오픈 (50트랙)',
      'ft.v1.notYet': '아직 판매 전 · 출간 예정',
      'ft.v1.storiesBtn': '25편 목록 보기',
      'ft.v2.edition': '한국 전래동화 & 설화 · 2권',
      'ft.v2.ribbon': '2권',
      'ft.v2.sub': '삽화 이야기 25편 · PDF 판매 중',
      'ft.v2.f1': '224쪽 · 6 × 9 in · 레벨 2(CEFR A2–B1)',
      'ft.v2.f2': '설화 25편 · 오리지널 수묵 삽화 100컷',
      'ft.v2.f3': '한글–영어 맞보기 · 핵심 어휘 150개 · 무료 온라인 오디오 허브 준비 중',
      'ft.v3.edition': '한국 전래동화 & 설화 · 3권',
      'ft.v3.ribbon': '3권',
      'ft.v3.title': '조선의 숨은 이야기',
      'ft.v3.sub': '삽화 이야기 25편 · PDF 판매 중',
      'ft.v3.f1': '224쪽 · 6 × 9 in · 레벨 3(CEFR B1–B2)',
      'ft.v3.f2': '야담 25편 · 오리지널 수묵 삽화 100컷',
      'ft.v3.f3': '한글–영어 맞보기 · 핵심 어휘 150개 · 무료 온라인 오디오 허브 준비 중',
      'ft.v3.meta': '판매 중',
      'ft.tba': '미정',
      'ft.plannedNote': '이 권은 준비 중입니다 — 세부 사항은 추후 공지됩니다.',
      'tag.planned': '기획 중',
      'ft.stories.eyebrow': '1권 미리 보기',
      'ft.stories.title': 'Korean Folktales for Beginners의 25편 이야기',
      'ft.stories.lead': '이야기마다 8쪽 단위로 오리지널 수묵 삽화 4컷, 짧은 문화 노트, 핵심 어휘 6개가 들어갑니다. 읽기 지면은 한글만, 바로 옆 지면에 영어 대역을 두었습니다.',
      'ft.part1': '파트 I · 이야기 01–05',
      'ft.part2': '파트 II · 이야기 06–25',
      'ft.foot': '1·2·3권이 224쪽 PDF(검로드 $9.99)로 지금 판매 중이고, 3권을 묶은 3권 완전 번들은 $24.90($5.07 할인)입니다. 1권 무료 오디오 허브(25편·50트랙)는 지금 열려 있고, 아마존 KDP 종이책($13.99)과 2·3권 오디오 허브는 준비 중입니다.',
      'cat.ft1.kicker': '한국 전래동화 & 설화 · 1권',
      'cat.ft1.meta': '224쪽 · 6 × 9 in · 25편 · 수묵 삽화 100컷',
      'cat.ft1.price': '검로드 PDF $9.99 · 아마존 KDP 페이퍼백 $13.99 출간 예정',
      'cat.ft2.kicker': '한국 전래동화 & 설화 · 2권',
      'cat.ft2.meta': '224쪽 · 6 × 9 in · 25편 · 수묵 삽화 100컷',
      'cat.ft2.price': '검로드 PDF $9.99 · 아마존 KDP 페이퍼백 $13.99 출간 예정',
      'cat.ft3.kicker': '한국 전래동화 & 설화 · 3권',
      'cat.ft3.meta': '224쪽 · 6 × 9 in · 야담 25편 · 수묵 삽화 100컷',
      'cat.ft3.price': '검로드 PDF $9.99 · 아마존 KDP 페이퍼백 $13.99 출간 예정',
      'cat.ftbundle.kicker': '한국 전래동화 & 설화 · 3권 번들',
      'cat.ftbundle.title': '3권 완전 번들',
      'cat.ftbundle.meta': '672쪽 · 75편 · 수묵 삽화 300컷 · PDF 3개',
      'cat.ftbundle.price': '검로드 $24.90 · 3권 합산 17% 할인',
      'btn.seeSeries': '시리즈 페이지 ↓',
      'btn.buyPdf999': 'PDF 구매 · $9.99',
      'btn.buyPdf999Short': 'PDF 구매 · $9.99 ↗',
      'btn.buyBundleFtShort': '번들 구매 · $24.90 ↗',
      'btn.freeSample': '무료 맛보기 (PDF)',

      'offer.gumroad': '검로드 · PDF',
      'offer.kdp': '아마존 KDP · 페이퍼백',
      'tag.live': '판매 중',
      'tag.soon': '출간 예정',
      'tag.dec27': '12월 27일 출간',

      'btn.buyGumroad': '검로드에서 구매',
      'btn.buyPdf': 'PDF 구매 · $8.90',
      'btn.buyPdfShort': 'PDF 구매 · $8.90 ↗',
      'btn.buyPdf990': 'PDF 구매 · $9.90',
      'btn.buyPdf990Short': 'PDF 구매 · $9.90 ↗',
      'btn.audioHub': '무료 오디오 허브',
      'btn.audioHubLive': '무료 오디오 허브 · 오픈',
      'btn.comingSoon': '출간 예정',
      'btn.viewAmazon': '아마존에서 보기',
      'btn.amazonPaperback': '아마존 페이퍼백 · $13.99',
      'btn.gumroadPdf': '검로드 PDF · $6.90',
      'btn.gumroadPdf590': '검로드 PDF · $5.90',
      'btn.gumroadPdf890': '검로드 PDF · $8.90',
      'btn.gumroad': '검로드 ↗',
      'btn.amazon': '아마존 ↗',
      'btn.audioHubShort': '오디오 허브 ↗',
      'btn.audioHubLiveShort': '오디오 허브 · 오픈 ↗',
      'btn.openHub': '오디오 허브 열기',

      'kdp.eyebrow': '지금 만나보세요',
      'kdp.title': '아마존 KDP 출간 도서',
      'kdp.lead': '6권이 아마존 페이퍼백으로 출간되어 있습니다. 검로드의 인쇄용 PDF판과 함께 활용해 보세요.',
      'kdp.cozy.kicker': '컬러링북',
      'kdp.cozy.meta': '강아지·고양이 컬러링 45장 · 페이퍼백 & 인쇄용 PDF',
      'kdp.asia.kicker': '세계 랜드마크 · Vol. 1',
      'kdp.asia.meta': '랜드마크 45곳 · 19개국 · 페이퍼백 & 인쇄용 PDF',
      'kdp.bb.kicker': '퍼즐북',
      'kdp.bb.meta': '112쪽 · 큰글씨 퍼즐 80개 · 페이퍼백 & 인쇄용 PDF',
      'kdp.eu.kicker': '세계 랜드마크 · Vol. 2',
      'kdp.eu.meta': '랜드마크 45곳 · 25개국 · 페이퍼백 & 인쇄용 PDF',
      'kdp.km1.kicker': '더 코리안 마스터 시리즈 · Book 1',
      'kdp.km1.meta': '176쪽 · 오디오 120트랙 · 페이퍼백 & 인쇄용 PDF',
      'kdp.km2.kicker': '더 코리안 마스터 시리즈 · Book 2',
      'kdp.km2.meta': '180쪽 · 오디오 150트랙 · 페이퍼백 & 인쇄용 PDF',

      'catalog.eyebrow': '전체 카탈로그',
      'catalog.title': '스튜디오의 모든 책',
      'catalog.lead': '시리즈별로 골라 보세요 — 한국어 학습서, 레벨 1·2 세트 번들, 새 한국 전래동화 & 설화 시리즈(1·2·3권과 3권 완전 번들 검로드 판매 중), 랜드마크 컬러링북, 큰글씨 퍼즐북, K-컬처 활동북까지 총 33종.',
      'filter.all': '전체',
      'filter.km': '코리안 마스터 시리즈',
      'filter.folktales': '전래동화 · 설화',
      'filter.coloring': '컬러링북',
      'filter.puzzle': '퍼즐북',
      'filter.kculture': 'K-컬처 워크북',

      'cat.km1.kicker': '더 코리안 마스터 시리즈 · Book 1',
      'cat.km1.meta': '176쪽 · 오디오 120트랙 · 플래시카드 96장',
      'cat.km1.price': '검로드 $8.90 · 아마존 페이퍼백 $13.99',
      'cat.km2.kicker': '더 코리안 마스터 시리즈 · Book 2',
      'cat.km2.meta': '180쪽 · 오디오 150트랙 · 핵심 단어 300개',
      'cat.km2.price': '검로드 $8.90 · 아마존 페이퍼백 $13.99',
      'cat.km3.kicker': '더 코리안 마스터 시리즈 · Book 3',
      'cat.km3.meta': '180쪽 · 오디오 100트랙 · 포켓 카드 60장',
      'cat.km3.price': '검로드 $8.90 · KDP 페이퍼백 출간 예정',
      'cat.km4.kicker': '더 코리안 마스터 시리즈 · Book 4',
      'cat.km4.meta': '180쪽 · 오디오 150트랙 · 받아쓰기 시트',
      'cat.km4.price': '검로드 $8.90 · KDP 페이퍼백 출간 예정',
      'cat.km5.kicker': '더 코리안 마스터 시리즈 · Book 5',
      'cat.km5.meta': '180쪽 · 오디오 120트랙 · 핵심 단어 500개 · 짧은 이야기 7편',
      'cat.km5.price': '검로드 $8.90 · KDP 페이퍼백 출간 예정',
      'cat.kme.kicker': '더 코리안 마스터 시리즈 · 스페셜 에디션',
      'cat.kme.meta': '160쪽 · 오디오 120트랙 · 꼭 쓰는 표현 70개',
      'cat.kme.price': '검로드 $8.90 · KDP 페이퍼백 출간 예정',
      'cat.kml2.kicker': '더 코리안 마스터 시리즈 · 레벨 2 · 1권',
      'cat.kml2.meta': '190쪽 · 오디오 150트랙 · 실전 대화 25개',
      'cat.kml2.price': '검로드 $9.90 · KDP 페이퍼백 출간 예정',
      'cat.kml2b2.kicker': '더 코리안 마스터 시리즈 · 레벨 2 · 2권',
      'cat.kml2b2.meta': '190쪽 · 오디오 150트랙 · 연결어 체인 84개',
      'cat.kml2b2.price': '검로드 $9.90 · KDP 페이퍼백 출간 예정',
      'cat.kml2b3.kicker': '더 코리안 마스터 시리즈 · 레벨 2 · 3권',
      'cat.kml2b3.meta': '190쪽 · 오디오 120트랙 · 실전 텍스트 30편',
      'cat.kml2b3.price': '검로드 $9.90 · KDP 페이퍼백 출간 예정',
      'cat.kml2b4.kicker': '더 코리안 마스터 시리즈 · 레벨 2 · 4권',
      'cat.kml2b4.meta': '190쪽 · 오디오 150트랙 · 실전 대화 30편',
      'cat.kml2b4.price': '검로드 $9.90 · KDP 페이퍼백 출간 예정',
      'cat.kml2b5.kicker': '더 코리안 마스터 시리즈 · 레벨 2 · 5권 · 피날레',
      'cat.kml2b5.meta': '190쪽 · 오디오 120트랙 · 드릴 300개',
      'cat.kml2b5.price': '검로드 $9.90 · KDP 페이퍼백 출간 예정',

      'cat.lm1.kicker': '세계 랜드마크 컬러링북 · Vol. 1',
      'cat.lm1.meta': '랜드마크 45곳 · 19개국 · A4 PDF + 아이패드 PNG',
      'cat.lm1.price': '검로드 $6.90 · 아마존 페이퍼백 $9.99',
      'cat.lm2.kicker': '세계 랜드마크 컬러링북 · Vol. 2',
      'cat.lm2.meta': '랜드마크 45곳 · 25개국 · A4 PDF + 아이패드 PNG',
      'cat.lm2.price': '검로드 $6.90 · 아마존 페이퍼백 $9.99',
      'cat.lm3.kicker': '세계 랜드마크 컬러링북 · Vol. 3',
      'cat.lm3.meta': '랜드마크 45곳 · 19개 국가·지역 · A4 PDF + 아이패드 PNG',
      'cat.lm3.price': '검로드 $6.90 · KDP 페이퍼백 출간 예정',
      'cat.lm4.kicker': '세계 랜드마크 컬러링북 · Vol. 4',
      'cat.lm4.meta': '랜드마크 45곳 · 27개국 · A4 PDF + 아이패드 PNG',
      'cat.lm4.price': '검로드 $6.90 · KDP 페이퍼백 출간 예정',
      'cat.lm5.kicker': '세계 랜드마크 컬러링북 · Vol. 5',
      'cat.lm5.meta': '랜드마크 45곳 · 18개 국가·지역 · 인쇄용 PDF + 아이패드 PNG',
      'cat.lm5.price': '출간 예정',
      'cat.bundle.kicker': '세계 랜드마크 컬러링북 · 번들',
      'cat.bundle.meta': 'Vol. 1–3 · 랜드마크 135곳 · 63개국 · PDF 3종 + PNG 3종',
      'cat.bundle.price': '검로드 $14.90 · 3권 합본 28% 할인',
      'cat.cozy.kicker': '코지 컬러링북',
      'cat.cozy.meta': '강아지·고양이 컬러링 45장 · A4 PDF + 아이패드 PNG',
      'cat.cozy.price': '검로드 $6.90 · 아마존 페이퍼백 $9.99',

      'cat.bb.kicker': '더 버라이어티 퍼즐 시리즈',
      'cat.bb.meta': '112쪽 · 큰글씨 퍼즐 80개: 스도쿠 30, 낱말 찾기 30, 미로 20',
      'cat.bb.price': '검로드 $5.90 · 아마존 페이퍼백 $9.99',
      'cat.golf.kicker': '큰글씨 퍼즐북',
      'cat.golf.meta': '132쪽 · 퍼즐 150개: 낱말 찾기 65, 스도쿠 20, 미로 15, 골프 상식 50',
      'cat.golf.price': '검로드 $7.90 · KDP 페이퍼백 12월 27일',

      'cat.kpop.kicker': 'K-컬처 활동 & 한글 따라쓰기 · Vol. 1',
      'cat.kpop.meta': '120쪽 · 6개 챕터 · 따라 쓰는 한국어 단어 108개 · 정답 수록',
      'cat.kpop.price': '검로드 $6.90 · KDP 페이퍼백 출간 예정',
      'cat.kfood.kicker': 'K-컬처 활동 & 한글 따라쓰기 · Vol. 2',
      'cat.kfood.meta': '120쪽 · 6개 챕터 · 따라 쓰는 한국어 단어 108개 · 정답 수록',
      'cat.kfood.price': '검로드 $6.90 · KDP 페이퍼백 출간 예정',
      'cat.kdrama.kicker': 'K-컬처 활동 & 한글 따라쓰기 · Vol. 3',
      'cat.kdrama.meta': '120쪽 · 6개 챕터 · 따라 쓰는 한국어 단어 108개 · 정답 수록',
      'cat.kdrama.price': '검로드 $6.90 · KDP 페이퍼백 출간 예정',
      'cat.kbeauty.kicker': 'K-컬처 활동 & 한글 따라쓰기 · Vol. 4',
      'cat.kbeauty.meta': '120쪽 · 6개 챕터 · 따라 쓰는 한국어 단어 108개 · 정답 수록',
      'cat.kbeauty.price': '검로드 $6.90 · KDP 페이퍼백 출간 예정',
      'cat.kculture.kicker': 'K-컬처 활동 & 한글 따라쓰기 · Vol. 5',
      'cat.kculture.meta': '120쪽 · 6개 챕터 · 따라 쓰는 한국어 단어 108개 · 정답 수록',
      'cat.kculture.price': '검로드 $6.90 · KDP 페이퍼백 출간 예정',
      'cat.kct.kicker': 'K-컬처 활동 & 한글 따라쓰기 · Vol. 6',
      'cat.kct.meta': '120쪽 · 6개 챕터 · 따라 쓰는 한국어 단어 108개 · 정답 수록',
      'cat.kct.price': '검로드 $6.90 · KDP 페이퍼백 출간 예정',

      'audio.eyebrow': '무료로 듣기',
      'audio.title': '무료 오디오 허브',
      'audio.lead': '더 코리안 마스터 시리즈의 모든 책과 한국 전래동화 1권에 전용 무료 오디오 허브가 있습니다 — 허브 13곳에 총 1,640트랙을 휴대폰이나 컴퓨터에서 바로 재생하세요. 구매 없이도 들을 수 있습니다.',
      'hub.b1.k': 'Book 1 · 오디오 허브',
      'hub.b1.m': '120트랙 · 글자, 핵심 단어 & 표현',
      'hub.b2.k': 'Book 2 · 오디오 허브',
      'hub.b2.m': '150트랙 · 단어, 조사, 문형 & 대화',
      'hub.b3.k': 'Book 3 · 오디오 허브',
      'hub.b3.m': '100트랙 · 쓰기를 위한 모범 단어 & 문장',
      'hub.b4.k': 'Book 4 · 오디오 허브',
      'hub.b4.m': '150트랙 · 최소 대립쌍, 받아쓰기 & 섀도잉',
      'hub.b5.k': 'Book 5 · 오디오 허브 · 오픈',
      'hub.b5.m': '120트랙 · 문법 예문, 단어 & 짧은 이야기',
      'hub.se.k': '스페셜 에디션 · 오디오 허브',
      'hub.se.m': '120트랙 · 꼭 쓰는 표현 & 여행 대화',
      'hub.l2b1.k': '레벨 2 · 1권 · 오디오 허브',
      'hub.l2b1.m': '150트랙 · 말투 단계, 축약 & 실전 대화 25편',
      'hub.l2b2.k': '레벨 2 · 2권 · 오디오 허브',
      'hub.l2b2.m': '150트랙 · 문장 연결어와 단계별 문장 확장',
      'hub.l2b3.k': '레벨 2 · 3권 · 오디오 허브',
      'hub.l2b3.m': '120트랙 · 30편 이야기: 본문 독해, 문장 뼈대, 핵심 문장',
      'hub.l2b4.k': '레벨 2 · 4권 · 오디오 허브',
      'hub.l2b4.m': '150트랙 · 받아쓰기, 빠른 말 vs 또박또박, 섀도잉',
      'hub.l2b5.k': '레벨 2 · 5권 · 오디오 허브 · 피날레',
      'hub.l2b5.m': '120트랙 · 전→후 비교, 모범 답안, 쓰기 과제',

      'about.eyebrow': '작가와 스튜디오',
      'about.title': 'S. C. Shin · 코리본 스튜디오',
      'about.p1': 'S. C. Shin은 한국의 독립 스튜디오 코리본 스튜디오(KORIBON STUDIO)의 작가이자 대표입니다. 굵고 쉬운 컬러링북, 세계 랜드마크 컬러링북, K-컬처 활동 워크북, 한국어 학습서를 만듭니다.',
      'about.p2': '한국인 작가로서 S. C. Shin은 더 코리안 마스터 시리즈의 모든 로마자 표기와 발음 힌트를 표준 한국어 발음 엔진으로 검증합니다. 스튜디오의 책은 조용하고 화면 없는 휴식을 위해 만들었습니다 — 깔끔한 선, 넉넉한 여백, 그리고 페이지마다 떠나는 작은 세계 여행: 세계 랜드마크 컬러링북 시리즈의 45개 랜드마크와 코지 포즈의 다정한 강아지·고양이 장면부터 K-Pop, K-Food, K-Drama, K-Beauty, K-Culture, K-Culture Travel 워크북, 그리고 더 코리안 마스터 시리즈 6권과 레벨 2: Real Korean Conversation & Nuance, Link & Flow Korean, Read Longer Korean Stories, Catch Fast Korean, Write Natural Korean, 그리고 레벨 2 스페셜 에디션 Beyond the Subtitles: K-Drama Korean까지.',
      'about.quote': '한국어를 배우고, 세상을 색칠하고, 큰글씨로 퍼즐을 즐기는 조용한 화면 없는 책.',
      'about.connectTitle': '스튜디오와 연결하기',
      'about.connectNote': '책이나 다운로드에 대해 궁금한 점이 있으면 스튜디오로 메일을 보내거나 검로드 영수증 메일에 답장해 주세요. 작가에게 바로 전달됩니다.',

      'footer.tagline': '한국인 작가가 쓴 한국어 학습서, 세계 랜드마크 컬러링북, 큰글씨 퍼즐북, K-컬처 활동북.',
      'footer.name': '코리본 스튜디오',
      'footer.copy': '© 2026 코리본 스튜디오 · S. C. Shin'
    },

    es: {
      'doc.title': 'KORIBON STUDIO — Libros de S. C. Shin · The Korean Master Series, libros para colorear y de acertijos',
      'doc.desc': 'Catálogo oficial de KORIBON STUDIO, de S. C. Shin: The Korean Master Series (con paquetes de Nivel 1 y Nivel 2), la serie Cuentos y leyendas de Corea (3 volúmenes y su paquete completo), libros para colorear de monumentos del mundo, libros de acertijos en letra grande y cuadernos de actividades K-Culture, con 13 centros de audio gratis.',

      'brand.sub': 'Libros de S. C. Shin',

      'nav.series': 'Serie Korean',
      'nav.folktales': 'Cuentos',
      'nav.kdp': 'En Amazon',
      'nav.books': 'Todos los libros',
      'nav.audio': 'Audio gratis',
      'nav.about': 'Acerca de',

      'hero.eyebrow': 'Catálogo oficial de libros',
      'hero.title': 'KORIBON STUDIO',
      'hero.tagline': 'Libros de coreano de un autor nativo coreano, libros para colorear de monumentos del mundo y acertijos en letra grande',
      'hero.cta1': 'Ver la serie Korean',
      'hero.cta2': 'Ver todos los libros',
      'hero.cta3': 'Centros de audio gratis',
      'hero.stat1': 'Volúmenes de The Korean Master Series',
      'hero.stat2': 'Títulos a la venta en Gumroad',
      'hero.stat3': 'Libros a la venta en Amazon KDP',
      'hero.stat4': 'Pistas de audio gratis en 13 centros',
      'hero.stat5': 'Títulos en el catálogo del estudio',

      'km.eyebrow': 'Serie destacada',
      'km.title': 'The Korean Master Series',
      'km.lead': 'La Parte 1 · Temporada 1 (Nivel 1) es el conjunto de fundamentos de seis volúmenes: cinco libros progresivos y una Edición Especial Travel & Food. La Parte 2 · Temporada 2 (Nivel 2) completa la línea intermedia: cinco libros más la Edición Especial Beyond the Subtitles: K-Drama Korean. Cada volumen es un cuaderno imprimible con su propio centro de audio gratuito en línea, y cada parte se vende también como paquete de 6 libros con descuento. El recorrido: Parte 1 Fundamento → Parte 2 Intermedio (ya completa) → Cuentos y leyendas de Corea (Vol. 1, 2 y 3 ya en Gumroad — ver la sección siguiente) → una serie aparte de preparación TOPIK.',

      'path.read': 'Leer', 'path.read.m': '14 días · Libro 1',
      'path.speak': 'Hablar', 'path.speak.m': '21 días · Libro 2',
      'path.write': 'Escribir', 'path.write.m': '21 días · Libro 3',
      'path.listen': 'Escuchar', 'path.listen.m': '21 días · Libro 4',
      'path.grammar': 'Gramática y lectura', 'path.grammar.m': '21 días · Libro 5',
      'path.travel': 'Viaje y comida', 'path.travel.m': 'Edición Especial · 14 días',

      'km.b1': 'Libro 1', 'km.b1.edition': 'Edición azul marino profundo',
      'km.b1.f1': '176 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.b1.f2': '120 pistas de audio · 96 tarjetas · reto con 0 % de romanización',
      'km.b2': 'Libro 2', 'km.b2.edition': 'Edición borgoña profundo',
      'km.b2.f1': '180 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.b2.f2': '150 pistas de audio · 7 patrones gramaticales · 10 diálogos reales',
      'km.b3': 'Libro 3', 'km.b3.edition': 'Edición verde bosque',
      'km.b3.f1': '180 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.b3.f2': '100 pistas de audio · 10 hojas de wongoji · 60 tarjetas de bolsillo',
      'km.b4': 'Libro 4', 'km.b4.edition': 'Edición ciruela real',
      'km.b4.f1': '180 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.b4.f2': '150 pistas de audio · hojas de dictado · 60 tarjetas de bolsillo',
      'km.b5': 'Libro 5', 'km.b5.edition': 'Edición terracota cálido',
      'km.b5.f1': '180 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.b5.f2': '120 pistas de audio · 500 palabras clave · 7 relatos cortos',
      'km.se': 'Edición Especial', 'km.se.edition': 'Edición verde azulado profundo',
      'km.se.f1': '160 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.se.f2': '120 pistas de audio · 70 frases imprescindibles · 96 tarjetas de bolsillo',
      'km.l2b1': 'Nivel 2 · Libro 1', 'km.l2b1.edition': 'Edición carbón medianoche',
      'km.l2b1.f1': '190 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.l2b1.f2': '150 pistas de audio · 25 diálogos reales · 0 % de romanización',
      'km.l2b2': 'Nivel 2 · Libro 2', 'km.l2b2.edition': 'Edición vino pizarra profundo',
      'km.l2b2.f1': '190 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.l2b2.f2': '150 pistas de audio · 84 cadenas de construcción · 0 % de romanización',
      'km.l2b3': 'Nivel 2 · Libro 3', 'km.l2b3.edition': 'Edición verde oliva profundo',
      'km.l2b3.f1': '190 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.l2b3.f2': '120 pistas de audio · 30 textos reales · 0 % de romanización',
      'km.l2b4': 'Nivel 2 · Libro 4', 'km.l2b4.edition': 'Edición índigo medianoche profundo',
      'km.l2b4.f1': '190 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.l2b4.f2': '150 pistas de audio · 30 conversaciones reales · 0 % de romanización',
      'km.l2b5': 'Nivel 2 · Libro 5 · Final', 'km.l2b5.edition': 'Edición bronce ámbar profundo',
      'km.l2b5.f1': '190 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.l2b5.f2': '120 pistas de audio · 300 ejercicios · 0 % de romanización',
      'set.part1.kicker': 'Parte 1 · Temporada 1 · Nivel 1',
      'set.part1.title': 'Parte 1 · Temporada 1 — Nivel 1 · Set de 6 libros',
      'set.part1.sub': 'Read Hangul → Speak & Build → Write Korean Clearly → Understand & Listen → Master Korean Grammar & Reading + la Edición Especial Travel & Food',
      'set.part2.kicker': 'Parte 2 · Temporada 2 · Nivel 2',
      'set.part2.title': 'Parte 2 · Temporada 2 — Nivel 2 · Set de 6 libros',
      'set.part2.sub': 'Real Korean Conversation & Nuance → Link & Flow Korean → Read Longer Korean Stories → Catch Fast Korean → Write Natural Korean + la Edición Especial de K-drama Beyond the Subtitles',
      'bundle.p1.badge': '6 libros en 1 paquete',
      'bundle.p1.title': 'Paquete completo Parte 1 — 6 libros · Nivel 1',
      'bundle.p1.facts': '1,056 páginas · 760 pistas de audio · 6 centros de audio · 0 % de romanización',
      'bundle.p1.save': '35 % de descuento',
      'bundle.p1.note': 'Compra juntos los seis libros de Nivel 1 y ahorra $18.50 (34.6 % menos que el precio individual de $53.40). Un PDF imprimible (1,064 páginas) con página de contenido, portadilla por libro y marcadores PDF.',
      'bundle.p1.btn': 'Comprar el paquete Parte 1 · $34.90',
      'bundle.p2.badge': '6 libros + 32 ilustraciones',
      'bundle.p2.title': 'Paquete completo Parte 2 — 6 libros · Nivel 2',
      'bundle.p2.facts': '1,126 páginas · 830 pistas de audio · 32 ilustraciones a tinta · 6 centros de audio',
      'bundle.p2.save': '33 % de descuento',
      'bundle.p2.note': 'Compra juntos los seis libros de Nivel 2 y ahorra $19.50 (32.8 % menos que el precio individual de $59.40). Un PDF imprimible (1,134 páginas) con página de contenido, portadilla por libro y marcadores PDF.',
      'bundle.p2.btn': 'Comprar el paquete Parte 2 · $39.90',
      'bundle.ft.badge': 'Paquete completo en 3 volúmenes',
      'bundle.ft.title': 'Cuentos y leyendas de Corea — Paquete completo de 3 volúmenes',
      'bundle.ft.facts': '672 páginas · 75 cuentos · 300 ilustraciones originales a tinta · 450 palabras clave · Niveles 1–3 (MCER A1–B2)',
      'bundle.ft.save': '17 % de descuento',
      'bundle.ft.note': 'Compra los tres volúmenes juntos y ahorra $5.07 (17 % menos que el precio individual de $29.97). Tres PDF imprimibles de 6 × 9 pulg. — un volumen de 224 páginas por nivel — con la traducción al inglés en la página enfrentada. El centro de audio gratuito del Vol. 1 (50 pistas) ya está disponible; los centros de audio de los Vol. 2 y 3 y las tapas blandas de Amazon KDP llegan pronto.',
      'bundle.ft.btn': 'Comprar el paquete de 3 volúmenes · $24.90',
      'km.l2spec': 'Nivel 2 · Edición Especial', 'km.l2spec.edition': 'Edición azul acero profundo',
      'km.l2spec.f1': '176 páginas · 8.5 × 11 pulg. · PDF imprimible',
      'km.l2spec.f2': '140 pistas de audio · 32 ilustraciones a tinta · 0 % de romanización',
      'hub.l2spec.k': 'Nivel 2 · Edición Especial · Centro de audio',
      'hub.l2spec.m': '140 pistas · 28 escenas × 5: escena completa, lenta, subtexto, dictado y shadowing',
      'hub.ft1.k': 'Cuentos y leyendas de Corea · Vol. 1 · Centro de audio',
      'hub.ft1.m': '50 pistas · 25 historias × Track A natural y Track B lenta',
      'cat.kml2spec.kicker': 'The Korean Master Series · Nivel 2 · Edición Especial',
      'cat.kml2spec.meta': '176 páginas · 140 pistas de audio · 32 ilustraciones a tinta',
      'cat.kml2spec.price': '$9.90 en Gumroad · tapa blanda KDP de $14.99 próximamente',
      'cat.bundle1.kicker': 'The Korean Master Series · Paquete Parte 1 · Nivel 1',
      'cat.bundle1.title': 'Paquete completo Parte 1 — 6 libros',
      'cat.bundle1.meta': '1,056 páginas · 760 pistas de audio · 6 libros en 1 PDF',
      'cat.bundle1.price': '$34.90 en Gumroad · ahorra un 35 % en seis libros de Nivel 1',
      'cat.bundle2.kicker': 'The Korean Master Series · Paquete Parte 2 · Nivel 2',
      'cat.bundle2.title': 'Paquete completo Parte 2 — 6 libros',
      'cat.bundle2.meta': '1,126 páginas · 830 pistas de audio · 32 ilustraciones a tinta',
      'cat.bundle2.price': '$39.90 en Gumroad · ahorra un 33 % en seis libros de Nivel 2',
      'btn.buyBundle1Short': 'Comprar paquete · $34.90 ↗',
      'btn.buyBundle2Short': 'Comprar paquete · $39.90 ↗',

      'ft.eyebrow': 'Nueva serie · Ya a la venta en Gumroad',
      'ft.title': 'Cuentos y leyendas de Corea',
      'ft.lead': 'Una serie de tres volúmenes ilustrados de cuentos populares, mitos y leyendas de Corea, escrita para estudiantes que ya leen hangul. Cada cuento se presenta en páginas enfrentadas coreano–inglés con ilustraciones originales a tinta. Los Volúmenes 1, 2 y 3 ya están disponibles como PDF de 224 páginas en Gumroad, y el Paquete completo de 3 volúmenes reúne los tres por $24.90 (ahorras $5.07); las tapas blandas de Amazon KDP llegarán pronto.',
      'ft.v1.ribbon': 'Vol. 1',
      'ft.v1.edition': 'Cuentos y leyendas de Corea · Vol. 1',
      'ft.v1.sub': '25 historias ilustradas · PDF ya a la venta',
      'ft.v1.f1': '224 páginas · 6 × 9 pulg. · Nivel 1 (MCER A1–A2)',
      'ft.v1.f2': '25 cuentos clásicos · 100 ilustraciones originales a tinta',
      'ft.v1.f3': 'Páginas enfrentadas coreano–inglés · 150 palabras clave · centro de audio gratuito disponible (50 pistas)',
      'ft.v1.notYet': 'Aún no a la venta — próximamente',
      'ft.v1.storiesBtn': 'Ver las 25 historias',
      'ft.v2.edition': 'Cuentos y leyendas de Corea · Vol. 2',
      'ft.v2.ribbon': 'Vol. 2',
      'ft.v2.sub': '25 historias ilustradas · PDF ya a la venta',
      'ft.v2.f1': '224 páginas · 6 × 9 pulg. · Nivel 2 (MCER A2–B1)',
      'ft.v2.f2': '25 cuentos · 100 ilustraciones originales a tinta',
      'ft.v2.f3': 'Páginas enfrentadas coreano–inglés · 150 palabras clave · centro de audio gratuito próximamente',
      'ft.v3.edition': 'Cuentos y leyendas de Corea · Vol. 3',
      'ft.v3.ribbon': 'Vol. 3',
      'ft.v3.title': 'Historias ocultas de Joseon',
      'ft.v3.sub': '25 historias ilustradas · PDF ya a la venta',
      'ft.v3.f1': '224 páginas · 6 × 9 pulg. · Nivel 3 (MCER B1–B2)',
      'ft.v3.f2': '25 yadam · 100 ilustraciones originales a tinta',
      'ft.v3.f3': 'Páginas enfrentadas coreano–inglés · 150 palabras clave · centro de audio gratuito próximamente',
      'ft.v3.meta': 'A la venta',
      'ft.tba': 'Por definir',
      'ft.plannedNote': 'Este volumen está en preparación — detalles por anunciar.',
      'tag.planned': 'En planificación',
      'ft.stories.eyebrow': 'Dentro del Volumen 1',
      'ft.stories.title': 'Las 25 historias de Korean Folktales for Beginners',
      'ft.stories.lead': 'Cada cuento ocupa una unidad de ocho páginas con cuatro ilustraciones originales a tinta, una breve nota cultural y seis palabras clave. Las páginas de lectura van solo en hangul, con la traducción al inglés en la página enfrentada.',
      'ft.part1': 'Parte I · Historias 01–05',
      'ft.part2': 'Parte II · Historias 06–25',
      'ft.foot': 'Los Volúmenes 1, 2 y 3 ya están a la venta como PDF de 224 páginas ($9.99 en Gumroad), y el Paquete completo de 3 volúmenes reúne los tres por $24.90 (ahorras $5.07). Las tapas blandas de Amazon KDP ($13.99) y los centros de audio de los Vol. 2 y 3 llegan pronto; el centro de audio gratuito del Vol. 1 — 25 historias, 50 pistas — ya está disponible.',
      'cat.ft1.kicker': 'Cuentos y leyendas de Corea · Vol. 1',
      'cat.ft1.meta': '224 páginas · 6 × 9 pulg. · 25 historias · 100 ilustraciones a tinta',
      'cat.ft1.price': 'PDF $9.99 en Gumroad · tapa blanda KDP $13.99 próximamente',
      'cat.ft2.kicker': 'Cuentos y leyendas de Corea · Vol. 2',
      'cat.ft2.meta': '224 páginas · 6 × 9 pulg. · 25 historias · 100 ilustraciones a tinta',
      'cat.ft2.price': 'PDF $9.99 en Gumroad · tapa blanda KDP $13.99 próximamente',
      'cat.ft3.kicker': 'Cuentos y leyendas de Corea · Vol. 3',
      'cat.ft3.meta': '224 páginas · 6 × 9 pulg. · 25 yadam · 100 ilustraciones a tinta',
      'cat.ft3.price': 'PDF $9.99 en Gumroad · tapa blanda KDP $13.99 próximamente',
      'cat.ftbundle.kicker': 'Cuentos y leyendas de Corea · Paquete de 3 volúmenes',
      'cat.ftbundle.title': 'Paquete completo de 3 volúmenes',
      'cat.ftbundle.meta': '672 páginas · 75 cuentos · 300 ilustraciones a tinta · 3 PDF',
      'cat.ftbundle.price': '$24.90 en Gumroad · ahorra 17 % en los tres volúmenes',
      'btn.seeSeries': 'Ver la serie ↓',
      'btn.buyPdf999': 'Comprar PDF · $9.99',
      'btn.buyPdf999Short': 'Comprar PDF · $9.99 ↗',
      'btn.buyBundleFtShort': 'Comprar paquete · $24.90 ↗',
      'btn.freeSample': 'Muestra gratis (PDF)',

      'offer.gumroad': 'Gumroad · PDF',
      'offer.kdp': 'Amazon KDP · Tapa blanda',
      'tag.live': 'Disponible',
      'tag.soon': 'Próximamente',
      'tag.dec27': 'Sale el 27 de dic.',

      'btn.buyGumroad': 'Comprar en Gumroad',
      'btn.buyPdf': 'Comprar PDF · $8.90',
      'btn.buyPdfShort': 'Comprar PDF · $8.90 ↗',
      'btn.buyPdf990': 'Comprar PDF · $9.90',
      'btn.buyPdf990Short': 'Comprar PDF · $9.90 ↗',
      'btn.audioHub': 'Centro de audio gratis',
      'btn.audioHubLive': 'Centro de audio gratis · disponible',
      'btn.comingSoon': 'Próximamente',
      'btn.viewAmazon': 'Ver en Amazon',
      'btn.amazonPaperback': 'Tapa blanda en Amazon · $13.99',
      'btn.gumroadPdf': 'PDF en Gumroad · $6.90',
      'btn.gumroadPdf590': 'PDF en Gumroad · $5.90',
      'btn.gumroadPdf890': 'PDF en Gumroad · $8.90',
      'btn.gumroad': 'Gumroad ↗',
      'btn.amazon': 'Amazon ↗',
      'btn.audioHubShort': 'Centro de audio ↗',
      'btn.audioHubLiveShort': 'Centro de audio · disponible ↗',
      'btn.openHub': 'Abrir centro de audio',

      'kdp.eyebrow': 'Ya disponible',
      'kdp.title': 'En venta en Amazon KDP',
      'kdp.lead': 'Seis libros están en venta en tapa blanda en Amazon — combínalos con la edición PDF imprimible en Gumroad.',
      'kdp.cozy.kicker': 'Libro para colorear',
      'kdp.cozy.meta': '45 páginas para colorear de perros y gatos · tapa blanda y PDF imprimible',
      'kdp.asia.kicker': 'Monumentos del mundo · Vol. 1',
      'kdp.asia.meta': '45 monumentos · 19 países · tapa blanda y PDF imprimible',
      'kdp.bb.kicker': 'Libro de acertijos',
      'kdp.bb.meta': '112 páginas · 80 acertijos en letra grande · tapa blanda y PDF imprimible',
      'kdp.eu.kicker': 'Monumentos del mundo · Vol. 2',
      'kdp.eu.meta': '45 monumentos · 25 países · tapa blanda y PDF imprimible',
      'kdp.km1.kicker': 'The Korean Master Series · Libro 1',
      'kdp.km1.meta': '176 páginas · 120 pistas de audio · tapa blanda y PDF imprimible',
      'kdp.km2.kicker': 'The Korean Master Series · Libro 2',
      'kdp.km2.meta': '180 páginas · 150 pistas de audio · tapa blanda y PDF imprimible',

      'catalog.eyebrow': 'Catálogo completo',
      'catalog.title': 'Todos los libros del estudio',
      'catalog.lead': 'Filtra por serie para explorar los 33 títulos — cuadernos de coreano, paquetes de Nivel 1 y Nivel 2, la serie Cuentos y leyendas de Corea (Vol. 1, 2 y 3 y el paquete de 3 volúmenes ya en Gumroad), libros para colorear de monumentos, acertijos en letra grande y libros de actividades K-Culture.',
      'filter.all': 'Todos',
      'filter.km': 'Serie Korean Master',
      'filter.folktales': 'Cuentos de Corea',
      'filter.coloring': 'Para colorear',
      'filter.puzzle': 'Acertijos',
      'filter.kculture': 'Cuadernos K-Culture',

      'cat.km1.kicker': 'The Korean Master Series · Libro 1',
      'cat.km1.meta': '176 páginas · 120 pistas de audio · 96 tarjetas',
      'cat.km1.price': '$8.90 en Gumroad · tapa blanda en Amazon $13.99',
      'cat.km2.kicker': 'The Korean Master Series · Libro 2',
      'cat.km2.meta': '180 páginas · 150 pistas de audio · 300 palabras clave',
      'cat.km2.price': '$8.90 en Gumroad · tapa blanda en Amazon $13.99',
      'cat.km3.kicker': 'The Korean Master Series · Libro 3',
      'cat.km3.meta': '180 páginas · 100 pistas de audio · 60 tarjetas de bolsillo',
      'cat.km3.price': '$8.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.km4.kicker': 'The Korean Master Series · Libro 4',
      'cat.km4.meta': '180 páginas · 150 pistas de audio · hojas de dictado',
      'cat.km4.price': '$8.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.km5.kicker': 'The Korean Master Series · Libro 5',
      'cat.km5.meta': '180 páginas · 120 pistas de audio · 500 palabras clave · 7 relatos cortos',
      'cat.km5.price': '$8.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kme.kicker': 'The Korean Master Series · Edición Especial',
      'cat.kme.meta': '160 páginas · 120 pistas de audio · 70 frases imprescindibles',
      'cat.kme.price': '$8.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kml2.kicker': 'The Korean Master Series · Nivel 2 · Libro 1',
      'cat.kml2.meta': '190 páginas · 150 pistas de audio · 25 diálogos reales',
      'cat.kml2.price': '$9.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kml2b2.kicker': 'The Korean Master Series · Nivel 2 · Libro 2',
      'cat.kml2b2.meta': '190 páginas · 150 pistas de audio · 84 cadenas de construcción',
      'cat.kml2b2.price': '$9.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kml2b3.kicker': 'The Korean Master Series · Nivel 2 · Libro 3',
      'cat.kml2b3.meta': '190 páginas · 120 pistas de audio · 30 textos reales',
      'cat.kml2b3.price': '$9.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kml2b4.kicker': 'The Korean Master Series · Nivel 2 · Libro 4',
      'cat.kml2b4.meta': '190 páginas · 150 pistas de audio · 30 conversaciones reales',
      'cat.kml2b4.price': '$9.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kml2b5.kicker': 'The Korean Master Series · Nivel 2 · Libro 5 · Final',
      'cat.kml2b5.meta': '190 páginas · 120 pistas de audio · 300 ejercicios',
      'cat.kml2b5.price': '$9.90 en Gumroad · tapa blanda KDP próximamente',

      'cat.lm1.kicker': 'World Landmarks Coloring Book · Vol. 1',
      'cat.lm1.meta': '45 monumentos · 19 países · PDF A4 + PNG para iPad',
      'cat.lm1.price': '$6.90 en Gumroad · $9.99 en tapa blanda en Amazon',
      'cat.lm2.kicker': 'World Landmarks Coloring Book · Vol. 2',
      'cat.lm2.meta': '45 monumentos · 25 países · PDF A4 + PNG para iPad',
      'cat.lm2.price': '$6.90 en Gumroad · $9.99 en tapa blanda en Amazon',
      'cat.lm3.kicker': 'World Landmarks Coloring Book · Vol. 3',
      'cat.lm3.meta': '45 monumentos · 19 países y territorios · PDF A4 + PNG para iPad',
      'cat.lm3.price': '$6.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.lm4.kicker': 'World Landmarks Coloring Book · Vol. 4',
      'cat.lm4.meta': '45 monumentos · 27 países · PDF A4 + PNG para iPad',
      'cat.lm4.price': '$6.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.lm5.kicker': 'World Landmarks Coloring Book · Vol. 5',
      'cat.lm5.meta': '45 monumentos · 18 países y territorios · PDF imprimible + PNG para iPad',
      'cat.lm5.price': 'Próximamente',
      'cat.bundle.kicker': 'World Landmarks Coloring Book · Paquete',
      'cat.bundle.meta': 'Vol. 1–3 · 135 monumentos · 63 países · 3 PDF + 3 juegos PNG',
      'cat.bundle.price': '$14.90 en Gumroad · ahorra un 28 % en tres volúmenes',
      'cat.cozy.kicker': 'Libro para colorear',
      'cat.cozy.meta': '45 páginas para colorear de perros y gatos · PDF A4 + PNG para iPad',
      'cat.cozy.price': '$6.90 en Gumroad · $9.99 en tapa blanda en Amazon',

      'cat.bb.kicker': 'The Variety Puzzle Series',
      'cat.bb.meta': '112 páginas · 80 acertijos en letra grande: 30 sudoku, 30 sopas de letras, 20 laberintos',
      'cat.bb.price': '$5.90 en Gumroad · $9.99 en tapa blanda en Amazon',
      'cat.golf.kicker': 'Libro de acertijos en letra grande',
      'cat.golf.meta': '132 páginas · 150 acertijos: 65 sopas de letras, 20 sudoku, 15 laberintos, 50 de trivia',
      'cat.golf.price': '$7.90 en Gumroad · tapa blanda KDP el 27 de dic.',

      'cat.kpop.kicker': 'Cuaderno K-Culture · Vol. 1',
      'cat.kpop.meta': '120 páginas · 6 capítulos · 108 palabras en coreano para calcar · respuestas',
      'cat.kpop.price': '$6.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kfood.kicker': 'Cuaderno K-Culture · Vol. 2',
      'cat.kfood.meta': '120 páginas · 6 capítulos · 108 palabras en coreano para calcar · respuestas',
      'cat.kfood.price': '$6.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kdrama.kicker': 'Cuaderno K-Culture · Vol. 3',
      'cat.kdrama.meta': '120 páginas · 6 capítulos · 108 palabras en coreano para calcar · respuestas',
      'cat.kdrama.price': '$6.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kbeauty.kicker': 'Cuaderno K-Culture · Vol. 4',
      'cat.kbeauty.meta': '120 páginas · 6 capítulos · 108 palabras en coreano para calcar · respuestas',
      'cat.kbeauty.price': '$6.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kculture.kicker': 'Cuaderno K-Culture · Vol. 5',
      'cat.kculture.meta': '120 páginas · 6 capítulos · 108 palabras en coreano para calcar · respuestas',
      'cat.kculture.price': '$6.90 en Gumroad · tapa blanda KDP próximamente',
      'cat.kct.kicker': 'Cuaderno K-Culture · Vol. 6',
      'cat.kct.meta': '120 páginas · 6 capítulos · 108 palabras en coreano para calcar · respuestas',
      'cat.kct.price': '$6.90 en Gumroad · tapa blanda KDP próximamente',

      'audio.eyebrow': 'Escucha gratis',
      'audio.title': 'Centros de audio gratis',
      'audio.lead': 'Cada libro de The Korean Master Series — y también Korean Folktales for Beginners (Vol. 1) — tiene su propio centro de audio gratuito: 1,640 pistas en total en 13 centros, listas para escuchar en cualquier teléfono u ordenador. Sin compra.',
      'hub.b1.k': 'Libro 1 · Centro de audio',
      'hub.b1.m': '120 pistas · letras, palabras clave y frases',
      'hub.b2.k': 'Libro 2 · Centro de audio',
      'hub.b2.m': '150 pistas · palabras, partículas, patrones y diálogos',
      'hub.b3.k': 'Libro 3 · Centro de audio',
      'hub.b3.m': '100 pistas · palabras y frases modelo para escribir',
      'hub.b4.k': 'Libro 4 · Centro de audio',
      'hub.b4.m': '150 pistas · pares mínimos, dictados y shadowing',
      'hub.b5.k': 'Libro 5 · Centro de audio · disponible',
      'hub.b5.m': '120 pistas · ejemplos de gramática, palabras y relatos',
      'hub.se.k': 'Edición Especial · Centro de audio',
      'hub.se.m': '120 pistas · frases imprescindibles y diálogos de viaje',
      'hub.l2b1.k': 'Nivel 2 · Libro 1 · Centro de audio',
      'hub.l2b1.m': '150 pistas · niveles de habla, contracciones y 25 diálogos reales',
      'hub.l2b2.k': 'Nivel 2 · Libro 2 · Centro de audio',
      'hub.l2b2.m': '150 pistas · conectores de frases y cadenas de construcción',
      'hub.l2b3.k': 'Nivel 2 · Libro 3 · Centro de audio',
      'hub.l2b3.m': '120 pistas · 30 historias: lecturas, esqueletos de frase y frases clave',
      'hub.l2b4.k': 'Nivel 2 · Libro 4 · Centro de audio',
      'hub.l2b4.m': '150 pistas · dictados, pares rápido vs claro y shadowing',
      'hub.l2b5.k': 'Nivel 2 · Libro 5 · Centro de audio · Final',
      'hub.l2b5.m': '120 pistas · pares antes→después, respuestas modelo y consignas',

      'about.eyebrow': 'El autor y el estudio',
      'about.title': 'S. C. Shin · KORIBON STUDIO',
      'about.p1': 'S. C. Shin es autor y fundador de KORIBON STUDIO, un estudio independiente de Corea del Sur que crea libros para colorear audaces y fáciles, libros de monumentos del mundo, cuadernos de actividades K-Culture y cuadernos de idioma coreano.',
      'about.p2': 'Como autor nativo coreano, S. C. Shin verifica cada romanización y cada pista de pronunciación de The Korean Master Series con un motor de pronunciación estándar del coreano. Los libros del estudio están hechos para ser pausas tranquilas y sin pantallas — contornos limpios, espacio generoso y un pequeño viaje por el mundo en cada página: desde los 45 monumentos de World Landmarks Coloring Book y las escenas de perros y gatos de Cozy Paws hasta los cuadernos de K-Pop, K-Food, K-Drama, K-Beauty, K-Culture y K-Culture Travel, y los seis volúmenes de The Korean Master Series más el Nivel 2: Real Korean Conversation & Nuance, Link & Flow Korean, Read Longer Korean Stories, Catch Fast Korean, Write Natural Korean y la Edición Especial de Nivel 2 Beyond the Subtitles: K-Drama Korean.',
      'about.quote': 'Libros tranquilos y sin pantallas para aprender coreano, colorear el mundo y resolver acertijos en letra grande.',
      'about.connectTitle': 'Conecta con el estudio',
      'about.connectNote': '¿Preguntas sobre un libro o una descarga? Escribe al estudio y responde al correo de tu recibo de Gumroad — llega directamente al autor.',

      'footer.tagline': 'Cuadernos de coreano escritos por un autor nativo, libros para colorear de monumentos del mundo, acertijos en letra grande y libros de actividades K-Culture.',
      'footer.name': 'KORIBON STUDIO',
      'footer.copy': '© 2026 KORIBON STUDIO · S. C. Shin'
    }
  };

  var STR = '[data-i18n]';
  var nodes = Array.prototype.slice.call(document.querySelectorAll(STR));
  var metaDesc = document.querySelector('meta[name="description"]');

  // Remember the English source text once.
  nodes.forEach(function (el) {
    el.dataset.i18nEn = el.textContent.trim();
  });
  var metaDescEn = metaDesc ? metaDesc.getAttribute('content') : null;

  function setLanguage(lang) {
    if (lang !== 'ko' && lang !== 'es') { lang = 'en'; }
    var dict = I18N[lang] || null;
    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = (dict && dict[key]) ? dict[key] : el.dataset.i18nEn;
      if (val !== undefined && el.textContent !== val) { el.textContent = val; }
    });
    if (metaDesc) {
      var desc = (dict && dict['doc.desc']) ? dict['doc.desc'] : metaDescEn;
      if (desc) { metaDesc.setAttribute('content', desc); }
    }
    document.documentElement.lang = lang;
    Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem('ctw-lang', lang); } catch (e) {}
  }

  Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (btn) {
    btn.addEventListener('click', function () {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  var saved = null;
  try { saved = localStorage.getItem('ctw-lang'); } catch (e) {}
  if (saved && saved !== 'en') {
    setLanguage(saved);
  }

  /* ------------------------------------------------------- catalog filters */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.filter-tab'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#catalog-grid .cat-card'));

  function applyFilter(filter) {
    cards.forEach(function (card) {
      var show = (filter === 'all') || (card.getAttribute('data-cat') === filter);
      card.classList.toggle('is-hidden', !show);
      if (show) { card.classList.add('is-visible'); }
    });
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-filter') === filter;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      applyFilter(tab.getAttribute('data-filter'));
    });
  });

  /* ---------------------------------------------------------- mobile menu */
  var header = document.querySelector('.site-header');
  var navToggle = document.querySelector('.nav-toggle');
  if (header && navToggle) {
    navToggle.addEventListener('click', function () {
      var open = header.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('#main-nav a'), function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* -------------------------------------------------- header scroll state */
  function onScroll() {
    if (!header) { return; }
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --------------------------------------------------------------- reveal */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealEls = Array.prototype.slice.call(document.querySelectorAll(
      '.section-head, .path-step, .book-card, .kdp-card, .hub-card, .cat-card, .about-copy, .connect-card'
    ));
    revealEls.forEach(function (el) { el.classList.add('js-reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    revealEls.forEach(function (el) { io.observe(el); });
  }
})();
