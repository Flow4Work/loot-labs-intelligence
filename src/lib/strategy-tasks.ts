export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Launch & ops",
    "런칭 및 성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Rip packs on web and app",
    "ko": "웹과 앱에서 팩 열어보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Open packs on boxed.gg and the BOXED app.",
      "Note every step from signup to a shipped card."
    ],
    "stepsKo": [
      "boxed.gg와 BOXED 앱에서 팩을 열어봅니다.",
      "가입부터 카드 배송까지 단계를 메모합니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "tracking-plan",
    "phase": 0,
    "start": 6,
    "end": 14,
    "kind": "documentation",
    "en": "Write the event tracking plan",
    "ko": "이벤트 트래킹 설계 문서 작성",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Name every event from ad click to repeat order.",
      "Hand the plan to product so events ship fast."
    ],
    "stepsKo": [
      "광고 클릭부터 재구매까지 이벤트 이름을 정합니다.",
      "제품팀에 넘겨 이벤트가 빨리 심어지게 합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "cac-ltv-model",
    "phase": 0,
    "start": 2,
    "end": 12,
    "kind": "analytics",
    "en": "Build the CAC and LTV baseline",
    "ko": "CAC와 LTV 기준선 만들기",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Pull 90 days of spend, orders and payback.",
      "Write one sheet every growth call can point to."
    ],
    "stepsKo": [
      "최근 90일 지출·주문·회수 기간을 뽑습니다.",
      "모든 성장 판단의 근거가 될 시트 하나를 만듭니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "weekly-review",
    "phase": 3,
    "start": 6,
    "end": 90,
    "kind": "monitoring",
    "en": "Run a weekly growth review",
    "ko": "주간 성장 리뷰 운영",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Every Monday, read CAC, LTV and live tests.",
      "Post what to stop, scale or start that week."
    ],
    "stepsKo": [
      "월요일마다 CAC·LTV·실험 결과를 읽습니다.",
      "이번 주 중단·확대·시작할 일을 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "repeatEvery": 7,
    "dependsOn": [
      "referral-test"
    ]
  },
  {
    "id": "funnel-map",
    "phase": 0,
    "start": 2,
    "end": 10,
    "kind": "research",
    "en": "Map every step to repeat purchase",
    "ko": "재구매까지 퍼널 단계 지도 그리기",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Trace landing, signup, first purchase, repeat.",
      "Write where each step leaks and why."
    ],
    "stepsKo": [
      "랜딩·가입·첫 구매·재구매 흐름을 따라갑니다.",
      "각 단계가 새는 지점과 이유를 적습니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "growth-backlog",
    "phase": 0,
    "start": 5,
    "end": 9,
    "kind": "planning",
    "en": "Rank the first growth experiments",
    "ko": "성장 실험 후보 우선순위 정리",
    "channels": [
      "docs",
      "chatgpt"
    ],
    "steps": [
      "List twenty ideas and score CAC impact.",
      "Pick five to ship in weeks two to four."
    ],
    "stepsKo": [
      "아이디어 20개를 적고 CAC 영향으로 점수를 매깁니다.",
      "2~4주 차에 실행할 다섯 개를 고릅니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "creator-shortlist",
    "phase": 1,
    "start": 9,
    "end": 22,
    "kind": "partner",
    "en": "Line up ten collector creators",
    "ko": "컬렉터 크리에이터 10명 섭외",
    "channels": [
      "instagram",
      "youtube",
      "x"
    ],
    "steps": [
      "List ten card creators whose audience buys.",
      "Pitch each a deal with its own tracked code."
    ],
    "stepsKo": [
      "카드를 사는 시청자를 둔 크리에이터 10명을 적습니다.",
      "각자 전용 코드를 붙인 조건으로 제안합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "paid-test",
    "phase": 1,
    "start": 15,
    "end": 35,
    "kind": "campaign",
    "en": "Launch the first paid ad test",
    "ko": "첫 유료 광고 테스트 집행",
    "channels": [
      "meta",
      "googleads",
      "analytics"
    ],
    "steps": [
      "Run three creatives against one landing page.",
      "Kill the loser early, move spend to the winner."
    ],
    "stepsKo": [
      "랜딩 페이지 하나에 소재 세 개를 붙여 돌립니다.",
      "진 소재는 빨리 끄고 예산을 이긴 쪽으로 옮깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cac-ltv-model",
      "ugc-ad-scripts"
    ]
  },
  {
    "id": "ugc-ad-scripts",
    "phase": 1,
    "start": 13,
    "end": 24,
    "kind": "video",
    "en": "Write three UGC ad scripts",
    "ko": "UGC 광고 스크립트 3편 쓰기",
    "channels": [
      "docs",
      "youtube"
    ],
    "steps": [
      "Draft three 15-second scripts with one hook.",
      "Send scripts and shot lists to creators."
    ],
    "stepsKo": [
      "훅 하나씩 넣은 15초 대본 세 개를 씁니다.",
      "대본과 컷 리스트를 크리에이터에게 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-shortlist"
    ]
  },
  {
    "id": "aso-refresh",
    "phase": 1,
    "start": 20,
    "end": 38,
    "kind": "building",
    "en": "Refresh the app store listing",
    "ko": "앱스토어 등록정보 개선",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Rewrite screenshots, title and opening lines.",
      "Lead with real cards shipped and Flash Packs."
    ],
    "stepsKo": [
      "스크린샷·제목·첫 문장을 다시 씁니다.",
      "실물 카드 배송과 Flash Packs를 앞세웁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-map"
    ]
  },
  {
    "id": "community-seeding",
    "phase": 1,
    "start": 16,
    "end": 45,
    "kind": "seeding",
    "en": "Seed posts in collector communities",
    "ko": "컬렉터 커뮤니티에 글 시딩하기",
    "channels": [
      "reddit",
      "discord",
      "x"
    ],
    "steps": [
      "Share pulls and odds notes in card communities.",
      "Link each post to a tracked landing page."
    ],
    "stepsKo": [
      "카드 커뮤니티에 뽑기·확률 글을 올립니다.",
      "각 글에 추적 랜딩 페이지를 연결합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ],
    "repeatEvery": 7
  },
  {
    "id": "landing-test",
    "phase": 2,
    "start": 22,
    "end": 40,
    "kind": "testing",
    "en": "Test a new first purchase page",
    "ko": "첫 구매 랜딩 페이지 테스트",
    "channels": [
      "analytics"
    ],
    "steps": [
      "A/B the page against one with odds proof.",
      "Stop at 14 days or 500 visitors per arm."
    ],
    "stepsKo": [
      "현재 페이지와 확률·후기 강조 페이지를 A/B로 겁니다.",
      "한쪽당 방문 500명 또는 14일이 되면 판정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-map",
      "tracking-plan"
    ]
  },
  {
    "id": "first-purchase-flow",
    "phase": 2,
    "start": 22,
    "end": 48,
    "kind": "conversion",
    "en": "Close the signup to purchase gap",
    "ko": "가입 후 첫 구매 이탈 줄이기",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Find the step where signups drop off most.",
      "Ship one fix and read first purchase rate."
    ],
    "stepsKo": [
      "가입자가 가장 많이 이탈하는 단계를 찾습니다.",
      "수정 하나를 배포하고 첫 구매율을 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-map",
      "cac-ltv-model"
    ]
  },
  {
    "id": "lifecycle-emails",
    "phase": 2,
    "start": 32,
    "end": 54,
    "kind": "conversion",
    "en": "Rewrite the first purchase emails",
    "ko": "첫 구매 이메일 흐름 개편",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Write three emails from signup to first order.",
      "End every email with one clear pack offer."
    ],
    "stepsKo": [
      "가입부터 첫 주문까지 이메일 세 통을 씁니다.",
      "모든 메일에 팩 제안 하나를 분명히 답니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-map"
    ]
  },
  {
    "id": "web-to-app-test",
    "phase": 2,
    "start": 30,
    "end": 50,
    "kind": "experiment",
    "en": "Test a web to app prompt",
    "ko": "웹에서 앱 설치 유도 실험",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Show the app prompt after a first pack opens.",
      "Read install rate and 7-day repeat purchase."
    ],
    "stepsKo": [
      "첫 팩을 연 뒤 앱 설치 안내를 띄워 봅니다.",
      "설치율과 7일 내 재구매를 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "aso-refresh",
      "tracking-plan"
    ]
  },
  {
    "id": "referral-test",
    "phase": 2,
    "start": 42,
    "end": 70,
    "kind": "testing",
    "en": "Test a referral reward loop",
    "ko": "추천 리워드 루프 실험",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Reward both sides after the first order.",
      "Compare invite rate and referred purchases."
    ],
    "stepsKo": [
      "첫 주문 뒤 양쪽에 보상을 주는 흐름을 만듭니다.",
      "초대율과 추천인 첫 구매를 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "lifecycle-emails",
      "first-purchase-flow"
    ]
  },
  {
    "id": "cac-dashboard",
    "phase": 3,
    "start": 36,
    "end": 55,
    "kind": "analytics",
    "en": "Build a live CAC dashboard",
    "ko": "실시간 CAC 대시보드 만들기",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Join spend, signups and orders by channel daily.",
      "Add payback days and per-creator return views."
    ],
    "stepsKo": [
      "채널별 지출·가입·주문을 매일 붙여 보여줍니다.",
      "회수 일수와 크리에이터별 수익률을 더합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cac-ltv-model",
      "tracking-plan"
    ]
  },
  {
    "id": "launch-waitlist",
    "phase": 3,
    "start": 48,
    "end": 70,
    "kind": "campaign",
    "en": "Open the new product waitlist",
    "ko": "신제품 웨이트리스트 열기",
    "channels": [
      "analytics",
      "instagram"
    ],
    "steps": [
      "Put one signup form behind the launch teaser.",
      "Tag every signup with its source channel."
    ],
    "stepsKo": [
      "런칭 티저 뒤에 가입 폼 하나를 붙입니다.",
      "모든 가입에 유입 채널 표시를 남깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "growth-backlog",
      "cac-ltv-model"
    ]
  },
  {
    "id": "launch-teaser",
    "phase": 3,
    "start": 52,
    "end": 76,
    "kind": "video",
    "en": "Cut three launch teaser videos",
    "ko": "런칭 티저 영상 3편 만들기",
    "channels": [
      "youtube",
      "instagram",
      "tiktok"
    ],
    "steps": [
      "Make three 15-second teasers from one shoot.",
      "Post them with the waitlist link in bio."
    ],
    "stepsKo": [
      "한 번의 촬영으로 15초 티저 세 편을 만듭니다.",
      "웨이트리스트 링크와 함께 게시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "launch-waitlist",
      "ugc-ad-scripts"
    ]
  }
];

const roadmapVersion = "20261223-loot-labs-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'loot-labs-growth-strategy-v1';
    const revisionKey = 'loot-labs-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Start as a collector: open packs on the boxed.gg website and in the BOXED iOS/Android app (launched November 2026), then note every step from signup to a shipped real card.",
    "briefKo": "컬렉터처럼 boxed.gg 웹사이트와 BOXED iOS·Android 앱(2026년 11월 출시)에서 팩을 열어 보고, 가입부터 실물 카드 배송까지의 모든 단계를 메모합니다.",
    "kpi": "All public purchase steps reviewed on web and app",
    "kpiKo": "웹·앱의 공개 구매 단계 전부 검토",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "tracking-plan": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write a single event dictionary that covers the whole funnel the posting names: acquisition source, signup, first purchase, repeat purchase, app install and email clicks. Product can implement it before the first experiment launches.",
    "briefKo": "공고가 말하는 퍼널 전체(유입 경로, 가입, 첫 구매, 재구매, 앱 설치, 이메일 클릭)를 담는 이벤트 사전 하나를 만듭니다. 첫 실험이 뜨기 전에 제품팀이 심을 수 있게 전달합니다.",
    "kpi": "Event plan shared with product; every funnel step has a named event",
    "kpiKo": "이벤트 설계를 제품팀에 공유, 퍼널 단계마다 이벤트 이름 확정",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "cac-ltv-model": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build the unit-economics sheet the posting says the role judges ideas by: CAC, LTV and payback by channel, using 90 days of spend and orders. This becomes the number every experiment is read against.",
    "briefKo": "공고가 강조한 판단 기준대로 채널별 CAC, LTV, 회수 기간을 최근 90일 지출·주문으로 계산하는 시트를 만듭니다. 이후 모든 실험을 이 숫자에 대고 읽습니다.",
    "kpi": "One CAC, LTV and payback sheet by channel, updated monthly",
    "kpiKo": "채널별 CAC·LTV·회수 기간 시트 1개, 매월 갱신",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "weekly-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A 30-minute Monday review that reads CAC, LTV and the live tests, then posts stop, scale or start calls. This is the cadence that keeps the role on outcomes rather than a task list.",
    "briefKo": "월요일 30분 리뷰로 CAC·LTV·진행 중인 실험을 읽고 중단·확대·시작할 일을 공유합니다. 과제 목록이 아니라 결과에 붙어 있게 하는 주간 리듬입니다.",
    "kpi": "Weekly review posted every week with a stop, scale or start call",
    "kpiKo": "매주 리뷰 게시와 중단·확대·시작 판단 1건",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "funnel-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Map the full funnel from first impression to repeat purchase across web and app, marking where volume leaks and which step is the current constraint.",
    "briefKo": "첫인상부터 재구매까지 웹·앱 전체 퍼널을 그리고, 어디서 이탈이 큰지 지금의 병목 단계가 어디인지 표시합니다.",
    "kpi": "Funnel map with drop-off at each step and one named constraint",
    "kpiKo": "단계별 이탈률을 적은 퍼널 지도와 병목 1개 지정",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "growth-backlog": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the funnel findings into a ranked experiment backlog: twenty ideas scored by CAC or LTV impact and effort, then pick the first five to ship in weeks two to four.",
    "briefKo": "퍼널 분석 결과를 실험 백로그로 바꿉니다. 아이디어 20개에 CAC·LTV 영향과 난이도 점수를 매기고 2~4주 차에 실행할 다섯 개를 고릅니다.",
    "kpi": "Ranked backlog of twenty experiments, first five scheduled",
    "kpiKo": "실험 20개 우선순위 목록과 첫 5개 일정",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "creator-shortlist": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Find ten trading card creators whose audience already buys cards, and pitch each a deal with its own tracked code so the partnership can be measured as performance.",
    "briefKo": "카드를 이미 구매하는 시청자를 둔 트레이딩 카드 크리에이터 10명을 찾고, 각자 전용 추적 코드가 붙은 조건으로 제안합니다. 파트너십을 성과로 읽기 위해서입니다.",
    "kpi": "Ten creators shortlisted and pitched, at least three deals live",
    "kpiKo": "크리에이터 10명 리스트·제안, 딜 3건 이상 체결",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "paid-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Get one paid acquisition test live within days of the UGC scripts landing: three creatives against one landing page, read against the CAC and payback baseline, then scale or cut.",
    "briefKo": "UGC 대본이 나오면 며칠 안에 유료 획득 테스트를 띄웁니다. 소재 세 개를 랜딩 페이지 하나에 붙여 돌리고 CAC·회수 기준선에 대고 읽은 뒤 확대하거나 접습니다.",
    "kpi": "Cost per first purchase by creative against the baseline",
    "kpiKo": "소재별 첫 구매당 비용과 기준선 비교",
    "gate": "Scale only if payback stays inside the CAC and LTV baseline.",
    "gateKo": "CAC·LTV 기준선 안의 회수 기간일 때만 확대합니다.",
    "url": "/market-research/channels"
  },
  "ugc-ad-scripts": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Make it or brief it: write three 15-second UGC scripts with a single hook each, plus shot lists, so creators can film them right the first time.",
    "briefKo": "직접 만들거나 정확히 브리핑하기: 훅 하나씩 들어간 15초 UGC 대본 세 개와 컷 리스트를 써서 크리에이터가 한 번에 제대로 찍게 합니다.",
    "kpi": "Three scripts and shot lists delivered to creators",
    "kpiKo": "대본 3편과 컷 리스트를 크리에이터에게 전달",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "aso-refresh": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Refresh the BOXED App Store and Google Play listings: screenshots, title and opening lines that say real graded cards ship to your door, and lead with app-only Flash Packs.",
    "briefKo": "BOXED 앱스토어·구글플레이 등록정보를 손봅니다. 실제 그레이딩 카드가 배송된다는 점을 스크린샷·제목·첫 문장에 담고, 앱 전용 Flash Packs를 앞세웁니다.",
    "kpi": "Listing conversion from store view to install",
    "kpiKo": "스토어 조회에서 설치로 이어지는 전환율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "community-seeding": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Show up every week in trading card communities with pulls and plain odds notes, linking each post to a tracked landing page so organic social is measured like any other channel.",
    "briefKo": "트레이딩 카드 커뮤니티에 매주 뽑기 결과와 솔직한 확률 이야기를 올리고, 각 글에 추적 랜딩 페이지를 붙여 유기적 소셜도 다른 채널처럼 측정합니다.",
    "kpi": "Referral sessions and first purchases from community posts",
    "kpiKo": "커뮤니티 글을 통한 유입 세션과 첫 구매 수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "landing-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run an A/B on the first purchase landing page: current page against one that shows pack odds, what ships and collector proof. Stop at 14 days or 500 visitors per arm and make the call.",
    "briefKo": "첫 구매 랜딩 페이지 A/B: 현재 페이지와 팩 확률·배송 내용·컬렉터 후기를 보여 주는 페이지를 겁니다. 한쪽당 방문 500명 또는 14일이 되면 판정합니다.",
    "kpi": "Signup to first purchase rate per arm",
    "kpiKo": "실험군별 가입 대비 첫 구매율",
    "gate": "Ship the variant only if the lift holds after the sample gate.",
    "gateKo": "표본 기준을 채운 뒤 상승폭이 유지될 때만 적용합니다.",
    "url": "/market-research/opportunities"
  },
  "first-purchase-flow": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Find and fix the single step where new signups stall before their first order, and read first purchase rate against the baseline.",
    "briefKo": "신규 가입자가 첫 주문 전에 멈추는 가장 큰 단계를 찾아 고치고, 첫 구매율을 기준선에 대고 읽습니다.",
    "kpi": "First purchase rate of new signups within 7 days",
    "kpiKo": "가입 7일 내 첫 구매율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "lifecycle-emails": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write a three-email flow from signup to first order in the company's own voice, each ending with one clear pack offer and the WELCOME10 first-purchase code where it fits.",
    "briefKo": "가입부터 첫 주문까지 이메일 세 통을 회사 목소리로 씁니다. 모든 메일은 팩 제안 하나로 끝나고, 맞는 자리에는 첫 구매 코드 WELCOME10을 넣습니다.",
    "kpi": "Click to first purchase rate by email step",
    "kpiKo": "이메일 단계별 클릭 대비 첫 구매율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "web-to-app-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test a web-to-app prompt shown after a visitor opens a first pack, pointing at the app-only Flash Packs and push notifications, and read install rate and 7-day repeat purchase.",
    "briefKo": "첫 팩을 연 방문자에게 앱 전용 Flash Packs와 푸시 알림을 알리는 앱 설치 안내를 띄워 보고, 설치율과 7일 내 재구매를 읽습니다.",
    "kpi": "Install rate and 7-day repeat purchase for prompted users",
    "kpiKo": "안내 노출 사용자의 설치율과 7일 재구매율",
    "gate": "Keep the prompt only if web checkout completion does not fall.",
    "gateKo": "웹 결제 완료율이 떨어지지 않을 때만 유지합니다.",
    "url": "/market-research/competitors"
  },
  "referral-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test a referral and rewards loop that pays both sides after a first order, and compare invite rate with referred first purchases.",
    "briefKo": "첫 주문 뒤 양쪽에 보상을 주는 추천·리워드 루프를 실험하고 초대율과 추천인 첫 구매를 비교합니다.",
    "kpi": "Invite rate and first purchases from referred users",
    "kpiKo": "초대율과 추천 유입 첫 구매 수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "cac-dashboard": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a live dashboard that joins spend, signups and orders by channel daily, with payback days and per-creator return, so every channel is read on the same economics.",
    "briefKo": "채널별 지출·가입·주문을 매일 붙이는 대시보드를 만들고 회수 일수와 크리에이터별 수익률을 더합니다. 모든 채널을 같은 잣대로 읽기 위해서입니다.",
    "kpi": "Dashboard refreshed daily with CAC, payback and creator return",
    "kpiKo": "CAC·회수 기간·크리에이터 수익률이 매일 갱신",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "launch-waitlist": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Stand up a single waitlist signup for the next product behind the launch teaser, with every signup tagged by source channel so the launch starts with a measured list.",
    "briefKo": "차기 제품 런칭 티저 뒤에 웨이트리스트 가입 폼 하나를 세우고, 모든 가입에 유입 채널 표시를 남겨 런칭이 측정된 리스트로 시작하게 합니다.",
    "kpi": "Waitlist signups by source channel",
    "kpiKo": "유입 채널별 웨이트리스트 가입 수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "launch-teaser": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Produce three 15-second teasers for the new product from one shoot and post them with the waitlist link, reusing the same make-it-yourself approach as the UGC ads.",
    "briefKo": "한 번의 촬영으로 신제품 15초 티저 세 편을 만들어 웨이트리스트 링크와 게시합니다. UGC 광고와 같은 직접 제작 방식을 씁니다.",
    "kpi": "Views and waitlist signups driven by teaser posts",
    "kpiKo": "티저 조회수와 티저를 통한 웨이트리스트 가입",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  }
};
