/* =====================================================================
   캠핑 게임 데이터 파일 (장비·차량·캠핑장)
   ---------------------------------------------------------------------
   ▶ 새 장비 추가 방법 (자세한 설명은 README_장비추가.md)
     1) 그림 2장을 assets 폴더에 넣기:  [ID]_top.webp(위에서 본 모습), [ID]_shop.webp(상점용)
        - 그림이 없어도 됩니다. 없으면 color 색의 사각형으로 자동 표시됩니다.
     2) 아래 GEAR 배열의 같은 카테고리 근처에 한 줄(객체 하나)을 복사해 붙여넣고 값만 바꾸기
     3) 저장 후 새로고침하면 상점에 바로 나타납니다.
   ▶ 모든 크기 단위는 cm, 무게 kg, 가격 원(게임머니)
   ▶ est:['price','inner'] = 공식 값이 없어 추정한 항목 목록 (화면에 '추정' 표시)
   ▶ brand/name = 게임 안에서 쓰는 가상 이름,  ref = 참고한 실제 모델(정보 화면에만 표시)
   ===================================================================== */

// 가상 브랜드 (실제 브랜드와 무관한 게임용 이름)
const BRANDS = {
  aurora:  { name: '오로라필드',   color: '#5C4938' },
  mono:    { name: '모노캠프',     color: '#4E5840' },
  hanbit:  { name: '한빛아웃도어', color: '#3B3D3F' },
  wing:    { name: '윙라이트',     color: '#9E8364' },
  north:   { name: '북풍텐트',     color: '#E6DEC8' },
  mile:    { name: '캠프마일',     color: '#CBB994' },
  airfo:   { name: '에어포레',     color: '#DFD3BE' },
  flat:    { name: '플랫파이어',   color: '#C4C8CC' },
  round:   { name: '원통화로',     color: '#C4C8CC' },
  classic: { name: '클래식캠프',   color: '#C8CCD0' },
  square:  { name: '스퀘어파이어', color: '#C4C8CC' },
  jangin:  { name: '캠프장인',     color: '#C4C8CC' },
  mini:    { name: '미니버너웍스', color: '#C4C8CC' },
  gasking: { name: '가스킹',       color: '#1C1C1C' },
  musoe:   { name: '무쇠공방',     color: '#3A3C3E' },
  icerock: { name: '아이스록',     color: '#C2B092' },
  firefly: { name: '반딧불랩',     color: '#EAE4D7' },
  airsleep:{ name: '에어슬립',     color: '#E5A93B' },
  roofrap: { name: '루프랩',       color: '#1A1A1A' },
  basic:   { name: '캠핑마트',     color: '#8A8D8F' },
  safety:  { name: '세이프캠프',   color: '#C8302B' },
};

// 카테고리: 상점 탭 순서와 표시 이름, 배치 규칙
// layer: ground(바닥에 까는 것, 다른 장비와 겹쳐도 됨) / item(일반) / small(테이블 위 등 겹쳐도 됨) / tent / tarp(머리 위)
const CATEGORIES = {
  tent:    { name: '텐트',       layer: 'tent'   },
  tarp:    { name: '타프',       layer: 'tarp'   },
  table:   { name: '테이블',     layer: 'item'   },
  chair:   { name: '체어',       layer: 'item'   },
  fire:    { name: '화로대',     layer: 'item'   },
  burner:  { name: '버너·그리들', layer: 'small'  },
  cooler:  { name: '쿨러',       layer: 'item'   },
  lantern: { name: '랜턴',       layer: 'small'  },
  mat:     { name: '매트',       layer: 'ground' },
  sleep:   { name: '침낭·베개',  layer: 'ground' },
  heat:    { name: '난방',       layer: 'item'   },
  safety:  { name: '안전',       layer: 'small'  },
  tool:    { name: '피칭 도구',  layer: 'none'   },
  water:   { name: '물·연료',    layer: 'small'  },
  food:    { name: '먹거리·장작', layer: 'none'   },
};

/* 장비 목록
   id      : 고유 ID (그림 파일 이름과 같게)
   cat     : 카테고리 (위 CATEGORIES 키)
   brand   : BRANDS 키,  name: 게임 속 모델명
   price   : 가격(원)
   w,d,h   : 펼친 크기 cm (위에서 본 가로 w, 세로 d, 높이 h)
   inner   : 텐트 이너 {w,d,h} (선택)
   cap     : 수용/취침 인원 (텐트·매트·침낭)
   kg      : 무게
   pack    : 수납 크기 [가로,세로,높이] cm (없으면 무게로 추정)
   tags    : 특수 기능 ['grill'(굽기 가능), 'co'(일산화탄소 경보), 'ext'(소화기), 'fireproof'(방염), 'deckpeg', 'groundpeg', 'hammer', 'light', 'heater']
   color   : 그림이 없을 때 쓰는 색
   ref     : 참고 실제 모델(정보 표시용) {model, url}
   est     : 추정값이 있는 항목 목록 (예: ['price','inner'])
*/
const GEAR = [
  // ───────── 텐트 ─────────
  { id:'TENT-01', cat:'tent', brand:'aurora', name:'솔리드 돔 M', price:568000, w:505,d:280,h:150, inner:{w:265,d:265,h:150}, cap:5, kg:8.0, pack:[74,22,25], color:'#5C4938',
    ref:{model:'스노우피크 어메니티돔 M (SDE-001RH)', url:'https://www.snowpeak.co.kr'} },
  { id:'TENT-02', cat:'tent', brand:'mono', name:'스퀘어 쉘터 플러스', price:540000, w:300,d:300,h:190, inner:{w:280,d:280,h:180}, cap:2, kg:2.9, pack:[55,20,20], color:'#4E5840',
    ref:{model:'미니멀웍스 잭쉘터 플러스', url:'https://www.minimalworks.co.kr'}, est:['inner','cap'] },
  { id:'TENT-03', cat:'tent', brand:'hanbit', name:'롱터널 4', price:1180000, w:630,d:315,h:205, inner:{w:240,d:280,h:185}, cap:4, kg:16.0, color:'#4A423D',
    ref:{model:'코베아 고스트 플러스', url:'https://kovea.co.kr'}, est:['pack'] },
  { id:'TENT-04', cat:'tent', brand:'wing', name:'필드 쉘터 435', price:3700000, w:435,d:300,h:220, inner:{w:400,d:260,h:210}, cap:4, kg:14.6, pack:[80,33,33], color:'#9E8364',
    ref:{model:'헬리녹스 택티컬 필드 터널 4.35 (쉘터 단품)', url:'https://www.helinox.co.kr'}, est:['inner','cap'] },
  { id:'TENT-05', cat:'tent', brand:'aurora', name:'그랜드 리빙쉘', price:2350000, w:625,d:405,h:205, inner:{w:300,d:220,h:190}, cap:6, kg:22.0, pack:[75,33,36], color:'#EAE4D7',
    ref:{model:'스노우피크 랜드락 (TP-671R)', url:'https://www.snowpeak.co.kr'}, est:['inner'] },
  { id:'TENT-06', cat:'tent', brand:'hanbit', name:'패밀리 리빙 W', price:730000, w:620,d:330,h:210, inner:{w:240,d:310,h:180}, cap:4, kg:21.0, color:'#B59B78',
    ref:{model:'코베아 네스트 W', url:'https://kovea.co.kr'}, est:['pack'] },
  { id:'TENT-07', cat:'tent', brand:'north', name:'코튼 티피 12', price:1500000, w:400,d:400,h:275, inner:{w:360,d:360,h:250}, cap:6, kg:13.4, pack:[99,32,32], color:'#E6DEC8', shape:'round',
    ref:{model:'노르디스크 알페임 12.6', url:'https://nordisk.eu'}, est:['price','inner'] },
  { id:'TENT-08', cat:'tent', brand:'mile', name:'원폴 티피 DX', price:700000, w:420,d:442,h:280, inner:{w:300,d:300,h:250}, cap:4, kg:12.3, pack:[63,27,27], color:'#CBB994', shape:'round',
    ref:{model:'텐트마크디자인 서커스 TC DX+', url:'https://www.tent-mark.com'}, est:['price','inner'] },
  { id:'TENT-09', cat:'tent', brand:'airfo', name:'코튼 에어 13', price:1679000, w:360,d:380,h:220, inner:{w:340,d:360,h:210}, cap:4, kg:40.0, color:'#DFD3BE',
    ref:{model:'쿠디 에어텐트 13.6', url:'https://coody.co.kr'}, est:['inner','cap','pack'] },
  { id:'TENT-10', cat:'tent', brand:'hanbit', name:'에어 터널 600', price:1690000, w:600,d:400,h:210, inner:{w:250,d:380,h:190}, cap:5, kg:33.0, color:'#3B3D3F',
    ref:{model:'코베아 고스트 팬텀 에어', url:'https://kovea.co.kr'}, est:['pack'] },

  // ───────── 타프 (머리 위에 펼침, 다른 장비와 겹쳐도 됨) ─────────
  { id:'TARP-01', cat:'tarp', brand:'aurora', name:'실드 렉타 L', price:568000, w:550,d:440,h:240, kg:5.0, pack:[80,17,22], color:'#5C4938',
    ref:{model:'스노우피크 HD타프 실드 렉타 L (TP-842H)'} },
  { id:'TARP-05', cat:'tarp', brand:'aurora', name:'실드 헥사 L', price:495000, w:570,d:500,h:240, kg:3.6, color:'#5C4938',
    ref:{model:'스노우피크 HD타프 실드 헥사 L (TP-862H)'}, est:['pack'] },
  { id:'TARP-06', cat:'tarp', brand:'aurora', name:'헥사 에보 프로', price:578000, w:640,d:565,h:260, kg:4.5, pack:[80,20,20], color:'#EAE4D7',
    ref:{model:'스노우피크 HD타프 실드 헥사 에보 Pro. (TP-250R)'} },

  // ───────── 테이블 ─────────
  { id:'TABL-02', cat:'table', brand:'aurora', name:'아이언 프레임 롱', price:209000, w:109.6,d:49.6,h:40, kg:4.9, pack:[110,50,3], color:'#C8CCD0', tags:['grillbase'],
    ref:{model:'스노우피크 IGT 프레임 롱 (CK-150) + 다리 40cm'}, est:['h'] },
  { id:'TABL-03', cat:'table', brand:'mono', name:'우드 롤 테이블', price:90000, w:57,d:49,h:37, kg:2.04, color:'#8B5A2B',
    ref:{model:'미니멀웍스 모카 롤 테이블 프리미엄'}, est:['price'] },
  { id:'TABL-05', cat:'table', brand:'hanbit', name:'윙 메쉬 테이블', price:95000, w:90,d:46.3,h:55.5, kg:5.0, color:'#1C1C1C',
    ref:{model:'코베아 원액션 윙 테이블'} },
  { id:'TABL-06', cat:'table', brand:'hanbit', name:'컴팩트 블랙 테이블', price:50000, w:52,d:37,h:34, kg:2.1, color:'#1C1C1C',
    ref:{model:'코베아 컴팩트 블랙 테이블'}, est:['price'] },
  { id:'TABL-07', cat:'table', brand:'hanbit', name:'스틸 쉘프', price:61000, w:41.2,d:26.5,h:33, kg:2.6, color:'#C8CCD0',
    ref:{model:'코베아 컴팩트 IGT 쉘프'} },
  { id:'TABL-08', cat:'table', brand:'hanbit', name:'원 플레이트', price:30000, w:36,d:25,h:14, kg:1.22, color:'#1C1C1C',
    ref:{model:'코베아 캠프1 원 플레이트 테이블'}, est:['price'] },

  // ───────── 체어 ─────────
  { id:'CHAI-01', cat:'chair', brand:'wing', name:'라이트 체어', price:139000, w:52,d:57,h:71, kg:1.02, pack:[39,12,13.5], color:'#9E8364',
    ref:{model:'헬리녹스 체어원 (re)'} },
  { id:'CHAI-02', cat:'chair', brand:'wing', name:'하이백 체어', price:195000, w:63,d:74,h:97, kg:1.54, pack:[15,47,11], color:'#181818',
    ref:{model:'헬리녹스 선셋체어 (re)'} },
  { id:'CHAI-05', cat:'chair', brand:'aurora', name:'우드암 로우체어', price:190000, w:58,d:65,h:86, kg:3.6, pack:[16,18,101], color:'#5C4938',
    ref:{model:'스노우피크 로우체어 30 (LV-091)'} },
  { id:'CHAI-07', cat:'chair', brand:'hanbit', name:'모스 경량체어', price:80000, w:56,d:48,h:69, kg:1.0, color:'#4B5641',
    ref:{model:'코베아 경량 로우체어 (Moss)'}, est:['price'] },
  { id:'CHAI-08', cat:'chair', brand:'hanbit', name:'좌식 리클라이너', price:45000, w:42,d:45,h:42, kg:1.7, color:'#D6C7B2',
    ref:{model:'코베아 리클라이닝 로우체어 (Beige)'} },

  // ───────── 화로대 ─────────
  { id:'FIRE-01', cat:'fire', brand:'aurora', name:'역피라미드 화로대 L', price:288000, w:45,d:45,h:30, kg:5.0, color:'#C4C8CC', tags:['grill'],
    ref:{model:'스노우피크 팩&캐리 화로대 L (ST-032RS)'}, est:['kg'] },
  { id:'FIRE-02', cat:'fire', brand:'jangin', name:'라이트 화로대 2', price:100000, w:36,d:40,h:32, kg:0.87, pack:[21,40,2.5], color:'#C4C8CC', tags:['grill'],
    ref:{model:'도쿄크래프트 맥라이트 2'}, est:['price'] },
  { id:'FIRE-03', cat:'fire', brand:'flat', name:'플랫 화로대 398', price:150000, w:38.5,d:26,h:24.5, kg:0.45, pack:[33.5,23.5,1], color:'#C4C8CC', tags:['grill'],
    ref:{model:'피코그릴 398'}, est:['price'] },
  { id:'FIRE-04', cat:'fire', brand:'round', name:'2차연소 원통화로', price:500000, w:49.5,d:49.5,h:35.5, kg:9.1, color:'#C4C8CC', shape:'round',
    ref:{model:'솔로스토브 본파이어 2.0', url:'https://www.solostove.com'}, est:['price'] },
  { id:'FIRE-06', cat:'fire', brand:'classic', name:'원반 화로대', price:60000, w:45,d:45,h:23, kg:1.6, pack:[46,46,8.5], color:'#C4C8CC', shape:'round',
    ref:{model:'콜맨 파이어 디스크'}, est:['price'] },
  { id:'FIRE-07', cat:'fire', brand:'square', name:'사각 그릴 화로대', price:90000, w:43,d:43,h:33, kg:2.7, pack:[37.5,37.5,7], color:'#C4C8CC', tags:['grill'],
    ref:{model:'유니프레임 파이어그릴'}, est:['price'] },

  // ───────── 버너·그리들 ─────────
  { id:'BURN-03', cat:'burner', brand:'hanbit', name:'구이판 미니버너', price:99000, w:29,d:21.4,h:9.1, kg:1.9, color:'#4B6B50', tags:['grill','gas'],
    ref:{model:'코베아 구이바다 미니'} },
  { id:'BURN-04', cat:'burner', brand:'aurora', name:'빌트인 플랫버너', price:200000, w:27,d:41,h:11, kg:1.9, color:'#C4C8CC', tags:['grill','gas'],
    ref:{model:'스노우피크 플랫버너 (GS-450R)'}, est:['price'] },
  { id:'BURN-05', cat:'burner', brand:'mini', name:'싱글 스파이더 버너', price:70000, w:16.6,d:14.2,h:11, kg:0.33, pack:[14,7,11], color:'#C4C8CC', tags:['gas'],
    ref:{model:'소토 레귤레이터 스토브 ST-310'}, est:['price'] },
  { id:'BURN-06', cat:'burner', brand:'gasking', name:'바람막이 부탄버너', price:150000, w:34.1,d:28.3,h:12.9, kg:2.4, pack:[37.6,34.1,13.6], color:'#1C1C1C', tags:['gas'],
    ref:{model:'이와타니 터프마루 (CB-ODX-1)'}, est:['price'] },
  { id:'BURN-07', cat:'burner', brand:'musoe', name:'무쇠 그리들 35', price:50000, w:35,d:35,h:4, kg:2.0, color:'#3A3C3E', shape:'round', tags:['grill'],
    ref:{model:'800도씨 원형 캠핑 그리들 35cm'}, est:['price','h','kg'] },
  { id:'BURN-08', cat:'burner', brand:'hanbit', name:'티타늄 프라이팬', price:40000, w:18,d:18,h:4.5, kg:0.123, color:'#8C9094', shape:'round',
    ref:{model:'코베아 티타늄 프라이팬 L'}, est:['price'] },

  // ───────── 쿨러 ─────────
  { id:'COOL-01', cat:'cooler', brand:'icerock', name:'하드쿨러 35', price:400000, w:54.3,d:41,h:40, kg:9.1, color:'#C2B092',
    ref:{model:'예티 툰드라 35'}, est:['price'] },
  { id:'COOL-02', cat:'cooler', brand:'icerock', name:'핸들 쿨러 24', price:350000, w:42,d:30.5,h:44.5, kg:6.0, color:'#3B3D3F',
    ref:{model:'예티 로디 24'}, est:['price'] },
  { id:'COOL-05', cat:'cooler', brand:'hanbit', name:'소프트쿨러 30', price:65000, w:41,d:23,h:32, kg:1.1, color:'#D4C5A9',
    ref:{model:'코베아 소프트 쿨러 30'} },

  // ───────── 랜턴 (밤에 주변을 밝힘) ─────────
  { id:'LANT-01', cat:'lantern', brand:'firefly', name:'마이크로 랜턴', price:40000, w:3.8,d:3.8,h:9.4, kg:0.07, color:'#1A1A1A', tags:['light'], light:220,
    ref:{model:'골제로 라이트하우스 마이크로 플래시'}, est:['price','kg'] },
  { id:'LANT-02', cat:'lantern', brand:'firefly', name:'멀티 LED 랜턴', price:50000, w:3.4,d:3.4,h:10.2, kg:0.095, color:'#EAE4D7', tags:['light'], light:260,
    ref:{model:'루메나 M3 멀티플 LED 랜턴'}, est:['price'] },
  { id:'LANT-06', cat:'lantern', brand:'hanbit', name:'모션 미니랜턴', price:21000, w:7.2,d:4,h:4, kg:0.08, color:'#BFA988', tags:['light'], light:200,
    ref:{model:'코베아 3-Way 모션 랜턴 300LM'} },
  { id:'LANT-07', cat:'lantern', brand:'hanbit', name:'센서 헤드랜턴', price:19000, w:5.5,d:5.2,h:2.8, kg:0.08, color:'#BFA988', tags:['light','personal'], light:120,
    ref:{model:'코베아 센서 헤드랜턴 650LM+'} },

  // ───────── 매트 ─────────
  { id:'CMAT-04', cat:'mat', brand:'airsleep', name:'초경량 에어매트 L', price:280000, w:64,d:196,h:7, cap:1, kg:0.48, color:'#E5A93B',
    ref:{model:'써머레스트 네오에어 엑스라이트 NXT L'}, est:['price'] },
  { id:'CMAT-05', cat:'mat', brand:'airsleep', name:'사계절 에어매트', price:300000, w:51,d:183,h:6.3, cap:1, kg:0.54, pack:[20.3,12,12], color:'#6E7275',
    ref:{model:'써머레스트 네오에어 올시즌 Regular'}, est:['price'] },
  { id:'CMAT-07', cat:'mat', brand:'basic', name:'2인 고압 에어매트', price:250000, w:140,d:200,h:10, cap:2, kg:6.0, color:'#8A8D8F',
    ref:{model:'에어박스 캠핑 에어매트 200x140'}, est:['price','h','kg'] },

  // ───────── 침낭·베개 ─────────
  { id:'SLEEP-01', cat:'sleep', brand:'basic', name:'머미형 침낭', price:150000, w:80,d:210,h:5, cap:1, kg:1.5, color:'#2F3E5C', est:['price','kg'] },
  { id:'SLEEP-02', cat:'sleep', brand:'basic', name:'2인 사각 침낭', price:120000, w:150,d:210,h:5, cap:2, kg:3.0, color:'#4E5840', est:['price','kg'] },
  { id:'SLEEP-03', cat:'sleep', brand:'basic', name:'캠핑 베개', price:20000, w:40,d:30,h:10, kg:0.3, color:'#8A8D8F', est:['price'] },

  // ───────── 난방 ─────────
  { id:'HEAT-01', cat:'heat', brand:'basic', name:'원통형 등유난로', price:300000, w:47,d:47,h:57, kg:10, pack:[47,47,44], color:'#9E3B2E', shape:'round', tags:['heater'],
    ref:{model:'파세코 CAMP-25 (사용 높이 57cm·수납 44cm)'}, est:['price','w','d','kg'] },
  { id:'HEAT-02', cat:'heat', brand:'basic', name:'캠핑 전기장판', price:60000, w:100,d:180,h:1, kg:1.5, color:'#D6C7B2', tags:['eheater'], layerOverride:'ground', est:['price'] },

  // ───────── 안전 ─────────
  { id:'SAFE-01', cat:'safety', brand:'safety', name:'일산화탄소 경보기', price:30000, w:10,d:10,h:4, kg:0.2, color:'#F2F2F0', shape:'round', tags:['co'], est:['price'] },
  { id:'SAFE-02', cat:'safety', brand:'safety', name:'소형 분말 소화기', price:25000, w:12,d:12,h:40, kg:1.5, color:'#C8302B', shape:'round', tags:['ext'], est:['price'] },
  { id:'SAFE-03', cat:'safety', brand:'safety', name:'화로대 방염매트', price:30000, w:100,d:100,h:0.5, kg:1.0, color:'#C4C8CC', tags:['fireproof'], layerOverride:'ground', est:['price'] },

  // ───────── 피칭 도구 (배치하지 않고 가지고만 있으면 됨) ─────────
  { id:'PEG-01', cat:'tool', brand:'basic', name:'단조팩 세트(10개)', price:40000, w:30,d:3,h:3, kg:1.8, pack:[32,10,6], color:'#9A9EA2', tags:['groundpeg'], est:['price'] },
  { id:'PEG-02', cat:'tool', brand:'basic', name:'데크팩 세트(10개)', price:25000, w:15,d:3,h:3, kg:0.6, pack:[17,8,5], color:'#C4C8CC', tags:['deckpeg'], est:['price'] },
  { id:'TOOL-04', cat:'tool', brand:'basic', name:'캠핑 망치', price:30000, w:30,d:10,h:3, kg:0.8, pack:[30,10,4], color:'#7A5A3A', tags:['hammer'], est:['price'] },
  { id:'ROPE-01', cat:'tool', brand:'basic', name:'스트링 한 묶음', price:12000, w:10,d:10,h:5, kg:0.3, pack:[10,10,5], color:'#C0392B', est:['price'] },
  { id:'TOOL-02', cat:'tool', brand:'basic', name:'캠핑 집게', price:10000, w:30,d:6,h:3, kg:0.2, pack:[30,6,3], color:'#9A9EA2', tags:['tongs'], est:['price'] },
  { id:'TOOL-03', cat:'tool', brand:'basic', name:'가스 토치', price:20000, w:20,d:7,h:15, kg:0.3, pack:[20,7,15], color:'#444', tags:['torch'], est:['price'] },

  // ───────── 물·연료 ─────────
  { id:'WATER-01', cat:'water', brand:'basic', name:'꼭지 물통 10L', price:30000, w:30,d:20,h:35, kg:1.0, color:'#3C6FB4', est:['price'] },

  // ───────── 먹거리·장작 (소모품: 쓰면 줄어듦) ─────────
  { id:'WOOD-02', cat:'food', brand:'basic', name:'참나무 장작 1묶음', price:10000, w:40,d:30,h:30, kg:10, pack:[40,30,30], color:'#8B5A2B', consumable:true, uses:8, est:['price'] },
  { id:'MEAT-01', cat:'food', brand:'basic', name:'삼겹살 500g', price:15000, w:20,d:6,h:2, kg:0.5, pack:[20,15,5], color:'#E8A0A0', consumable:true, uses:4, cook:{rate:1.0, reward:6000} },
  { id:'SAUS-01', cat:'food', brand:'basic', name:'소시지 6개', price:6000, w:15,d:3,h:3, kg:0.3, pack:[20,10,4], color:'#D98080', consumable:true, uses:6, cook:{rate:1.3, reward:2500} },
  { id:'MARS-01', cat:'food', brand:'basic', name:'마시멜로 한 봉', price:3000, w:4,d:4,h:4, kg:0.2, pack:[20,15,8], color:'#FFFFFF', consumable:true, uses:10, cook:{rate:2.2, reward:1200, stick:true} },
  { id:'POTA-01', cat:'food', brand:'basic', name:'호일 군고구마 4개', price:4000, w:18,d:8,h:8, kg:0.8, pack:[20,15,10], color:'#9B4F6B', consumable:true, uses:4, cook:{rate:0.45, reward:3500} },
  { id:'GAS-01', cat:'food', brand:'basic', name:'부탄가스 4개', price:6000, w:7,d:7,h:20, kg:1.0, pack:[28,7,20], color:'#C8302B', consumable:true, uses:4, est:['price'] },
];

// 요리 단계 그림 (생 → 익음 → 탐). 새 음식을 추가하면 여기에도 단계 그림 ID를 적어 주세요.
const COOK_STAGES = {
  'MEAT-01': ['MEAT-01','MEAT-02','MEAT-03'],
  'SAUS-01': ['SAUS-01','SAUS-02','SAUS-02'],
  'MARS-01': ['MARS-01','MARS-02','MARS-03'],
  'POTA-01': ['POTA-01','POTA-02','POTA-02'],
};

/* 차량·캠핑카·트레일러
   kind  : car / rv(캠핑카, 사이트에 두고 숙박) / trailer(견인) / roofbox(지붕 위 짐칸)
   L,W,H : 외부 크기 cm,  seats: 승차, sleeps: 차 안 취침 가능 인원
   cargo : 기본 짐칸 리터,  foldL: 빈 좌석 1개를 접을 때 늘어나는 리터(게임 규칙)
   tow   : 견인 가능 여부, towKg: 견인 가능 중량(게임 규칙),  gvw: 트레일러 총중량 kg
*/
const VEHICLES = [
  { id:'CAR-01', kind:'car', name:'박스 경차', price:14800000, L:359.5, W:159.5, H:170, seats:4, sleeps:2, cargo:319, foldL:180, tow:false, color:'#D9CDB4',
    ref:{model:'기아 레이', url:'https://www.kia.com/kr/vehicles/ray/specification.html'}, est:['foldL'] },
  { id:'CAR-02', kind:'car', name:'시티 SUV', price:25120000, L:443, W:183, H:160, seats:5, sleeps:1, cargo:536, foldL:220, tow:true, towKg:750, color:'#F2F2F0',
    ref:{model:'기아 디 올 뉴 셀토스', url:'https://www.kia.com/kr/vehicles/seltos/specification'}, est:['foldL','towKg'] },
  { id:'CAR-03', kind:'car', name:'패밀리 SUV', price:37000000, L:483, W:190, H:172, seats:7, sleeps:2, cargo:725, foldL:260, tow:true, towKg:1500, color:'#4A4D50',
    ref:{model:'현대 디 올 뉴 싼타페', url:'https://www.hyundai.com/kr/ko/vehicles/santafe'}, est:['foldL','towKg'] },
  { id:'CAR-04', kind:'car', name:'대형 SUV', price:43830000, L:506, W:198, H:180.5, seats:7, sleeps:2, cargo:700, foldL:280, tow:true, towKg:2000, color:'#1C1C1C',
    ref:{model:'현대 디 올 뉴 팰리세이드', url:'https://www.hyundai.com/kr/ko/vehicles/palisade'}, est:['cargo','foldL','towKg'] },
  { id:'CAR-05', kind:'car', name:'패밀리 미니밴', price:36360000, L:515.5, W:199.5, H:174, seats:9, sleeps:2, cargo:506, foldL:300, tow:true, towKg:1500, color:'#C4C8CC',
    ref:{model:'기아 카니발 (4세대)', url:'https://www.kia.com/kr/vehicles/carnival/specification.html'}, est:['foldL','towKg'] },
  { id:'CAR-06', kind:'car', name:'레저 픽업트럭', price:30000000, L:540.5, W:195, H:186.5, seats:5, sleeps:0, cargo:1262, foldL:80, tow:true, towKg:3000, color:'#CBB994',
    ref:{model:'KGM 렉스턴 스포츠 칸 (적재 700kg)'}, est:['price','foldL','towKg'] },
  { id:'CAR-07', kind:'car', name:'1톤 트럭', price:21410000, L:510, W:174, H:197, seats:3, sleeps:0, cargo:4600, foldL:0, tow:true, towKg:1500, color:'#3C6FB4',
    ref:{model:'현대 포터2 일반캡 초장축 (적재함 286×163cm)'}, est:['cargo','towKg'] },
  { id:'RV-01', kind:'rv', name:'밴 캠핑카', price:72030000, L:525.5, W:199.5, H:209.5, seats:4, sleeps:3, innerH:180, cargo:900, foldL:0, tow:true, towKg:1500, color:'#F2F2F0',
    ref:{model:'현대 스타리아 라운지 캠퍼 4인승'}, est:['sleeps','innerH','cargo','towKg'] },
  { id:'RV-02', kind:'rv', name:'트럭 캠핑카', price:72810000, L:550, W:200, H:300, seats:4, sleeps:4, innerH:195, cargo:1200, foldL:0, tow:false, color:'#F2F2F0',
    ref:{model:'현대 포터2 포레스트 캠핑카(스탠다드)'}, est:['L','W','H','sleeps','innerH','cargo'] },
  { id:'TRL-01', kind:'trailer', name:'2인 미니 카라반', price:20000000, L:410, W:195, H:235, sleeps:2, innerH:180, cargo:250, gvw:750, color:'#F2F2F0',
    ref:{model:'Freedom Carpento 310 (해외, 총중량 750kg)'}, est:['price','innerH','cargo'] },
  { id:'TRL-02', kind:'trailer', name:'4인 패밀리 카라반', price:45000000, L:674, W:229.6, H:258, sleeps:4, innerH:195, cargo:500, gvw:1300, color:'#F2F2F0',
    ref:{model:'아드리아 알테아 472 PK', url:'https://www.adriakaravany.cz/en/altea'}, est:['price','cargo','gvw'] },
  { id:'TRT-01', kind:'trailer', name:'트레일러 텐트', price:15000000, L:400, W:180, H:110, openL:400, openW:420, sleeps:4, innerH:190, cargo:400, gvw:750, color:'#4E5840',
    ref:{model:'3DOG 캠핑 트레일러 계열'}, est:['price','L','W','H','openW','innerH','cargo','gvw'] },
  { id:'CRG-01', kind:'trailer', name:'화물 트레일러', price:3500000, L:240, W:150, H:100, sleeps:0, cargo:1478, gvw:750, color:'#1C1C1C',
    ref:{model:'소형 화물 트레일러(적재함 182×125×65cm)'}, est:['price','L','W','H'] },
  { id:'OPT-01', kind:'roofbox', name:'루프박스 M', price:2050000, L:215, W:89, H:43, cargo:490, color:'#1A1A1A',
    ref:{model:'툴레 모션3 XL', url:'https://www.thule.com/ko-kr'} },
  { id:'OPT-02', kind:'roofbox', name:'루프박스 L', price:2300000, L:232, W:92, H:46, cargo:590, color:'#8A8D8F',
    ref:{model:'툴레 모션3 XXL', url:'https://www.thule.com/ko-kr'} },
];

// 장소 (배경 그림·주변 바닥·특징)
const PLACES = [
  { id:'sea',    name:'바닷가',  bgDay:'BG-SEA-DAY',    bgNight:'BG-SEA-NIGHT',   edge:'TILE-05', far:'TILE-06', wind:3, cold:1, feeMul:1.2, note:'바람이 강해요: 타프·텐트 스트링을 꼭 챙기세요' },
  { id:'mtn',    name:'산속',    bgDay:'BG-MTN-DAY',    bgNight:'BG-MTN-NIGHT',   edge:'TILE-03', far:'TILE-08', wind:2, cold:3, feeMul:1.0, note:'밤이 추워요: 침낭·난방이 중요해요' },
  { id:'valley', name:'계곡',    bgDay:'BG-VAL-DAY',    bgNight:'BG-VAL-NIGHT',   edge:'TILE-02', far:'TILE-07', wind:1, cold:2, feeMul:1.1, note:'여름 인기: 그늘(타프)이 있으면 만족도 상승' },
  { id:'lake',   name:'호숫가',  bgDay:'BG-LAKE-DAY',   bgNight:'BG-LAKE-SUNSET', edge:'TILE-03', far:'TILE-06', wind:1, cold:2, feeMul:1.1, note:'노을 불멍 보너스' },
  { id:'forest', name:'숲속',    bgDay:'BG-FOREST-DAY', bgNight:'BG-FOREST-SNOW', edge:'TILE-04', far:'TILE-08', wind:1, cold:3, feeMul:1.0, note:'그늘이 많아 타프 없이도 괜찮아요(겨울엔 눈)' },
];

/* 사이트 종류
   floor: deck(데크: 데크팩 필요, 화로대는 방염매트 위에) / gravel(파쇄석: 단조팩) / grass
   법정 기준: 일반야영장 천막 1개당 15㎡ 이상, 자동차야영장 차량 1대당 50㎡ 이상(관광진흥법 시행령 별표1)
*/
const SITES = [
  { id:'deckS', name:'소형 데크 3×4m',   w:300, d:400,  floor:'deck',   fee:30000, car:false, power:false },
  { id:'deckM', name:'중형 데크 4×6m',   w:400, d:600,  floor:'deck',   fee:40000, car:false, power:true  },
  { id:'deckL', name:'대형 데크 6×8m',   w:600, d:800,  floor:'deck',   fee:55000, car:false, power:true  },
  { id:'auto',  name:'오토캠핑 파쇄석 5×10m', w:500, d:1000, floor:'gravel', fee:45000, car:true, power:true  },
  { id:'rv',    name:'카라반·캠핑카 사이트 7×11m', w:700, d:1100, floor:'gravel', fee:60000, car:true, power:true },
];

// 캐릭터 기본값 (키는 게임에서 바꿀 수 있음, 출처: 사이즈코리아 8차·질병관리청 성장도표 평균)
const PEOPLE = {
  M: { name:'아빠', h:173, label:'성인 남성' },
  F: { name:'엄마', h:160, label:'성인 여성' },
  K: { name:'아이', h:135, label:'어린이' },
  B: { name:'아기', h:100, label:'유아' },
};

// 게임 규칙 숫자 (밸런스 조절용)
const RULES = {
  startMoney: 3000000,
  startGear: ['TENT-02','CHAI-07','TABL-06','FIRE-06','LANT-06','SLEEP-01','PEG-01','PEG-02','TOOL-04','WOOD-02','MARS-01'],
  startVehicle: 'CAR-01',
  stringMargin: 60,     // 텐트 둘레 스트링 여유폭(cm) - 추정 규칙
  fireToTent: 150,      // 화로대-텐트 최소 거리(cm) - 게임 안전 규칙
  sellRate: 0.5,        // 되팔 때 가격 비율
};

if (typeof module !== 'undefined') module.exports = { BRANDS, CATEGORIES, GEAR, COOK_STAGES, VEHICLES, PLACES, SITES, PEOPLE, RULES };
