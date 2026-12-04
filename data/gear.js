/* =====================================================================
   리얼캠프 플래너 데이터 (장비·차량·사이트)
   ---------------------------------------------------------------------
   ▶ 장비를 늘리는 가장 쉬운 방법: 앱의 [데이터 추가] 탭
       Gemini CSV 붙여넣기 → 확인 → "custom.js 내려받기" → data 폴더에 넣기
   ▶ 직접 고칠 때: GEAR 배열에 한 줄 추가 (항목 설명은 README_데이터.md)
   ▶ 단위: cm, kg, 원.  priceDate가 비어 있으면 "공식가 미확인"으로 표시
   ▶ 그림: assets/[id]_top.webp(위에서 본 모습), assets/[id]_shop.webp(제품 사진)
   ▶ 로고: assets/logo/[브랜드키].png  (예: assets/logo/snowpeak.png)
   ===================================================================== */

// 브랜드: 키 → 이름, 영문, 대표색(로고 없을 때 배지색), 공식 홈페이지
const BRANDS = {
  'snowpeak': { name:'스노우피크', en:'Snow Peak', color:'#2B2B2B', url:'https://www.snowpeak.co.kr' },
  'helinox': { name:'헬리녹스', en:'Helinox', color:'#1E1E1E', url:'https://helinox.com' },
  'kovea': { name:'코베아', en:'KOVEA', color:'#C8102E', url:'https://www.kovea.co.kr' },
  'coleman': { name:'콜맨', en:'Coleman', color:'#C8102E', url:'' },
  'nordisk': { name:'노르디스크', en:'Nordisk', color:'#1F3A5F', url:'' },
  'minimalworks': { name:'미니멀웍스', en:'Minimal Works', color:'#3C3C3C', url:'https://www.minimalworks.co.kr' },
  'tentmark': { name:'텐트마크디자인', en:'tent-Mark DESIGNS', color:'#6B5B45', url:'' },
  'kuudi': { name:'쿠디', en:'KUUDI', color:'#5A6B4A', url:'' },
  'tokyocraft': { name:'도쿄크래프트', en:'TOKYO CRAFTS', color:'#333333', url:'' },
  'picogrill': { name:'피코그릴', en:'Picogrill', color:'#555555', url:'' },
  'solostove': { name:'솔로스토브', en:'Solo Stove', color:'#2E2E2E', url:'' },
  'uniflame': { name:'유니프레임', en:'UNIFLAME', color:'#B22222', url:'' },
  'soto': { name:'소토', en:'SOTO', color:'#D35400', url:'' },
  'iwatani': { name:'이와타니', en:'Iwatani', color:'#003F87', url:'' },
  '800c': { name:'800도씨', en:'800℃', color:'#222222', url:'' },
  'yeti': { name:'예티', en:'YETI', color:'#1B3A4B', url:'' },
  'goalzero': { name:'골제로', en:'Goal Zero', color:'#F2A900', url:'' },
  'lumena': { name:'루메나', en:'LUMENA', color:'#111111', url:'' },
  'thermarest': { name:'써머레스트', en:'Therm-a-Rest', color:'#E05A00', url:'' },
  'airbox': { name:'에어박스', en:'AIRBOX', color:'#3A6EA5', url:'' },
  'paseco': { name:'파세코', en:'PASECO', color:'#004B8D', url:'' },
  'hyundai': { name:'현대', en:'Hyundai', color:'#002C5F', url:'https://www.hyundai.com/kr' },
  'kia': { name:'기아', en:'Kia', color:'#05141F', url:'https://www.kia.com/kr' },
  'kgm': { name:'KGM', en:'KGM', color:'#1A1A1A', url:'' },
  'adria': { name:'아드리아', en:'Adria', color:'#003B71', url:'' },
  'freedom': { name:'프리덤', en:'Freedom', color:'#444444', url:'' },
  '3dog': { name:'3DOG', en:'3DOG camping', color:'#4E5840', url:'' },
  'thule': { name:'툴레', en:'Thule', color:'#0A0A0A', url:'https://www.thule.com/ko-kr' },
  'generic': { name:'일반', en:'Generic', color:'#8A8D8F', url:'' },
};

// 1차로 전체 라인업을 모을 브랜드 (데이터 추가 탭의 수집 현황표에 쓰임)
const TARGET_BRANDS = ['snowpeak','helinox','kovea','coleman','nordisk','minimalworks'];

/* 데이터 수집 계획 (데이터 추가 탭 "0. 수집 계획"에 표시)
   차수마다 Gemini 새 대화 → 공통 규칙 붙여넣기 → 요청 줄을 하나씩 보내기 */
const BRAND_ABBR = { snowpeak:'SNO', helinox:'HEL', kovea:'KOV', coleman:'COL', nordisk:'NOR', minimalworks:'MIN' };
const CAT_CODE = { tent:'TENT', tarp:'TARP', chair:'CHAIR', table:'TABLE', fire:'FIRE', burner:'BURNER', cooler:'COOLER', lantern:'LANTERN', mat:'MAT', sleep:'SLEEP', heat:'HEAT', storage:'STORAGE' };
const COLLECT_PLAN = [
  { no:'1차', cats:['tent'],             why:'텐트가 사이트 크기와 세팅 전체를 정해요' },
  { no:'2차', cats:['tarp'],             why:'텐트와 함께 바닥 면적·그늘을 정해요' },
  { no:'3차', cats:['chair'],            why:'가족 수만큼 필요하고 배치 밀도를 정해요' },
  { no:'4차', cats:['table'],            why:'체어와 짝을 이루는 생활 공간' },
  { no:'5차', cats:['fire','burner'],    why:'불멍·굽기와 화재 안전 점검에 쓰여요' },
  { no:'6차', cats:['cooler','lantern'], why:'주방·야간 조명' },
  { no:'7차', cats:['mat','sleep'],      why:'잠자리 인원 점검에 쓰여요' },
  { no:'8차', cats:['heat','storage'],   why:'겨울 캠핑·정리 수납' },
];

// 카테고리: 표시 이름, 배치 규칙(layer)
// layer: tent / tarp(머리 위) / item(일반) / small(테이블 위 가능) / ground(바닥에 까는 것) / none(배치 안 함)
const CATEGORIES = {
  tent:    { name:'텐트',          layer:'tent'   },
  tarp:    { name:'타프',          layer:'tarp'   },
  table:   { name:'테이블',        layer:'item'   },
  chair:   { name:'체어',          layer:'item'   },
  fire:    { name:'화로대',        layer:'item'   },
  burner:  { name:'버너·그릴',     layer:'small'  },
  cooler:  { name:'쿨러',          layer:'item'   },
  lantern: { name:'랜턴',          layer:'small'  },
  mat:     { name:'매트·야전침대', layer:'ground' },
  sleep:   { name:'침낭·베개',     layer:'ground' },
  heat:    { name:'난방',          layer:'item'   },
  storage: { name:'수납·쉘프',     layer:'item'   },
  safety:  { name:'안전',          layer:'small'  },
  tool:    { name:'피칭 도구',     layer:'none'   },
  water:   { name:'물·연료',       layer:'small'  },
  food:    { name:'먹거리·장작',   layer:'none'   },
};

/* 장비 항목
   id, cat, brand(BRANDS 키), name(모델명), code(모델코드)
   group: 같은 모델의 색상 묶음 키(없으면 id)   colorName: 색상 이름
   price(원), priceDate('2026-12-04'처럼 확인일), url(공식 상세페이지)
   w,d,h: 펼친 크기 cm / inner:{w,d,h} 이너 / innerCount / vest:{w,d} 전실
   doors: 도어 위치 설명 / awning: 어닝 길이 cm(있으면 세팅에서 펼침 가능)
   cap 인원, kg, pack:[가로,세로,높이] 수납 크기, pegs 팩 수, strings 스트링 수
   color: 본체색 / colors:[본체,바닥,포인트] / tags: 규칙 표시 / est: 확인 안 된 항목 */
const GEAR = [
  {id:"TENT-01",cat:"tent",brand:"snowpeak",name:"어메니티돔 M",code:"SDE-001RH",price:568000,priceDate:"",url:"https://www.snowpeak.co.kr",w:505,d:280,h:150,inner:{w:265,d:265,h:150},cap:5,kg:8,pack:[74,22,25],color:"#5C4938",est:["price"]},
  {id:"TENT-02",cat:"tent",brand:"minimalworks",name:"잭쉘터 플러스",price:540000,priceDate:"",url:"https://www.minimalworks.co.kr",w:300,d:300,h:190,inner:{w:280,d:280,h:180},cap:2,kg:2.9,pack:[55,20,20],color:"#4E5840",est:["inner","cap","price"]},
  {id:"TENT-03",cat:"tent",brand:"kovea",name:"고스트 플러스",price:1180000,priceDate:"",url:"https://kovea.co.kr",w:630,d:315,h:205,inner:{w:240,d:280,h:185},cap:4,kg:16,color:"#4A423D",est:["pack","price"]},
  {id:"TENT-04",cat:"tent",brand:"helinox",name:"택티컬 필드 터널 4.35 (쉘터 단품)",price:3700000,priceDate:"",url:"https://www.helinox.co.kr",w:435,d:300,h:220,inner:{w:400,d:260,h:210},cap:4,kg:14.6,pack:[80,33,33],color:"#9E8364",est:["inner","cap","price"]},
  {id:"TENT-05",cat:"tent",brand:"snowpeak",name:"랜드락",code:"TP-671R",price:2350000,priceDate:"",url:"https://www.snowpeak.co.kr",w:625,d:405,h:205,inner:{w:300,d:220,h:190},cap:6,kg:22,pack:[75,33,36],color:"#EAE4D7",est:["inner","price"]},
  {id:"TENT-06",cat:"tent",brand:"kovea",name:"네스트 W",price:730000,priceDate:"",url:"https://kovea.co.kr",w:620,d:330,h:210,inner:{w:240,d:310,h:180},cap:4,kg:21,color:"#B59B78",est:["pack","price"]},
  {id:"TENT-07",cat:"tent",brand:"nordisk",name:"알페임 12.6",price:1500000,priceDate:"",url:"https://nordisk.eu",w:400,d:400,h:275,inner:{w:360,d:360,h:250},cap:6,kg:13.4,pack:[99,32,32],shape:"round",color:"#E6DEC8",est:["price","inner"]},
  {id:"TENT-08",cat:"tent",brand:"tentmark",name:"서커스 TC DX+",price:700000,priceDate:"",url:"https://www.tent-mark.com",w:420,d:442,h:280,inner:{w:300,d:300,h:250},cap:4,kg:12.3,pack:[63,27,27],shape:"round",color:"#CBB994",est:["price","inner"]},
  {id:"TENT-09",cat:"tent",brand:"kuudi",name:"에어텐트 13.6",price:1679000,priceDate:"",url:"https://coody.co.kr",w:360,d:380,h:220,inner:{w:340,d:360,h:210},cap:4,kg:40,color:"#DFD3BE",est:["inner","cap","pack","price"]},
  {id:"TENT-10",cat:"tent",brand:"kovea",name:"고스트 팬텀 에어",price:1690000,priceDate:"",url:"https://kovea.co.kr",w:600,d:400,h:210,inner:{w:250,d:380,h:190},cap:5,kg:33,color:"#3B3D3F",est:["pack","price"]},
  {id:"TARP-01",cat:"tarp",brand:"snowpeak",name:"HD타프 실드 렉타 L",code:"TP-842H",price:568000,priceDate:"",url:"",w:550,d:440,h:240,kg:5,pack:[80,17,22],color:"#5C4938",est:["price"]},
  {id:"TARP-05",cat:"tarp",brand:"snowpeak",name:"HD타프 실드 헥사 L",code:"TP-862H",price:495000,priceDate:"",url:"",w:570,d:500,h:240,kg:3.6,color:"#5C4938",est:["pack","price"]},
  {id:"TARP-06",cat:"tarp",brand:"snowpeak",name:"HD타프 실드 헥사 에보 Pro.",code:"TP-250R",price:578000,priceDate:"",url:"",w:640,d:565,h:260,kg:4.5,pack:[80,20,20],color:"#EAE4D7",est:["price"]},
  {id:"TABL-02",cat:"table",brand:"snowpeak",name:"IGT 프레임 롱  + 다리 40cm",code:"CK-150",price:209000,priceDate:"",url:"",w:109.6,d:49.6,h:40,kg:4.9,pack:[110,50,3],tags:["grillbase"],color:"#C8CCD0",est:["h","price"]},
  {id:"TABL-03",cat:"table",brand:"minimalworks",name:"모카 롤 테이블 프리미엄",price:90000,priceDate:"",url:"",w:57,d:49,h:37,kg:2.04,color:"#8B5A2B",est:["price"]},
  {id:"TABL-05",cat:"table",brand:"kovea",name:"원액션 윙 테이블",price:95000,priceDate:"",url:"",w:90,d:46.3,h:55.5,kg:5,color:"#1C1C1C",est:["price"]},
  {id:"TABL-06",cat:"table",brand:"kovea",name:"컴팩트 블랙 테이블",price:50000,priceDate:"",url:"",w:52,d:37,h:34,kg:2.1,color:"#1C1C1C",est:["price"]},
  {id:"TABL-07",cat:"table",brand:"kovea",name:"컴팩트 IGT 쉘프",price:61000,priceDate:"",url:"",w:41.2,d:26.5,h:33,kg:2.6,color:"#C8CCD0",est:["price"]},
  {id:"TABL-08",cat:"table",brand:"kovea",name:"캠프1 원 플레이트 테이블",price:30000,priceDate:"",url:"",w:36,d:25,h:14,kg:1.22,color:"#1C1C1C",est:["price"]},
  {id:"CHAI-01",cat:"chair",brand:"helinox",name:"체어원 (re)",price:139000,priceDate:"",url:"",w:52,d:57,h:71,kg:1.02,pack:[39,12,13.5],color:"#9E8364",est:["price"]},
  {id:"CHAI-02",cat:"chair",brand:"helinox",name:"선셋체어 (re)",price:195000,priceDate:"",url:"",w:63,d:74,h:97,kg:1.54,pack:[15,47,11],color:"#181818",est:["price"]},
  {id:"CHAI-05",cat:"chair",brand:"snowpeak",name:"로우체어 30",code:"LV-091",price:190000,priceDate:"",url:"",w:58,d:65,h:86,kg:3.6,pack:[16,18,101],color:"#5C4938",est:["price"]},
  {id:"CHAI-07",cat:"chair",brand:"kovea",name:"경량 로우체어 (Moss)",price:80000,priceDate:"",url:"",w:56,d:48,h:69,kg:1,color:"#4B5641",est:["price"]},
  {id:"CHAI-08",cat:"chair",brand:"kovea",name:"리클라이닝 로우체어 (Beige)",price:45000,priceDate:"",url:"",w:42,d:45,h:42,kg:1.7,color:"#D6C7B2",est:["price"]},
  {id:"FIRE-01",cat:"fire",brand:"snowpeak",name:"팩&캐리 화로대 L",code:"ST-032RS",price:288000,priceDate:"",url:"",w:45,d:45,h:30,kg:5,tags:["grill"],color:"#C4C8CC",est:["kg","price"]},
  {id:"FIRE-02",cat:"fire",brand:"tokyocraft",name:"맥라이트 2",price:100000,priceDate:"",url:"",w:36,d:40,h:32,kg:0.87,pack:[21,40,2.5],tags:["grill"],color:"#C4C8CC",est:["price"]},
  {id:"FIRE-03",cat:"fire",brand:"picogrill",name:"398",price:150000,priceDate:"",url:"",w:38.5,d:26,h:24.5,kg:0.45,pack:[33.5,23.5,1],tags:["grill"],color:"#C4C8CC",est:["price"]},
  {id:"FIRE-04",cat:"fire",brand:"solostove",name:"본파이어 2.0",price:500000,priceDate:"",url:"https://www.solostove.com",w:49.5,d:49.5,h:35.5,kg:9.1,shape:"round",color:"#C4C8CC",est:["price"]},
  {id:"FIRE-06",cat:"fire",brand:"coleman",name:"파이어 디스크",price:60000,priceDate:"",url:"",w:45,d:45,h:23,kg:1.6,pack:[46,46,8.5],shape:"round",color:"#C4C8CC",est:["price"]},
  {id:"FIRE-07",cat:"fire",brand:"uniflame",name:"파이어그릴",price:90000,priceDate:"",url:"",w:43,d:43,h:33,kg:2.7,pack:[37.5,37.5,7],tags:["grill"],color:"#C4C8CC",est:["price"]},
  {id:"BURN-03",cat:"burner",brand:"kovea",name:"구이바다 미니",price:99000,priceDate:"",url:"",w:29,d:21.4,h:9.1,kg:1.9,tags:["grill","gas"],color:"#4B6B50",est:["price"]},
  {id:"BURN-04",cat:"burner",brand:"snowpeak",name:"플랫버너",code:"GS-450R",price:200000,priceDate:"",url:"",w:27,d:41,h:11,kg:1.9,tags:["grill","gas"],color:"#C4C8CC",est:["price"]},
  {id:"BURN-05",cat:"burner",brand:"soto",name:"레귤레이터 스토브 ST-310",price:70000,priceDate:"",url:"",w:16.6,d:14.2,h:11,kg:0.33,pack:[14,7,11],tags:["gas"],color:"#C4C8CC",est:["price"]},
  {id:"BURN-06",cat:"burner",brand:"iwatani",name:"터프마루 (CB-ODX-1)",price:150000,priceDate:"",url:"",w:34.1,d:28.3,h:12.9,kg:2.4,pack:[37.6,34.1,13.6],tags:["gas"],color:"#1C1C1C",est:["price"]},
  {id:"BURN-07",cat:"burner",brand:"800c",name:"원형 캠핑 그리들 35cm",price:50000,priceDate:"",url:"",w:35,d:35,h:4,kg:2,tags:["grill"],shape:"round",color:"#3A3C3E",est:["price","h","kg"]},
  {id:"BURN-08",cat:"burner",brand:"kovea",name:"티타늄 프라이팬 L",price:40000,priceDate:"",url:"",w:18,d:18,h:4.5,kg:0.123,shape:"round",color:"#8C9094",est:["price"]},
  {id:"COOL-01",cat:"cooler",brand:"yeti",name:"툰드라 35",price:400000,priceDate:"",url:"",w:54.3,d:41,h:40,kg:9.1,color:"#C2B092",est:["price"]},
  {id:"COOL-02",cat:"cooler",brand:"yeti",name:"로디 24",price:350000,priceDate:"",url:"",w:42,d:30.5,h:44.5,kg:6,color:"#3B3D3F",est:["price"]},
  {id:"COOL-05",cat:"cooler",brand:"kovea",name:"소프트 쿨러 30",price:65000,priceDate:"",url:"",w:41,d:23,h:32,kg:1.1,color:"#D4C5A9",est:["price"]},
  {id:"LANT-01",cat:"lantern",brand:"goalzero",name:"라이트하우스 마이크로 플래시",price:40000,priceDate:"",url:"",w:3.8,d:3.8,h:9.4,kg:0.07,tags:["light"],light:220,color:"#1A1A1A",est:["price","kg"]},
  {id:"LANT-02",cat:"lantern",brand:"lumena",name:"M3 멀티플 LED 랜턴",price:50000,priceDate:"",url:"",w:3.4,d:3.4,h:10.2,kg:0.095,tags:["light"],light:260,color:"#EAE4D7",est:["price"]},
  {id:"LANT-06",cat:"lantern",brand:"kovea",name:"3-Way 모션 랜턴 300LM",price:21000,priceDate:"",url:"",w:7.2,d:4,h:4,kg:0.08,tags:["light"],light:200,color:"#BFA988",est:["price"]},
  {id:"LANT-07",cat:"lantern",brand:"kovea",name:"센서 헤드랜턴 650LM+",price:19000,priceDate:"",url:"",w:5.5,d:5.2,h:2.8,kg:0.08,tags:["light","personal"],light:120,color:"#BFA988",est:["price"]},
  {id:"CMAT-04",cat:"mat",brand:"thermarest",name:"네오에어 엑스라이트 NXT L",price:280000,priceDate:"",url:"",w:64,d:196,h:7,cap:1,kg:0.48,color:"#E5A93B",est:["price"]},
  {id:"CMAT-05",cat:"mat",brand:"thermarest",name:"네오에어 올시즌 Regular",price:300000,priceDate:"",url:"",w:51,d:183,h:6.3,cap:1,kg:0.54,pack:[20.3,12,12],color:"#6E7275",est:["price"]},
  {id:"CMAT-07",cat:"mat",brand:"airbox",name:"캠핑 에어매트 200x140",price:250000,priceDate:"",url:"",w:140,d:200,h:10,cap:2,kg:6,color:"#8A8D8F",est:["price","h","kg"]},
  {id:"SLEEP-01",cat:"sleep",brand:"generic",name:"머미형 침낭",price:150000,priceDate:"",url:"",w:80,d:210,h:5,cap:1,kg:1.5,color:"#2F3E5C",est:["price","kg"]},
  {id:"SLEEP-02",cat:"sleep",brand:"generic",name:"2인 사각 침낭",price:120000,priceDate:"",url:"",w:150,d:210,h:5,cap:2,kg:3,color:"#4E5840",est:["price","kg"]},
  {id:"SLEEP-03",cat:"sleep",brand:"generic",name:"캠핑 베개",price:20000,priceDate:"",url:"",w:40,d:30,h:10,kg:0.3,color:"#8A8D8F",est:["price"]},
  {id:"HEAT-01",cat:"heat",brand:"paseco",name:"CAMP-25 (사용 높이 57cm·수납 44cm)",price:300000,priceDate:"",url:"",w:47,d:47,h:57,kg:10,pack:[47,47,44],tags:["heater"],shape:"round",color:"#9E3B2E",est:["price","w","d","kg"]},
  {id:"HEAT-02",cat:"heat",brand:"generic",name:"캠핑 전기장판",price:60000,priceDate:"",url:"",w:100,d:180,h:1,kg:1.5,tags:["eheater"],layerOverride:"ground",color:"#D6C7B2",est:["price"]},
  {id:"SAFE-01",cat:"safety",brand:"generic",name:"일산화탄소 경보기",price:30000,priceDate:"",url:"",w:10,d:10,h:4,kg:0.2,tags:["co"],shape:"round",color:"#F2F2F0",est:["price"]},
  {id:"SAFE-02",cat:"safety",brand:"generic",name:"소형 분말 소화기",price:25000,priceDate:"",url:"",w:12,d:12,h:40,kg:1.5,tags:["ext"],shape:"round",color:"#C8302B",est:["price"]},
  {id:"SAFE-03",cat:"safety",brand:"generic",name:"화로대 방염매트",price:30000,priceDate:"",url:"",w:100,d:100,h:0.5,kg:1,tags:["fireproof"],layerOverride:"ground",color:"#C4C8CC",est:["price"]},
  {id:"PEG-01",cat:"tool",brand:"generic",name:"단조팩 세트(10개)",price:40000,priceDate:"",url:"",w:30,d:3,h:3,kg:1.8,pack:[32,10,6],tags:["groundpeg"],color:"#9A9EA2",est:["price"]},
  {id:"PEG-02",cat:"tool",brand:"generic",name:"데크팩 세트(10개)",price:25000,priceDate:"",url:"",w:15,d:3,h:3,kg:0.6,pack:[17,8,5],tags:["deckpeg"],color:"#C4C8CC",est:["price"]},
  {id:"TOOL-04",cat:"tool",brand:"generic",name:"캠핑 망치",price:30000,priceDate:"",url:"",w:30,d:10,h:3,kg:0.8,pack:[30,10,4],tags:["hammer"],color:"#7A5A3A",est:["price"]},
  {id:"ROPE-01",cat:"tool",brand:"generic",name:"스트링 한 묶음",price:12000,priceDate:"",url:"",w:10,d:10,h:5,kg:0.3,pack:[10,10,5],color:"#C0392B",est:["price"]},
  {id:"TOOL-02",cat:"tool",brand:"generic",name:"캠핑 집게",price:10000,priceDate:"",url:"",w:30,d:6,h:3,kg:0.2,pack:[30,6,3],tags:["tongs"],color:"#9A9EA2",est:["price"]},
  {id:"TOOL-03",cat:"tool",brand:"generic",name:"가스 토치",price:20000,priceDate:"",url:"",w:20,d:7,h:15,kg:0.3,pack:[20,7,15],tags:["torch"],color:"#444",est:["price"]},
  {id:"WATER-01",cat:"water",brand:"generic",name:"꼭지 물통 10L",price:30000,priceDate:"",url:"",w:30,d:20,h:35,kg:1,color:"#3C6FB4",est:["price"]},
  {id:"WOOD-02",cat:"food",brand:"generic",name:"참나무 장작 1묶음",price:10000,priceDate:"",url:"",w:40,d:30,h:30,kg:10,pack:[40,30,30],consumable:true,uses:8,color:"#8B5A2B",est:["price"]},
  {id:"MEAT-01",cat:"food",brand:"generic",name:"삼겹살 500g",price:15000,priceDate:"",url:"",w:20,d:6,h:2,kg:0.5,pack:[20,15,5],consumable:true,uses:4,cook:{rate:1,reward:6000},color:"#E8A0A0",est:["price"]},
  {id:"SAUS-01",cat:"food",brand:"generic",name:"소시지 6개",price:6000,priceDate:"",url:"",w:15,d:3,h:3,kg:0.3,pack:[20,10,4],consumable:true,uses:6,cook:{rate:1.3,reward:2500},color:"#D98080",est:["price"]},
  {id:"MARS-01",cat:"food",brand:"generic",name:"마시멜로 한 봉",price:3000,priceDate:"",url:"",w:4,d:4,h:4,kg:0.2,pack:[20,15,8],consumable:true,uses:10,cook:{rate:2.2,reward:1200,stick:true},color:"#FFFFFF",est:["price"]},
  {id:"POTA-01",cat:"food",brand:"generic",name:"호일 군고구마 4개",price:4000,priceDate:"",url:"",w:18,d:8,h:8,kg:0.8,pack:[20,15,10],consumable:true,uses:4,cook:{rate:0.45,reward:3500},color:"#9B4F6B",est:["price"]},
  {id:"GAS-01",cat:"food",brand:"generic",name:"부탄가스 4개",price:6000,priceDate:"",url:"",w:7,d:7,h:20,kg:1,pack:[28,7,20],consumable:true,uses:4,color:"#C8302B",est:["price"]},
];

// 굽기 단계 그림 (날것 → 익음 → 탐)
const COOK_STAGES = {"MEAT-01":["MEAT-01","MEAT-02","MEAT-03"],"SAUS-01":["SAUS-01","SAUS-02","SAUS-02"],"MARS-01":["MARS-01","MARS-02","MARS-03"],"POTA-01":["POTA-01","POTA-02","POTA-02"]};

/* 차량·캠핑카·트레일러
   kind: car(승용·SUV·트럭) / campervan(캠퍼밴) / motorhome(모터홈) / caravan(카라반)
         trailertent(트레일러텐트) / poptrailer(팝업트레일러) / offroad(오프로드 트레일러)
         cargo(화물 트레일러) / rooftop(루프탑텐트) / roofbox(루프박스)
   L,W,H 길이·폭·높이 cm, seats 승차, sleeps 취침, cargo 짐칸 L, foldL 빈 좌석 1개 접으면 늘어나는 L
   tow 견인 가능, towKg 견인 한도, gvw 총중량 kg */
const VEHICLE_KINDS = {
  car:{name:'승용·SUV·트럭',place:true}, campervan:{name:'캠퍼밴',place:true}, motorhome:{name:'모터홈',place:true},
  caravan:{name:'카라반',place:true,towed:true}, trailertent:{name:'트레일러텐트',place:true,towed:true},
  poptrailer:{name:'팝업트레일러',place:true,towed:true}, offroad:{name:'오프로드 트레일러',place:true,towed:true},
  cargo:{name:'화물 트레일러',place:true,towed:true}, rooftop:{name:'루프탑텐트',place:false}, roofbox:{name:'루프박스',place:false},
};
const VEHICLES = [
  {id:"CAR-01",kind:"car",brand:"kia",name:"레이",price:14800000,priceDate:"",url:"https://www.kia.com/kr/vehicles/ray/specification.html",L:359.5,W:159.5,H:170,seats:4,sleeps:2,cargo:319,foldL:180,tow:false,color:"#D9CDB4",est:["foldL","price"]},
  {id:"CAR-02",kind:"car",brand:"kia",name:"디 올 뉴 셀토스",price:25120000,priceDate:"",url:"https://www.kia.com/kr/vehicles/seltos/specification",L:443,W:183,H:160,seats:5,sleeps:1,cargo:536,foldL:220,tow:true,towKg:750,color:"#F2F2F0",est:["foldL","towKg","price"]},
  {id:"CAR-03",kind:"car",brand:"hyundai",name:"디 올 뉴 싼타페",price:37000000,priceDate:"",url:"https://www.hyundai.com/kr/ko/vehicles/santafe",L:483,W:190,H:172,seats:7,sleeps:2,cargo:725,foldL:260,tow:true,towKg:1500,color:"#4A4D50",est:["foldL","towKg","price"]},
  {id:"CAR-04",kind:"car",brand:"hyundai",name:"디 올 뉴 팰리세이드",price:43830000,priceDate:"",url:"https://www.hyundai.com/kr/ko/vehicles/palisade",L:506,W:198,H:180.5,seats:7,sleeps:2,cargo:700,foldL:280,tow:true,towKg:2000,color:"#1C1C1C",est:["cargo","foldL","towKg","price"]},
  {id:"CAR-05",kind:"car",brand:"kia",name:"카니발 (4세대)",price:36360000,priceDate:"",url:"https://www.kia.com/kr/vehicles/carnival/specification.html",L:515.5,W:199.5,H:174,seats:9,sleeps:2,cargo:506,foldL:300,tow:true,towKg:1500,color:"#C4C8CC",est:["foldL","towKg","price"]},
  {id:"CAR-06",kind:"car",brand:"kgm",name:"렉스턴 스포츠 칸 (적재 700kg)",price:30000000,priceDate:"",url:"",L:540.5,W:195,H:186.5,seats:5,sleeps:0,cargo:1262,foldL:80,tow:true,towKg:3000,color:"#CBB994",est:["price","foldL","towKg"]},
  {id:"CAR-07",kind:"car",brand:"hyundai",name:"포터2 일반캡 초장축 (적재함 286×163cm)",price:21410000,priceDate:"",url:"",L:510,W:174,H:197,seats:3,sleeps:0,cargo:4600,foldL:0,tow:true,towKg:1500,color:"#3C6FB4",est:["cargo","towKg","price"]},
  {id:"RV-01",kind:"campervan",brand:"hyundai",name:"스타리아 라운지 캠퍼 4인승",price:72030000,priceDate:"",url:"",L:525.5,W:199.5,H:209.5,seats:4,sleeps:3,innerH:180,cargo:900,foldL:0,tow:true,towKg:1500,color:"#F2F2F0",est:["sleeps","innerH","cargo","towKg","price"]},
  {id:"RV-02",kind:"motorhome",brand:"hyundai",name:"포터2 포레스트 캠핑카(스탠다드)",price:72810000,priceDate:"",url:"",L:550,W:200,H:300,seats:4,sleeps:4,innerH:195,cargo:1200,foldL:0,tow:false,color:"#F2F2F0",est:["L","W","H","sleeps","innerH","cargo","price"]},
  {id:"TRL-01",kind:"caravan",brand:"freedom",name:"Carpento 310 (해외, 총중량 750kg)",price:20000000,priceDate:"",url:"",L:410,W:195,H:235,sleeps:2,innerH:180,cargo:250,gvw:750,color:"#F2F2F0",est:["price","innerH","cargo"]},
  {id:"TRL-02",kind:"caravan",brand:"adria",name:"알테아 472 PK",price:45000000,priceDate:"",url:"https://www.adriakaravany.cz/en/altea",L:674,W:229.6,H:258,sleeps:4,innerH:195,cargo:500,gvw:1300,color:"#F2F2F0",est:["price","cargo","gvw"]},
  {id:"TRT-01",kind:"trailertent",brand:"3dog",name:"캠핑 트레일러 계열",price:15000000,priceDate:"",url:"",L:400,W:180,H:110,openL:400,openW:420,sleeps:4,innerH:190,cargo:400,gvw:750,color:"#4E5840",est:["price","L","W","H","openW","innerH","cargo","gvw"]},
  {id:"CRG-01",kind:"cargo",brand:"generic",name:"소형 화물 트레일러(적재함 182×125×65cm)",price:3500000,priceDate:"",url:"",L:240,W:150,H:100,sleeps:0,cargo:1478,gvw:750,color:"#1C1C1C",est:["price","L","W","H"]},
  {id:"OPT-01",kind:"roofbox",brand:"thule",name:"모션3 XL",price:2050000,priceDate:"",url:"https://www.thule.com/ko-kr",L:215,W:89,H:43,cargo:490,color:"#1A1A1A",est:["price"]},
  {id:"OPT-02",kind:"roofbox",brand:"thule",name:"모션3 XXL",price:2300000,priceDate:"",url:"https://www.thule.com/ko-kr",L:232,W:92,H:46,cargo:590,color:"#8A8D8F",est:["price"]},
];

// 장소(캠핑 모드 배경)
const PLACES = [
  {"id":"sea","name":"바닷가","bgDay":"BG-SEA-DAY","bgNight":"BG-SEA-NIGHT","edge":"TILE-05","wind":3,"cold":1,"note":"바람이 강해요: 타프·텐트 스트링을 꼭 챙기세요"},
  {"id":"mtn","name":"산속","bgDay":"BG-MTN-DAY","bgNight":"BG-MTN-NIGHT","edge":"TILE-03","wind":2,"cold":3,"note":"밤이 추워요: 침낭·난방이 중요해요"},
  {"id":"valley","name":"계곡","bgDay":"BG-VAL-DAY","bgNight":"BG-VAL-NIGHT","edge":"TILE-02","wind":1,"cold":2,"note":"여름 인기: 그늘(타프)이 있으면 만족도 상승"},
  {"id":"lake","name":"호숫가","bgDay":"BG-LAKE-DAY","bgNight":"BG-LAKE-SUNSET","edge":"TILE-03","wind":1,"cold":2,"note":"노을 불멍 보너스"},
  {"id":"forest","name":"숲속","bgDay":"BG-FOREST-DAY","bgNight":"BG-FOREST-SNOW","edge":"TILE-04","wind":1,"cold":3,"note":"그늘이 많아 타프 없이도 괜찮아요(겨울엔 눈)"}
];

// 사이트 프리셋 (직접 입력도 가능)
const SITES = [
  {"id":"deckS","name":"소형 데크 3×4m","w":300,"d":400,"floor":"deck","power":false},
  {"id":"deckM","name":"중형 데크 4×6m","w":400,"d":600,"floor":"deck","power":true},
  {"id":"deckL","name":"대형 데크 6×8m","w":600,"d":800,"floor":"deck","power":true},
  {"id":"auto","name":"오토캠핑 파쇄석 5×10m","w":500,"d":1000,"floor":"gravel","power":true},
  {"id":"rv","name":"카라반·캠핑카 사이트 7×11m","w":700,"d":1100,"floor":"gravel","power":true}
];

// 가족 기본 키 (사이즈코리아·성장도표 평균 근사)
const PEOPLE = { M:{label:'성인 남성',h:173}, F:{label:'성인 여성',h:160}, K:{label:'어린이',h:135}, B:{label:'유아',h:100} };

const RULES = { stringTent:60, stringTarp:100, tarpPole:240, fireToTent:150 };

if (typeof module !== 'undefined') module.exports = { BRAND_ABBR, CAT_CODE, COLLECT_PLAN, BRANDS, TARGET_BRANDS, CATEGORIES, GEAR, COOK_STAGES, VEHICLE_KINDS, VEHICLES, PLACES, SITES, PEOPLE, RULES };
