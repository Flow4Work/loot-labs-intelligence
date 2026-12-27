type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "funnel-read",
    "name": [
      "Weekly funnel read",
      "주간 퍼널 리딩"
    ],
    "steps": [
      "Pull CAC, LTV, payback and the live tests every Monday, mark which funnel stage is the constraint this week, and post what to stop, scale or start.",
      "매주 월요일 CAC·LTV·회수 기간과 진행 중인 실험을 뽑아 이번 주 병목 단계를 표시하고, 중단·확대·시작할 일을 공유한다."
    ],
    "measurement": [
      "Weekly review posted with one stop, scale or start call",
      "중단·확대·시작 판단 1건이 담긴 주간 리뷰 게시 여부"
    ],
    "channels": [
      "analytics",
      "slack"
    ]
  },
  {
    "id": "experiment-loop",
    "name": [
      "Growth experiment loop",
      "성장 실험 루프"
    ],
    "steps": [
      "Write a one-line hypothesis with the CAC or LTV number it should move, get the test live in days, read the result against the baseline, then scale it or cut it.",
      "어떤 CAC·LTV 숫자를 움직일지 적은 가설 한 줄을 세우고 며칠 안에 테스트를 띄워 기준선에 대고 읽은 뒤 확대하거나 접는다."
    ],
    "measurement": [
      "Experiments live per month and share that beat the baseline",
      "월별 집행 실험 수와 기준선을 이긴 비율"
    ],
    "channels": [
      "experiment",
      "analytics",
      "docs"
    ]
  },
  {
    "id": "creator-deals",
    "name": [
      "Creator deal engine",
      "크리에이터 딜 운영"
    ],
    "steps": [
      "Source card creators whose audience buys, brief them with UGC scripts and shot lists, give each a tracked code and read the content on commerce rather than views.",
      "카드를 사는 시청자를 둔 크리에이터를 찾고 UGC 대본·컷 리스트로 브리핑한 뒤 전용 코드를 부여하고, 조회수가 아닌 구매 성과로 콘텐츠를 읽는다."
    ],
    "measurement": [
      "First purchases and CAC per creator code",
      "크리에이터 코드별 첫 구매 수와 CAC"
    ],
    "channels": [
      "instagram",
      "youtube",
      "analytics"
    ]
  },
  {
    "id": "lifecycle-crm",
    "name": [
      "Lifecycle and CRM loop",
      "라이프사이클·CRM 루프"
    ],
    "steps": [
      "Write and iterate the signup-to-first-order emails, push and referral or reward messages, and read each step on first and repeat purchase rate.",
      "가입부터 첫 주문까지의 이메일, 푸시, 추천·리워드 메시지를 쓰고 다듬으며 각 단계를 첫 구매·재구매율로 읽는다."
    ],
    "measurement": [
      "First purchase rate and repeat purchase rate by lifecycle step",
      "라이프사이클 단계별 첫 구매율과 재구매율"
    ],
    "channels": [
      "hubspot",
      "analytics"
    ]
  },
  {
    "id": "launch-sprint",
    "name": [
      "Zero-to-one launch sprint",
      "제로원 런칭 스프린트"
    ],
    "steps": [
      "For the next consumer product, stand up a waitlist with source tags, cut teasers and creator briefs from the same shoot, and pre-wire the events so launch week is measured from day one.",
      "차기 소비자 제품을 위해 유입 태그가 붙은 웨이트리스트를 세우고 같은 촬영에서 티저와 크리에이터 브리프를 뽑으며, 런칭 첫 주부터 측정되도록 이벤트를 미리 심는다."
    ],
    "measurement": [
      "Waitlist signups by source and teaser-attributed signups",
      "유입별 웨이트리스트 가입 수와 티저 기여 가입 수"
    ],
    "channels": [
      "webflow",
      "youtube",
      "analytics"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "funnel-read",
  "tracking-plan": "funnel-read",
  "cac-ltv-model": "funnel-read",
  "weekly-review": "funnel-read",
  "funnel-map": "funnel-read",
  "growth-backlog": "experiment-loop",
  "creator-shortlist": "creator-deals",
  "paid-test": "experiment-loop",
  "ugc-ad-scripts": "creator-deals",
  "aso-refresh": "launch-sprint",
  "community-seeding": "creator-deals",
  "landing-test": "experiment-loop",
  "first-purchase-flow": "experiment-loop",
  "lifecycle-emails": "lifecycle-crm",
  "web-to-app-test": "launch-sprint",
  "referral-test": "lifecycle-crm",
  "cac-dashboard": "funnel-read",
  "launch-waitlist": "launch-sprint",
  "launch-teaser": "launch-sprint"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
