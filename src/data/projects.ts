export interface Project {
  id: string;
  title: string;
  category: string;
  type: 'data' | 'web' | 'visual' | 'enterprise';
  description: string;
  detailedProblem?: string;
  detailedSolution?: string;
  detailedResult?: string;
  myRole?: string;
  whatDone?: string[];
  pipeline?: string[];
  technicalHighlight?: string;
  projectType?: string;
  metrics?: { label: string; value: string }[];
  tech: string[];
  cover?: string;
  screenshots?: string[];
  href?: string;
  github?: string;
  external?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 'python-analytics',
    title: 'Аналитическая выгрузка по анкетам',
    category: 'Data / Python / SQL Analytics',
    type: 'data',
    description:
        'Локальный Python-инструмент для извлечения данных из MySQL, сложных аналитических расчётов (120+ многомерных показателей, процентили) и автоматического формирования многостраничной Excel-отчётности.',
    detailedProblem:
        'Нужно было автоматизировать длинную цепочку: извлечение данных из MySQL по анкетам, расчёт 120+ многомерных статистических показателей и выгрузка в кастомный Excel-шаблон. Ручной процесс занимал дни и нёс высокий риск ошибок.',
    detailedSolution:
        'Разработан локальный аналитический модуль на Python (Pandas, openpyxl, SQLAlchemy, PyMySQL) со сквозной динамической генерацией SQL-блоков на лету, расчётом процентилей, агрегатов и автоматическим форматированием ячеек отчёта с GUI на Tkinter.',
    detailedResult:
        'Обработка 30 000+ анкет за считанные минуты, 1 200+ сгенерированных строк SQL-логики, автоматизированное формирование итогового Excel-отчётас процентилями и оценками.',
    myRole: 'Разработка SQL-логики, аналитических расчётов, Python-инструмента и механизма автоматизированной выгрузки в Excel.',
    whatDone: [
      'Спроектировал архитектуру локального аналитического скрипта с GUI на Tkinter;',
      'Разработал генератор параметризованных SQL-запросов к MySQL;',
      'Реализовал статистические расчёты на Pandas/NumPy (перцентили, группировки, доверительные интервалы);',
      'Настроил автоматизированное заполнение и стилизацию сложного Excel-шаблона (.xlsx) через openpyxl;',
      'Оптимизировал алгоритмы агрегации для мгновенной обработки десятков тысяч респондентов.',
    ],
    pipeline: ['MySQL', 'SQL Generator', 'Python / Pandas', 'Analytics Engine', 'Excel Report (.xlsx)'],
    technicalHighlight:
        'Python не только обрабатывает результат, но и динамически генерирует большие фрагменты SQL. Это позволяет легко поддерживать систему расчётов без раздувания одного монолитного запроса.',
    projectType: 'Data Engineering · Automation · Analytics Engine',
    metrics: [
      { label: 'Записей', value: '30 000+' },
      { label: 'Строк SQL', value: '1 200+' },
      { label: 'Показателей', value: '120+' },
      { label: 'Формат', value: 'Excel (.xlsx)' },
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'MySQL', 'SQL', 'SQLAlchemy', 'openpyxl', 'Tkinter'],
    cover: '/images/projects/python-analytics/cover.png',
    screenshots: [
      '/images/projects/python-analytics/cover.png',
      '/images/projects/python-analytics/screen-2.png',
      '/images/projects/python-analytics/screen-3.png',
      '/images/projects/python-analytics/screen-4.png',
    ],
    github: 'https://github.com/VladJutnik/report-exporter/tree/master',
  },
  {
    id: 'maprf-studio',
    title: 'MapRF Studio',
    category: 'Interactive SVG Map of Russia / Data Visualization',
    type: 'visual',
    description:
        'Интерактивный веб-инструмент для визуализации региональных данных на карте России: загрузка Excel, расчёт диапазонов и автоматическая раскраска регионов.',
    detailedProblem:
        'Создать инструмент, который позволяет быстро преобразовывать табличные показатели по регионам России в визуальную карту, пригодную для использования в аналитических материалах, отчётах и презентациях. Избавить пользователя от необходимости вручную обрабатывать каждый регион.',
    detailedSolution:
        'Разработана интерактивная веб-платформа на JavaScript и SVG, поддерживающая загрузку файлов Excel, автоматический расчет квантилей/диапазонов, динамическую стилизацию контуров субъектов РФ и экспорт готовых карт.',
    detailedResult:
        'Создан инструмент, позволяющий мгновенно трансформировать табличные данные в наглядные картограммы. Проект опубликован в открытом доступе и активно используется в подготовке презентаций.',
    myRole: 'Идея, проектирование и самостоятельная реализация проекта. Разработал концепцию взаимодействия данных с SVG-картой, подготовил структуру карты и реализовал программную логику обработки региональных значений.',
    whatDone: [
      'Подготовил SVG-карту России с отдельными управляемыми элементами регионов;',
      'Разработал механизм связывания регионов SVG-карты с соответствующими данными;',
      'Реализовал загрузку региональных данных из Excel;',
      'Реализовал обработку и распределение значений по заданному количеству диапазонов;',
      'Автоматизировал определение диапазона для каждого региона;',
      'Реализовал изменение цвета регионов в зависимости от рассчитанного диапазона;',
      'Предусмотрел возможность программного управления отдельными элементами SVG;',
      'Подготовил несколько вариантов реализации и отображения карты;',
      'Реализовал интерактивную визуализацию, которую можно адаптировать под различные наборы региональных показателей.',
    ],
    pipeline: [
      'Excel (.xlsx)',
      'Regional Data Parser',
      'Data Processing',
      'Range Calculation',
      'Region Mapping',
      'SVG DOM Elements',
      'Interactive Visual Map',
    ],
    technicalHighlight:
        'Ключевая техническая часть проекта — программное управление SVG-картой через JavaScript. Каждый регион представлен отдельным управляемым SVG-элементом, связанным с соответствующим региональным значением. Это позволяет отделить данные от визуального представления и использовать одну и ту же карту для любых наборов показателей.',
    projectType: 'Pet Project · Experimental Development · Data Visualization',
    metrics: [
      { label: 'Формат', value: 'Interactive SVG' },
      { label: 'Входные данные', value: 'Excel (.xlsx)' },
      { label: 'Управление', value: 'JavaScript Core' },
      { label: 'Регионов', value: '89 субъектов РФ' },
    ],
    tech: ['JavaScript', 'SVG', 'Bootstrap 4', 'Excel Parser', 'Data Visualization', 'HTML5/CSS3'],
    cover: '/images/projects/MapRF-studio/MapRF-studio3.png',
    screenshots: [
      '/images/projects/MapRF-studio/MapRF-studio2.PNG',
      '/images/projects/MapRF-studio/MapRF-studio4.PNG',
      '/images/projects/MapRF-studio/MapRF-studio5.PNG',
      '/images/projects/MapRF-studio/MapRF-studio6.PNG',
      '/images/projects/MapRF-studio/MapRF-studio1.PNG',
      '/images/projects/MapRF-studio/MapRF-studio3.png',
    ],
    href: 'https://vladjutnik.github.io/MapRF-Studio/',
    github: 'https://github.com/VladJutnik/MapRF-Studio/',
    external: true,
  },
  {
    id: 'personal-account',
    title: 'Personal Account for Organizations',
    category: 'Web / Full Stack / RBAC',
    type: 'web',
    description:
        'Web-кабинет для организаций: мониторинг прохождения медосмотров сотрудниками, формирование нормативных документов и аналитическая отчётность без раскрытия персональной тайны.',
    detailedProblem:
        'Организациям требовался удобный защищенный портал для мониторинга обязательных периодических медосмотров персонала в реальном времени с разграничением прав доступа.',
    detailedSolution:
        'Создан защищённый личный кабинет на PHP (Yii2) и Bootstrap с интерактивным дашбордом, фильтрами, таблицами статусов и экспортом отчётов.',
    detailedResult:
        'Внедрено в продуктивную эксплуатацию для сотен организаций, снизив нагрузку на регистратуру и координаторов.',
    myRole: 'Разработка backend- и frontend-логики личного кабинета, реализация ролевой модели (RBAC), построение аналитических таблиц.',
    whatDone: [
      'Спроектировал ролевую модель доступа (администратор, координатор организации, врач);',
      'Разработал интерфейсы мониторинга статусов медосмотров в реальном времени;',
      'Реализовал фильтрацию по подразделениям, должностям и датам прохождения;',
      'Внедрил экспорт сводных ведомостей и аналитических справок.',
    ],
    pipeline: ['Аутентификация RBAC', 'БД Медосмотров', 'Дашборд статусов', 'Экспорт ведомостей'],
    technicalHighlight:
        'Разграничение видимости медицинских данных гарантирует соблюдение врачебной тайны при сохранении полной прозрачности статуса допуска к работе для работодателя.',
    projectType: 'Commercial Web Service · Enterprise Portal',
    metrics: [
      { label: 'Стек', value: 'Yii2 / PHP' },
      { label: 'Доступ', value: 'Role-Based RBAC' },
      { label: 'Статус', value: 'Production' },
    ],
    tech: ['PHP', 'Yii2', 'JavaScript', 'Bootstrap', 'MySQL', 'REST API', 'Data Security'],
    cover: '/images/projects/personal-account/cover.png',
    screenshots: [
      '/images/projects/personal-account/cover.png',
      '/images/projects/personal-account/screen-2.png',
      '/images/projects/personal-account/screen-3.png',
      '/images/projects/personal-account/screen-4.png',
      '/images/projects/personal-account/screen-5.png',
    ],
    href: 'https://anket.demography.site/personal-account-organization',
    external: true,
  },
  {
    id: 'maprf-svg-graphics',
    title: 'MapRF — SVG Graphics Engine',
    category: 'SVG / Regional Cartograms',
    type: 'visual',
    description:
        'Базовый графический движок и векторные компоненты карты регионов РФ для аналитических презентаций и картографических срезов.',
    detailedProblem:
        'Подготовка легковесных векторных картографических шаблонов субъектов РФ с возможностью быстрой стилизации и встраивания в веб-отчёты.',
    detailedSolution:
        'Оптимизированы векторные контуры регионов, разработана гибкая система CSS/JS-классов для подсветки федеральных округов и отдельных областей.',
    detailedResult:
        'Компактный набор SVG-ресурсов, используемый в аналитических материалах и смежных картографических проектах.',
    myRole: 'Векторная оптимизация гео-контуров, программирование CSS/JS интерфейса манипуляции слоями карты.',
    whatDone: [
      'Оптимизировал векторную топологию контуров всех субъектов РФ;',
      'Создал систему группировки по федеральным округам;',
      'Реализовал легковесный API для раскраски и всплывающих подсказок.',
    ],
    pipeline: ['Geo SVG Data', 'Vector Optimization', 'CSS Styling Engine', 'Web Integration'],
    technicalHighlight:
        'Уменьшение веса SVG без потери узнаваемости границ субъектов РФ и поддержка мгновенного перекрашивания через CSS Custom Properties.',
    projectType: 'Data Visualization · SVG Engine',
    metrics: [
      { label: 'Субъектов РФ', value: '89 регионов' },
      { label: 'Тип графики', value: 'Pure Vector SVG' },
    ],
    tech: ['SVG', 'JavaScript', 'HTML5', 'CSS3', 'Vector Graphics'],
    cover: '/images/projects/maprf/screen-2.png',
    screenshots: [
      '/images/projects/maprf/screen-2.png',
      '/images/projects/maprf/screen-3.jpg',
      '/images/projects/maprf/screen-4.jpg',
      '/images/projects/maprf/screen-5.png',
    ],
    href: 'https://vladjutnik.github.io/svg-graphics/',
    github: 'https://github.com/VladJutnik/svg-graphics/',
    external: true,
  },
  {
    id: 'risk-assessment-schools',
    title: 'Оценка коллективных и индивидуальных рисков школьников',
    category: 'Enterprise / Health & Education Analytics',
    type: 'enterprise',
    description:
        'Комплексная программная система для оценки коллективных и индивидуальных рисков нарушения осанки, зрения, повышенной тревожности и агрессии у школьников на базе стандартизированных опросников (Басса-Дарки, Спилбергера и др.).',
    detailedProblem:
        'Требовалось перевести трудоёмкий ручной процесс психологического и соматического тестирования школьников в автоматизированную систему: регистрация анкет, автоматический скоринг по шкалам тревожности/агрессии, расчет риска нарушений осанки/зрения и построение коллективных срезов по классам и школам.',
    detailedSolution:
        'Разработаны backend-модели и модули (Yii2, PHP, MySQL) для сбора ответов по 6 типам опросников, включая Басса-Дарки и Спилбергера. Реализованы формулы вычисления индивидуальных индексов, ключи шкал, алгоритмы агрегации коллективных рисков и модули вывода печатных аналитических отчётов.',
    detailedResult:
        'Внедрена полноценная система скрининга рисков здоровья учащихся. Обеспечено полноценная система скрининга рисков здоровья индивидуальных карт развития ребенка и коллективных паспортов классов для педагогов и врачей.',
    myRole: 'Проектирование структуры данных (БД), разработка моделей оценки рисков (PHP/Yii2), реализация формул скоринга, печатных форм и веб-интерфейсов.',
    whatDone: [
      'Спроектировал реляционные таблицы для хранения опросников, детских списков и расчетных ключей;',
      'Реализовал валидацию и алгоритмы скоринга шкал тревожности (Спилбергер) и агрессии (Басс-Дарки);',
      'Создал модели вычисления индивидуальных и коллективных индексов рисков (осанка, зрение, психоэмоциональное состояние);',
      'Разработал формы добавления детей, ввода результатов и редактирования анкетных данных;',
      'Реализовал печатные формы отчетов с таблицами расчетных матриц и распределений по уровням риска.',
    ],
    pipeline: ['Детские списки', 'Опросники (1-6, Басс-Дарки, Спилбергер)', 'Модель скоринга', 'Матрица рисков', 'Печатный отчет / Дашборд'],
    technicalHighlight:
        'Модульная архитектура шкал позволяет легко подключать новые психологические и физиометрические методики без изменения ядра системы расчёта коллективных рисков.',
    projectType: 'Production Enterprise System · Health Analytics',
    metrics: [
      { label: 'Методики', value: '6 опросников' },
      { label: 'Анализ', value: 'Индивидуальный + Класс' },
      { label: 'Стек', value: 'PHP / Yii2 / MySQL' },
      { label: 'Формат', value: 'Web / Print Forms' },
    ],
    tech: ['PHP', 'Yii2', 'MySQL', 'JavaScript', 'HTML5/CSS3', 'Bootstrap', 'Психометрия'],
    cover: '/images/projects/risk-assessment-schools/1.JPG',
    screenshots: [
      '/images/projects/risk-assessment-schools/1.JPG',
      '/images/projects/risk-assessment-schools/2.JPG',
      '/images/projects/risk-assessment-schools/3.JPG',
      '/images/projects/risk-assessment-schools/5.JPG',
      '/images/projects/risk-assessment-schools/6.JPG',
      '/images/projects/risk-assessment-schools/7.JPG',
      '/images/projects/risk-assessment-schools/8.JPG',
      '/images/projects/risk-assessment-schools/9.JPG',
    ],
  },
  {
    id: 'json-questionnaire',
    title: 'Анкета с хранением данных в JSON',
    category: 'Enterprise / Health & Education Analytics',
    type: 'web',
    description:
        'Веб-анкета на Yii2 с динамической структурой данных, где часть ответов хранится в JSON вместо заранее фиксированного набора полей.',
    detailedProblem:
        'Необходимо было реализовать анкету, в которой структура отдельных ответов заранее не фиксируется обычным набором полей таблицы. Пользователь может указать данные по нескольким детям и подробно описывать состав национальных блюд.',
    detailedSolution:
        'Для хранения переменной структуры ответов использован JSON-подход. Данные сохраняются в БД как структурированный объект, после чего могут извлекаться, редактироваться и повторно сохраняться через интерфейс анкеты.',
    detailedResult:
        'Создана анкета, способная работать с динамической структурой данных без необходимости заранее создавать отдельное поле БД для каждого возможного значения.',
    myRole: 'Самостоятельная разработка анкеты и логики работы с динамическими данными.',
    whatDone: [],
    pipeline: [
      'Questionnaire',
      'Dynamic Data',
      'JSON',
      'Database',
      'Edit',
      'Save',
    ],
    technicalHighlight:
        'Практическая реализация хранения и редактирования динамической структуры данных в JSON без необходимости заранее создавать отдельное поле БД для каждого возможного значения.',
    projectType: 'Production Enterprise System · Health Analytics',
    metrics: [
      { label: 'Стек', value: 'PHP / Yii2 / MySQL' },
      { label: 'Формат', value: 'Web / Print Forms' },
    ],
    tech: [
      'Yii2',
      'PHP',
      'JavaScript',
      'JSON',
      'Bootstrap 4',
      'Cache',
    ],
    cover: '/images/projects/json-questionnaire/1.JPG',
    screenshots: [
      '/images/projects/json-questionnaire/1.JPG',
      '/images/projects/json-questionnaire/2.JPG',
      '/images/projects/json-questionnaire/3.JPG',
      '/images/projects/json-questionnaire/4.png',
      '/images/projects/json-questionnaire/5.JPG',
    ],
    href: 'https://anket.demography.site/chukotka-questionnaire',
  },
  {
    id: 'queue-module',
    title: 'Модуль электронной очереди',
    category: 'Enterprise',
    type: 'enterprise',
    description:
        'Модуль электронной очереди для медицинской информационной системы с автоматическим распределением пациентов по этажам и кабинетам с учётом текущей нагрузки специалистов.',
    detailedProblem:
        'Необходимо было организовать распределение пациентов по зонам обслуживания с учётом текущей нагрузки специалистов и состояния очереди.',
    detailedSolution:
        'Разработан алгоритм распределения пациентов, который учитывает нагрузку как на уровне этажа, так и на уровне отдельных кабинетов и доступность специалистов.',
    detailedResult:
        'Модуль автоматически направляет пациента в подходящую зону обслуживания на основании текущего состояния очереди и нагрузки.',
    myRole: 'Идея, проектирование алгоритма, разработка и сопровождение модуля. Требования согласовывались с конечными пользователями системы.',
    whatDone: [
      'Проанализировал требования пользователей;',
      'Спроектировал алгоритм распределения;',
      'Реализовал учёт нагрузки этажей;',
      'Реализовал учёт нагрузки отдельных кабинетов;',
      'Добавил учёт доступности специалистов;',
      'Реализовал автоматическое направление пациента;',
      'Предусмотрел возможность работы системы на двух и трёх этажах.',
    ],
    pipeline: [
      'Patient',
      'Queue State',
      'Floor Load',
      'Cabinet Load',
      'Specialist Availability',
      'Routing',
    ],
    technicalHighlight:
        'Самостоятельно разработан алгоритм распределения пациентов с учётом нагрузки на нескольких уровнях: этаж → кабинет.',
    projectType: 'Production Enterprise System · Health Analytics',
    metrics: [
      { label: 'Стек', value: 'PHP / Yii2 / MySQL' },
      { label: 'Формат', value: 'Web / Print Forms' },
    ],
    tech: [
      'Yii2',
      'PHP',
      'JavaScript',
      'Bootstrap 4',
      'Cache',
    ],
    cover: '/images/projects/queue-module/adm1.PNG',
    screenshots: [
      '/images/projects/queue-module/adm1.PNG',
      '/images/projects/queue-module/adm2.PNG',
      '/images/projects/queue-module/adm3.png',
      '/images/projects/queue-module/tablo.PNG',
    ],
    github: 'https://github.com/VladJutnik/queue-modules-yii2',
  },
  {
    id: 'calculation-excel',
    title: 'Calculation Excel',
    category: 'Enterprise / Health & Education Analytics',
    type: 'data',
    description:
        'Web-модуль на Yii2 для расчёта движения угла исследуемого объекта по данным, полученным с двух камер.',
    detailedProblem:
        'Необходимо было реализовать программный алгоритм расчёта движения угла объекта на основании данных, полученных с двух камер.',
    detailedSolution:
        'На основе предоставленных методических материалов реализована обработка исходных данных, расчёт необходимых координат и углов и подготовка результата для отображения на линейном графике.',
    detailedResult:
        'Методика расчёта была преобразована в работающий веб-модуль.',
    myRole: 'Самостоятельная реализация алгоритма на основе предоставленных методических материалов и исходных требований.',
    whatDone: [
      'Реализовал загрузку исходных данных;',
      'Обработал значения, полученные с двух камер;',
      'Реализовал необходимые расчёты координат и углов;',
      'Подготовил рассчитанные данные для графического представления.',
    ],
    pipeline: [
      'Input Data',
      'Data Processing',
      'Calculation',
      'Result',
      'Chart',
    ],
    technicalHighlight:
        'Программная реализация была построена на основе методики расчёта без готового программного решения: математическая и методическая часть была преобразована в работающий алгоритм.',

    projectType: 'Production Analytics',
    metrics: [
      { label: 'Стек', value: 'PHP / Yii2 / MySQL' },
      { label: 'Формат', value: 'Web / Print Forms' },
    ],
    tech: [
      'Yii2',
      'PHP',
      'JavaScript',
      'Bootstrap 4',
    ],
    cover: '/images/projects/calculation-excel/1.JPG',
    screenshots: [
      '/images/projects/calculation-excel/1.JPG',
      '/images/projects/calculation-excel/2.JPG',
    ],
  },
  {
    id: 'data-analysis-document',
    title: 'Формирование сводного документа по анализу данных',
    category: 'PHP / SQL / Analytics & Document Generation',
    type: 'data',
    description:
        'Высоконагруженный сервис генерации сводных аналитических документов и многостраничных отчётов по Российской Федерации (обработка >250 000 строк SQL, расчёты в разрезе полов/классов, построение SVG-карт и генерация PDF за 1.1 мин).',
    detailedProblem:
        'Генерация итогового государственного аналитического отчёта требовала одновременной выборки и сведения данных по всей стране (>250 000 строк). Формирование документа вручную или медленными скриптами занимало часы.',
    detailedSolution:
        'Разработан оптимизированный конвейер на PHP и MySQL: сложные агрегирующие SQL-запросы, параллельная обработка срезов (мальчик/девочка/класс/баллы), динамическая раскраска векторной SVG-карты субъектов РФ и компиляция в итоговый PDF-документ за 1.1 минуты.',
    detailedResult:
        'Автоматизировано создание официального аналитического документа по Российской Федерации. Время полной генерации снижено до рекордных 1.1 мин при объёме выборки свыше 250 000 записей.',
    myRole: 'Проектирование архитектуры генерации отчёта, написание высокопроизводительных SQL-запросов, реализация логики сведения срезов, интеграция SVG-карты и генерация PDF.',
    whatDone: [
      'Написал оптимизированные SQL-запросы с агрегацией по регионам, полу, возрастам и баллам;',
      'Реализовал контроллер и генератор документа (Director.php, ReportController.php);',
      'Встроил динамическую отрисовку SVG-карты России с ранжированием регионов от большего к меньшему;',
      'Настроил печатную вёрстку многостраничного PDF-отчёта с таблицами и инфографикой;',
      'Оптимизировал производительность: обработка 250k+ записей и рендеринг документа за ~1.1 мин.',
    ],
    pipeline: ['MySQL (250k+ строк)', 'SQL Aggregations', 'PHP Data Matrix', 'SVG Map Coloring', 'PDF Generation (1.1 min)'],
    technicalHighlight:
        'Использование составных индексов и предварительной группировки на стороне СУБД позволило свести более 250 000 строк данных и сформировать готовый PDF с картой и таблицами всего за 70 секунд.',
    projectType: 'High-Performance Document Generator · Big Data Reporting',
    metrics: [
      { label: 'Строк в выборке', value: '250 000+' },
      { label: 'Время генерации', value: '1.1 мин' },
      { label: 'Охват', value: 'Вся Россия' },
      { label: 'Итог', value: 'PDF + SVG Карта' },
    ],
    tech: ['PHP', 'Yii2', 'MySQL', 'SQL Optimization', 'SVG', 'PDF Generator', 'JavaScript'],
    cover: '/images/projects/data-analysis-document/1.JPG',
    screenshots: [
      '/images/projects/data-analysis-document/1.JPG',
      '/images/projects/data-analysis-document/2.JPG',
      '/images/projects/data-analysis-document/3.JPG',
      '/images/projects/data-analysis-document/4.png',
      '/images/projects/data-analysis-document/5.png',
    ],
  },
  {
    id: 'survey-system',
    title: 'Федеральная система анкетирования',
    category: 'Information System / Big Data Surveys',
    type: 'enterprise',
    description:
        'Масштабная всероссийская информационная система для сбора, многокритериальной валидации и анализа данных анкетирования (школьники, родители, педагоги, администрация) с генерацией отчётов до 53 страниц.',
    detailedProblem:
        'Необходимость централизованного сбора данных по всей стране от сотен тысяч респондентов с различными типами анкет, проверкой логической непротиворечивости ответов и защитой от дублирования.',
    detailedSolution:
        'Создана веб-платформа на PHP/Yii2 с распределённой структурой сбора данных, многоуровневыми ролями доступа, оптимизированными таблицами MySQL, перекрёстной валидацией полей и фоновой генерацией подробных аналитических отчётов.',
    detailedResult:
        'Успешно обработано более 250 000 анкет по десяткам регионов страны, автоматизировано формирование детальных аналитических срезов до 53 страниц.',
    myRole: 'Проектирование архитектуры БД, разработка модулей ввода и валидации анкет, создание системы ролей и прав, разработка отчетности.',
    whatDone: [
      'Спроектировал структуру базы данных под высокие объемы анкетных ответов;',
      'Реализовал клиентскую и серверную валидацию многостраничных анкетных форм;',
      'Разработал систему контроля дубликатов и логических нестыковок в анкетах;',
      'Создал генератор развернутых отчетов с графиками и статистическими таблицами;',
      'Обеспечил работу с большими объёмами анкетных данных в MySQL.',
    ],
    pipeline: ['Web Формы', 'Многоуровневая валидация', 'Реляционная БД MySQL', 'Аналитическое ядро', 'Сводные отчёты (до 53 стр.)'],
    technicalHighlight:
        'Реализована гибкая схема хранения вопросов и ответов, позволяющая запускать новые типы опросов без перестройки структуры базы данных.',
    projectType: 'Federal Information System · Nation-Wide Deployment',
    metrics: [
      { label: 'Анкет в системе', value: '250 000+' },
      { label: 'Объем отчета', value: 'до 53 стр.' },
      { label: 'Регионы', value: 'Федеральный охват' },
      { label: 'Стек', value: 'Yii2 / MySQL' },
    ],
    tech: ['PHP', 'Yii2', 'MySQL', 'JavaScript', 'Bootstrap', 'REST API', 'Excel / PDF Export'],
    cover: '/images/projects/survey-system/1.JPG',
    screenshots: [
      '/images/projects/survey-system/1.JPG',
      '/images/projects/survey-system/2.JPG',
      '/images/projects/survey-system/22.JPG',
      '/images/projects/survey-system/3.JPG',
      '/images/projects/survey-system/6.JPG',
      '/images/projects/survey-system/7.JPG',
      '/images/projects/survey-system/8.png',
      '/images/projects/survey-system/9.png',
    ],
  },
  {
    id: 'dol-report-generator',
    title: 'Формирование отчета по детским лагерям (ДОЛ)',
    category: 'Python / Analytics & Excel Reporting',
    type: 'data',
    description:
        'Python-инструмент автоматизированной аналитической обработки и формирования сводной отчётности по детским оздоровительным лагерям на основе динамических расчётов и шаблона Excel.',
    detailedProblem:
        'Обработка результатов мониторинга оздоровительных лагерей требовала сведения десятков параметров (питание, режим дня, физиометрия детей, санитарные условия) в стандартизированный отчет pattern.xlsx.',
    detailedSolution:
        'Разработан скрипт на Python (generate_dol_report.py) с использованием Pandas и openpyxl, который принимает исходные наборы данных, проводит агрегацию, рассчитывает сводные коэффициенты и заполняет шаблонные формы.',
    detailedResult:
        'Полная автоматизация генерации регулярных отчетов по сезонам ДОЛ с экономией сотен часов ручного труда.',
    myRole: 'Разработка Python-скрипта обработки данных, проектирование формул расчета и интеграция с шаблоном Excel.',
    whatDone: [
      'Разработал логику загрузки и очистки сырых данных по лагерям;',
      'Реализовал расчет статистических показателей оздоровительного эффекта;',
      'Настроил точечное заполнение и форматирование шаблона pattern.xlsx через openpyxl;',
      'Добавил обработку исключений и валидацию входных файлов.',
    ],
    pipeline: ['Входные данные ДОЛ', 'Python / Pandas', 'Расчет показателей эффекта', 'Шаблонизатор pattern.xlsx', 'Итоговый отчет'],
    technicalHighlight:
        'Использование шаблонного подхода с openpyxl позволило сохранить строгое государственное форматирование ячеек, шрифтов и формул при полностью автоматическом заполнении.',
    projectType: 'Automation Tool · Python Scripting',
    metrics: [
      { label: 'Стек', value: 'Python / Pandas' },
      { label: 'Шаблон', value: 'Excel (.xlsx)' },
      { label: 'Автоматизация', value: '100% рутины' },
    ],
    tech: ['Python', 'Pandas', 'openpyxl', 'Excel Automation', 'Data Processing'],
    cover: '/images/projects/dol-report-generator/1.PNG',
    screenshots: [
      '/images/projects/dol-report-generator/1.PNG',
      '/images/projects/dol-report-generator/2.PNG',
    ],

    github: 'https://github.com/VladJutnik/camp-report/tree/master',
  },
  {
    id: 'institute-portal',
    title: 'Сайт института (ФБУН ННИИГ Роспотребнадзора)',
    category: 'Web / Portal / CMS',
    type: 'web',
    description:
        'Официальный веб-портал научного института: информационные разделы, каталоги научных публикаций, закрытые рабочие модули и интеграция с базами данных.',
    detailedProblem:
        'Необходимость модернизации информационного присутствия института, организации структуры доступа к научным материалам, новостям и электронным сервисам для сотрудников и внешних пользователей.',
    detailedSolution:
        'Разработаны интерфейсы и функциональные блоки портала на PHP/Yii2 и Bootstrap, структурированы разделы публикаций, документов и контактных данных с высокой степенью надежности.',
    detailedResult:
        'Единая веб-точка доступа к ресурсам института, облегчающая взаимодействие с образовательными и медицинскими учреждениями.',
    myRole: 'Разработка структуры, функциональных компонентов сайта, вёрстка страниц и интеграция сервисов.',
    whatDone: [
      'Создал адаптивные страницы ключевых разделов института;',
      'Реализовал каталогизацию научных трудов и публикаций;',
      'Внедрил модули обратной связи и заявок.',
    ],
    pipeline: ['Дизайн & Вёрстка', 'CMS Архитектура', 'База публикаций', 'Web Portal'],
    technicalHighlight:
        'Адаптивная архитектура интерфейсов с оптимизированной загрузкой тяжелых нормативных документов и медиа-материалов.',
    projectType: 'Institutional Web Portal',
    metrics: [
      { label: 'Тип', value: 'Официальный портал' },
      { label: 'Стек', value: 'PHP / Yii2 / Bootstrap' },
      { label: 'Статус', value: 'Production' },
    ],
    tech: ['PHP', 'Yii2', 'JavaScript', 'HTML5/CSS3', 'Bootstrap', 'MySQL'],
    cover: '/images/projects/institute-portal/1.PNG',
    screenshots: [
      '/images/projects/institute-portal/1.PNG',
      '/images/projects/institute-portal/2.PNG',
      '/images/projects/institute-portal/3.PNG',
      '/images/projects/institute-portal/4.PNG',
      '/images/projects/institute-portal/5.PNG',
    ],
  },
  {
    id: 'mis-enterprise',
    title: 'Медицинская информационная система («Медик 2»)',
    category: 'Enterprise / Medical Information System',
    type: 'enterprise',
    description:
        'Многомодульная система для автоматизации процессов профпатологии, стационара, амбулатории и формирования отраслевой государственной статистики.',
    detailedProblem:
        'Автоматизация рабочих мест врачей и формирование обязательной государственной отчётности с интеграцией в единые базы данных.',
    detailedSolution:
        'Разработка модулей ведения пациентов, аналитической отчётности и оптимизация высоконагруженных SQL-запросов.',
    detailedResult:
        'Успешное функционирование 4 ключевых подсистем с высокой стабильностью и точностью медицинских реестров.',
    myRole: 'Разработка модулей учета, оптимизация структуры таблиц MySQL, написание аналитических запросов.',
    whatDone: [
      'Реализовал учетные формы приема пациентов и ведения медицинских карт;',
      'Спроектировал модули генерации статистических отчетов по заболеваемости;',
      'Оптимизировал сложные поисковые запросы по многолетним реестрам.',
    ],
    pipeline: ['Регистратура / Прием', 'Медицинская карта', 'Стационар / Профпатология', 'Гос. Отчетность'],
    technicalHighlight:
        'Построение нормализованной реляционной схемы с обеспечением быстрого поиска по миллионам записей истории болезни.',
    projectType: 'Mission-Critical Healthcare Information System',
    metrics: [
      { label: 'Модули', value: '4 подсистемы' },
      { label: 'Интеграция', value: 'БД Гос. Реестры' },
      { label: 'Стек', value: 'PHP / Yii2 / MySQL' },
    ],
    tech: ['PHP', 'Yii2', 'MySQL', 'SQL Optimization', 'JavaScript', 'Bootstrap', 'Healthcare IT'],
    cover: '/images/projects/mis-enterprise/2.png',
    screenshots: [
      '/images/projects/mis-enterprise/3.PNG',
      '/images/projects/mis-enterprise/4.png',
      '/images/projects/mis-enterprise/5.PNG',
      '/images/projects/mis-enterprise/6.PNG',
      '/images/projects/mis-enterprise/7.PNG',
      '/images/projects/mis-enterprise/8.PNG',
      '/images/projects/mis-enterprise/9.PNG',
      '/images/projects/mis-enterprise/10.PNG',
      '/images/projects/mis-enterprise/11.PNG',
      '/images/projects/mis-enterprise/12.PNG',
      '/images/projects/mis-enterprise/13.PNG',
    ],
  },
  {
    id: 'uploading-summer-report',
    title: 'Аналитическая выгрузка по данным из детских лагерей',
    category: 'Data / Python / SQL Analytics',
    type: 'data',
    description:
        'Python-инструмент для обработки и подготовки данных летней отчётности.',
    detailedProblem:
        'Подготовка сезонной отчётности включает повторяющиеся операции с исходными данными, которые можно вынести в отдельный автоматизированный процесс.',
    detailedSolution:
        'Реализован Python-инструмент, предназначенный для обработки исходных данных и подготовки их к последующей загрузке и формированию отчётности.',
    detailedResult:
        'Ручные операции подготовки данных объединены в воспроизводимый программный процесс.',
    myRole: 'Разработка SQL-логики, расчётов, Python-приложения и формирования Excel-отчёта, а также оптимизация процесса получения данных',
    whatDone: [
      'Разработал генератор параметризованных SQL-запросов к MySQL;',
      'Реализовал статистические расчёты на Pandas/NumPy (перцентили, группировки, доверительные интервалы);',
      'Настроил автоматизированное заполнение и стилизацию сложного Excel-шаблона (.xlsx) через openpyxl;',
      'Оптимизировал алгоритмы агрегации для мгновенной обработки десятков тысяч респондентов.',
    ],
    pipeline: ['MySQL', 'SQL Generator', 'openpyxl', 'Tkinter', 'Python / Pandas', 'Analytics Engine', 'Excel Report (.xlsx)'],
    technicalHighlight:
        'Автоматизация вынесла повторяющуюся подготовку сезонной отчётности в воспроизводимый Python-процесс с единым набором расчётов и формированием Excel-результата.',
    projectType: 'Data Engineering · Automation · Analytics Engine',
    metrics: [
      { label: 'Записей', value: '60 000+' },
      { label: 'Строк SQL', value: '30+' },
      { label: 'Показателей', value: '220+' },
      { label: 'Формат', value: 'Excel (.xlsx)' },
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'MySQL', 'SQL', 'SQLAlchemy', 'openpyxl', 'Tkinter'],
    cover: undefined,
    screenshots: [],
    github: 'https://github.com/VladJutnik/uploading-summer-report/tree/master',
  },
];
