// 日本語版（/ja）。詳細ページ（研究・プロジェクト）はフランス語のまま。

export const identity = {
  name: 'Christ-Phanuel DAGBO',
  fullName: 'DAGBO Kady Christ-Phanuel',
  photo: '/files/photo.webp',
  role: 'ソフトウェアエンジニア · フルスタック & クラウド・DevOps',
  degree: 'ESATIC 修士課程 2年',
  cv: '/files/CV_DAGBO_Christ-Phanuel.pdf',
  schoolLogo: '/files/logos/esatic.jpg',
  bio: [
    <>
      <strong>ソフトウェア工学</strong>修士課程（<strong>データエンジニアリング・クラウドコンピューティング</strong>専攻）
    </>,
  ],
  location: 'コートジボワール、アビジャン',
  email: 'dagbokady@gmail.com',
  phone: '+225 07 79 03 14 54',
  links: [
    { label: 'GitHub', href: 'https://github.com/dagbokady', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/christ-phanuel-dagbo', icon: 'linkedin' },
  ],
  languages: [
    { label: 'フランス語（母語）', flag: 'fr' },
    { label: '英語（B2）', flag: 'gb' },
  ],
  softSkills: ['自律性', '正確さ', '分析力', 'コミュニケーション', 'チームワーク', 'プロジェクト管理'],
}

export const about = {
  intro: (
    <>
      はじめまして。クリスト＝ファニュエル・ダグボ（Christ-Phanuel DAGBO）です。アビジャンを拠点とする
      <strong>ソフトウェアエンジニア</strong>で、<strong>ESATIC</strong>（アフリカ高等情報通信技術学院）の
      <strong>ソフトウェア工学修士課程</strong>（<strong>データエンジニアリング・クラウドコンピューティング</strong>
      専攻）に在籍しています。現場の課題から出発し、<strong>信頼性が高く、高速で、利用者に寄り添う</strong>
      ソフトウェアを設計・開発しています。
    </>
  ),
}

// Du plus récent au moins récent ; `year` est l'année de début, affichée devant le titre
export const research = [
  {
    authors: 'Christ-Phanuel DAGBO, Othniel Parfait YAO, Ibrahim Kalilou SOUMAHORO',
    supervisor: "指導：Dr Johnson Eps KOUASSI Grâce",
    title:
      "PromptQA：コード生成プロンプトの説明可能な評価・明確化・書き換えを行うチャットボットの設計と、Java による実験的検証",
    venue: 'ESATIC',
    year: '2026',
    status: "進行中",
    page: '/recherche/promptqa',
    links: [{ label: "概要を読む（フランス語）", href: '/recherche/promptqa' }],
  },
  {
    authors: 'Christ-Phanuel DAGBO',
    title:
      '自動採点プラットフォーム CodEval のスケーラビリティ：4つの処理アーキテクチャの比較と、データベース上の永続タスクキューに基づくアーキテクチャの提案',
    venue: 'ESATIC',
    year: '2026',
    page: '/recherche/codeval',
    links: [{ label: '論文を読む（フランス語）', href: '/recherche/codeval' }],
  },
]

export const projects = [
  {
    title: "CodEval · 自動採点のオンライン大学試験",
    url: 'https://codeval.space',
    repo: 'https://github.com/dagbokady/codevalpublic',
    page: '/projets/codeval',
    text: (
      <>
        法学、経済、理科、情報など全科目に対応。教員が問題と解答を用意し、学生はオンラインで受験、
        答案は<strong>終了と同時に採点</strong>され、最終判断は教員が行います。設計・開発・公開まで
        <strong>一人で</strong>行い、私の研究テーマでもあります。
      </>
    ),
  },
  {
    title: 'EsaticShare · 学習リソース共有プラットフォーム',
    url: 'https://esaticshare.vercel.app',
    repo: 'https://github.com/dagbokady/esaticshare',
    page: '/projets/esaticshare',
    text: (
      <>
        ESATIC の学生向けプラットフォーム。講義資料、過去問、課題、時間割、選挙、インターンシップ情報を
        <strong>一か所に</strong>まとめました。私が<strong>立ち上げてリードし</strong>、少人数の学生チームと進めたプロジェクトです。
      </>
    ),
  },
  {
    title: 'Cantine Vatel · 学校給食管理システム',
    url: 'https://cantine-vatel-ten.vercel.app',
    repo: 'https://github.com/dagbokady/cantine-vatel',
    page: '/projets/cantine-vatel',
    text: (
      <>
        小学校から高校までの学食をまるごと管理。生徒は料理と量を事前に選び、
        <strong>アレルギーは自動的に考慮</strong>され、QR チケットで列に並ばずに受け取れます。
        ハッカソンで<strong>一人で</strong>制作しました。
      </>
    ),
  },
  {
    title: 'Visualizer · 公開中プロジェクトの構成とコスト',
    url: 'https://visualizer.dagbokady.workers.dev/',
    repo: 'https://github.com/dagbokady/visualizer',
    page: '/projets/visualizer',
    text: (
      <>
        開発者向けダッシュボード。デプロイした各プロジェクトの構成を<strong>3D・2D</strong>で表示し、
        ホスティング先、<strong>費用、まもなく切れる期限</strong>を把握できます。GitHub や各ホスティングから取り込み可能。
        コードは公開、<strong>一人で</strong>設計・開発しました。
      </>
    ),
  },
  {
    title: "GazGestion · ガスボンベ販売所の管理（PWA）",
    page: '/projets/gazgestion',
    text: (
      <>
        家族経営のガス販売所の帳簿をスマートフォンに。夜に残りのボンベを数えるだけで、
        <strong>販売数・在庫・現金を自動計算</strong>します。<strong>3D</strong> のボンベ表示、オフライン利用、
        複数端末での共有に対応。<strong>一人で</strong>設計・開発しました。
      </>
    ),
  },
  {
    title: 'Finanza · 個人向け家計管理アプリ（PWA）',
    repo: 'https://github.com/dagbokady/coffre',
    page: '/projets/finanza',
    text: (
      <>
        現金・モバイルマネー・銀行など、お金の置き場所ごとに管理し、
        <strong>お金を動かさずに目標のために取り分けられる</strong>個人用アプリ。月の予算、見通し、月次の振り返り。
        自分用に<strong>一人で</strong>設計・開発しました。
      </>
    ),
  },
  {
    title: "Mc.Johnson & Partners · 建築事務所のコーポレートサイト",
    url: 'https://mc-johnson-partners.com',
    text: (
      <>
        アビジャンの建築・都市計画・不動産投資コンサルティング事務所のサイト。事務所とチームの紹介、
        <strong>実績を写真で</strong>プロジェクトごとに掲載。<strong>クライアント</strong>
        （Dr Johnson Eps KOUASSI Grâce）のために制作し、公開しました。
      </>
    ),
  },
]

export const experience = [
  {
    date: '2025年4月 – 2025年6月',
    title: '業務分析（MOA）インターン & フルスタック開発者',
    org: 'SUNU GROUP / SUNU DIGITECH',
    logo: '/files/logos/sunu-digitech.jpg',
    logoAlt: 'SUNU DigiTech',
    text: (
      <>
        要件分析からコンテナ化まで、<strong>社内向け受注・在庫管理プラットフォーム</strong>を開発：
        <ul className="missions">
          <li>業務部門から要件をヒアリングし、<strong>UML</strong> でモデル化。</li>
          <li>
            PostgreSQL 上の <strong>Java / Spring Boot</strong> REST API。JWT とロールベースのアクセス制御で保護。
          </li>
          <li>
            <strong>React</strong> / Tailwind CSS による画面。<strong>Docker</strong> でコンテナ化。
          </li>
        </ul>
      </>
    ),
  },
  {
    date: '2026年7月 –',
    title: 'デジタル制作・広報責任者',
    org: 'A-LEX（アラサン・ワタラ・エクセレンス高校 同窓会、パートタイム・ハイブリッド）',
    logo: '/files/logos/a-lex.png',
    logoAlt: 'A-LEX',
    text: (
      <>
        <ul className="missions">
          <li>
            同窓会の<strong>選挙サイト</strong>を設計・公開：投票、候補者紹介、選出された執行部の組織図。
          </li>
          <li>
            <strong>各委員会の募集要項</strong>を公開し、WhatsApp からワンクリックで応募できる仕組みを用意。
          </li>
        </ul>
      </>
    ),
  },
]

export const education = [
  {
    school: 'アラサン・ワタラ・エクセレンス高校',
    logo: '/files/logos/lycee-alassane-ouattara.png',
    items: [{ date: '2022', title: 'バカロレア（数学・物理系 C シリーズ）' }],
  },
  {
    school: 'ESATIC、アビジャン',
    logo: '/files/logos/esatic.jpg',
    items: [
      { date: '2022 – 2025', title: '学士（情報システム・ソフトウェア工学）' },
      { date: '在学中', title: '修士（ソフトウェア工学、データエンジニアリング・クラウドコンピューティング専攻）' },
    ],
  },
]

export const skills = [
  { name: 'プログラミング言語', items: ['Java', 'Python', 'JavaScript', 'C', 'C++', 'Scala', 'SQL'] },
  { name: 'バックエンド', items: ['FastAPI', 'Spring Boot', 'REST API', 'JWT'] },
  { name: 'フロントエンド & モバイル', items: ['React', 'React Native', 'Tailwind CSS'] },
  { name: 'データ', items: ['PostgreSQL', 'データモデリング', 'ORM'] },
  { name: 'システム', items: ['Docker', 'Linux', 'CI/CD', 'サンドボックス', 'タスクキュー'] },
  { name: '研究', items: ['再現可能なベンチマーク'] },
]

export const certifications = [
  {
    title: 'SAP BTP Solution Architect · SAP Learning',
    href: 'https://badger.learning.sap.com/verify/xavom-godup-tobyd-vohim-honug',
  },
  { title: 'React Native · Udemy', href: 'https://www.udemy.com/certificate/UC-a7fc0d81-e068-4c44-bc6d-cf562916ee62/' },
  { title: '英語 · EF SET（B2）', href: 'https://cert.efset.org/fr/U4JHgB' },
]

export const references = [
  {
    name: 'Georges ASSAN',
    role: 'SUNU DigiTech 業務分析（MOA）責任者 · インターン指導担当',
    email: 'georges.assan@sunu-group.ci',
  },
  {
    name: 'Dr Johnson Eps KOUASSI Grâce',
    role: 'ESATIC · 研究指導教員',
    email: 'johnson.kouassi@esatic.edu.ci',
  },
]

export const ui = {
  view: 'もっと見る',
  more: 'プロジェクトの詳細',
  site: 'プロジェクトのサイト',
  skip: '本文へ移動',
  lang: 'ja',
  nav: [
    { id: 'about', label: '自己紹介' },
    { id: 'projects', label: 'プロジェクト' },
    { id: 'research', label: '研究' },
    { id: 'experience', label: '経歴' },
  ],
  links: 'リンク',
  home: 'ホーム',
  translate: 'ページを翻訳',
  downloadCv: '履歴書をダウンロード',
  available: <><strong>2027年1月</strong>から<strong>6か月間のソフトウェアエンジニアリング・インターンシップ</strong>が可能です</>,
  contact: 'お問い合わせ',
  contactSubject: 'Internship – Christ-Phanuel DAGBO',
  softSkills: 'ソフトスキル',
  sections: { about: '自己紹介', research: '研究', projects: 'プロジェクト', experience: '経歴' },
  email: 'メール',
  location: '所在地',
  details: '詳細（フランス語）',
  repo: '公開リポジトリ',
  experience: '職歴',
  skills: 'スキル',
  certifications: '資格',
  certificate: '証明書',
  references: '推薦者',
  education: '学歴',
}
