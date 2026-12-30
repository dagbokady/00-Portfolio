// 简体中文版（/zh）。详细页面（研究与项目）保留法语。

export const identity = {
  name: 'Christ-Phanuel DAGBO',
  fullName: 'DAGBO Kady Christ-Phanuel',
  photo: '/files/photo.webp',
  role: '软件工程师 · 全栈与云计算、DevOps',
  degree: 'ESATIC 硕士二年级在读',
  cv: '/files/CV_DAGBO_Christ-Phanuel.pdf',
  schoolLogo: '/files/logos/esatic.jpg',
  bio: [
    <>
      <strong>软件工程</strong>硕士，方向为<strong>数据工程与云计算</strong>
    </>,
  ],
  location: '科特迪瓦，阿比让',
  email: 'dagbokady@gmail.com',
  phone: '+225 07 79 03 14 54',
  links: [
    { label: 'GitHub', href: 'https://github.com/dagbokady', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/christ-phanuel-dagbo', icon: 'linkedin' },
  ],
  languages: [
    { label: '法语（母语）', flag: 'fr' },
    { label: '英语（B2）', flag: 'gb' },
  ],
  softSkills: ['自主性', '严谨', '分析能力', '沟通能力', '团队合作', '项目管理'],
}

export const about = {
  intro: (
    <>
      你好！我是 Christ-Phanuel DAGBO（克里斯特-法努埃尔·达格博），一名常驻阿比让的
      <strong>软件工程师</strong>，目前在 <strong>ESATIC</strong>（非洲高等信息通信技术学院）攻读
      <strong>软件工程硕士</strong>，方向为<strong>数据工程与云计算</strong>。我从真实需求出发，设计并开发
      <strong>可靠、高效、以用户为中心</strong>的软件。
    </>
  ),
}

// Du plus récent au moins récent ; `year` est l'année de début, affichée devant le titre
export const research = [
  {
    authors: 'Christ-Phanuel DAGBO, Othniel Parfait YAO, Ibrahim Kalilou SOUMAHORO',
    supervisor: "指导老师：Dr Johnson Eps KOUASSI Grâce",
    title:
      "PromptQA：面向代码生成提示词的可解释评估、澄清与改写聊天机器人的设计，并在 Java 上进行实验验证",
    venue: 'ESATIC',
    year: '2026',
    status: "进行中",
    page: '/recherche/promptqa',
    links: [{ label: "阅读介绍（法语）", href: '/recherche/promptqa' }],
  },
  {
    authors: 'Christ-Phanuel DAGBO',
    title:
      '自动评测平台 CodEval 的扩展：四种处理架构的比较研究，以及基于数据库持久化任务队列的架构方案',
    venue: 'ESATIC',
    year: '2026',
    page: '/recherche/codeval',
    links: [{ label: '阅读论文（法语）', href: '/recherche/codeval' }],
  },
]

export const projects = [
  {
    title: "CodEval · 自动批改的大学在线考试",
    url: 'https://codeval.space',
    repo: 'https://github.com/dagbokady/codevalpublic',
    page: '/projets/codeval',
    text: (
      <>
        法律、经济、理科或计算机：教师准备试题和答案，学生在线作答，
        每份答卷<strong>在考试结束后立即评分</strong>，最终由教师决定。
        由我<strong>独立</strong>设计、开发并上线，也是我研究工作的对象。
      </>
    ),
  },
  {
    title: 'EsaticShare · 学习资源共享平台',
    url: 'https://esaticshare.vercel.app',
    repo: 'https://github.com/dagbokady/esaticshare',
    page: '/projets/esaticshare',
    text: (
      <>
        ESATIC 学生平台：课程、往年试题、作业、课表、选举和实习信息<strong>集中在一处</strong>。
        由我<strong>发起并主导</strong>，与一个小型学生团队共同推进。
      </>
    ),
  },
  {
    title: 'Cantine Vatel · 学校食堂管理系统',
    url: 'https://cantine-vatel-ten.vercel.app',
    repo: 'https://github.com/dagbokady/cantine-vatel',
    page: '/projets/cantine-vatel',
    text: (
      <>
        覆盖小学到高中的整个学校食堂：学生提前选择菜品和份量，<strong>过敏信息自动考虑在内</strong>，
        凭二维码小票在窗口取餐，无需排队。在黑客松期间由我<strong>独立</strong>完成。
      </>
    ),
  },
  {
    title: 'Visualizer · 线上项目的架构与成本',
    url: 'https://visualizer.dagbokady.workers.dev/',
    repo: 'https://github.com/dagbokady/visualizer',
    page: '/projets/visualizer',
    text: (
      <>
        面向开发者的仪表盘：以 <strong>3D 或 2D</strong> 展示每个已部署项目的架构、托管商、
        <strong>费用以及即将到期的服务</strong>。可从 GitHub 和托管商导入。
        代码公开，由我<strong>独立</strong>设计开发。
      </>
    ),
  },
  {
    title: "GazGestion · 煤气瓶销售点管理（PWA）",
    page: '/projets/gazgestion',
    text: (
      <>
        家庭煤气销售点的手机账本：晚上只需清点剩余气瓶，
        <strong>销量、库存和现金自动计算</strong>。气瓶以 <strong>3D</strong> 呈现，支持离线使用和多部手机共享。
        由我<strong>独立</strong>设计开发。
      </>
    ),
  },
  {
    title: 'Finanza · 个人理财应用（PWA）',
    repo: 'https://github.com/dagbokady/coffre',
    page: '/projets/finanza',
    text: (
      <>
        个人理财应用：按资金所在位置（现金、移动支付、银行）记账，
        <strong>在不转移资金的情况下为目标预留款项</strong>。月度预算、预测和每月总结。
        由我<strong>独立</strong>设计开发，供自己使用。
      </>
    ),
  },
  {
    title: "Mc.Johnson & Partners · 建筑事务所展示网站",
    url: 'https://mc-johnson-partners.com',
    text: (
      <>
        阿比让一家建筑、城市规划与房地产投资咨询事务所的展示网站：介绍事务所及其团队，
        并<strong>以图片逐一展示项目</strong>。<strong>为客户</strong>
        Dr Johnson Eps KOUASSI Grâce 制作并上线。
      </>
    ),
  },
]

export const experience = [
  {
    date: '2025年4月 – 2025年6月',
    title: '业务分析（MOA）实习生兼全栈开发',
    org: 'SUNU GROUP / SUNU DIGITECH',
    logo: '/files/logos/sunu-digitech.jpg',
    logoAlt: 'SUNU DigiTech',
    text: (
      <>
        交付了一套<strong>内部订单与库存管理平台</strong>，从需求分析到容器化部署：
        <ul className="missions">
          <li>向业务部门收集需求，并用 <strong>UML</strong> 建模。</li>
          <li>
            基于 PostgreSQL 的 <strong>Java / Spring Boot</strong> REST API，采用 JWT 和基于角色的访问控制。
          </li>
          <li>
            使用 <strong>React</strong> / Tailwind CSS 开发界面，并用 <strong>Docker</strong> 容器化。
          </li>
        </ul>
      </>
    ),
  },
  {
    date: '2026年7月至今',
    title: '数字制作与宣传负责人',
    org: 'A-LEX（阿拉萨内·瓦塔拉卓越高中校友会，兼职，线上线下结合）',
    logo: '/files/logos/a-lex.png',
    logoAlt: 'A-LEX',
    text: (
      <>
        <ul className="missions">
          <li>
            设计并上线校友会的<strong>选举网站</strong>：投票、候选人介绍，以及当选执行委员会的组织架构图。
          </li>
          <li>
            发布<strong>各委员会的招募公告</strong>，支持通过 WhatsApp 一键报名。
          </li>
        </ul>
      </>
    ),
  },
]

export const education = [
  {
    school: '阿拉萨内·瓦塔拉卓越高中',
    logo: '/files/logos/lycee-alassane-ouattara.png',
    items: [{ date: '2022', title: '高中会考（数理方向 C 系列）' }],
  },
  {
    school: 'ESATIC，阿比让',
    logo: '/files/logos/esatic.jpg',
    items: [
      { date: '2022 – 2025', title: '信息系统与软件工程 学士' },
      { date: '在读', title: '软件工程 硕士（数据工程与云计算方向）' },
    ],
  },
]

export const skills = [
  { name: '编程语言', items: ['Java', 'Python', 'JavaScript', 'C', 'C++', 'Scala', 'SQL'] },
  { name: '后端', items: ['FastAPI', 'Spring Boot', 'REST API', 'JWT'] },
  { name: '前端与移动端', items: ['React', 'React Native', 'Tailwind CSS'] },
  { name: '数据', items: ['PostgreSQL', '数据建模', 'ORM'] },
  { name: '系统', items: ['Docker', 'Linux', 'CI/CD', '沙箱', '任务队列'] },
  { name: '研究', items: ['可复现的基准测试'] },
]

export const certifications = [
  {
    title: 'SAP BTP Solution Architect · SAP Learning',
    href: 'https://badger.learning.sap.com/verify/xavom-godup-tobyd-vohim-honug',
  },
  { title: 'React Native · Udemy', href: 'https://www.udemy.com/certificate/UC-a7fc0d81-e068-4c44-bc6d-cf562916ee62/' },
  { title: '英语 · EF SET（B2）', href: 'https://cert.efset.org/fr/U4JHgB' },
]

export const references = [
  {
    name: 'Georges ASSAN',
    role: 'SUNU DigiTech 业务分析（MOA）负责人 · 实习导师',
    email: 'georges.assan@sunu-group.ci',
  },
  {
    name: 'Dr Johnson Eps KOUASSI Grâce',
    role: 'ESATIC · 研究指导老师',
    email: 'johnson.kouassi@esatic.edu.ci',
  },
]

export const ui = {
  view: '查看更多',
  more: '了解项目详情',
  site: '项目网站',
  skip: '跳到正文',
  lang: 'zh-CN',
  nav: [
    { id: 'about', label: '关于我' },
    { id: 'projects', label: '项目' },
    { id: 'research', label: '研究' },
    { id: 'experience', label: '经历' },
  ],
  links: '链接',
  home: '首页',
  translate: '翻译本页',
  downloadCv: '下载我的简历',
  available: <>可于 <strong>2027 年 1 月</strong>起参加为期 <strong>6 个月的软件工程实习</strong></>,
  contact: '联系我',
  contactSubject: 'Internship – Christ-Phanuel DAGBO',
  softSkills: '软技能',
  sections: { about: '关于我', research: '研究', projects: '项目', experience: '经历' },
  email: '邮箱',
  location: '所在地',
  details: '详情（法语）',
  repo: '公开仓库',
  experience: '工作经历',
  skills: '技能',
  certifications: '证书',
  certificate: '证书',
  references: '推荐人',
  education: '教育背景',
}
