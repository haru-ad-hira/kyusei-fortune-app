import React, { useState } from 'react';

// 星の情報を定義する型（TypeScriptの型定義）
type StarInfo = {
  name: string;          // 星の名前
  element: string;       // 五行の属性
  icon: string;          // アイコンの絵文字
  personality: string;   // 性格の説明
  fortune: string;       // 運勢の説明
  color: string;         // テーマカラー
  love: string;          // 恋愛
  work: string;          // 仕事
  money: string;         // お金
  luckyItem: string;     // ラッキーアイテム
  health: string;        // 健康運
  relationship: string;  // 人間関係
  compatibility: string; // 相性
};

// 九星のデータ（配列に9つの星の情報を格納）
const stars: StarInfo[] = [
  {
    name: "一白水星",
    element: "水",
    icon: "💧",
    personality: "柔軟性や忍耐力があり、どんな相手にも合わせられる星。本心を秘める一面も。",
    fortune: "人間関係が運を左右。変化を受け入れるとチャンスにつながる。",
    color: "#3B82F6",
    love: "素直な気持ちを伝えると恋愛運アップ。受け身より積極的に。",
    work: "協調性が評価される時期。チームでの働き方が吉。",
    money: "小さな節約が大きな安心につながる。衝動買いに注意。",
    luckyItem: "青いハンカチ",
    health: "腎臓や泌尿器系に注意。水分補給と冷え対策を心がけて。",
    relationship: "聞き上手を活かして信頼関係を築く。相手のペースに合わせることが大切。",
    compatibility: "二黒土星・六白金星・七赤金星との相性が良好。特に二黒土星とは安定した関係に。"
  },
  {
    name: "二黒土星",
    element: "土",
    icon: "🪨",
    personality: "温厚で思いやりにあふれ、努力を積み重ねられる星。周囲との調和も重視し、安定した人間関係を築くのが得意。",
    fortune: "努力が実る年。焦らず一歩ずつ積み上げると吉。地道な活動が幸運を呼ぶ兆し。",
    color: "#A3A3A3",
    love: "温かい気持ちで接すると好感度アップ。家庭やパートナーとの絆が深まる。",
    work: "地道な努力が実を結ぶ。コツコツとした積み重ねが成功の鍵。",
    money: "コツコツ貯金が吉。無駄遣いを抑えることで財産が増える。",
    luckyItem: "陶器のカップ",
    health: "胃腸系の不調に注意。規則正しい食生活と適度な運動を心がけて。",
    relationship: "母性的な優しさで周囲をサポート。頼られる存在として信頼を得る。",
    compatibility: "一白水星・三碧木星・九紫火星との相性◎。一白水星とは互いを支え合う良いパートナーに。"
  },
  {
    name: "三碧木星",
    element: "木",
    icon: "🌿",
    personality: "好奇心旺盛で元気を与え、挑戦心にあふれる星。新しいことに積極的に取り組む性格。",
    fortune: "積極的な行動が開運の鍵。計画性を持つとより良い結果が得られる。そのエネルギーを活かそう。",
    color: "#10B981",
    love: "出会いのチャンスが増える。自分から声をかけて吉。新しい出会いに積極的に。",
    work: "新しい挑戦が評価される。イノベーションや変革を恐れずに取り組もう。",
    money: "投資より堅実なお金の使い方が良い。計画的な支出を心がけて。",
    luckyItem: "緑色のノート",
    health: "肝臓や神経系に注意。ストレス発散と十分な睡眠が大切。",
    relationship: "明るいエネルギーで周囲を元気にする。ただし、せっかちにならないよう注意。",
    compatibility: "二黒土星・四緑木星・九紫火星と好相性。四緑木星とは共に成長できる関係に。"
  },
  {
    name: "四緑木星",
    element: "木",
    icon: "🍀",
    personality: "社交的で人脈に恵まれ、調和を大切にする星。誰とでも気軽に交流できる魅力的な性格。",
    fortune: "人脈を活かした運気上昇。コミュニケーションを大切にすれば新たなチャンスが広がる。",
    color: "#22C55E",
    love: "信頼関係を大切にすると愛情が深まる。周囲とのつながりを大切に。",
    work: "交渉や営業で力を発揮。人と接する仕事やイベントが吉。",
    money: "人とのつながりが金運につながる。友人や知人からの紹介も期待できる。",
    luckyItem: "観葉植物",
    health: "呼吸器系や肩こりに注意。深呼吸と適度なストレッチを習慣に。",
    relationship: "誰とでも平等に接する姿勢が好印象。調整役として重宝される。",
    compatibility: "三碧木星・九紫火星・一白水星との相性が抜群。三碧木星とは刺激し合える良い関係。"
  },
  {
    name: "五黄土星",
    element: "土",
    icon: "🌞",
    personality: "パワフルで影響力が強く、リーダーシップを発揮できる星。存在感があり、人を引きつける魅力も。",
    fortune: "中心的な立場で力を発揮。周囲との調和も心がけて、バランス良く進めることが成功への近道。",
    color: "#F59E0B",
    love: "強引さより思いやりを大切に。優しさで人を惹きつける。",
    work: "リーダーとしての責任を果たすと成果大。リーダーシップを発揮できる時期。",
    money: "大胆な投資より堅実さが吉。資産管理を意識しよう。",
    luckyItem: "金色のペン",
    health: "心臓や血圧に注意。規則正しい生活とストレス管理を重視して。",
    relationship: "強いリーダーシップで人を導く。ただし、独断にならないよう配慮が必要。",
    compatibility: "二黒土星・六白金星・八白土星と相性良好。六白金星とは互いの良さを引き出し合う。"
  },
  {
    name: "六白金星",
    element: "金",
    icon: "✨",
    personality: "正義感が強く、完璧主義で努力を惜しまない星。責任感が厚く、信頼を得やすいです。",
    fortune: "地位や名誉に恵まれる。謙虚さを忘れずに、周囲との良い関係を築くことが吉。",
    color: "#F3F4F6",
    love: "誠実さが評価され、信頼関係が深まる。真剣な気持ちを伝えよう。",
    work: "責任ある立場で活躍。自分の意見をしっかり伝えると良い。",
    money: "計画的な管理で安定。無理のない範囲で投資や使い方を考えよう。",
    luckyItem: "腕時計",
    health: "肺や呼吸器系に注意。質の良い空気環境と適度な運動を心がけて。",
    relationship: "高い理想と責任感で周囲をリード。完璧を求めすぎず、相手の個性も尊重して。",
    compatibility: "一白水星・五黄土星・七赤金星との組み合わせが◎。五黄土星とは理想的な協力関係を築ける。"
  },
  {
    name: "七赤金星",
    element: "金",
    icon: "💎",
    personality: "愛嬌があり、人を惹きつける人気者。社交的で明るい性格が魅力です。",
    fortune: "人気運が高い。金銭管理に注意すると運気安定。過剰な散財を避けることも大事です。",
    color: "#EC4899",
    love: "楽しい会話が恋を発展させる。積極的なアプローチも吉。",
    work: "人前での発表や提案が成功につながる。自信を持って取り組もう。",
    money: "交際費が増えやすいのでバランスを意識。無理のない範囲で使おう。",
    luckyItem: "ピンクのアクセサリー",
    health: "口や歯の健康に注意。定期的なケアとバランスの良い食事を心がけて。",
    relationship: "持ち前の愛嬌で人気者に。ただし、表面的にならず深いつながりも大切にして。",
    compatibility: "一白水星・六白金星・八白土星と良い相性。六白金星とは互いの魅力を高め合う関係に。"
  },
  {
    name: "八白土星",
    element: "土",
    icon: "⛰️",
    personality: "責任感があり、努力を重ねて成長する星。堅実で地道なやり方を重視。",
    fortune: "不動産や投資に縁がある。長期的視野で物事を進めると吉。",
    color: "#8B5CF6",
    love: "真剣な思いが実を結ぶ。誠実さを持って接することが大切。",
    work: "粘り強さで成果を出す。忍耐力を発揮できる時期です。",
    money: "長期的な蓄財が吉。貯蓄や投資を計画的に行おう。",
    luckyItem: "山の写真",
    health: "腰や関節に注意。適度な運動と正しい姿勢を心がけて。",
    relationship: "信頼できる関係を少数精鋭で築く。一度築いた絆は長く続く傾向に。",
    compatibility: "五黄土星・七赤金星・九紫火星と相性◎。七赤金星とは互いの短所を補い合える。"
  },
  {
    name: "九紫火星",
    element: "火",
    icon: "🔥",
    personality: "情熱と知性を持ち、華やかで目立つ星です。リーダーシップとチャレンジ精神にあふれる。",
    fortune: "直感を信じて行動すると吉。冷静さも忘れずに、バランス良く進もう。",
    color: "#EF4444",
    love: "華やかさが魅力。大胆なアプローチが好結果を呼ぶことも。",
    work: "直感を信じた決断が成果につながる。積極的に意見を述べて吉。",
    money: "大きな買い物は慎重に。計画的にお金を使おう。",
    luckyItem: "赤いアクセサリー",
    health: "心臓や血液循環に注意。興奮しすぎず、適度な休息を取ることが大切。",
    relationship: "華やかで魅力的な人柄で注目を集める。ただし、謙虚さも忘れずに。",
    compatibility: "二黒土星・三碧木星・四緑木星との相性が良好。三碧木星とは共にエネルギッシュに活動できる。"
  }
];

// 本命星を計算する関数（年表ベース）
const calculateHonmeiStar = (year: number, month: number, day: number): number => {
  // 立春（2月4日頃）より前に生まれた場合は前年扱い
  let adjustedYear = year;
  if (month === 1 || (month === 2 && day < 4)) {
    adjustedYear = year - 1;
  }
  
  // 九星の年表（1935年〜2025年完全版）
  const yearToStar: { [key: number]: number } = {
    // 1930年代
    1935: 1, // 二黒土星
    1936: 0, // 一白水星
    1937: 8, // 九紫火星
    1938: 7, // 八白土星
    1939: 6, // 七赤金星
    
    // 1940年代
    1940: 5, // 六白金星
    1941: 4, // 五黄土星
    1942: 3, // 四緑木星
    1943: 2, // 三碧木星
    1944: 1, // 二黒土星
    1945: 0, // 一白水星
    1946: 8, // 九紫火星
    1947: 7, // 八白土星
    1948: 6, // 七赤金星
    1949: 5, // 六白金星
    
    // 1950年代
    1950: 4, // 五黄土星
    1951: 3, // 四緑木星
    1952: 2, // 三碧木星
    1953: 1, // 二黒土星
    1954: 0, // 一白水星
    1955: 8, // 九紫火星
    1956: 7, // 八白土星
    1957: 6, // 七赤金星
    1958: 5, // 六白金星
    1959: 4, // 五黄土星
    
    // 1960年代
    1960: 3, // 四緑木星
    1961: 2, // 三碧木星
    1962: 1, // 二黒土星
    1963: 0, // 一白水星
    1964: 8, // 九紫火星
    1965: 7, // 八白土星
    1966: 6, // 七赤金星
    1967: 5, // 六白金星
    1968: 4, // 五黄土星
    1969: 3, // 四緑木星
    
    // 1970年代
    1970: 2, // 三碧木星
    1971: 1, // 二黒土星
    1972: 0, // 一白水星
    1973: 8, // 九紫火星
    1974: 7, // 八白土星
    1975: 6, // 七赤金星
    1976: 5, // 六白金星
    1977: 4, // 五黄土星
    1978: 3, // 四緑木星
    1979: 2, // 三碧木星
    
    // 1980年代
    1980: 1, // 二黒土星
    1981: 0, // 一白水星
    1982: 8, // 九紫火星
    1983: 7, // 八白土星
    1984: 6, // 七赤金星
    1985: 5, // 六白金星
    1986: 4, // 五黄土星
    1987: 3, // 四緑木星
    1988: 2, // 三碧木星
    1989: 1, // 二黒土星
    
    // 1990年代
    1990: 0, // 一白水星
    1991: 8, // 九紫火星
    1992: 7, // 八白土星
    1993: 6, // 七赤金星
    1994: 5, // 六白金星
    1995: 4, // 五黄土星
    1996: 3, // 四緑木星
    1997: 2, // 三碧木星
    1998: 1, // 二黒土星
    1999: 0, // 一白水星
    
    // 2000年代
    2000: 8, // 九紫火星
    2001: 7, // 八白土星
    2002: 6, // 七赤金星
    2003: 5, // 六白金星
    2004: 4, // 五黄土星
    2005: 3, // 四緑木星
    2006: 2, // 三碧木星
    2007: 1, // 二黒土星
    2008: 0, // 一白水星
    2009: 8, // 九紫火星
    
    // 2010年代
    2010: 7, // 八白土星
    2011: 6, // 七赤金星
    2012: 5, // 六白金星
    2013: 4, // 五黄土星
    2014: 3, // 四緑木星
    2015: 2, // 三碧木星
    2016: 1, // 二黒土星
    2017: 0, // 一白水星
    2018: 8, // 九紫火星
    2019: 7, // 八白土星
    
    // 2020年代
    2020: 6, // 七赤金星
    2021: 5, // 六白金星
    2022: 4, // 五黄土星
    2023: 3, // 四緑木星
    2024: 2, // 三碧木星
    2025: 1, // 二黒土星
  };
  
  // 年表にある場合はそのまま返す
  if (yearToStar[adjustedYear] !== undefined) {
    return yearToStar[adjustedYear];
  }
  
  // 年表にない場合は9年周期で計算（1935年=二黒土星を基準）
  const baseYear = 1935;
  const baseStar = 1; // 二黒土星のインデックス
  const yearDiff = adjustedYear - baseYear;
  let starIndex = (baseStar - yearDiff % 9 + 9) % 9;
  
  return starIndex;
};

// メインのアプリコンポーネント
const KyuseiFortune: React.FC = () => {
  // React Hookを使用して状態管理
  const [year, setYear] = useState<string>(''); // 生年（文字列で管理）
  const [month, setMonth] = useState<string>(''); // 生月
  const [day, setDay] = useState<string>(''); // 生日
  const [result, setResult] = useState<StarInfo | null>(null); // 占い結果
  const [showResult, setShowResult] = useState<boolean>(false); // 結果画面表示フラグ

  // 「占う」ボタンがクリックされた時の処理
  const handleFortune = () => {
    // 入力値チェック
    if (!year || !month || !day) {
      alert('生年月日をすべて入力してください');
      return;
    }

    // 文字列を数値に変換
    const numYear = parseInt(year);
    const numMonth = parseInt(month);
    const numDay = parseInt(day);

    // 本命星を計算
    const starIndex = calculateHonmeiStar(numYear, numMonth, numDay);
    
    // 結果を設定して結果画面を表示
    setResult(stars[starIndex]);
    setShowResult(true);
  };

  // もう一度占うボタンの処理
  const handleReset = () => {
    setResult(null);
    setShowResult(false);
    setYear('');
    setMonth('');
    setDay('');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      padding: '20px',
      fontFamily: '"Helvetica Neue", "Arial", "Hiragino Sans", sans-serif'
    }}>
      <div style={{
        maxWidth: '720px',
        margin: '0 auto'
      }}>
        {/* タイトル */}
        <h1 style={{
          textAlign: 'center',
          color: '#ffffff',
          fontSize: '2.8rem',
          marginBottom: '3rem',
          fontWeight: '100',
          letterSpacing: '8px',
          textTransform: 'uppercase'
        }}>
          九星気学
        </h1>

        {/* 入力画面 */}
        {!showResult && (
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '12px',
            padding: '3rem',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <h2 style={{
              textAlign: 'center',
              color: '#2d3748',
              marginBottom: '3rem',
              fontSize: '1.3rem',
              fontWeight: '300',
              letterSpacing: '2px'
            }}>
              生年月日を入力してください
            </h2>

            {/* 生年月日入力フォーム */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '2rem',
              marginBottom: '3rem',
              flexWrap: 'wrap'
            }} className="input-container">
              {/* 年の入力 */}
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '1rem', 
                  fontWeight: '500',
                  color: '#4a5568',
                  fontSize: '0.9rem',
                  letterSpacing: '1px',
                  textTransform: 'uppercase'
                }}>
                  Year
                </label>
                <input
                  type="number"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  placeholder="1999"
                  min="1935"
                  max="2025"
                  style={{
                    padding: '1rem',
                    fontSize: '1.1rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    width: '120px',
                    textAlign: 'center',
                    backgroundColor: '#ffffff',
                    color: '#2d3748',
                    fontWeight: '400',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#667eea';
                    e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* 月の入力 */}
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '1rem', 
                  fontWeight: '500',
                  color: '#4a5568',
                  fontSize: '0.9rem',
                  letterSpacing: '1px',
                  textTransform: 'uppercase'
                }}>
                  Month
                </label>
                <select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  style={{
                    padding: '1rem',
                    fontSize: '1.1rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    width: '100px',
                    textAlign: 'center',
                    backgroundColor: '#ffffff',
                    color: '#2d3748',
                    fontWeight: '400',
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                >
                  <option value="">1</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
              </div>

              {/* 日の入力 */}
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '1rem', 
                  fontWeight: '500',
                  color: '#4a5568',
                  fontSize: '0.9rem',
                  letterSpacing: '1px',
                  textTransform: 'uppercase'
                }}>
                  Day
                </label>
                <select
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  style={{
                    padding: '1rem',
                    fontSize: '1.1rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    width: '100px',
                    textAlign: 'center',
                    backgroundColor: '#ffffff',
                    color: '#2d3748',
                    fontWeight: '400',
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                >
                  <option value="">1</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 占うボタン */}
            <div style={{ textAlign: 'center' }}>
              <button
                onClick={handleFortune}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '1rem 3rem',
                  fontSize: '1rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  boxShadow: '0 10px 25px rgba(102, 126, 234, 0.3)',
                  transition: 'all 0.3s ease',
                  fontWeight: '500',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  outline: 'none'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(102, 126, 234, 0.3)';
                }}
              >
                結果を見る
              </button>
            </div>
          </div>
        )}

        {/* 結果画面 */}
        {showResult && result && (
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '12px',
            padding: '3rem',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
            textAlign: 'center',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            {/* 本命星名 */}
            <h2 style={{
              fontSize: '2.2rem',
              color: result.color,
              marginBottom: '1.5rem',
              fontWeight: '300',
              letterSpacing: '3px'
            }}>
              {result.name}
            </h2>

            {/* アイコン */}
            <div style={{
              fontSize: '6rem',
              marginBottom: '2rem',
              opacity: '0.8',
              transition: 'all 0.3s ease'
            }}>
              {result.icon}
            </div>

            {/* 五行属性 */}
            <div style={{
              display: 'inline-block',
              backgroundColor: result.color,
              color: 'white',
              padding: '0.5rem 2rem',
              borderRadius: '4px',
              fontSize: '0.9rem',
              marginBottom: '3rem',
              fontWeight: '500',
              letterSpacing: '2px',
              textTransform: 'uppercase'
            }}>
              {result.element}
            </div>

            {/* 占い項目のカード（2列のグリッドレイアウト） */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.5rem',
              marginBottom: '3rem'
            }}>
              {[
                { title: "性格", text: result.personality },
                { title: "運勢", text: result.fortune },
                { title: "恋愛", text: result.love },
                { title: "仕事", text: result.work },
                { title: "お金", text: result.money },
                { title: "健康運", text: result.health },
                { title: "人間関係", text: result.relationship },
                { title: "相性", text: result.compatibility },
                { title: "ラッキーアイテム", text: result.luckyItem }
              ].map((item, i) => (
                <div key={i} style={{
                  backgroundColor: '#f8fafc',
                  border: `2px solid ${result.color}20`,
                  borderRadius: '12px',
                  padding: '1.5rem',
                  textAlign: 'left',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)'
                }}>
                  <h3 style={{
                    color: result.color,
                    fontSize: '1rem',
                    marginBottom: '1rem',
                    fontWeight: '600',
                    letterSpacing: '1px',
                    textTransform: 'uppercase'
                  }}>{item.title}</h3>
                  <p style={{
                    fontSize: '0.95rem',
                    lineHeight: '1.7',
                    color: '#4a5568',
                    margin: '0',
                    fontWeight: '400'
                  }}>{item.text}</p>
                </div>
              ))}
            </div>

            {/* もう一度占うボタン */}
            <button
              onClick={handleReset}
              style={{
                backgroundColor: '#718096',
                color: 'white',
                border: 'none',
                padding: '0.8rem 2rem',
                fontSize: '0.9rem',
                borderRadius: '8px',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(113, 128, 150, 0.3)',
                transition: 'all 0.3s ease',
                fontWeight: '500',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                outline: 'none'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#4a5568';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#718096';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default KyuseiFortune;