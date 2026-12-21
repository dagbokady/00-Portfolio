// 简体中文版（/zh）。详细页面（研究与项目）保留法语。

export const identity = {
  name: 'Christ-Phanuel DAGBO',
  fullName: 'DAGBO Kady Christ-Phanuel',
  photo: '/files/photo.webp',
  role: '软件工程师 · 全栈与云计算',
  degree: 'ESATIC 硕士二年级在读',
  cv: '/files/CV_DAGBO_Christ-Phanuel.pdf',
  schoolLogo: '/files/logos/esatic.jpg',
  bio: [
    <>
      <strong>软件工程</strong>硕士，方向为<strong>数据工程与云计算</strong>
    </>,
    '研究方向：程序自动评测，以及评测系统的扩展能力。',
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
  interests: (
    <>
      我的研究聚焦于<strong>程序自动评测平台的扩展能力</strong>：
    </>
  ),
  topics: [
    '程序自动评测（基于测试用例的评分）',
    '单台或多台服务器上的并行处理与横向扩展',
    '持久化任务队列与容错',
    '隔离环境（沙箱）中的代码执行',
  ],
}

export const research = [
  {
    tag: '研究',
    authors: 'Christ-Phanuel DAGBO',
    title:
      '自动评测平台 CodEval 的扩展：四种处理架构的比较研究，以及基于数据库持久化任务队列的架构方案',
    venue: '研究论文，ESATIC',
    year: '2026',
    page: '/recherche/codeval',
    links: [{ label: '阅读论文（法语）', href: '/recherche/codeval' }],
  },
]

export const projects = [
  {
    tag: 'SaaS',
    title: 'CodEval · 编程实践考核平台',
    url: 'https://codeval.space',
    repo: 'https://github.com/dagbokady/codevalpublic',
    page: '/projets/codeval',
    text: (
      <>
        教师创建考试，学生在受控环境中编写代码，后台 worker 在<strong>隔离沙箱</strong>中运行代码（C 语言，
        以及转换为 Python 的伪代码）并对照测试用例自动评分。从设计、开发到部署均由我<strong>独立</strong>
        完成，也是我研究工作的对象。
      </>
    ),
  },
  {
    tag: 'Web',
    title: 'EsaticShare · 学习资源共享平台',
    url: 'https://esaticshare.vercel.app',
    repo: 'https://github.com/dagbokady/esaticshare',
    page: '/projets/esaticshare',
    text: (
      <>
        学生之间共享课程资料、作业和实习机会，配有用于上传、审核和访问的<strong>角色与权限系统</strong>，
        并注重应用安全（身份认证、文件校验）。
      </>
    ),
  },
  {
    tag: 'Web',
    title: 'Cantine Vatel · 学校食堂管理系统',
    url: 'https://cantine-vatel-ten.vercel.app',
    repo: 'https://github.com/dagbokady/cantine-vatel',
    page: '/projets/cantine-vatel',
    text: (
      <>
        黑客马拉松项目：覆盖小学到高中的一体化食堂平台。菜品由食材组合而成并<strong>自动识别过敏原</strong>，
        按份量计费，分批就餐与座位安排，以及 <strong>Ed25519 签名的一次性二维码餐券</strong>。
        按餐盘记录食物浪费情况。
      </>
    ),
  },
  {
    tag: '个人',
    title: 'Finanza · 个人理财应用（PWA）',
    repo: 'https://github.com/dagbokady/coffre',
    page: '/projets/finanza',
    text: (
      <>
        可安装到手机上的个人应用：按<strong>“口袋”</strong>（现金、移动支付、银行）管理资金，
        并在不转移资金的情况下将一部分划入储蓄目标<strong>“金库”</strong>。信封式预算、6 个月预测和每月健康评分。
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
  lang: 'zh-CN',
  nav: [
    { id: 'about', label: '关于我' },
    { id: 'research', label: '研究' },
    { id: 'projects', label: '项目' },
    { id: 'experience', label: '经历' },
  ],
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
