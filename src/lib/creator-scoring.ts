import type {Entry} from './types';

// Creator Scout scoring for the workspace (creator records with scoutProgram = "loot-labs").
// Inputs are public data stored on the creator record plus its child `video` evidence rows.
// Unknown values stay unknown and are never scored.
export const perksProgram='loot-labs';
export const perksVersion='loot-labs-kol-v1';
const weights=[30,25,20,15,10];
const day=86400000;
const sampleWindow=270; // days of uploads used as evidence, counted back from the collection date
const activityWindow=90;

// Priority order: each upload counts for the first group it matches.
const groups=[
  ["디지털 팩 오프닝·립앤시핍","Digital Pack Opening & Rip-and-Ship",/digital\s+(?:pack|packs|card|cards|pack\s+opening)|rip\s*(?:&|and|n)\s*(?:ship|rip)|ripped\s+and\s+shipped|shipped\s+(?:to\s+)?(?:your|you|my)\s+door|live\s+card\s+rips?|pack\s+ripping|pack\s+rip\b|real\s+cards?,?\s+(?:shipped|ships)|packs?\s+(?:shipped|shipping)|delivered\s+to\s+your\s+door/i,"BOXED 팩 오프닝 라이브 + 크리에이터 전용 코드·첫 득템 보너스","BOXED pack-opening livestream with a creator-exclusive code and a first-pull bonus","core"],
  ["포켓몬 팩·박스 오프닝","Pokémon Pack & Box Openings",/pok[eé]mon|pikachu|charizard|umbreon|\betb\b|elite\s+trainer|booster\s*(?:box|pack|bundle|case|display)?|mystery\s+box|tin\s+(?:opening|display|collection)|pack\s+opening|opening\s+(?:a|an|my|the|this|some)?\s*(?:.*\s)?(?:box|boxes|packs?|cards?|collection|product|case|tins?)|surging\s+sparks|prismatic|obsidian\s+flames|evolving\s+skies|crown\s+zenith|pitch\s+black|storm\s+emeralda|30th\s+celebration|ascended\s+heroes|perfect\s+order|phantasmal\s+flames|mega\s+evolution|binder|graded\s+card|pulls?\b/i,"협찬 팩 오프닝 시리즈: 등급 카드 실물 배송 + 설명란 코드","Sponsored pack-opening series: real graded card shipped to the winner, code in description","core"],
  ["스포츠 카드 브레이크·박스 리뷰","Sports Card Breaks & Box Reviews",/sports\s*cards?|box\s*break|card\s*break|group\s*break|case\s*break|live\s+break|pyt\s+break|break\s+(?:replay|night)|panini|topps|prizm|optic\b|rookie\s*card|\bnfl\b|\bnba\b|\bmlb\b|football\s*(?:cards?|box|break|hobby)|basketball\s*(?:cards?|box|break)|baseball\s*(?:cards?|box|break)|hockey\s*(?:cards?|box|break)|soccer\s*(?:cards?|box|break)|hobby\s*box|blaster\s*box|mega\s*box|break\s*spot/i,"브레이크 나이트: 낮은 진입가의 BOXED 디지털 팩을 브레이크 시청자에게","Break-night takeover: BOXED digital packs as the low-buy-in entry for your break audience","core"],
  ["등급·슬랩 콘텐츠(PSA/CGC)","Grading & Slab Content (PSA/CGC)",/\bpsa\b|\bcgc\b|\bbgs\b|\bsgc\b|\btag\s+grading|graded\s+(?:card|cards|return|returns|gem)|card\s+grading|grading\s+(?:return|returns|service|company|haul|submission)|slab\b|slabs\b|gem\s*mint|grade\s+return|re-?holder|graded\s+\d|psa\s*10|grade\s+(?:it|this|these)\b/i,"등급 반환 공개: BOXED에서 라이브로 뽑고 PSA로 제출","Grade-return reveal: pull the card live on BOXED, then send it to PSA with the affiliate code funding","core"],
  ["카드 투자·플리핑·시세","Card Investing, Flipping & Market Talk",/invest|flipp|resell|market\s+(?:update|report|watch|analysis)|price\s+(?:check|guide|update|chart)|card\s+prices?|worth\s+(?:it|the\s+money)|worth\s*\$|profit|portfolio|ebay|card\s+show|selling\s+cards|buy\s*list|value\s+of|side\s*hustle|break\s+even|\$\s?\d[\d,]*\s*(?:vs|challenge|experiment|budget)|budget\s+challenge|expensive|cheapest|should\s+you\s+buy|buy\s+or\s+pass/i,"단위 경제 분석: BOXED 팩 기대값 vs 봉인 제품 실측","Unit-economics breakdown: expected value of BOXED packs vs sealed product, measured live","core"],
  ["TCG 오프닝·세트 리뷰(MTG·유희왕·원피스)","TCG Openings & Set Reviews (MTG, Yu-Gi-Oh, One Piece)",/magic[:\s-]*the\s+gathering|\bmtg\b|yu-?gi-?oh|yugioh|one\s*piece\s*(?:card|tcg|op|packs?|booster)?|\bop\d\d\b|deck\s*(?:list|profile|build|tech)|set\s+review|pull\s+rate|chase\s+card|core\s+set|modern\s+horizons|collector\s+booster|commander|pre-?release|draft\b|leader|\bmeta\b|box\s+brawl|booster\s+box\s+opening/i,"크로스 오프닝: TCG 시청자를 위한 BOXED 팩 예산 챌린지","Cross-hobby opening: a BOXED pack budget challenge for your TCG audience","strong"],
  ["컬렉션 쇼케이스·그레일 헌팅","Collection Showcase & Grail Hunting",/collection\b|grail|mail\s*day|binder|rarest|complete\s+(?:set|the)|holy\s+grail|best\s+pull|top\s+\d+|showcase|personal\s+collection|master\s+set|display|shelf|vault|favorite\s+cards|every\s+(?:single\s+)?(?:pok|charizard|card)|all\s+my|opened\s+all|set\s+complete|filling\s+the\s+binder/i,"그레일 헌팅: BOXED 팩에서 등급 카드 도전","Grail-hunt collab: chase a graded copy of your grail card through BOXED packs","adjacent"],
  ["카드숍·리셀러 비즈니스","Card Shop & Reseller Business",/card\s*shop|local\s+card|\blcs\b|vendor|booth|shop\s+owner|buying\s+(?:collections?|cards)|store\s+owner|wholesale|how\s+to\s+sell|start\s+a\s+(?:card|shop)|inventory|marketplace|selling\s+my|sold\s+my|trade\s+(?:night|binder)|trading\s+up/i,"샵 오너 특집: 샵 온라인 구매자를 위한 BOXED 추가 매출 채널","Store-owner feature: BOXED as a second revenue shelf for your shop's online buyers","adjacent"],
] as const;
type Group=typeof groups[number];
const strength=(g:Group):number=>g[5]==='core'?15:g[5]==='strong'?12:10;
const direct=/loot\s?labs|boxed\.gg|boxedgg|@boxedhq|boxed\s+hq|getboxed/i;
const competitor=/ripit|whatnot|ebay\s*live|panini\s*direct/i;

const paid=/#ad\b|#sponsored|paid partnership|paid promotion|sponsored by|thanks to .{0,40} for (?:sponsoring|the support)|brought to you by|제공|협찬|광고/i;
const format=/review|tutorial|walkthrough|comparison|\bvs\b|best \d|top \d|\d+ (?:ai |new )?(?:tools|apps)|how (?:to|i)|setup|guide|tested|trying|worth it|demo|roundup|stack|perks?|credits?|deals?|tips|prompts| 튜토리얼|사용법|活用|おすすめ|レビュー/i;
const platformBase:Record<string,number>={Substack:14,Podcast:14,Newsletter:14,Instagram:12,TikTok:12,Threads:11};

const coreMarkets=new Set(['US','CA','GB','AU','NZ','IE']);
const countryNames:Record<string,[string,string]>={US:['United States','미국'],CA:['Canada','캐나다'],GB:['United Kingdom','영국'],AU:['Australia','호주'],NZ:['New Zealand','뉴질랜드'],IE:['Ireland','아일랜드'],DE:['Germany','독일'],AT:['Austria','오스트리아'],CH:['Switzerland','스위스'],NL:['Netherlands','네덜란드'],BE:['Belgium','벨기에'],FR:['France','프랑스'],ES:['Spain','스페인'],IT:['Italy','이탈리아'],PT:['Portugal','포르투갈'],SE:['Sweden','스웨덴'],NO:['Norway','노르웨이'],DK:['Denmark','덴마크'],FI:['Finland','핀란드'],PL:['Poland','폴란드'],CZ:['Czechia','체코'],HU:['Hungary','헝가리'],RO:['Romania','루마니아'],UA:['Ukraine','우크라이나'],TR:['Turkey','튀르키예'],IL:['Israel','이스라엘'],AE:['United Arab Emirates','아랍에미리트'],SA:['Saudi Arabia','사우디아라비아'],EG:['Egypt','이집트'],ZA:['South Africa','남아프리카공화국'],NG:['Nigeria','나이지리아'],KE:['Kenya','케냐'],IN:['India','인도'],PK:['Pakistan','파키스탄'],BD:['Bangladesh','방글라데시'],LK:['Sri Lanka','스리랑카'],SG:['Singapore','싱가포르'],MY:['Malaysia','말레이시아'],PH:['Philippines','필리핀'],ID:['Indonesia','인도네시아'],VN:['Vietnam','베트남'],TH:['Thailand','태국'],JP:['Japan','일본'],KR:['South Korea','한국'],TW:['Taiwan','대만'],HK:['Hong Kong','홍콩'],CN:['China','중국'],MX:['Mexico','멕시코'],BR:['Brazil','브라질'],AR:['Argentina','아르헨티나'],CL:['Chile','칠레'],CO:['Colombia','콜롬비아'],PE:['Peru','페루'],RU:['Russia','러시아'],LT:['Lithuania','리투아니아'],EE:['Estonia','에스토니아'],MA:['Morocco','모로코'],GH:['Ghana','가나'],NP:['Nepal','네팔'],MM:['Myanmar','미얀마'],QA:['Qatar','카타르'],KZ:['Kazakhstan','카자흐스탄'],GE:['Georgia','조지아'],AZ:['Azerbaijan','아제르바이잔'],RS:['Serbia','세르비아'],BG:['Bulgaria','불가리아'],HR:['Croatia','크로아티아'],SK:['Slovakia','슬로바키아'],SI:['Slovenia','슬로베니아'],GR:['Greece','그리스'],LU:['Luxembourg','룩셈부르크'],IS:['Iceland','아이슬란드'],MT:['Malta','몰타'],CY:['Cyprus','키프로스']};
export function countryName(code:string,ko=false){const n=countryNames[code];return n?n[ko?1:0]:'';}

const numeric=(s?:string)=>s!=null&&s.trim()!==''&&Number.isFinite(+s)&&+s>=0?+s:null;
const round=(n:number)=>Math.round(n);
const validUrl=(s?:string)=>{try{const u=new URL(s||'');return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password}catch{return false}};
const median=(a:number[])=>{const s=[...a].sort((x,y)=>x-y),i=Math.floor(s.length/2);return s.length?(s.length%2?s[i]:(s[i-1]+s[i])/2):null;};
const text=(v:Entry)=>[v.fields.name,v.fields.description].filter(Boolean).join(' ');
const groupFor=(t:string)=>groups.find(g=>g[2].test(t));
const lastOf=(v:Entry[])=>v.map(x=>x.fields.published).filter(x=>Number.isFinite(Date.parse(x))).sort().at(-1)||'';

export function evaluatePerks(e:Entry,videos:Entry[],now=Date.now(),linked:Entry[]=[]){
 const f=e.fields;
 const anchor=Date.parse(f.collectedAt||'');
 const ref=Number.isFinite(anchor)?anchor:now;
 const subs=numeric(f.subscribers);
 const own=[...new Map(videos.filter(v=>v.parent===e.id&&!v.deleted&&validUrl(v.fields.url)&&v.fields.name).map(v=>[v.fields.sourceId||v.fields.url,v])).values()];
 const all=[...own,...linked.filter(v=>!v.deleted&&validUrl(v.fields.url)&&v.fields.name)];
 const dated=all.filter(v=>{const t=Date.parse(v.fields.published);return Number.isFinite(t)&&t<=ref&&t>=ref-sampleWindow*day;});
 const history=all.filter(v=>direct.test(text(v)));
 const sponsorship=history.filter(v=>/^yes$/i.test(v.fields.sponsored||'')||paid.test(text(v)));
 const recentPaid=sponsorship.some(v=>{const t=Date.parse(v.fields.published);return !Number.isFinite(t)||t>=ref-365*day;});
 const cap=sponsorship.length?(recentPaid?39:49):history.length?59:100;
 const titles=dated.map(v=>v.fields.name);
 const descriptions=dated.map(v=>(v.fields.description||'').slice(0,200));
 const hit=titles.map((t,i)=>{const g=groupFor(t+' '+descriptions[i]);return g?groups.indexOf(g):-1;});
 const counts=groups.map((_,i)=>hit.filter(h=>h===i).length);
 const top=counts.reduce((best,n,i)=>n>counts[best]?i:best,0);
 const bio=[f.biography,f.keywords,''].filter(Boolean).join(' ');
 const bioGroup=groupFor(bio);
 const curated=groups.find(g=>g[1]===f.category);
 const g=counts[top]>0?groups[top]:bioGroup||curated||groups[groups.length-1];
 const evidence=counts[top]>0;
 const relevant=counts.reduce((s,n)=>s+n,0);
 const tutorials=hit.reduce((s,h,i)=>s+(h>=0&&format.test(titles[i])?1:0),0);
 const dealContent=dated.some(v=>competitor.test(text(v)));
 const marketPts=coreMarkets.has(f.market)?4:f.market==='KR'?3:countryNames[f.market]?2:0;
 // Target fit: category strength + verified share of relevant uploads + core market.
 const target=Math.min(30,strength(g)+(evidence?Math.round(8*counts[top]/Math.max(1,titles.length))+Math.min(4,counts[top]):bioGroup?6:curated?4:0)+marketPts);
 // Content influence: median views of sampled uploads, or audience size when per-post views are not public.
 const samples=dated.filter(v=>v.fields.contentType!=='Livestream'&&numeric(v.fields.views)!==null).sort((a,b)=>Date.parse(b.fields.published)-Date.parse(a.fields.published)).slice(0,12);
 const vals=samples.map(v=>numeric(v.fields.views)!);
 const n=vals.length,md=median(vals),avg=n?round(vals.reduce((a,b)=>a+b,0)/n):null;
 const fromViews=n>=3&&md!==null;
 // Shorts lockups publish view counts but no dates; used only when dated long-form samples are insufficient and labelled as approximate.
 const shortsMedian=numeric(f.shortsMedianViews);
 const useShorts=!fromViews&&shortsMedian!==null&&shortsMedian>0;
 const byViews=fromViews||useShorts;
 const m=byViews?(fromViews?md:shortsMedian):subs;
 const reach=m===null?null:m>=1e6?15:m>=5e5?13:m>=1e5?11:m>=3e4?8:m>=1e4?6:m>=3e3?4:m>=1e3?2:m>0?1:0;
 const proxy=numeric(f.engagementRatio);
 let ratioPts=0,samplePts=0;
 if(fromViews){const r=md>=300&&subs!==null&&subs>=1000?md/subs:null;ratioPts=r===null?0:r>=.5?6:r>=.2?5:r>=.1?4:r>=.05?3:r>=.02?2:r>0?1:0;samplePts=n>=10?4:n>=5?3:2;}
 else if(useShorts){const r=subs!==null&&subs>0?shortsMedian/subs:null;ratioPts=r===null?0:r>=.5?6:r>=.2?5:r>=.1?4:r>=.05?3:r>=.02?2:r>0?1:0;const sn=numeric(f.shortsSample)||0;samplePts=sn>=10?4:sn>=5?3:2;}
 else if(proxy!==null&&m!==null){ratioPts=proxy>=.5?3:proxy>=.2?2:proxy>0?1:0;}
 const influence=reach===null?null:Math.min(25,reach+ratioPts+samplePts);
 // Use-case fit: review, tutorial and deal formats in recent uploads; profile positioning otherwise.
 const use=evidence?Math.min(20,(strength(g)>=15?7:6)+Math.min(10,tutorials*4)+Math.min(3,relevant)+(dealContent?4:0)):Math.min(15,(platformBase[f.platform]??8)+(format.test(bio)?3:0));
 // Execution readiness: public contact, recent activity, public rate.
 const last=lastOf(dated)||(Date.parse(f.lastPublished||'')<=ref?f.lastPublished||'':'');
 const contact=!!(f.contact||f.email||f.contactAvailable||f.bioContactAvailable||/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(f.biography||''));
 const active=!!(last&&Date.parse(last)>=ref-activityWindow*day);
 const execution=(contact?6:0)+(active?5:0)+(f.publicPrice||f.quote?4:0);
 // New acquisition opportunity: independent recent samples, reduced by prior Loot Labs content.
 const independent=dated.filter(v=>!history.includes(v));
 const novelty=history.length?0:independent.length>=10?10:independent.length>=5?7:independent.length>=3?4:null;
 const parts=[target,influence,use,execution,novelty];
 const coverage=parts.reduce<number>((s,x,i)=>s+(x===null?0:weights[i]??0),0),earned=parts.reduce<number>((s,x)=>s+(x??0),0);
 const valid=f.status==='Verified'&&validUrl(f.url)&&f.excluded!=='yes';
 const forcedScore=Number(f.scoreOverride); const qualified=evidence||!!bioGroup||!!curated||(Number.isFinite(forcedScore)&&forcedScore>0);
 // A profile whose reach is tiny on both signals cannot be an outreach priority regardless of fit.
 const reachCap=m!==null&&m<300&&(subs===null||subs<20000)?59:100;
 const computed=valid&&qualified&&target!==null&&influence!==null&&use!==null?Math.min(cap,reachCap,coverage===100?100:89,round(earned/coverage*100)):null; const score=Number.isFinite(forcedScore)&&forcedScore>0?Math.min(100,forcedScore):computed;
 const historyStatus=sponsorship.length?'paid':history.length?'covered':'not-found';
 const historyEn=sponsorship.length?'Prior Loot Labs sponsorship evidenced':history.length?'Prior Loot Labs content found':'No Loot Labs history found in collected content';
 const historyKo=sponsorship.length?'기존 Loot Labs 광고·협찬 근거 확인':history.length?'기존 Loot Labs 콘텐츠 확인':'수집 자료에서 Loot Labs 이력 미발견';
 const reasonEn=history.length?historyEn+' / Repeat outreach':dealContent?'Competitor deal content · comparison proposal':evidence||bioGroup?g[4]:'Related content unavailable';
 const reason=history.length?historyKo+' / 재협업 검토':dealContent?'경쟁 혜택 플랫폼 콘텐츠 · 비교 리뷰 제안':evidence||bioGroup?g[3]:'관련 콘텐츠를 확인할 수 없음';
 const related=[...history,...dated.filter((_,i)=>hit[i]>=0)].filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i).slice(0,3);
 // Plain facts behind each score part; kol-score-reason.ts turns them into the one-line explanation.
 const facts={strength:strength(g),top:counts[top],sampled:titles.length,relevant,tutorials,fitBasis:counts[top]>0?'uploads' as const:bioGroup?'bio' as const:curated?'category' as const:'none' as const,reachMode:fromViews?'views' as const:useShorts?'shorts' as const:m!==null?'subs' as const:'none' as const,reach:m,ratio:byViews&&m!==null&&subs!==null&&subs>0?m/subs:null,contact,active,last,publicRate:!!(f.publicPrice||f.quote),history:history.length,sponsored:sponsorship.length,dealContent,marketPts,computed,override:Number.isFinite(forcedScore)&&forcedScore>0?Math.min(100,forcedScore):null,cap:Math.min(cap,reachCap),groupEn:g[1],groupKo:g[0]};
 return {version:perksVersion,qualified,qualificationReason:qualified?'':'Relevance to Loot Labs unverified',category:g[0],categoryEn:g[1],method:g[3],methodEn:g[4],facts,avg:fromViews||!useShorts?avg:shortsMedian,median:m,ratio:byViews&&m!==null&&subs!==null&&subs>0?m/subs:proxy,n:fromViews?n:useShorts?(numeric(f.shortsSample)||0):n,format:fromViews?'Sampled recent uploads':useShorts?'Latest Shorts':'Audience size',approx:useShorts,last,subs,parts,coverage,earned,score,hasDirect:history.length>0,hasCompetitor:dealContent,related,reason,reasonEn,valid:valid&&qualified,titles:titles.join(' '),historyStatus,historyEn,historyKo,cap};
}
