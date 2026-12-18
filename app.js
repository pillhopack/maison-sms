/* MAISON SMS — 샘플 데이터, 다국어(한국어·English·中文), 화면 동작
   실습용: 실제 인증·AI·결제 없음 */

/* ---------- 미리보기 모드 ----------
   true  : 배포 전 확인용. 인증 없이 모든 화면과 PRIVATE 기능까지 볼 수 있다
   false : 배포용. 인증해야 큐레이션을 볼 수 있다 (배포 직전에 false로 바꾼다) */
const PREVIEW = true;

/* ---------- 다국어 문구 ---------- */

const I18N = {
  "preview.bar": {
    ko: "미리보기 모드 · 배포 전까지 인증 없이 모든 기능을 볼 수 있어요",
    en: "Preview mode · Every feature is open without verification until launch",
    zh: "预览模式 · 正式上线前，无需认证即可查看全部功能"
  },
  "preview.steps": {
    ko: "미리보기: 단계 번호를 누르면 각 단계 화면으로 바로 이동해요.",
    en: "Preview: tap a step number to jump straight to that screen.",
    zh: "预览：点击步骤编号即可直接跳转到该页面。"
  },

  "disc.title": { ko: "MAISON SMS의 서비스", en: "What MAISON SMS offers", zh: "MAISON SMS 的服务" },
  "f1.title": { ko: "학교·직장 인증", en: "School & work verification", zh: "学校·公司认证" },
  "f1.desc": { ko: ".edu 또는 회사 이메일로 인증한 회원만 모입니다.", en: "Only members verified by a .edu or company email.", zh: "仅限通过 .edu 或公司邮箱认证的会员。" },
  "f2.title": { ko: "AI 큐레이션", en: "AI curation", zh: "AI 精选" },
  "f2.desc": { ko: "가치관·생활 리듬·지역을 바탕으로 매일 소개해 드려요.", en: "Daily introductions based on values, rhythm and location.", zh: "根据价值观、生活节奏与地区，每日为您推荐。" },
  "f3.title": { ko: "지역 필터", en: "Location filter", zh: "地区筛选" },
  "f3.desc": { ko: "캘리포니아부터 뉴욕까지, 가까운 분을 먼저 찾아요.", en: "From California to New York, meet people near you first.", zh: "从加州到纽约，优先找到离您近的人。" },
  "f4.title": { ko: "멤버십", en: "Membership", zh: "会员" },
  "f4.desc": { ko: "STANDARD는 무료, PRIVATE는 추천 이유와 필터까지.", en: "STANDARD is free; PRIVATE adds match reasons and filters.", zh: "STANDARD 免费，PRIVATE 还可查看推荐理由与筛选。" },
  "f.link": { ko: "자세히 보기 →", en: "View →", zh: "查看 →" },

  "title.verify": { ko: "MAISON SMS · 인증", en: "MAISON SMS · Verify", zh: "MAISON SMS · 认证" },
  "title.profile": { ko: "MAISON SMS · 오늘의 큐레이션", en: "MAISON SMS · Today's Curation", zh: "MAISON SMS · 今日精选" },

  "hero.title": { ko: "검증된 만남,<br>조용한 확신", en: "Verified introductions,<br>quiet confidence", zh: "经过认证的相遇，<br>从容的笃定" },
  "hero.lead": {
    ko: "학교 또는 직장 이메일로 인증한 분들만<br>서로를 소개받습니다.",
    en: "Only members verified by a school or work email<br>are introduced to one another.",
    zh: "只有通过学校或公司邮箱认证的会员，<br>才会被彼此介绍。"
  },

  "step.1": { ko: "이메일 입력", en: "Email", zh: "输入邮箱" },
  "step.2": { ko: "코드 확인", en: "Code", zh: "确认验证码" },
  "step.3": { ko: "인증 완료", en: "Verified", zh: "认证完成" },

  "tab.school": { ko: "학교 이메일", en: "School email", zh: "学校邮箱" },
  "tab.company": { ko: "회사 이메일", en: "Work email", zh: "公司邮箱" },
  "label.school": { ko: "학교 이메일 (.edu)", en: "School email (.edu)", zh: "学校邮箱 (.edu)" },
  "label.company": { ko: "회사 이메일", en: "Work email", zh: "公司邮箱" },
  "hint.school": { ko: "미국 대학의 .edu 주소만 인증할 수 있어요.", en: "Only U.S. university .edu addresses can be verified.", zh: "仅支持美国大学的 .edu 邮箱认证。" },
  "hint.company": { ko: "개인 메일(Gmail 등)이 아닌 회사 도메인 주소로 인증해 주세요.", en: "Please use your company domain, not a personal address like Gmail.", zh: "请使用公司域名邮箱，而非 Gmail 等个人邮箱。" },

  "err.format": { ko: "이메일 형식을 확인해 주세요.", en: "Please check the email format.", zh: "请检查邮箱格式。" },
  "err.school": { ko: "학교 인증은 .edu로 끝나는 주소만 가능해요.", en: "School verification requires an address ending in .edu.", zh: "学校认证仅支持以 .edu 结尾的邮箱。" },
  "err.company": { ko: "개인 메일이나 학교 메일이 아닌 회사 메일을 입력해 주세요.", en: "Please enter a work email, not a personal or school address.", zh: "请输入公司邮箱，而非个人或学校邮箱。" },
  "err.code": { ko: "6자리 숫자를 입력해 주세요.", en: "Please enter 6 digits.", zh: "请输入 6 位数字。" },

  "btn.send": { ko: "· 인증 코드 보내기", en: "", zh: "· 发送验证码" },
  "btn.verify": { ko: "· 인증하기", en: "", zh: "· 验证" },
  "btn.view": { ko: "· 큐레이션 보기", en: "", zh: "· 查看精选" },
  "btn.gate": { ko: "· 인증하러 가기", en: "", zh: "· 前往认证" },
  "btn.upgrade": { ko: "· 업그레이드", en: "", zh: "· 升级" },
  "btn.member": { ko: "· 이용 중", en: "", zh: "· 使用中" },

  "sent": {
    ko: "<strong>{email}</strong> 주소로 6자리 코드를 보냈어요.<br>실습용 화면이라 실제 메일은 보내지 않아요. 아무 6자리 숫자나 입력해 주세요.",
    en: "We sent a 6-digit code to <strong>{email}</strong>.<br>This is a practice demo, so no email is actually sent. Enter any 6 digits.",
    zh: "我们已向 <strong>{email}</strong> 发送 6 位验证码。<br>这是练习用页面，不会真正发送邮件。请输入任意 6 位数字。"
  },
  "label.code": { ko: "인증 코드", en: "Verification code", zh: "验证码" },
  "link.back": { ko: "이메일 다시 입력하기", en: "Use a different email", zh: "重新输入邮箱" },
  "badge.verified": { ko: "· 인증됨", en: "", zh: "· 已认证" },
  "done.title": { ko: "인증이 완료되었습니다", en: "You are verified", zh: "认证已完成" },
  "done.text": {
    ko: "@{domain} {kind} 인증이 확인되었어요. 오늘의 큐레이션을 확인해 보세요.",
    en: "Your {kind} email @{domain} has been verified. Take a look at today's curation.",
    zh: "已确认 @{domain} 的{kind}认证。请查看今日精选。"
  },
  "kind.school": { ko: "학교", en: "school", zh: "学校" },
  "kind.company": { ko: "직장", en: "work", zh: "公司" },
  "link.reset": { ko: "인증 초기화", en: "Reset verification", zh: "重置认证" },

  "footer.verify": { ko: "실습용 시안입니다. 실제 인증, 실제 AI, 실제 결제가 이루어지지 않아요.", en: "Practice demo. No real verification, AI or payment takes place.", zh: "练习用演示页面，不进行真实认证、AI 或付款。" },
  "footer.profile": { ko: "실습용 시안입니다. 모든 프로필은 가상의 인물이에요.", en: "Practice demo. All profiles are fictional.", zh: "练习用演示页面，所有资料均为虚构人物。" },

  "gate.title": { ko: "인증한 회원만<br>볼 수 있어요", en: "For verified<br>members only", zh: "仅限认证会员<br>查看" },
  "gate.text": { ko: "학교 또는 회사 이메일로 먼저 인증해 주세요.", en: "Please verify with your school or work email first.", zh: "请先使用学校或公司邮箱完成认证。" },

  "member.title": { ko: "오늘의 소개를 준비했어요", en: "Your introductions for today", zh: "今日的介绍已为您备好" },
  "member.aff": { ko: "@{domain} · {kind} 인증", en: "@{domain} · {kind} verified", zh: "@{domain} · {kind}认证" },
  "tier.label": { ko: "내 등급 (실습용 전환)", en: "My tier (demo switch)", zh: "我的等级（演示切换）" },

  "cur.title": { ko: "오늘의 큐레이션", en: "Today's Curation", zh: "今日精选" },
  "cur.lead.private": { ko: "AI가 가치관·생활 리듬·지역을 바탕으로 고른 오늘의 소개입니다.", en: "Today's introductions, selected by AI based on values, daily rhythm and location.", zh: "AI 根据价值观、生活节奏与所在地区为您挑选的今日介绍。" },
  "cur.lead.standard": { ko: "STANDARD 멤버십은 하루 한 분을 소개해 드려요.", en: "STANDARD membership includes one introduction a day.", zh: "STANDARD 会员每天为您介绍一位。" },
  "filter.note": { ko: "지역 필터는 PRIVATE 멤버십에서 사용할 수 있어요.", en: "Location filters are available with PRIVATE membership.", zh: "地区筛选仅限 PRIVATE 会员使用。" },
  "region.all": { ko: "전체", en: "All", zh: "全部" },
  "empty": { ko: "이 지역에는 오늘 소개할 분이 없어요.", en: "No introductions in this area today.", zh: "该地区今日暂无介绍。" },

  "card.school": { ko: "학교", en: "School", zh: "学校" },
  "card.company": { ko: "직장", en: "Work", zh: "公司" },
  "card.role": { ko: "소속", en: "Role", zh: "身份" },
  "card.city": { ko: "지역", en: "City", zh: "地区" },
  "card.badge": { ko: "· {kind} 인증", en: "", zh: "· {kind}认证" },
  "card.locked": { ko: "잠긴 프로필", en: "Locked profile", zh: "已锁定的资料" },
  "lock.text": { ko: "PRIVATE 멤버십에서<br>추천 이유와 함께 공개돼요.", en: "Revealed with the reason for<br>the match in PRIVATE.", zh: "升级 PRIVATE 会员后，<br>将连同推荐理由一起公开。" },

  "plans.title": { ko: "멤버십 비교", en: "Compare Memberships", zh: "会员对比" },
  "plan.free": { ko: "무료", en: "Free", zh: "免费" },
  "plan.price": { ko: "월 $29 (예시)", en: "$29 / month (sample)", zh: "每月 $29（示例）" },
  "row.1": { ko: "학교·직장 인증", en: "School & work verification", zh: "学校·公司认证" },
  "row.2": { ko: "하루 AI 큐레이션", en: "Daily AI curation", zh: "每日 AI 精选" },
  "row.3": { ko: "추천 이유 보기", en: "Reason for the match", zh: "查看推荐理由" },
  "row.4": { ko: "지역 필터", en: "Location filter", zh: "地区筛选" },
  "row.5": { ko: "조건 맞춤 큐레이션", en: "Preference-based curation", zh: "按条件定制精选" },
  "val.inc": { ko: "포함", en: "Included", zh: "包含" },
  "val.one": { ko: "1명", en: "1 person", zh: "1 位" },
  "val.eight": { ko: "최대 8명", en: "Up to 8", zh: "最多 8 位" },
  "plans.note": { ko: "실습용 화면이라 실제 결제 없이 등급만 바뀌어요.", en: "This is a demo: the tier changes without any real payment.", zh: "这是演示页面，不会真实付款，只会切换等级。" },

  "toast.private": { ko: "PRIVATE 멤버십으로 전환되었어요. (실습: 실제 결제 없음)", en: "Switched to PRIVATE membership. (Demo: no real payment)", zh: "已切换为 PRIVATE 会员。（演示：无真实付款）" },
  "toast.standard": { ko: "STANDARD 멤버십으로 전환되었어요.", en: "Switched to STANDARD membership.", zh: "已切换为 STANDARD 会员。" },

  /* 메인 페이지: 신뢰 문구, 브랜드 문장, 약속, 질문, 푸터 */
  "trust.1": { ko: "학교·직장 이메일 인증", en: "School & work email verification", zh: "学校·公司邮箱认证" },
  "trust.2": { ko: "가치관 기반 AI 큐레이션", en: "Values-based AI curation", zh: "基于价值观的 AI 精选" },
  "trust.3": { ko: "한국어 · English · 中文 지원", en: "Korean · English · Chinese", zh: "支持韩语 · 英语 · 中文" },
  "quote.text": {
    ko: "좋은 만남은<br>확인된 신뢰에서 시작됩니다.",
    en: "Every meaningful introduction<br>begins with verified trust.",
    zh: "美好的相遇，<br>始于被确认的信任。"
  },
  "promise.title": { ko: "세 가지 약속", en: "Three promises", zh: "三项承诺" },
  "p1.t": { ko: "검증", en: "Verified", zh: "认证" },
  "p1.d": { ko: "학교 또는 회사 이메일로 인증한 분만 소개해요. 인증하지 않은 계정은 큐레이션에 나타나지 않아요.", en: "We only introduce members verified by school or work email. Unverified accounts never appear in curation.", zh: "只介绍通过学校或公司邮箱认证的会员。未认证账号不会出现在精选中。" },
  "p2.t": { ko: "프라이버시", en: "Privacy", zh: "隐私" },
  "p2.d": { ko: "인증에 쓴 이메일 주소는 보관하지 않고, 학교·회사 도메인만 확인해요.", en: "We don't keep the email address you verify with, only the school or company domain.", zh: "我们不保存用于认证的邮箱地址，只确认学校或公司域名。" },
  "p3.t": { ko: "안전", en: "Safety", zh: "安全" },
  "p3.d": { ko: "컨시어지가 첫 만남 전에 꼭 확인할 안전 수칙을 알려 드려요.", en: "Your concierge walks you through safety essentials before a first meeting.", zh: "礼宾顾问会在初次见面前提醒您必要的安全守则。" },
  "faq.title": { ko: "자주 묻는 질문", en: "Frequently asked", zh: "常见问题" },
  "q1": { ko: "누가 가입할 수 있나요?", en: "Who can join?", zh: "谁可以加入？" },
  "a1": { ko: "미국에 있는 한인 성인으로, 미국 대학의 .edu 이메일이나 회사 이메일로 인증할 수 있는 분이면 가입할 수 있어요.", en: "Korean adults in the U.S. who can verify with a U.S. university .edu email or a company email.", zh: "在美国的韩裔成年人，能用美国大学 .edu 邮箱或公司邮箱完成认证即可加入。" },
  "q2": { ko: "인증 이메일은 어떻게 다뤄지나요?", en: "How is my verification email handled?", zh: "认证邮箱如何处理？" },
  "a2": { ko: "인증이 끝나면 이메일 주소는 저장하지 않고 도메인만 남겨요. 프로필에는 학교·회사 이름만 표시돼요.", en: "Once verified, we keep only the domain, not your address. Your profile shows just your school or company name.", zh: "认证完成后只保留域名，不保存邮箱地址。资料中仅显示学校或公司名称。" },
  "q3": { ko: "STANDARD와 PRIVATE는 무엇이 다른가요?", en: "What's the difference between STANDARD and PRIVATE?", zh: "STANDARD 与 PRIVATE 有何不同？" },
  "a3": { ko: "STANDARD는 하루 한 분을 무료로 소개받아요. PRIVATE는 하루 최대 12분, 추천 이유, 지역 필터, AI 컨시어지와 첫 메시지 제안을 이용할 수 있어요.", en: "STANDARD introduces one person a day for free. PRIVATE adds up to 12 a day, match reasons, location filters, the AI concierge and first-message ideas.", zh: "STANDARD 每天免费介绍一位。PRIVATE 每天最多十二位，并提供推荐理由、地区筛选、AI 礼宾顾问与开场白建议。" },
  "q4": { ko: "어느 지역에서 이용할 수 있나요?", en: "Where is it available?", zh: "哪些地区可以使用？" },
  "a4": { ko: "미국 전역에서 이용할 수 있어요. 지역 필터는 캘리포니아, 뉴욕, 워싱턴, 매사추세츠, 텍사스를 지원해요.", en: "Anywhere in the U.S. Location filters currently cover California, New York, Washington, Massachusetts and Texas.", zh: "全美均可使用。地区筛选目前支持加州、纽约、华盛顿、马萨诸塞和得克萨斯。" },
  "footer.tag": { ko: "미국 한인을 위한 인증 기반 만남", en: "Verified introductions for Koreans in America", zh: "为在美韩裔打造的认证交友" },

  /* 프로필: 오늘의 요약 */
  "g.today": { ko: "오늘의 소개", en: "Today's introductions", zh: "今日介绍" },
  "g.likes": { ko: "보낸 관심", en: "Interests sent", zh: "已表达好感" },
  "g.next": { ko: "다음 큐레이션까지", en: "Next curation in", zh: "距下次精选" },

  /* 멤버십: 결제 주기, 요금제 카드, 결제 안내 */
  "plans.lead": { ko: "무료로 시작하고, 원할 때 PRIVATE로 업그레이드하세요.", en: "Start free, and upgrade to PRIVATE whenever you're ready.", zh: "免费开始，随时升级为 PRIVATE。" },
  "bill.monthly": { ko: "월간", en: "Monthly", zh: "按月" },
  "bill.annual": { ko: "연간", en: "Annual", zh: "按年" },
  "bill.save": { ko: "33% 절약", en: "Save 33%", zh: "节省 33%" },
  "plans.compare": { ko: "혜택 자세히 비교", en: "Compare all benefits", zh: "详细对比" },
  "val.twelve": { ko: "최대 12명", en: "Up to 12", zh: "最多 12 位" },
  "row.like": { ko: "관심 보내기", en: "Send interest", zh: "表达好感" },
  "pc.std.desc": { ko: "인증 회원으로 하루 한 분을 소개받아요.", en: "Verified membership with one introduction a day.", zh: "以认证会员身份，每天获得一位介绍。" },
  "pc.pri.desc": { ko: "AI가 고른 하루 최대 12분, 추천 이유, 컨시어지까지.", en: "Up to 12 AI-curated introductions a day, with match reasons and a concierge.", zh: "每天最多 12 位 AI 精选介绍，附推荐理由与礼宾顾问。" },
  "pc.free": { ko: "무료", en: "Free", zh: "免费" },
  "pc.forever": { ko: "계속 무료로 이용", en: "Free, always", zh: "永久免费" },
  "pc.mo": { ko: "/ 월", en: "/ month", zh: "/ 月" },
  "pc.billedYear": { ko: "연 {total} 한 번 결제", en: "Billed {total} once a year", zh: "每年一次性支付 {total}" },
  "pc.billedMonth": { ko: "매월 결제, 언제든 해지", en: "Billed monthly, cancel anytime", zh: "按月付费，可随时取消" },
  "pc.trial": { ko: "첫 7일 무료 체험", en: "7-day free trial", zh: "首 7 天免费试用" },
  "pc.recommended": { ko: "추천", en: "Recommended", zh: "推荐" },
  "pc.current": { ko: "이용 중", en: "Current plan", zh: "当前方案" },
  "pc.toStd": { ko: "STANDARD로 변경", en: "Switch to STANDARD", zh: "切换为 STANDARD" },
  "pc.start": { ko: "7일 무료로 시작하기", en: "Start 7-day free trial", zh: "开始 7 天免费试用" },
  "f.verify": { ko: "학교·직장 인증 배지", en: "School & work verified badge", zh: "学校·公司认证徽章" },
  "f.one": { ko: "하루 1명 AI 큐레이션", en: "1 AI-curated introduction a day", zh: "每天 1 位 AI 精选" },
  "f.like": { ko: "관심 보내기", en: "Send interest", zh: "表达好感" },
  "f.twelve": { ko: "하루 최대 12명 AI 큐레이션", en: "Up to 12 AI-curated introductions a day", zh: "每天最多 12 位 AI 精选" },
  "f.reason": { ko: "추천 이유와 지역 필터", en: "Match reasons and location filters", zh: "推荐理由与地区筛选" },
  "f.cg": { ko: "AI 컨시어지 상담", en: "AI concierge", zh: "AI 礼宾顾问" },
  "f.first": { ko: "AI 첫 메시지 제안", en: "AI first-message ideas", zh: "AI 开场白建议" },
  "fine.1": { ko: "가격은 미국 달러(USD) 기준이며, 거주하는 주에 따라 판매세가 붙을 수 있어요.", en: "Prices are in USD. Sales tax may apply depending on your state.", zh: "价格以美元计，可能根据所在州加收销售税。" },
  "fine.2": { ko: "구독은 자동으로 갱신되며 언제든 해지할 수 있어요. 해지해도 이미 결제한 기간이 끝날 때까지 이용할 수 있어요.", en: "Subscriptions renew automatically and can be cancelled anytime. You keep access until the end of the paid period.", zh: "订阅自动续费，可随时取消。取消后仍可使用至已付费周期结束。" },
  "fine.3": { ko: "무료 체험이 끝나기 전에 해지하면 요금이 청구되지 않아요.", en: "Cancel before the free trial ends and you won't be charged.", zh: "在免费试用结束前取消，将不会扣费。" },
  "fine.4": { ko: "표시된 가격과 체험 기간은 예시예요. 이 화면에서는 실제 결제가 이루어지지 않아요.", en: "Prices and trial length shown are examples. No real payment takes place on this page.", zh: "所示价格与试用期均为示例，本页面不会进行真实付款。" },

  "row.6": { ko: "AI 컨시어지", en: "AI concierge", zh: "AI 礼宾顾问" },
  "row.7": { ko: "AI 첫 메시지 제안", en: "AI first-message ideas", zh: "AI 开场白建议" },

  /* 프로필 상세 */
  "card.view": { ko: "프로필 보기", en: "View profile", zh: "查看资料" },
  "detail.about": { ko: "소개", en: "About", zh: "简介" },
  "detail.first": { ko: "AI 첫 메시지 제안", en: "AI first-message idea", zh: "AI 开场白建议" },
  "detail.copy": { ko: "복사", en: "Copy", zh: "复制" },
  "detail.copied": { ko: "메시지를 복사했어요.", en: "Message copied.", zh: "已复制消息。" },
  "detail.like": { ko: "관심 보내기", en: "Send interest", zh: "表达好感" },
  "detail.liked": { ko: "관심 보냄", en: "Interest sent", zh: "已表达好感" },
  "detail.close": { ko: "닫기", en: "Close", zh: "关闭" },
  "detail.locked": { ko: "추천 이유와 AI 첫 메시지 제안은 PRIVATE 멤버십에서 볼 수 있어요.", en: "Match reasons and AI first-message ideas are available with PRIVATE.", zh: "推荐理由与 AI 开场白建议仅限 PRIVATE 会员查看。" },
  "toast.liked": { ko: "{name}님에게 관심을 보냈어요.", en: "Interest sent to {name}.", zh: "已向 {name} 表达好感。" },
  "toast.unliked": { ko: "{name}님에게 보낸 관심을 취소했어요.", en: "Interest to {name} withdrawn.", zh: "已取消对 {name} 的好感。" },
  "first.msg": {
    ko: "{name}님, 안녕하세요. 프로필의 '{tag}' 이야기가 눈에 들어왔어요. 최근에 가장 좋았던 순간이 궁금해요.",
    en: "Hi {name}, your love of {tag} caught my eye. What's the best {tag} moment you've had recently?",
    zh: "{name} 你好，看到你喜欢「{tag}」，很想知道你最近最难忘的一次体验是什么？"
  },

  /* AI 컨시어지 */
  "cg.title": { ko: "컨시어지", en: "Your Concierge", zh: "专属礼宾" },
  "cg.demo": {
    ko: "실습용 데모: 미리 준비한 답변이에요. 실제 서비스에서는 Claude API에 연결돼요.",
    en: "Practice demo: these are prepared answers. The live service connects to the Claude API.",
    zh: "练习演示：以下为预设回答。正式服务将连接 Claude API。"
  },
  "cg.hello": {
    ko: "안녕하세요, MAISON SMS 컨시어지예요. 오늘의 소개와 첫 만남 준비를 도와드릴게요. 아래에서 질문을 골라 주세요.",
    en: "Welcome to the MAISON SMS concierge. I can help with today's introductions and your first meeting. Choose a question below.",
    zh: "您好，这里是 MAISON SMS 礼宾顾问。我可以协助您了解今日介绍并准备初次见面。请在下方选择问题。"
  },
  "cg.placeholder": { ko: "메시지를 입력하세요", en: "Type a message", zh: "请输入消息" },
  "cg.locked": { ko: "AI 컨시어지는 PRIVATE 멤버십 전용이에요.", en: "The AI concierge is exclusive to PRIVATE members.", zh: "AI 礼宾顾问仅限 PRIVATE 会员使用。" },
  "cg.fallback": {
    ko: "데모에서는 아래 추천 질문에만 답할 수 있어요. 실제 서비스에서는 자유롭게 물어보실 수 있어요.",
    en: "In this demo I can only answer the suggested questions below. In the live service you can ask anything.",
    zh: "演示中仅能回答下方的推荐问题。正式服务中可以自由提问。"
  },
  "c.summary": { ko: "오늘 추천 요약해 줘", en: "Summarize today's picks", zh: "总结今日推荐" },
  "c.first": { ko: "첫 메시지 추천해 줘", en: "Suggest a first message", zh: "推荐一条开场白" },
  "c.date": { ko: "첫 만남 장소 추천", en: "Suggest a first-date spot", zh: "推荐初次见面地点" },
  "c.safety": { ko: "안전한 첫 만남 팁", en: "Safety tips for a first meeting", zh: "初次见面安全提示" },
  "r.summary": { ko: "오늘 가장 잘 맞는 세 분이에요.", en: "Here are your three strongest matches today.", zh: "以下是今天最契合的三位。" },
  "r.first": { ko: "{name}님에게 이렇게 시작해 보세요.", en: "Try opening with {name} like this.", zh: "可以这样和 {name} 开始对话：" },
  "r.date": {
    ko: "{name}님은 {city}에 계세요. 처음에는 조용한 카페에서 가볍게 시작하고, 두 분이 함께 좋아하는 '{tag}' 관련 장소로 이어 가면 대화가 자연스러워요. 첫 만남은 1시간 30분 정도가 부담 없어요.",
    en: "{name} is in {city}. Start light at a quiet café, then move on to a place related to {tag}, which you both enjoy. About 90 minutes is a comfortable length for a first meeting.",
    zh: "{name} 在 {city}。建议先在安静的咖啡馆轻松见面，再去与你们共同喜欢的「{tag}」相关的地方。初次见面约 90 分钟最为轻松。"
  },
  "r.safety": { ko: "첫 만남 전에 확인해 주세요.", en: "Before your first meeting:", zh: "初次见面前请确认：" },
  "s.1": { ko: "사람이 많은 공공장소에서 만나요.", en: "Meet in a busy public place.", zh: "在人多的公共场所见面。" },
  "s.2": { ko: "이동은 각자 해요.", en: "Arrange your own transport.", zh: "各自安排交通。" },
  "s.3": { ko: "약속 장소와 시간을 가까운 사람에게 알려 두세요.", en: "Share the time and place with someone you trust.", zh: "把时间和地点告诉信任的人。" },
  "s.4": { ko: "불편한 점이 있으면 언제든 신고해 주세요. 인증 회원이라도 마찬가지예요.", en: "Report anything that feels wrong, even with verified members.", zh: "如有不适请随时举报，认证会员也不例外。" }
};

/* ---------- 샘플 자기소개 (가상의 인물) ---------- */

const ABOUT = {
  jiyoon: { ko: "연구실과 미술관 사이를 오가는 주말을 좋아해요. 와인 한 잔과 함께 천천히 나누는 대화를 기대해요.", en: "I split my weekends between the lab and the museum. Looking forward to slow conversations over a glass of wine.", zh: "我的周末往返于实验室和美术馆之间。期待一边品酒一边慢慢聊天。" },
  dohyun: { ko: "아침 러닝과 핸드드립 커피로 하루를 시작해요. 재즈 바에서 이야기 나눌 분을 찾고 있어요.", en: "I start my day with a morning run and pour-over coffee. Looking for someone to talk with at a jazz bar.", zh: "我用晨跑和手冲咖啡开启一天。想找一个能在爵士酒吧聊天的人。" },
  seoyeon: { ko: "뉴욕에서 일과 삶의 균형을 찾는 중이에요. 직접 만든 요리를 나누는 저녁을 좋아해요.", en: "Finding my balance between work and life in New York. I love evenings sharing home-cooked meals.", zh: "在纽约寻找工作与生活的平衡。喜欢分享亲手做的晚餐。" },
  minjun: { ko: "주말이면 카메라를 들고 시애틀 근교의 산길을 걸어요. 책 이야기를 나눌 수 있는 분이면 좋겠어요.", en: "On weekends I hike the trails outside Seattle with my camera. I'd love someone to talk books with.", zh: "周末会带着相机去西雅图近郊徒步。希望能遇到可以聊书的人。" },
  haeun: { ko: "평일엔 데이터를, 주말엔 테니스 공을 쫓아요. 브런치 맛집 목록을 함께 채워 갈 분을 기다려요.", en: "Data on weekdays, tennis balls on weekends. Waiting for someone to build a brunch list with me.", zh: "工作日追数据，周末追网球。等待一起打卡早午餐的人。" },
  junseo: { ko: "실험이 잘 풀린 날엔 빵을 구워요. 조용하지만 깊은 대화를 좋아해요.", en: "When an experiment goes well, I bake bread. I enjoy quiet but deep conversations.", zh: "实验顺利的日子，我会烤面包。喜欢安静却有深度的对话。" },
  yerin: { ko: "오스틴의 라이브 공연장을 찾아다니는 게 취미예요. 새로운 곳을 함께 탐험할 분을 만나고 싶어요.", en: "I love hunting for live music venues in Austin. Hoping to meet someone to explore new places with.", zh: "爱在奥斯汀寻找现场音乐演出。希望遇到一起探索新地方的人。" },
  woojin: { ko: "주말 골프와 새로운 레스토랑 탐방을 즐겨요. 진지하고 따뜻한 관계를 바라요.", en: "I enjoy weekend golf and discovering new restaurants. Hoping for a serious, warm relationship.", zh: "喜欢周末打高尔夫、探索新餐厅。期待一段认真而温暖的关系。" },
  sua: { ko: "주말엔 도자기 공방에서 손으로 무언가를 만들어요. 필름 카메라로 함께 산책할 분을 찾고 있어요.", en: "On weekends I make things by hand at a pottery studio. Looking for someone to take film-camera walks with.", zh: "周末会在陶艺工作室亲手做些东西。想找一个愿意带着胶片相机一起散步的人。" },
  jiho: { ko: "새벽엔 찰스강에서 조정을 하고, 밤엔 기타를 쳐요. 와인 한 잔과 긴 대화를 좋아해요.", en: "Rowing on the Charles at dawn, guitar at night. I love a glass of wine and a long conversation.", zh: "清晨在查尔斯河划赛艇，夜里弹吉他。喜欢一杯葡萄酒配一场长谈。" },
  nayeon: { ko: "평일은 숫자와 씨름하지만 주말엔 발레 공연과 작은 서점을 찾아다녀요.", en: "Weekdays are all numbers, but weekends are for the ballet and small bookstores.", zh: "工作日与数字打交道，周末则去看芭蕾、逛小书店。" },
  taeyoon: { ko: "텍사스 바비큐를 직접 연구 중이에요. 겨울엔 스노보드 여행을 꼭 떠나요.", en: "I'm perfecting my own Texas barbecue. Every winter I take a snowboarding trip.", zh: "正在钻研自己的德州烧烤。每年冬天一定会去滑雪旅行。" }
};

/* ---------- 샘플 데이터 (모두 가상의 인물) ---------- */

const PROFILES = [
  {
    initial: "J", name: { ko: "지윤", rom: "Jiyoon" }, age: 27, type: "school",
    org: "Stanford University", city: "Palo Alto", region: "CA", tone: 1, match: 94,
    role: { ko: "컴퓨터과학 박사과정", en: "PhD, Computer Science", zh: "计算机科学博士" },
    tags: { ko: ["와인", "필라테스", "전시"], en: ["Wine", "Pilates", "Exhibitions"], zh: ["葡萄酒", "普拉提", "看展"] },
    reason: {
      ko: "같은 베이 에어리어에 살고, 주말 전시 관람이라는 취미가 겹쳐요.",
      en: "You both live in the Bay Area and enjoy weekend gallery visits.",
      zh: "你们都住在湾区，也都喜欢周末看展。"
    }
  },
  {
    initial: "D", name: { ko: "도현", rom: "Dohyun" }, age: 30, type: "company",
    org: "Google", city: "Mountain View", region: "CA", tone: 2, match: 91,
    role: { ko: "소프트웨어 엔지니어", en: "Software Engineer", zh: "软件工程师" },
    tags: { ko: ["러닝", "커피", "재즈"], en: ["Running", "Coffee", "Jazz"], zh: ["跑步", "咖啡", "爵士"] },
    reason: {
      ko: "생활 리듬이 비슷하고, 대화 성향 설문 결과가 잘 맞아요.",
      en: "Similar daily rhythms and a strong match on the conversation-style survey.",
      zh: "生活节奏相近，沟通风格问卷结果也高度契合。"
    }
  },
  {
    initial: "S", name: { ko: "서연", rom: "Seoyeon" }, age: 26, type: "school",
    org: "Columbia University", city: "New York", region: "NY", tone: 3, match: 89,
    role: { ko: "경영학 석사(MBA)", en: "MBA Candidate", zh: "工商管理硕士 (MBA)" },
    tags: { ko: ["요리", "뮤지컬", "여행"], en: ["Cooking", "Musicals", "Travel"], zh: ["烹饪", "音乐剧", "旅行"] },
    reason: {
      ko: "가치관 문항에서 가족과 커리어의 균형을 똑같이 중요하게 꼽았어요.",
      en: "You both ranked balancing family and career as equally important.",
      zh: "在价值观问题中，你们都同样重视家庭与事业的平衡。"
    }
  },
  {
    initial: "M", name: { ko: "민준", rom: "Minjun" }, age: 29, type: "company",
    org: "Microsoft", city: "Seattle", region: "WA", tone: 4, match: 87,
    role: { ko: "프로덕트 매니저", en: "Product Manager", zh: "产品经理" },
    tags: { ko: ["하이킹", "사진", "독서"], en: ["Hiking", "Photography", "Reading"], zh: ["徒步", "摄影", "阅读"] },
    reason: {
      ko: "자연 속 활동을 좋아하는 점과 대화 스타일이 비슷해요.",
      en: "A shared love of the outdoors and a similar conversation style.",
      zh: "都热爱户外活动，聊天风格也很相似。"
    }
  },
  {
    initial: "H", name: { ko: "하은", rom: "Haeun" }, age: 28, type: "company",
    org: "Meta", city: "Menlo Park", region: "CA", tone: 1, match: 86,
    role: { ko: "데이터 사이언티스트", en: "Data Scientist", zh: "数据科学家" },
    tags: { ko: ["테니스", "브런치", "클래식"], en: ["Tennis", "Brunch", "Classical music"], zh: ["网球", "早午餐", "古典乐"] },
    reason: {
      ko: "운동을 꾸준히 하는 생활 습관과 주말 계획 스타일이 맞아요.",
      en: "Consistent workout habits and a similar approach to weekend plans.",
      zh: "都有规律运动的习惯，周末安排方式也很合拍。"
    }
  },
  {
    initial: "J", name: { ko: "준서", rom: "Junseo" }, age: 31, type: "school",
    org: "MIT", city: "Cambridge", region: "MA", tone: 2, match: 84,
    role: { ko: "기계공학 박사후연구원", en: "Postdoc, Mechanical Engineering", zh: "机械工程博士后" },
    tags: { ko: ["보드게임", "베이킹", "등산"], en: ["Board games", "Baking", "Trekking"], zh: ["桌游", "烘焙", "登山"] },
    reason: {
      ko: "차분한 대화를 선호하고, 장거리 만남에도 열려 있다고 답했어요.",
      en: "Prefers calm conversations and is open to long-distance dating.",
      zh: "喜欢平和的交流，也愿意接受异地交往。"
    }
  },
  {
    initial: "Y", name: { ko: "예린", rom: "Yerin" }, age: 25, type: "school",
    org: "University of Texas at Austin", city: "Austin", region: "TX", tone: 3, match: 82,
    role: { ko: "전기공학 석사과정", en: "MS, Electrical Engineering", zh: "电气工程硕士" },
    tags: { ko: ["라이브 음악", "카페", "요가"], en: ["Live music", "Cafés", "Yoga"], zh: ["现场音乐", "咖啡馆", "瑜伽"] },
    reason: {
      ko: "새로운 곳 탐방을 좋아하고, 원하는 만남의 속도가 비슷해요.",
      en: "You both love exploring new places and prefer a similar pace.",
      zh: "都喜欢探索新地方，期待的交往节奏也相近。"
    }
  },
  {
    initial: "W", name: { ko: "우진", rom: "Woojin" }, age: 32, type: "company",
    org: "Amazon", city: "New York", region: "NY", tone: 4, match: 80,
    role: { ko: "시니어 엔지니어", en: "Senior Engineer", zh: "高级工程师" },
    tags: { ko: ["골프", "미식", "영화"], en: ["Golf", "Fine dining", "Film"], zh: ["高尔夫", "美食", "电影"] },
    reason: {
      ko: "같은 도시에 살고, 진지한 관계를 원한다는 목표가 같아요.",
      en: "You live in the same city and share the goal of a serious relationship.",
      zh: "住在同一座城市，也都希望认真发展一段关系。"
    }
  },
  {
    initial: "S", name: { ko: "수아", rom: "Sua" }, age: 27, type: "company",
    org: "Apple", city: "Cupertino", region: "CA", tone: 3, match: 79,
    role: { ko: "UX 디자이너", en: "UX Designer", zh: "UX 设计师" },
    tags: { ko: ["도자기 공방", "필름 카메라", "산책"], en: ["Pottery", "Film photography", "Long walks"], zh: ["陶艺", "胶片摄影", "散步"] },
    reason: {
      ko: "디자인과 전시를 좋아하는 감성이 비슷하고, 같은 베이 에어리어에 살아요.",
      en: "A shared eye for design and exhibitions, and you both live in the Bay Area.",
      zh: "对设计与展览有相似的审美，也都住在湾区。"
    }
  },
  {
    initial: "J", name: { ko: "지호", rom: "Jiho" }, age: 28, type: "school",
    org: "Harvard University", city: "Cambridge", region: "MA", tone: 4, match: 78,
    role: { ko: "로스쿨 (J.D.) 과정", en: "J.D. Candidate", zh: "法学博士 (J.D.) 在读" },
    tags: { ko: ["조정", "클래식 기타", "와인"], en: ["Rowing", "Classical guitar", "Wine"], zh: ["赛艇", "古典吉他", "葡萄酒"] },
    reason: {
      ko: "와인을 즐기는 취향이 같고, 대화에서 깊이를 중요하게 생각한다고 답했어요.",
      en: "You share a taste for wine and both value depth in conversation.",
      zh: "都喜欢葡萄酒，也都重视有深度的交流。"
    }
  },
  {
    initial: "N", name: { ko: "나연", rom: "Nayeon" }, age: 29, type: "company",
    org: "Goldman Sachs", city: "New York", region: "NY", tone: 1, match: 77,
    role: { ko: "투자 애널리스트", en: "Investment Analyst", zh: "投资分析师" },
    tags: { ko: ["발레", "독립 서점", "와인 바"], en: ["Ballet", "Indie bookstores", "Wine bars"], zh: ["芭蕾", "独立书店", "葡萄酒吧"] },
    reason: {
      ko: "바쁜 일정 속에서도 주말 문화생활을 꼭 챙긴다는 점이 같아요.",
      en: "You both make time for culture on weekends, however busy the week.",
      zh: "无论工作多忙，你们都会在周末留出时间享受文化生活。"
    }
  },
  {
    initial: "T", name: { ko: "태윤", rom: "Taeyoon" }, age: 30, type: "company",
    org: "Tesla", city: "Austin", region: "TX", tone: 2, match: 76,
    role: { ko: "배터리 엔지니어", en: "Battery Engineer", zh: "电池工程师" },
    tags: { ko: ["바비큐", "스노보드", "재즈"], en: ["Barbecue", "Snowboarding", "Jazz"], zh: ["烧烤", "单板滑雪", "爵士"] },
    reason: {
      ko: "활동적인 주말을 좋아하고, 재즈라는 공통 관심사가 있어요.",
      en: "You both enjoy active weekends and share a love of jazz.",
      zh: "都喜欢充满活力的周末，也都热爱爵士乐。"
    }
  }
];

const REGIONS = [
  { code: "ALL", label: null },
  { code: "CA", label: "California" },
  { code: "NY", label: "New York" },
  { code: "WA", label: "Washington" },
  { code: "MA", label: "Massachusetts" },
  { code: "TX", label: "Texas" }
];

const FREE_MAIL = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "naver.com", "daum.net", "aol.com", "proton.me", "protonmail.com", "qq.com", "163.com"];

const CHECK_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8.5l3 3 7-7"/></svg>';
const LOCK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>';

/* ---------- 저장소 (localStorage) ---------- */

const store = {
  getVerified() {
    try { return JSON.parse(localStorage.getItem("ms_verified")); } catch (e) { return null; }
  },
  setVerified(v) { localStorage.setItem("ms_verified", JSON.stringify(v)); },
  clearVerified() { localStorage.removeItem("ms_verified"); },
  getTier() {
    const v = localStorage.getItem("ms_tier");
    if (v === "private" || v === "standard") return v;
    return PREVIEW ? "private" : "standard"; // 미리보기에서는 모든 기능이 보이는 PRIVATE로 시작
  },
  setTier(t) { localStorage.setItem("ms_tier", t); },
  getLang() {
    const l = localStorage.getItem("ms_lang");
    return ["ko", "en", "zh"].includes(l) ? l : "ko";
  },
  setLang(l) { localStorage.setItem("ms_lang", l); }
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- 다국어 처리 ---------- */

let lang = store.getLang();
const langListeners = [];

function t(key, vars) {
  const entry = I18N[key];
  let s = entry ? (entry[lang] ?? entry.ko) : key;
  if (vars) Object.keys(vars).forEach((k) => { s = s.split(`{${k}}`).join(vars[k]); });
  return s;
}

function pick(obj) { return obj[lang] ?? obj.ko; }

function applyI18n() {
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
  if (document.body.dataset.title) document.title = t(document.body.dataset.title);
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  langListeners.forEach((fn) => fn());
}

function initLang() {
  $$(".lang button").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    store.setLang(lang);
    applyI18n();
  }));
}

/* 오류 문구를 키로 기억해 두었다가 언어가 바뀌면 다시 그린다 */
function setError(el, key) {
  el.dataset.err = key || "";
  el.textContent = key ? t(key) : "";
}
function refreshErrors() {
  $$(".error").forEach((el) => { el.textContent = el.dataset.err ? t(el.dataset.err) : ""; });
}

/* ---------- 화면 1: 인증 ---------- */

function initVerify() {
  let type = "school";
  let sentTo = "";
  let doneInfo = null;

  const panels = { 1: $("#step1"), 2: $("#step2"), 3: $("#step3") };

  function showStep(n) {
    Object.entries(panels).forEach(([k, el]) => { el.hidden = Number(k) !== n; });
    $$(".steps li").forEach((li) => {
      const s = Number(li.dataset.step);
      li.classList.toggle("is-active", s === n);
      li.classList.toggle("is-done", s < n || n === 3);
      if (s === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
  }

  function renderTypeTexts() {
    $("#email-label").textContent = t(type === "school" ? "label.school" : "label.company");
    $("#email-hint").textContent = t(type === "school" ? "hint.school" : "hint.company");
    $("#email").placeholder = type === "school" ? "name@university.edu" : "name@company.com";
  }

  function setType(next) {
    type = next;
    $$(".tab").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.type === next)));
    renderTypeTexts();
    setError($("#email-error"), "");
  }

  function renderSent() {
    if (sentTo) $("#sent-notice").innerHTML = t("sent", { email: esc(sentTo) });
  }

  function renderDone() {
    if (!doneInfo) return;
    $("#verified-text").textContent = t("done.text", { domain: doneInfo.domain, kind: t("kind." + doneInfo.type) });
  }

  function showDone(v) {
    doneInfo = v;
    renderDone();
    showStep(3);
  }

  $$(".tab").forEach((b) => b.addEventListener("click", () => setType(b.dataset.type)));

  $("#email-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#email").value.trim().toLowerCase();
    const err = $("#email-error");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError(err, "err.format");
    const d = email.split("@")[1];
    if (type === "school" && !d.endsWith(".edu")) return setError(err, "err.school");
    if (type === "company" && (FREE_MAIL.includes(d) || d.endsWith(".edu"))) return setError(err, "err.company");

    setError(err, "");
    sentTo = email;
    renderSent();
    $("#code").value = "";
    setError($("#code-error"), "");
    showStep(2);
    $("#code").focus();
  });

  $("#code").addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 6);
  });

  $("#code-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test($("#code").value)) return setError($("#code-error"), "err.code");
    // 이메일 전체는 저장하지 않고, 도메인만 남긴다
    const v = { type, domain: sentTo.split("@")[1], at: Date.now() };
    store.setVerified(v);
    $("#email").value = "";
    sentTo = "";
    showDone(v);
  });

  $("#back-to-email").addEventListener("click", () => { showStep(1); $("#email").focus(); });

  $("#reset").addEventListener("click", () => {
    store.clearVerified();
    store.setTier("standard");
    doneInfo = null;
    setType("school");
    showStep(1);
  });

  langListeners.push(renderTypeTexts, renderSent, renderDone, refreshErrors);

  // 기능 소개의 "인증" 카드: 인증 단계 위치로 이동
  $("#feature-verify").addEventListener("click", (e) => {
    e.preventDefault();
    $(".steps").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // 미리보기: 단계 번호를 눌러 각 단계 화면으로 바로 이동 (샘플 값 사용, 저장하지 않음)
  if (PREVIEW) {
    $("#preview-hint").hidden = false;
    $$(".steps li").forEach((li) => {
      li.classList.add("is-jump");
      li.setAttribute("role", "button");
      li.tabIndex = 0;
      const go = () => {
        const n = Number(li.dataset.step);
        $("#step1").classList.remove("reveal", "r5");
        if (n === 2) {
          sentTo = sentTo || "name@university.edu";
          renderSent();
          showStep(2);
        } else if (n === 3) {
          showDone(store.getVerified() || { type, domain: type === "school" ? "university.edu" : "company.com" });
        } else {
          showStep(1);
        }
      };
      li.addEventListener("click", go);
      li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
  }

  const saved = store.getVerified();
  if (saved) {
    $("#step1").classList.remove("reveal", "r5");
    showDone(saved);
  } else {
    showStep(1);
  }
}

/* ---------- 화면 2: 프로필 + AI 큐레이션 + 등급 ---------- */

function initProfile() {
  // 미리보기에서는 인증하지 않아도 샘플 인증 정보로 화면을 연다
  const verified = store.getVerified() || (PREVIEW ? { type: "school", domain: "university.edu", preview: true } : null);
  if (!verified) {
    $("#gate").hidden = false;
    $("#tier-pill").hidden = true;
    return;
  }
  $("#app").hidden = false;

  let tier = store.getTier();
  let region = "ALL";
  let toastTimer = null;

  function toast(msg) {
    const el = $("#toast");
    // 모달이 열려 있으면 모달 안에 띄워야 가려지지 않는다
    const host = document.querySelector("dialog[open]") || document.body;
    if (el.parentElement !== host) host.appendChild(el);
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2600);
  }

  function renderAffiliation() {
    $("#my-affiliation").textContent = t("member.aff", { domain: verified.domain, kind: t("kind." + verified.type) });
  }

  /* ---- 관심 보내기 (localStorage에 저장) ---- */
  const likes = new Set((() => { try { return JSON.parse(localStorage.getItem("ms_likes")) || []; } catch (e) { return []; } })());
  const saveLikes = () => localStorage.setItem("ms_likes", JSON.stringify([...likes]));
  const pid = (p) => p.name.rom.toLowerCase();
  const pname = (p) => (lang === "ko" ? p.name.ko : p.name.rom);
  const HEART_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14s-5.5-3.4-5.5-7.3A3 3 0 0 1 8 4.6a3 3 0 0 1 5.5 2.1C13.5 10.6 8 14 8 14z" fill="currentColor"/></svg>';

  /* 사진: jpg → 일러스트(svg) → 이니셜 순서로 대체 */
  function photoHTML(p, lazy) {
    const id = pid(p);
    return `<img src="img/photos/${id}.jpg" alt="" ${lazy ? 'loading="lazy"' : ""} decoding="async"
      onload="this.classList.add('is-photo')"
      onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='img/${id}.svg'}else{this.replaceWith(document.createTextNode('${p.initial}'))}">`;
  }

  function cardHTML(p, opts) {
    const kind = t("kind." + p.type);
    const name = pname(p);
    return `
      <div class="card-inner"${opts.locked ? ' aria-hidden="true"' : ""}>
        ${opts.showMatch ? `<span class="match">${p.match}% MATCH</span>` : ""}
        <div class="card-photo tone-${p.tone}" aria-hidden="true">${photoHTML(p, true)}</div>
        <div class="card-body">
          <div class="card-title">
            <h3>${esc(name)}</h3>
            <span class="age">${p.age}</span>
          </div>
          <span class="badge">${CHECK_SVG} Verified <span class="ko">${esc(t("card.badge", { kind }))}</span></span>
          <ul class="meta">
            <li><span class="k">${esc(t("card." + p.type))}</span><span>${esc(p.org)}</span></li>
            <li><span class="k">${esc(t("card.role"))}</span><span>${esc(pick(p.role))}</span></li>
            <li><span class="k">${esc(t("card.city"))}</span><span>${esc(p.city)}, ${p.region}</span></li>
          </ul>
          <div class="tags">${pick(p.tags).map((x) => `<span>${esc(x)}</span>`).join("")}</div>
          ${opts.showReason ? `
            <div class="reason">
              <p class="eyebrow">Why this match</p>
              <p>${esc(pick(p.reason))}</p>
            </div>` : ""}
          ${opts.locked ? "" : `
            <div class="card-actions">
              <button type="button" class="text-link js-open">${esc(t("card.view"))}</button>
              ${likes.has(pid(p)) ? `<span class="liked-mark">${HEART_SVG}${esc(t("detail.liked"))}</span>` : ""}
            </div>`}
        </div>
      </div>`;
  }

  function renderFilters() {
    const wrap = $("#filters");
    wrap.innerHTML = REGIONS.map((r) => `
      <button type="button" class="chip" data-region="${r.code}"
        aria-pressed="${r.code === region}" ${tier === "standard" && r.code !== "ALL" ? "disabled" : ""}>${esc(r.label || t("region.all"))}</button>
    `).join("");
    wrap.querySelectorAll(".chip").forEach((c) => c.addEventListener("click", () => {
      region = c.dataset.region;
      renderFilters();
      renderGrid();
    }));
    $("#filter-note").textContent = tier === "standard" ? t("filter.note") : "";
  }

  function renderGrid() {
    const grid = $("#grid");
    const list = region === "ALL" ? PROFILES : PROFILES.filter((p) => p.region === region);
    let html = "";

    if (tier === "private") {
      $("#curation-lead").textContent = t("cur.lead.private");
      html = list.map((p, i) =>
        `<article class="card" data-id="${pid(p)}" style="animation-delay:${i * 80}ms">${cardHTML(p, { showMatch: true, showReason: true })}</article>`
      ).join("");
      if (!list.length) html = `<p class="empty">${esc(t("empty"))}</p>`;
    } else {
      $("#curation-lead").textContent = t("cur.lead.standard");
      const [first, ...rest] = list;
      html = `<article class="card" data-id="${pid(first)}">${cardHTML(first, { showMatch: false, showReason: false })}</article>`;
      html += rest.slice(0, 2).map((p, i) => `
        <article class="card is-locked" style="animation-delay:${(i + 1) * 80}ms" aria-label="${esc(t("card.locked"))}">
          ${cardHTML(p, { showMatch: false, showReason: false, locked: true })}
          <div class="lock">
            ${LOCK_SVG}
            <p class="eyebrow">Private Only</p>
            <p>${t("lock.text")}</p>
            <button type="button" class="btn btn-ghost js-upgrade">Upgrade</button>
          </div>
        </article>`).join("");
    }

    grid.innerHTML = html;
    grid.querySelectorAll(".js-upgrade").forEach((b) => b.addEventListener("click", upgrade));
  }

  /* ---- 멤버십: 결제 주기 + 요금제 카드 (가격은 예시) ---- */
  const PRICE = { monthly: 29.99, annual: 239.88 };
  let billing = "monthly";
  const usd = (n) => "$" + n.toFixed(2);
  const CHECK_LI = (key) => `<li>${CHECK_SVG}<span>${esc(t(key))}</span></li>`;

  function renderPlans() {
    $$(".billing button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.billing === billing)));
    const annual = billing === "annual";
    const perMonth = annual ? PRICE.annual / 12 : PRICE.monthly;
    const isStd = tier === "standard";

    $("#plan-cards").innerHTML = `
      <article class="plan-card${isStd ? " is-current" : ""}">
        <p class="plan-card-name">STANDARD</p>
        <p class="plan-card-desc">${esc(t("pc.std.desc"))}</p>
        <p class="plan-card-price"><span class="amount">${esc(t("pc.free"))}</span></p>
        <p class="plan-card-bill">${esc(t("pc.forever"))}</p>
        <ul class="plan-card-list">${["f.verify", "f.one", "f.like"].map(CHECK_LI).join("")}</ul>
        ${isStd
          ? `<button type="button" class="btn btn-ghost btn-block" disabled>${esc(t("pc.current"))}</button>`
          : `<button type="button" class="btn btn-ghost btn-block js-to-std">${esc(t("pc.toStd"))}</button>`}
      </article>
      <article class="plan-card is-featured${isStd ? "" : " is-current"}">
        <span class="plan-flag">${esc(t("pc.recommended"))}</span>
        <p class="plan-card-name">PRIVATE</p>
        <p class="plan-card-desc">${esc(t("pc.pri.desc"))}</p>
        <p class="plan-card-price">
          ${annual ? `<s class="was">${usd(PRICE.monthly)}</s>` : ""}
          <span class="amount">${usd(perMonth)}</span><span class="per">${esc(t("pc.mo"))}</span>
        </p>
        <p class="plan-card-bill">${esc(annual ? t("pc.billedYear", { total: usd(PRICE.annual) }) : t("pc.billedMonth"))} · ${esc(t("pc.trial"))}</p>
        <ul class="plan-card-list">${["f.twelve", "f.reason", "f.cg", "f.first"].map(CHECK_LI).join("")}</ul>
        ${isStd
          ? `<button type="button" class="btn btn-block js-to-pri">${esc(t("pc.start"))}</button>`
          : `<button type="button" class="btn btn-block" disabled>${esc(t("pc.current"))}</button>`}
      </article>`;
  }

  $$(".billing button").forEach((b) => b.addEventListener("click", () => { billing = b.dataset.billing; renderPlans(); }));
  $("#plan-cards").addEventListener("click", (e) => {
    if (e.target.closest(".js-to-pri")) upgrade();
    if (e.target.closest(".js-to-std")) applyTier("standard");
  });

  function renderAll() {
    renderAffiliation();
    renderPlans();
    renderFilters();
    renderGrid();
    renderDetail();
    renderConcierge();
    renderGlance();
  }

  /* ---- 오늘의 요약: 소개 수, 보낸 관심 수, 자정까지 남은 시간 ---- */
  function renderGlance() {
    $("#g-today").textContent = tier === "private" ? PROFILES.length : 1;
    $("#g-likes").textContent = likes.size;
  }
  function tick() {
    const now = new Date();
    const next = new Date(now); next.setHours(24, 0, 0, 0);
    const s = Math.floor((next - now) / 1000);
    const pad = (n) => String(n).padStart(2, "0");
    $("#g-next").textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
  }
  tick();
  setInterval(tick, 1000);

  /* ---- 프로필 상세 ---- */
  const detail = $("#detail");
  let detailId = null;

  function firstMessage(p) {
    const tag = pick(p.tags)[0];
    return t("first.msg", { name: pname(p), tag: lang === "en" ? tag.toLowerCase() : tag });
  }

  function renderDetail() {
    if (!detailId || !detail.open) return;
    const p = PROFILES.find((x) => pid(x) === detailId);
    const isPrivate = tier === "private";
    const liked = likes.has(detailId);
    const kind = t("kind." + p.type);
    detail.setAttribute("aria-label", pname(p));
    detail.innerHTML = `
      <button class="icon-btn detail-close js-close" type="button" aria-label="${esc(t("detail.close"))}">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="1.3"/></svg>
      </button>
      <div class="detail-grid">
        <div class="detail-photo tone-${p.tone}" aria-hidden="true">${photoHTML(p, false)}</div>
        <div class="detail-info">
          <p class="eyebrow">${isPrivate ? `${p.match}% Match` : "Profile"}</p>
          <div class="card-title"><h2>${esc(pname(p))}</h2><span class="age">${p.age}</span></div>
          <span class="badge">${CHECK_SVG} Verified <span class="ko">${esc(t("card.badge", { kind }))}</span></span>
          <ul class="meta">
            <li><span class="k">${esc(t("card." + p.type))}</span><span>${esc(p.org)}</span></li>
            <li><span class="k">${esc(t("card.role"))}</span><span>${esc(pick(p.role))}</span></li>
            <li><span class="k">${esc(t("card.city"))}</span><span>${esc(p.city)}, ${p.region}</span></li>
          </ul>
          <div class="tags">${pick(p.tags).map((x) => `<span>${esc(x)}</span>`).join("")}</div>

          <div class="detail-block">
            <p class="eyebrow">${esc(t("detail.about"))}</p>
            <p class="about">${esc(pick(ABOUT[detailId]))}</p>
          </div>

          ${isPrivate ? `
            <div class="detail-block">
              <p class="eyebrow">Why this match</p>
              <p class="about">${esc(pick(p.reason))}</p>
            </div>
            <div class="ai-box">
              <div class="ai-head">
                <p class="eyebrow">${esc(t("detail.first"))}</p>
                <button type="button" class="text-link js-copy">${esc(t("detail.copy"))}</button>
              </div>
              <p class="ai-text" id="ai-first">${esc(firstMessage(p))}</p>
            </div>` : `
            <div class="detail-lock">
              ${LOCK_SVG}
              <p>${esc(t("detail.locked"))}</p>
              <button type="button" class="btn btn-ghost js-upgrade-in">Upgrade</button>
            </div>`}

          <div class="detail-actions">
            <button type="button" class="btn js-like${liked ? " is-liked" : ""}" aria-pressed="${liked}">
              ${HEART_SVG}<span class="ko">${esc(t(liked ? "detail.liked" : "detail.like"))}</span>
            </button>
            <button type="button" class="btn btn-ghost js-close"><span class="ko">${esc(t("detail.close"))}</span></button>
          </div>
        </div>
      </div>`;
  }

  function openDetail(id) {
    detailId = id;
    detail.showModal();
    renderDetail();
    detail.scrollTop = 0;
    detail.querySelector(".detail-close").focus({ preventScroll: true });
  }

  detail.addEventListener("click", async (e) => {
    if (e.target === detail || e.target.closest(".js-close")) return detail.close();
    if (e.target.closest(".js-upgrade-in")) return applyTier("private");
    if (e.target.closest(".js-like")) {
      const p = PROFILES.find((x) => pid(x) === detailId);
      if (likes.has(detailId)) { likes.delete(detailId); toast(t("toast.unliked", { name: pname(p) })); }
      else { likes.add(detailId); toast(t("toast.liked", { name: pname(p) })); }
      saveLikes();
      renderDetail();
      renderGrid();
      renderGlance();
      detail.querySelector(".js-like").focus();
      return;
    }
    if (e.target.closest(".js-copy")) {
      const text = $("#ai-first").textContent;
      try { await navigator.clipboard.writeText(text); }
      catch (err) {
        // 파일로 열었을 때 등 클립보드 API를 못 쓰면 글자를 선택해 둔다
        const r = document.createRange(); r.selectNodeContents($("#ai-first"));
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        document.execCommand && document.execCommand("copy");
      }
      toast(t("detail.copied"));
    }
  });
  detail.addEventListener("close", () => { detailId = null; });

  // 카드 아무 곳이나 누르면 상세가 열린다 (잠긴 카드 제외)
  $("#grid").addEventListener("click", (e) => {
    if (e.target.closest(".js-upgrade")) return;
    const card = e.target.closest(".card[data-id]");
    if (card) openDetail(card.dataset.id);
  });

  /* ---- AI 컨시어지 (데모: 미리 준비한 답변) ---- */
  const sheet = $("#concierge");
  const chat = [];          // { role: "bot" | "user", html: () => string }
  let typing = false;
  const top3 = () => [...PROFILES].sort((a, b) => b.match - a.match).slice(0, 3);

  const REPLIES = {
    summary: () => `<p>${esc(t("r.summary"))}</p><ol>${top3().map((p) =>
      `<li><strong>${esc(pname(p))}</strong> · ${p.match}%<br>${esc(pick(p.reason))}</li>`).join("")}</ol>`,
    first: () => {
      const p = top3()[0];
      return `<p>${esc(t("r.first", { name: pname(p) }))}</p><blockquote>${esc(firstMessage(p))}</blockquote>`;
    },
    date: () => {
      const p = top3()[0];
      const tag = pick(p.tags)[0];
      return `<p>${esc(t("r.date", { name: pname(p), city: p.city, tag: lang === "en" ? tag.toLowerCase() : tag }))}</p>`;
    },
    safety: () => `<p>${esc(t("r.safety"))}</p><ul>${["s.1", "s.2", "s.3", "s.4"].map((k) => `<li>${esc(t(k))}</li>`).join("")}</ul>`,
    fallback: () => `<p>${esc(t("cg.fallback"))}</p>`
  };

  function renderChat() {
    const box = $("#chat");
    box.innerHTML = chat.map((m) => `<div class="msg ${m.role}">${m.html()}</div>`).join("")
      + (typing ? '<div class="msg bot typing" aria-label="typing"><span></span><span></span><span></span></div>' : "");
    box.scrollTop = box.scrollHeight;
  }

  function renderConcierge() {
    const locked = tier !== "private";
    $("#cg-lock").hidden = !locked;
    $("#cg-open").hidden = locked;
    $("#chat-input").placeholder = t("cg.placeholder");
    $("#cg-chips").innerHTML = ["summary", "first", "date", "safety"].map((k) =>
      `<button type="button" class="chip" data-ask="${k}">${esc(t("c." + k))}</button>`).join("");
    if (!chat.length) chat.push({ role: "bot", html: () => `<p>${esc(t("cg.hello"))}</p>` });
    renderChat();
  }

  function ask(userHtml, intent) {
    if (typing) return;
    chat.push({ role: "user", html: userHtml });
    typing = true;
    renderChat();
    setTimeout(() => {
      typing = false;
      chat.push({ role: "bot", html: REPLIES[intent] });
      renderChat();
    }, 900);
  }

  $("#cg-chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ask]");
    if (b) ask(() => esc(t("c." + b.dataset.ask)), b.dataset.ask);
  });
  $("#chat-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("#chat-input").value.trim();
    if (!text) return;
    $("#chat-input").value = "";
    ask(() => esc(text), "fallback");
  });
  $("#concierge-open").addEventListener("click", () => {
    sheet.showModal();
    renderConcierge();
    (tier === "private" ? $("#cg-chips .chip") : $("#cg-lock .btn")).focus();
  });
  $("#concierge-close").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => {
    if (e.target === sheet) sheet.close();
    if (e.target.closest(".js-upgrade-cg")) applyTier("private");
  });

  function applyTier(next, silent) {
    tier = next;
    store.setTier(tier);
    if (tier === "standard") region = "ALL";

    $$(".segmented button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tier === tier)));
    const pill = $("#tier-pill");
    pill.textContent = tier === "private" ? "PRIVATE" : "STANDARD";
    pill.classList.toggle("is-private", tier === "private");

    renderAll();
    if (!silent) toast(t(tier === "private" ? "toast.private" : "toast.standard"));
  }

  function upgrade() {
    applyTier("private");
    $("#curation").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $$(".segmented button").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.tier !== tier) applyTier(b.dataset.tier);
  }));

  langListeners.push(renderAll);
  applyTier(tier, true);

  // 다른 화면에서 #curation, #filters, #plans 로 들어오면 해당 위치로 이동
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }
}

/* ---------- 미리보기 안내 띠 ---------- */

function initPreviewBar() {
  if (!PREVIEW) return;
  const bar = document.createElement("div");
  bar.className = "preview-bar";
  bar.setAttribute("role", "note");
  bar.innerHTML = '<span class="preview-tag">Preview</span><span data-i18n="preview.bar"></span>';
  document.body.prepend(bar);
}

/* ---------- 시작 ---------- */

document.addEventListener("DOMContentLoaded", () => {
  // 등장 효과는 처음 한 번만: 끝나면 지연 클래스를 지워 다시 보일 때 기다리지 않게 한다
  $$(".reveal").forEach((el) => el.addEventListener("animationend", () => {
    el.classList.remove("reveal", "r1", "r2", "r3", "r4", "r5");
  }, { once: true }));

  // 스크롤하면 [data-reveal] 요소가 천천히 떠오른다 (움직임 줄이기 설정이면 바로 보임)
  const revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  initPreviewBar();
  initLang();
  const page = document.body.dataset.page;
  if (page === "verify") initVerify();
  if (page === "profile") initProfile();
  applyI18n();
});
