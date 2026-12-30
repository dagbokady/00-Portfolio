// Русская версия (/ru). Подробные страницы (исследование и проекты) остаются на французском.

export const identity = {
  name: 'Christ-Phanuel DAGBO',
  fullName: 'DAGBO Kady Christ-Phanuel',
  photo: '/files/photo.webp',
  role: 'Инженер-программист · Full-stack, облачные технологии и DevOps',
  degree: 'Магистрант 2-го года, ESATIC',
  cv: '/files/CV_DAGBO_Christ-Phanuel.pdf',
  schoolLogo: '/files/logos/esatic.jpg',
  bio: [
    <>
      Магистратура по <strong>программной инженерии</strong>, специализация{' '}
      <strong>«Инженерия данных и облачные вычисления»</strong>
    </>,
  ],
  location: "Абиджан, Кот-д'Ивуар",
  email: 'dagbokady@gmail.com',
  phone: '+225 07 79 03 14 54',
  links: [
    { label: 'GitHub', href: 'https://github.com/dagbokady', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/christ-phanuel-dagbo', icon: 'linkedin' },
  ],
  languages: [
    { label: 'Французский (родной)', flag: 'fr' },
    { label: 'Английский (B2)', flag: 'gb' },
  ],
  softSkills: ['Самостоятельность', 'Точность', 'Аналитическое мышление', 'Коммуникабельность', 'Работа в команде', 'Управление проектами'],
}

export const about = {
  intro: (
    <>
      Здравствуйте! Меня зовут Кристо-Фануэль Дагбо (Christ-Phanuel DAGBO). Я{' '}
      <strong>инженер-программист</strong> из Абиджана и студент <strong>магистратуры по программной
      инженерии</strong> (специализация <strong>«Инженерия данных и облачные вычисления»</strong>) в{' '}
      <strong>ESATIC</strong>. Я исхожу из реальных потребностей и создаю{' '}
      <strong>надёжные, быстрые и удобные для пользователя</strong> программные решения.
    </>
  ),
}

// Du plus récent au moins récent ; `year` est l'année de début, affichée devant le titre
export const research = [
  {
    authors: 'Christ-Phanuel DAGBO, Othniel Parfait YAO, Ibrahim Kalilou SOUMAHORO',
    supervisor: "научный руководитель: Dr Johnson Eps KOUASSI Grâce",
    title:
      "PromptQA: разработка чат-бота для объяснимой оценки, уточнения и переформулирования промптов для генерации кода, с экспериментальной проверкой на Java",
    venue: 'ESATIC',
    year: '2026',
    status: "в процессе",
    page: '/recherche/promptqa',
    links: [{ label: "читать описание (на французском)", href: '/recherche/promptqa' }],
  },
  {
    authors: 'Christ-Phanuel DAGBO',
    title:
      'Масштабирование платформы автоматической проверки CodEval: сравнение четырёх архитектур обработки и предложение архитектуры на основе персистентной очереди задач в базе данных',
    venue: 'ESATIC',
    year: '2026',
    page: '/recherche/codeval',
    links: [{ label: 'читать исследование (на французском)', href: '/recherche/codeval' }],
  },
]

export const projects = [
  {
    title: "CodEval · Университетские экзамены онлайн с автоматической проверкой",
    url: 'https://codeval.space',
    repo: 'https://github.com/dagbokady/codevalpublic',
    page: '/projets/codeval',
    text: (
      <>
        Право, экономика, естественные науки или информатика: преподаватель готовит задание и ответы,
        студенты пишут работу онлайн, и каждая <strong>оценивается сразу после завершения</strong>, а
        последнее слово остаётся за преподавателем. Спроектирована, разработана и запущена мной{' '}
        <strong>самостоятельно</strong>; она же — предмет моего исследования.
      </>
    ),
  },
  {
    title: 'EsaticShare · Платформа обмена учебными материалами',
    url: 'https://esaticshare.vercel.app',
    repo: 'https://github.com/dagbokady/esaticshare',
    page: '/projets/esaticshare',
    text: (
      <>
        Платформа студентов ESATIC: курсы, экзаменационные задания, домашние работы, расписание,
        выборы и предложения о стажировках <strong>в одном месте</strong>. Проект, который я{' '}
        <strong>запустил и возглавил</strong>, реализован вместе с небольшой командой студентов.
      </>
    ),
  },
  {
    title: 'Cantine Vatel · Управление школьной столовой',
    url: 'https://cantine-vatel-ten.vercel.app',
    repo: 'https://github.com/dagbokady/cantine-vatel',
    page: '/projets/cantine-vatel',
    text: (
      <>
        Вся школьная столовая, от начальной школы до старших классов: ученик заранее выбирает блюдо
        и порцию, <strong>его аллергии учитываются автоматически</strong>, а у стойки он получает
        еду по QR-талону, без очереди. Сделано мной <strong>самостоятельно</strong> на хакатоне.
      </>
    ),
  },
  {
    title: 'Visualizer · Архитектура и расходы проектов в сети',
    url: 'https://visualizer.dagbokady.workers.dev/',
    repo: 'https://github.com/dagbokady/visualizer',
    page: '/projets/visualizer',
    text: (
      <>
        Панель для разработчиков: архитектура каждого развёрнутого проекта <strong>в 3D или 2D</strong>,
        его хостинги, <strong>стоимость и ближайшие сроки оплаты</strong>. Заполняется из GitHub и
        от хостингов. Открытый код, спроектировано и разработано мной{' '}
        <strong>самостоятельно</strong>.
      </>
    ),
  },
  {
    title: "GazGestion · Учёт на складе газовых баллонов (PWA)",
    page: '/projets/gazgestion',
    text: (
      <>
        Тетрадь семейного газового склада в телефоне: вечером считают оставшиеся баллоны, а{' '}
        <strong>продажи, остаток и касса вычисляются сами</strong>. Баллоны в <strong>3D</strong>,
        работа без интернета и общий доступ с нескольких телефонов. Спроектировано и разработано
        мной <strong>самостоятельно</strong>.
      </>
    ),
  },
  {
    title: 'Finanza · Приложение для личного бюджета (PWA)',
    repo: 'https://github.com/dagbokady/coffre',
    page: '/projets/finanza',
    text: (
      <>
        Личное приложение, чтобы видеть, где лежат деньги (наличные, мобильные деньги, банк), и{' '}
        <strong>откладывать на цели, не перемещая их</strong>. Бюджет на месяц, прогнозы и
        ежемесячный итог. Спроектировано и разработано мной <strong>самостоятельно</strong>, для
        себя.
      </>
    ),
  },
  {
    title: "Mc.Johnson & Partners · Сайт-визитка архитектурного бюро",
    url: 'https://mc-johnson-partners.com',
    text: (
      <>
        Сайт-визитка бюро архитектуры, градостроительства и консалтинга по инвестициям в
        недвижимость в Абиджане: бюро, его команда и{' '}
        <strong>реализованные проекты в фотографиях</strong>. Сделан{' '}
        <strong>для клиента</strong>, Dr Johnson Eps KOUASSI Grâce, и запущен в сеть.
      </>
    ),
  },
]

export const experience = [
  {
    date: 'Апр. 2025 – июн. 2025',
    title: 'Стажёр бизнес-аналитик (MOA) и full-stack разработчик',
    org: 'SUNU GROUP / SUNU DIGITECH',
    logo: '/files/logos/sunu-digitech.jpg',
    logoAlt: 'SUNU DigiTech',
    text: (
      <>
        Создал <strong>внутреннюю платформу управления заказами и складом</strong>, от анализа требований
        до контейнеризации:
        <ul className="missions">
          <li>Собрал требования у бизнес-подразделений и смоделировал их в <strong>UML</strong>.</li>
          <li>
            REST API на <strong>Java / Spring Boot</strong> и PostgreSQL, защищённый JWT и разграничением
            доступа по ролям.
          </li>
          <li>
            Интерфейсы на <strong>React</strong> / Tailwind CSS; приложение упаковано в{' '}
            <strong>Docker</strong>.
          </li>
        </ul>
      </>
    ),
  },
  {
    date: 'С июля 2026',
    title: 'Руководитель цифрового производства и коммуникаций',
    org: 'A-LEX, ассоциация выпускников лицея Excellence Alassane Ouattara (частичная занятость, гибрид)',
    logo: '/files/logos/a-lex.png',
    logoAlt: 'A-LEX',
    text: (
      <>
        <ul className="missions">
          <li>
            Разработал и запустил <strong>сайт выборов</strong> ассоциации: голосование, представление
            кандидатов, затем структура избранного исполнительного бюро.
          </li>
          <li>
            Опубликовал <strong>объявления о наборе в комиссии</strong> с подачей заявки в один клик через
            WhatsApp.
          </li>
        </ul>
      </>
    ),
  },
]

export const education = [
  {
    school: 'Лицей Excellence Alassane Ouattara',
    logo: '/files/logos/lycee-alassane-ouattara.png',
    items: [{ date: '2022', title: 'Бакалавриат (французский аттестат), серия C: математика и физика' }],
  },
  {
    school: 'ESATIC, Абиджан',
    logo: '/files/logos/esatic.jpg',
    items: [
      { date: '2022 – 2025', title: 'Бакалавр: информационные системы и программная инженерия' },
      { date: 'Обучаюсь', title: 'Магистр: программная инженерия, инженерия данных и облачные вычисления' },
    ],
  },
]

export const skills = [
  { name: 'Языки', items: ['Java', 'Python', 'JavaScript', 'C', 'C++', 'Scala', 'SQL'] },
  { name: 'Бэкенд', items: ['FastAPI', 'Spring Boot', 'REST API', 'JWT'] },
  { name: 'Фронтенд и мобильная разработка', items: ['React', 'React Native', 'Tailwind CSS'] },
  { name: 'Данные', items: ['PostgreSQL', 'Моделирование данных', 'ORM'] },
  { name: 'Системы', items: ['Docker', 'Linux', 'CI/CD', 'Песочница', 'Очереди задач'] },
  { name: 'Исследования', items: ['Воспроизводимые бенчмарки'] },
]

export const certifications = [
  {
    title: 'SAP BTP Solution Architect · SAP Learning',
    href: 'https://badger.learning.sap.com/verify/xavom-godup-tobyd-vohim-honug',
  },
  { title: 'React Native · Udemy', href: 'https://www.udemy.com/certificate/UC-a7fc0d81-e068-4c44-bc6d-cf562916ee62/' },
  { title: 'Английский · EF SET (B2)', href: 'https://cert.efset.org/fr/U4JHgB' },
]

export const references = [
  {
    name: 'Georges ASSAN',
    role: 'Руководитель бизнес-анализа (MOA), SUNU DigiTech · Руководитель стажировки',
    email: 'georges.assan@sunu-group.ci',
  },
  {
    name: 'Dr Johnson Eps KOUASSI Grâce',
    role: 'ESATIC · Научный руководитель',
    email: 'johnson.kouassi@esatic.edu.ci',
  },
]

export const ui = {
  view: 'Подробнее',
  more: 'Подробнее о проекте',
  site: 'Сайт проекта',
  skip: 'Перейти к содержанию',
  lang: 'ru',
  nav: [
    { id: 'about', label: 'Обо мне' },
    { id: 'projects', label: 'Проекты' },
    { id: 'research', label: 'Исследования' },
    { id: 'experience', label: 'Опыт' },
  ],
  links: 'Ссылки',
  home: 'Главная',
  translate: 'Перевести страницу',
  downloadCv: 'Скачать резюме',
  available: <>Открыт для <strong>6-месячной стажировки в области разработки ПО</strong> с <strong>января 2027</strong></>,
  contact: 'Связаться',
  contactSubject: 'Internship – Christ-Phanuel DAGBO',
  softSkills: 'Гибкие навыки',
  sections: { about: 'Обо мне', research: 'Исследования', projects: 'Проекты', experience: 'Опыт' },
  email: 'Почта',
  location: 'Местоположение',
  details: 'подробнее, на французском',
  repo: 'открытый репозиторий',
  experience: 'Опыт работы',
  skills: 'Навыки',
  certifications: 'Сертификаты',
  certificate: 'сертификат',
  references: 'Рекомендации',
  education: 'Образование',
}
