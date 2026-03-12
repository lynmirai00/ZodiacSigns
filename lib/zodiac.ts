export type ZodiacSign = {
  name: string;
  nameEn: string;
  symbol: string;
  element: string;
  elementColor: string;
  dateRange: string;
  personality: string;
  strengths: string[];
  luckyColor: string;
  luckyColorHex: string;
  luckyNumber: number;
  keywords: string[];
  bgGradient: string;
  glowColor: string;
};

export const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    name: "牡羊座",
    nameEn: "Aries",
    symbol: "♈",
    element: "火",
    elementColor: "text-red-400",
    dateRange: "3/21 〜 4/19",
    personality:
      "情熱的で行動力にあふれ、新しいことへの挑戦を恐れません。リーダーシップを発揮し、直感力も鋭い。時に衝動的になることもありますが、その純粋なエネルギーで周囲を引っ張っていく存在です。",
    strengths: ["行動力", "情熱", "リーダーシップ", "勇気"],
    luckyColor: "情熱の赤",
    luckyColorHex: "#ef4444",
    luckyNumber: 9,
    keywords: ["挑戦", "先駆者", "情熱"],
    bgGradient: "from-red-950 via-red-900/40 to-slate-900",
    glowColor: "shadow-red-500/30",
  },
  {
    name: "牡牛座",
    nameEn: "Taurus",
    symbol: "♉",
    element: "土",
    elementColor: "text-emerald-400",
    dateRange: "4/20 〜 5/20",
    personality:
      "粘り強く安定を重んじる性格で、美的センスが抜群。物事を着実に積み上げていく能力があり、一度決めたことは最後まであきらめません。感覚的な喜びを大切にし、豊かさを引き寄せる力を持っています。",
    strengths: ["忍耐力", "安定感", "美的センス", "実行力"],
    luckyColor: "翠緑",
    luckyColorHex: "#10b981",
    luckyNumber: 6,
    keywords: ["安定", "豊かさ", "美"],
    bgGradient: "from-emerald-950 via-emerald-900/40 to-slate-900",
    glowColor: "shadow-emerald-500/30",
  },
  {
    name: "双子座",
    nameEn: "Gemini",
    symbol: "♊",
    element: "風",
    elementColor: "text-yellow-400",
    dateRange: "5/21 〜 6/21",
    personality:
      "好奇心旺盛で機知に富み、コミュニケーション能力が非常に高い。多才で柔軟な思考の持ち主ですが、二面性もあります。情報収集と共有が得意で、どんな場でも場を盛り上げる話術を持っています。",
    strengths: ["コミュニケーション力", "多才", "柔軟性", "好奇心"],
    luckyColor: "黄金色",
    luckyColorHex: "#eab308",
    luckyNumber: 5,
    keywords: ["変化", "コミュニケーション", "知性"],
    bgGradient: "from-yellow-950 via-yellow-900/30 to-slate-900",
    glowColor: "shadow-yellow-500/30",
  },
  {
    name: "蟹座",
    nameEn: "Cancer",
    symbol: "♋",
    element: "水",
    elementColor: "text-sky-400",
    dateRange: "6/22 〜 7/22",
    personality:
      "直感が鋭く、感受性が豊か。家族や大切な人を深く愛し、献身的に尽くします。外からは硬い殻で守られているように見えますが、内面は繊細で温かい心の持ち主。記憶力が高く、過去の経験を大切にします。",
    strengths: ["共感力", "献身性", "直感力", "記憶力"],
    luckyColor: "月白",
    luckyColorHex: "#bae6fd",
    luckyNumber: 2,
    keywords: ["家族", "愛情", "感受性"],
    bgGradient: "from-sky-950 via-sky-900/40 to-slate-900",
    glowColor: "shadow-sky-500/30",
  },
  {
    name: "獅子座",
    nameEn: "Leo",
    symbol: "♌",
    element: "火",
    elementColor: "text-orange-400",
    dateRange: "7/23 〜 8/22",
    personality:
      "堂々とした存在感と生まれながらのカリスマ性を持つ。自己表現が豊かで、舞台の中心に立つことを楽しみます。寛大で温かく、愛する人には惜しみなく与えます。誇り高く、高い理想と志を持っています。",
    strengths: ["カリスマ性", "寛大さ", "自己表現", "リーダーシップ"],
    luckyColor: "サンゴールド",
    luckyColorHex: "#f97316",
    luckyNumber: 1,
    keywords: ["輝き", "誇り", "創造"],
    bgGradient: "from-orange-950 via-orange-900/40 to-slate-900",
    glowColor: "shadow-orange-500/30",
  },
  {
    name: "乙女座",
    nameEn: "Virgo",
    symbol: "♍",
    element: "土",
    elementColor: "text-lime-400",
    dateRange: "8/23 〜 9/22",
    personality:
      "分析力と観察眼に優れ、細部にこだわる完璧主義者。思いやりが深く、人の役に立つことに喜びを感じます。知性的で論理的な思考の持ち主ですが、高い基準を自分にも他人にも求める傾向があります。",
    strengths: ["分析力", "几帳面さ", "思いやり", "実用性"],
    luckyColor: "草萌",
    luckyColorHex: "#84cc16",
    luckyNumber: 6,
    keywords: ["完璧", "奉仕", "分析"],
    bgGradient: "from-lime-950 via-lime-900/30 to-slate-900",
    glowColor: "shadow-lime-500/30",
  },
  {
    name: "天秤座",
    nameEn: "Libra",
    symbol: "♎",
    element: "風",
    elementColor: "text-pink-400",
    dateRange: "9/23 〜 10/23",
    personality:
      "バランス感覚に優れ、公平さを重んじる外交上手。美しいものへの感受性が高く、調和のとれた環境を作り出す才能があります。社交的で人望が厚く、どんな場でも波風を立てずに物事を進める能力を持ちます。",
    strengths: ["バランス感覚", "外交力", "美的センス", "公平性"],
    luckyColor: "桜ピンク",
    luckyColorHex: "#ec4899",
    luckyNumber: 7,
    keywords: ["調和", "美", "公正"],
    bgGradient: "from-pink-950 via-pink-900/40 to-slate-900",
    glowColor: "shadow-pink-500/30",
  },
  {
    name: "蠍座",
    nameEn: "Scorpio",
    symbol: "♏",
    element: "水",
    elementColor: "text-red-400",
    dateRange: "10/24 〜 11/22",
    personality:
      "深い洞察力と強い意志を持つ、神秘的な存在。感情は深いところに隠されており、一度心を開いた相手には絶対的な信頼と忠誠を示します。変容と再生の力を持ち、困難な状況から不死鳥のように蘇ります。",
    strengths: ["洞察力", "意志力", "直感", "変容力"],
    luckyColor: "深紅",
    luckyColorHex: "#991b1b",
    luckyNumber: 8,
    keywords: ["神秘", "変容", "深さ"],
    bgGradient: "from-rose-950 via-red-950/60 to-slate-900",
    glowColor: "shadow-rose-500/30",
  },
  {
    name: "射手座",
    nameEn: "Sagittarius",
    symbol: "♐",
    element: "火",
    elementColor: "text-purple-400",
    dateRange: "11/23 〜 12/21",
    personality:
      "自由を愛し、冒険心あふれる楽観的な精神の持ち主。哲学的な思考と広い視野で世界を見渡し、真理を探求します。ユーモアがあり、開放的な性格で多くの人を引き寄せる。限界を超えて成長し続けることを喜びとします。",
    strengths: ["楽観性", "冒険心", "哲学的思考", "自由精神"],
    luckyColor: "紫苑",
    luckyColorHex: "#a855f7",
    luckyNumber: 3,
    keywords: ["自由", "探求", "楽観"],
    bgGradient: "from-purple-950 via-purple-900/40 to-slate-900",
    glowColor: "shadow-purple-500/30",
  },
  {
    name: "山羊座",
    nameEn: "Capricorn",
    symbol: "♑",
    element: "土",
    elementColor: "text-stone-400",
    dateRange: "12/22 〜 1/19",
    personality:
      "野心的で目標達成への執念が強く、着実に頂点を目指します。責任感が強く規律正しい性格ですが、ユーモアの持ち主でもあります。時間をかけて築いたものは永続し、老いるほど魅力が増していく山のような存在です。",
    strengths: ["忍耐力", "責任感", "野心", "規律"],
    luckyColor: "大地茶",
    luckyColorHex: "#78716c",
    luckyNumber: 10,
    keywords: ["野心", "忍耐", "達成"],
    bgGradient: "from-stone-950 via-stone-900/40 to-slate-900",
    glowColor: "shadow-stone-500/30",
  },
  {
    name: "水瓶座",
    nameEn: "Aquarius",
    symbol: "♒",
    element: "風",
    elementColor: "text-cyan-400",
    dateRange: "1/20 〜 2/18",
    personality:
      "革新的で独立心が強く、時代の一歩先を行くビジョナリー。人道主義的な精神と独創的な発想で社会に新風を吹き込みます。個性を大切にし、型にはまることを嫌います。友情を深く重んじ、多様性を尊重します。",
    strengths: ["革新性", "独創性", "人道主義", "独立心"],
    luckyColor: "天青",
    luckyColorHex: "#22d3ee",
    luckyNumber: 11,
    keywords: ["革新", "独創", "人道"],
    bgGradient: "from-cyan-950 via-cyan-900/40 to-slate-900",
    glowColor: "shadow-cyan-500/30",
  },
  {
    name: "魚座",
    nameEn: "Pisces",
    symbol: "♓",
    element: "水",
    elementColor: "text-indigo-400",
    dateRange: "2/19 〜 3/20",
    personality:
      "豊かな想像力と深い共感力を持つ、夢想家にして芸術家。感受性が高く、目に見えない世界を感じ取る霊感があります。慈悲深く、すべての生命への愛を自然に感じる柔らかな魂。夢と現実の境界で詩を紡ぎます。",
    strengths: ["想像力", "共感力", "芸術性", "直感"],
    luckyColor: "海蒼",
    luckyColorHex: "#6366f1",
    luckyNumber: 12,
    keywords: ["夢", "共感", "霊感"],
    bgGradient: "from-indigo-950 via-indigo-900/40 to-slate-900",
    glowColor: "shadow-indigo-500/30",
  },
];

export function getZodiacSign(month: number, day: number): ZodiacSign | null {
  if (month === 3 && day >= 21) return ZODIAC_SIGNS[0];  // Aries
  if (month === 4 && day <= 19) return ZODIAC_SIGNS[0];
  if (month === 4 && day >= 20) return ZODIAC_SIGNS[1];  // Taurus
  if (month === 5 && day <= 20) return ZODIAC_SIGNS[1];
  if (month === 5 && day >= 21) return ZODIAC_SIGNS[2];  // Gemini
  if (month === 6 && day <= 21) return ZODIAC_SIGNS[2];
  if (month === 6 && day >= 22) return ZODIAC_SIGNS[3];  // Cancer
  if (month === 7 && day <= 22) return ZODIAC_SIGNS[3];
  if (month === 7 && day >= 23) return ZODIAC_SIGNS[4];  // Leo
  if (month === 8 && day <= 22) return ZODIAC_SIGNS[4];
  if (month === 8 && day >= 23) return ZODIAC_SIGNS[5];  // Virgo
  if (month === 9 && day <= 22) return ZODIAC_SIGNS[5];
  if (month === 9 && day >= 23) return ZODIAC_SIGNS[6];  // Libra
  if (month === 10 && day <= 23) return ZODIAC_SIGNS[6];
  if (month === 10 && day >= 24) return ZODIAC_SIGNS[7]; // Scorpio
  if (month === 11 && day <= 22) return ZODIAC_SIGNS[7];
  if (month === 11 && day >= 23) return ZODIAC_SIGNS[8]; // Sagittarius
  if (month === 12 && day <= 21) return ZODIAC_SIGNS[8];
  if (month === 12 && day >= 22) return ZODIAC_SIGNS[9]; // Capricorn
  if (month === 1 && day <= 19) return ZODIAC_SIGNS[9];
  if (month === 1 && day >= 20) return ZODIAC_SIGNS[10]; // Aquarius
  if (month === 2 && day <= 18) return ZODIAC_SIGNS[10];
  if (month === 2 && day >= 19) return ZODIAC_SIGNS[11]; // Pisces
  if (month === 3 && day <= 20) return ZODIAC_SIGNS[11];
  return null;
}
