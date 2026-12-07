import React, { useState, useEffect, useCallback } from 'react';
import {
  Database,
  Code2,
  FileSpreadsheet,
  Layers,
  ExternalLink,
  Github,
  Mail,
  ChevronRight,
  ChevronLeft,
  Terminal,
  FileText,
  Award,
  CheckCircle2,
  X,
  Search,
  Sparkles,
  BarChart3,
  Server,
  Cpu,
  MonitorCheck,
  ZoomIn,
  Maximize2,
  ImageIcon,
  Palette,
  Workflow,
  Lightbulb,
  Check
} from 'lucide-react';

import { Project, PROJECTS } from './data/projects';
import { SQL_QUERIES, SqlQueryItem } from './data/sqlQueries';
import { VISUAL_WORKS, VISUAL_PROJECT_INFO } from './data/visualWorks';
import {
  EXPERIENCE_ITEMS,
  SOFTWARE_REGISTRATIONS,
  DB_REGISTRATIONS,
  ELIBRARY_DOCS,
  TECH_CORE,
  TECH_FAMILIAR
} from './data/experience';

interface GalleryItem {
  src: string;
  caption: string;
  subtitle?: string;
}

// 🌟 УНИВЕРСАЛЬНАЯ ФУНКЦИЯ ДЛЯ КАРТИНОК ИЗ PUBLIC 🌟
const getImageUrl = (path: string | undefined): string => {
  if (!path) return '';
  // Если это внешняя ссылка или base64 — оставляем как есть
  if (path.startsWith('http') || path.startsWith('data:')) return path;

  // Убираем слэш в начале, чтобы не было двойных слэшей, т.к. BASE_URL уже заканчивается на слэш
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  // import.meta.env.BASE_URL автоматически подставит '/portfolio/' при билде
  return `${import.meta.env.BASE_URL}${cleanPath}`;
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'experience' | 'sql' | 'visual'>('overview');
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Modal internal active slide index
  const [modalSlideIndex, setModalSlideIndex] = useState<number>(0);

  // Global Lightbox Gallery state with Carousel support
  const [lightboxGallery, setLightboxGallery] = useState<{
    items: GalleryItem[];
    currentIndex: number;
  } | null>(null);

  const [activeGraphNode, setActiveGraphNode] = useState<string>('python');
  const [selectedSqlIndex, setSelectedSqlIndex] = useState<number>(0);

  // When selectedProject changes, reset its internal slide index
  const handleSelectProject = (p: Project) => {
    setSelectedProject(p);
    setModalSlideIndex(0);
  };

  // Open Lightbox for project screenshots
  const openProjectLightbox = (project: Project, startIndex: number = 0) => {
    const images = project.screenshots && project.screenshots.length > 0
        ? project.screenshots
        : project.cover
            ? [project.cover]
            : [];

    const items: GalleryItem[] = images.map((src, i) => ({
      src,
      caption: `${project.title}`,
      subtitle: `Снимок ${i + 1} из ${images.length}`,
    }));

    if (items.length > 0) {
      setLightboxGallery({
        items,
        currentIndex: Math.max(0, Math.min(startIndex, items.length - 1)),
      });
    }
  };

  // Open Lightbox for generic gallery
  const openGalleryLightbox = (items: GalleryItem[], startIndex: number = 0) => {
    setLightboxGallery({
      items,
      currentIndex: Math.max(0, Math.min(startIndex, items.length - 1)),
    });
  };

  // Lightbox navigation functions
  const nextLightboxImage = useCallback(() => {
    if (!lightboxGallery) return;
    setLightboxGallery((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        currentIndex: (prev.currentIndex + 1) % prev.items.length,
      };
    });
  }, [lightboxGallery]);

  const prevLightboxImage = useCallback(() => {
    if (!lightboxGallery) return;
    setLightboxGallery((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        currentIndex: (prev.currentIndex - 1 + prev.items.length) % prev.items.length,
      };
    });
  }, [lightboxGallery]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxGallery) return;
      if (e.key === 'ArrowRight') {
        nextLightboxImage();
      } else if (e.key === 'ArrowLeft') {
        prevLightboxImage();
      } else if (e.key === 'Escape') {
        setLightboxGallery(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxGallery, nextLightboxImage, prevLightboxImage]);

  const filteredProjects =
      projectFilter === 'all'
          ? PROJECTS
          : PROJECTS.filter((p) => {
            if (projectFilter === 'data') return p.type === 'data';
            if (projectFilter === 'web') return p.type === 'web' || p.type === 'enterprise';
            if (projectFilter === 'visual') return p.type === 'visual';
            return true;
          });

  const graphNodes = [
    { id: 'web', label: 'WEB (Yii2)', x: 50, y: 12, desc: 'Web-интерфейсы, личные кабинеты и REST API' },
    { id: 'db', label: 'DATABASE (MySQL)', x: 50, y: 34, desc: 'Реляционные структуры, индексы, оптимизация запросов' },
    { id: 'python', label: 'PYTHON ENGINE', x: 22, y: 56, desc: 'Pandas, NumPy, генерация SQL и расчёт 120+ метрик' },
    { id: 'api', label: 'REST / SERVICES', x: 78, y: 56, desc: 'Интеграции со сторонними реестрами и валидаторы' },
    { id: 'analytics', label: 'ANALYTICS CORE', x: 50, y: 76, desc: 'Статистическая обработка, перцентили и агрегаты' },
    { id: 'report', label: 'REPORT / EXCEL', x: 50, y: 94, desc: 'Автоматическая выгрузка в кастомные Excel/PDF шаблоны' },
  ];

  const graphEdges = [
    { from: 'web', to: 'db' },
    { from: 'db', to: 'python' },
    { from: 'db', to: 'api' },
    { from: 'python', to: 'analytics' },
    { from: 'api', to: 'analytics' },
    { from: 'analytics', to: 'report' },
  ];

  return (
      <div className="min-h-screen bg-[#15161a] text-[#f8fafc] flex flex-col font-sans selection:bg-[#7c4dff]/30 selection:text-white">
        {/* HEADER NAVBAR */}
        <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                  onClick={() => setActiveTab('overview')}
                  className="flex items-center gap-2.5 text-left group focus:outline-none cursor-pointer"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#7c4dff] to-[#22d3ee] p-[1px]">
                  <div className="w-full h-full bg-[#1b1d22] rounded-[7px] flex items-center justify-center font-bold text-xs text-[#b388ff] group-hover:text-white transition-colors">
                    VJ
                  </div>
                </div>
                <div>
                  <span className="font-semibold text-sm sm:text-base tracking-tight text-white block">Vlad Jutnik</span>
                  <span className="text-xs text-[#94a3b8] block font-mono">Software Engineer · Data & Systems</span>
                </div>
              </button>
            </div>

            {/* Navigation links */}
            <nav className="hidden md:flex items-center gap-1.5 bg-[#1f2229]/80 p-1.5 rounded-xl border border-white/[0.08]">
              {[
                { id: 'overview', label: 'Обзор' },
                { id: 'projects', label: 'Проекты & Кейсы' },
                { id: 'experience', label: 'Опыт & Документы' },
                { id: 'sql', label: 'SQL & Аналитика' },
                { id: 'visual', label: 'Визуал / SVG' },
              ].map((tab) => (
                  <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all cursor-pointer ${
                          activeTab === tab.id
                              ? 'bg-[#7c4dff] text-white shadow-sm shadow-[#7c4dff]/40 font-semibold'
                              : 'text-[#cbd5e1] hover:text-white hover:bg-white/[0.06]'
                      }`}
                  >
                    {tab.label}
                  </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                  href="https://github.com/VladJutnik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm text-[#cbd5e1] hover:text-white bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] rounded-lg transition-all cursor-pointer font-medium"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                  href="mailto:v2517v@gmail.com"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-[#7c4dff] to-[#5d30bf] hover:opacity-90 rounded-lg shadow-sm shadow-[#7c4dff]/30 transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Написать
              </a>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 pt-20 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
              <div className="space-y-16 animate-fadeIn">
                {/* HERO SECTION */}
                <section className="relative pt-6 pb-10">
                  <div className="grid lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-7 space-y-6">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7c4dff]/15 border border-[#7c4dff]/30 text-[#c499ff] text-xs sm:text-sm font-medium">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#22d3ee] animate-pulse"></span>
                        Инженер-программист · Аналитик баз данных · Бизнес-аналитик
                      </div>

                      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white">
                        Проектирую, разрабатываю и <br />
                        анализирую <span className="text-gradient">информационные системы</span>
                      </h1>

                      <p className="text-[#cbd5e1] text-base sm:text-lg leading-relaxed max-w-2xl">
                        Полный цикл: от сбора требований и проектирования реляционных БД до разработки web-сервисов (PHP/Yii2, JS),
                        автоматизации обработки сотен тысяч записей на Python и формирования аналитической отчётности.
                      </p>

                      {/* Highlights Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
                        {[
                          { label: 'Записей в обработке', val: '250 000+', icon: Database },
                          { label: 'Строк SQL-логики', val: '1 200+', icon: Terminal },
                          { label: 'Свидетельств ПО / БД', val: '14+', icon: Award },
                          { label: 'Опыт работы', val: '5+ лет', icon: MonitorCheck },
                        ].map((item, i) => {
                          const Icon = item.icon;
                          return (
                              <div key={i} className="p-4 rounded-xl bg-[#1e2026] border border-white/[0.08]">
                                <Icon className="w-4 h-4 text-[#7c4dff] mb-2" />
                                <div className="text-xl font-bold text-white tracking-tight">{item.val}</div>
                                <div className="text-xs text-[#94a3b8] mt-0.5">{item.label}</div>
                              </div>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <button
                            onClick={() => setActiveTab('projects')}
                            className="px-5 py-3 rounded-xl bg-[#7c4dff] hover:bg-[#6b3deb] text-white text-sm font-medium flex items-center gap-2 shadow-lg shadow-[#7c4dff]/25 transition-all cursor-pointer"
                        >
                          Смотреть проекты <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setActiveTab('sql')}
                            className="px-5 py-3 rounded-xl bg-[#1e2026] hover:bg-[#262931] text-[#f8fafc] border border-white/[0.1] text-sm font-medium flex items-center gap-2 transition-all cursor-pointer"
                        >
                          <Terminal className="w-4 h-4 text-[#22d3ee]" /> SQL & Аналитика
                        </button>
                        <button
                            onClick={() => setActiveTab('experience')}
                            className="px-5 py-3 rounded-xl bg-[#1e2026] hover:bg-[#262931] text-[#cbd5e1] hover:text-white border border-white/[0.1] text-sm font-medium transition-all cursor-pointer"
                        >
                          Опыт и Регистрация ПО
                        </button>
                      </div>
                    </div>

                    {/* INTERACTIVE ARCHITECTURE GRAPH */}
                    <div className="lg:col-span-5">
                      <div className="rounded-2xl border border-white/[0.1] bg-[#1e2026]/95 p-6 backdrop-blur-md relative overflow-hidden shadow-2xl">
                        <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/[0.08]">
                          <div className="flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-[#7c4dff]" />
                            <span className="text-xs sm:text-sm font-semibold text-white uppercase tracking-wider">Интерактивный контур компетенций</span>
                          </div>
                          <span className="text-xs text-[#22d3ee] font-mono bg-[#22d3ee]/10 px-2.5 py-0.5 rounded">Живая схема</span>
                        </div>

                        <div className="relative w-full aspect-[4/4.2] select-none">
                          <svg viewBox="0 0 100 105" className="w-full h-full">
                            <defs>
                              <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="#7c4dff" stopOpacity="0.8" />
                                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.8" />
                              </linearGradient>
                            </defs>

                            {/* Edges */}
                            {graphEdges.map((e, idx) => {
                              const a = graphNodes.find((n) => n.id === e.from)!;
                              const b = graphNodes.find((n) => n.id === e.to)!;
                              const isActive = activeGraphNode === e.from || activeGraphNode === e.to;
                              return (
                                  <line
                                      key={idx}
                                      x1={a.x}
                                      y1={a.y}
                                      x2={b.x}
                                      y2={b.y}
                                      stroke="url(#edgeGrad)"
                                      strokeWidth={isActive ? '1.2' : '0.6'}
                                      strokeOpacity={isActive ? '0.9' : '0.4'}
                                      strokeDasharray={isActive ? '2 1' : 'none'}
                                  />
                              );
                            })}

                            {/* Nodes */}
                            {graphNodes.map((n) => {
                              const isSel = activeGraphNode === n.id;
                              return (
                                  <g
                                      key={n.id}
                                      onClick={() => setActiveGraphNode(n.id)}
                                      className="cursor-pointer"
                                  >
                                    <circle
                                        cx={n.x}
                                        cy={n.y}
                                        r={isSel ? '5.2' : '4.2'}
                                        fill={isSel ? '#7c4dff' : '#22252c'}
                                        stroke={isSel ? '#22d3ee' : '#7c4dff'}
                                        strokeWidth={isSel ? '1.2' : '0.8'}
                                    />
                                    <text
                                        x={n.x}
                                        y={n.y - 6.5}
                                        textAnchor="middle"
                                        fill={isSel ? '#ffffff' : '#cbd5e1'}
                                        style={{
                                          fontSize: '3.4px',
                                          fontWeight: isSel ? '700' : '500',
                                          fontFamily: 'JetBrains Mono, monospace',
                                        }}
                                    >
                                      {n.label}
                                    </text>
                                  </g>
                              );
                            })}
                          </svg>
                        </div>

                        {/* Node Description Card */}
                        {activeGraphNode && (
                            <div className="mt-2 p-3.5 rounded-xl bg-[#15161a] border border-white/[0.08] text-xs sm:text-sm">
                              <div className="text-[#c499ff] font-semibold text-xs sm:text-sm font-mono mb-1">
                                ▸ {graphNodes.find((n) => n.id === activeGraphNode)?.label}
                              </div>
                              <div className="text-[#cbd5e1] text-xs sm:text-sm leading-relaxed">
                                {graphNodes.find((n) => n.id === activeGraphNode)?.desc}
                              </div>
                            </div>
                        )}
                      </div>
                    </div>
                  </div>
                </section>

                {/* WHAT I DO */}
                <section className="space-y-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#7c4dff]">Ключевая экспертиза</span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">Направления работы</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      {
                        icon: Code2,
                        title: 'Разработка программных систем',
                        desc: 'Создание и развитие web-приложений, защищённых личных кабинетов, REST API и сервисных слоёв.',
                        tags: 'PHP · Yii2 · JavaScript · Bootstrap · REST · Модульная архитектура',
                      },
                      {
                        icon: Database,
                        title: 'Аналитика и обработка данных',
                        desc: 'Сложные аналитические расчёты по сотням показателей, извлечение из MySQL, автоматизация выгрузок в Excel/PDF.',
                        tags: 'Python · Pandas · NumPy · SQL · openpyxl · Автоматизация отчётности',
                      },
                      {
                        icon: Layers,
                        title: 'Бизнес- и системный анализ',
                        desc: 'Формирование требований, подготовка ТЗ, проектирование моделей БД, постановка задач разработчикам.',
                        tags: 'ТЗ · Проектирование БД · ER-диаграммы · Бизнес-процессы · Регламенты',
                      },
                      {
                        icon: BarChart3,
                        title: 'Визуализация данных и SVG',
                        desc: 'Интерактивные картограммы, инфографика и векторная графика для презентаций и отраслевых отчётов.',
                        tags: 'SVG · JavaScript · Adobe Illustrator · Карты регионов · Инфографика',
                      },
                    ].map((item, i) => {
                      const Icon = item.icon;
                      return (
                          <div key={i} className="card-glow rounded-2xl border border-white/[0.08] bg-[#1e2026] p-6 space-y-3">
                            <div className="w-10 h-10 rounded-xl bg-[#7c4dff]/15 border border-[#7c4dff]/25 flex items-center justify-center text-[#c499ff]">
                              <Icon className="w-5 h-5" />
                            </div>
                            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                            <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">{item.desc}</p>
                            <div className="text-xs sm:text-sm font-mono text-[#94a3b8] pt-1">{item.tags}</div>
                          </div>
                      );
                    })}
                  </div>
                </section>

                {/* FEATURED PROJECTS SHOWCASE */}
                <section className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#7c4dff]">Кейсы & Разработки</span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-white">Выбранные проекты</h2>
                    </div>
                    <button
                        onClick={() => setActiveTab('projects')}
                        className="text-sm text-[#c499ff] hover:text-white font-medium flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      Все проекты ({PROJECTS.length}) →
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {PROJECTS.slice(0, 3).map((project) => (
                        <div
                            key={project.id}
                            onClick={() => handleSelectProject(project)}
                            className="card-glow group rounded-2xl border border-white/[0.08] bg-[#1e2026] overflow-hidden cursor-pointer flex flex-col transition-all"
                        >
                          {project.cover && (
                              <div className="aspect-[16/10] bg-[#22252c] overflow-hidden relative">
                                <img
                                    src={getImageUrl(project.cover)}
                                    alt={project.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1e2026] via-transparent to-transparent opacity-60" />
                                <span className="absolute top-3 left-3 text-xs font-mono px-2.5 py-1 rounded bg-[#15161a]/90 text-[#c499ff] border border-white/[0.1]">
                          {project.category}
                        </span>
                                {project.screenshots && project.screenshots.length > 1 && (
                                    <span className="absolute bottom-3 right-3 text-xs font-mono px-2.5 py-1 rounded bg-[#15161a]/90 text-[#22d3ee] border border-white/[0.1] flex items-center gap-1.5">
                            <ImageIcon className="w-3.5 h-3.5" />
                                      {project.screenshots.length} фото
                          </span>
                                )}
                              </div>
                          )}
                          <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                            <div>
                              <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-[#c499ff] transition-colors">
                                {project.title}
                              </h3>
                              <p className="text-sm sm:text-base text-[#cbd5e1] mt-2 line-clamp-3 leading-relaxed">
                                {project.description}
                              </p>
                            </div>

                            {project.metrics && (
                                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/[0.08]">
                                  {project.metrics.slice(0, 2).map((m, idx) => (
                                      <div key={idx} className="bg-[#15161a] p-2.5 rounded-lg border border-white/[0.06]">
                                        <div className="text-xs text-[#94a3b8]">{m.label}</div>
                                        <div className="text-sm font-semibold text-[#f8fafc]">{m.value}</div>
                                      </div>
                                  ))}
                                </div>
                            )}

                            <div className="flex flex-wrap gap-1.5">
                              {project.tech.slice(0, 4).map((t, idx) => (
                                  <span
                                      key={idx}
                                      className="text-xs px-2.5 py-1 rounded bg-white/[0.06] text-[#cbd5e1] border border-white/[0.08]"
                                  >
                            {t}
                          </span>
                              ))}
                            </div>
                          </div>
                        </div>
                    ))}
                  </div>
                </section>

                {/* TECHNOLOGY STACK */}
                <section className="space-y-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#7c4dff]">Инструменты</span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">Технологический стек</h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="rounded-2xl border border-white/[0.08] bg-[#1e2026] p-6 sm:p-7 space-y-5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm sm:text-base font-bold text-[#c499ff] uppercase tracking-wider font-mono">
                          Core Stack (Основной опыт)
                        </h3>
                        <span className="text-xs text-[#22d3ee] font-mono bg-[#22d3ee]/10 px-2.5 py-1 rounded">Production Ready</span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {TECH_CORE.map((t, i) => (
                            <span
                                key={i}
                                className="px-3.5 py-1.5 rounded-xl bg-[#7c4dff]/15 text-[#f8fafc] border border-[#7c4dff]/30 text-sm font-medium"
                            >
                        {t}
                      </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/[0.08] bg-[#1e2026] p-6 sm:p-7 space-y-5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm sm:text-base font-bold text-[#cbd5e1] uppercase tracking-wider font-mono">
                          Familiar & Exploring (Смежные технологии)
                        </h3>
                        <span className="text-xs text-[#94a3b8] font-mono bg-white/[0.06] px-2.5 py-1 rounded">Expanding</span>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {TECH_FAMILIAR.map((t, i) => (
                            <span
                                key={i}
                                className="px-3.5 py-1.5 rounded-xl bg-white/[0.06] text-[#cbd5e1] border border-white/[0.08] text-sm font-medium"
                            >
                        {t}
                      </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </div>
          )}

          {/* TAB 2: PROJECTS & CASE STUDIES */}
          {activeTab === 'projects' && (
              <div className="space-y-8 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#7c4dff] font-semibold uppercase tracking-wider mb-2">
                      Портфолио проектов
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Кейсы и информационные системы</h1>
                    <p className="text-[#cbd5e1] text-base sm:text-lg mt-1 max-w-2xl leading-relaxed">
                      Реализованные веб-приложения, аналитические скрипты, базы данных и инструменты визуализации.
                    </p>
                  </div>

                  <div className="text-sm text-[#94a3b8] font-mono bg-[#1e2026] px-4 py-2 rounded-xl border border-white/[0.08]">
                    Всего проектов: <span className="text-white font-bold">{PROJECTS.length}</span>
                  </div>
                </div>

                {/* Filter buttons */}
                <div className="flex flex-wrap gap-2.5 border-b border-white/[0.08] pb-5">
                  {[
                    { id: 'all', label: 'Все проекты' },
                    { id: 'data', label: 'Data / Python / SQL' },
                    { id: 'web', label: 'Web & Enterprise' },
                    { id: 'visual', label: 'SVG & Визуализация' },
                  ].map((f) => (
                      <button
                          key={f.id}
                          onClick={() => setProjectFilter(f.id)}
                          className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-xl transition-all cursor-pointer ${
                              projectFilter === f.id
                                  ? 'bg-[#7c4dff] text-white shadow-md shadow-[#7c4dff]/30 font-semibold'
                                  : 'bg-[#1e2026] text-[#cbd5e1] hover:text-white border border-white/[0.08]'
                          }`}
                      >
                        {f.label}
                      </button>
                  ))}
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProjects.map((project) => (
                      <div
                          key={project.id}
                          onClick={() => handleSelectProject(project)}
                          className="card-glow group rounded-2xl border border-white/[0.08] bg-[#1e2026] overflow-hidden cursor-pointer flex flex-col transition-all"
                      >
                        {project.cover ? (
                            <div className="aspect-[16/10] bg-[#22252c] overflow-hidden relative">
                              <img
                                  src={getImageUrl(project.cover)}
                                  alt={project.title}
                                  className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#1e2026] via-transparent to-transparent opacity-60" />
                              <span className="absolute top-3 left-3 text-xs font-mono px-2.5 py-1 rounded bg-[#15161a]/90 text-[#c499ff] border border-white/[0.1]">
                        {project.category}
                      </span>
                              {project.screenshots && project.screenshots.length > 1 && (
                                  <span className="absolute bottom-3 right-3 text-xs font-mono px-2.5 py-1 rounded bg-[#15161a]/90 text-[#22d3ee] border border-white/[0.1] flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5" />
                                    {project.screenshots.length} фото
                        </span>
                              )}
                            </div>
                        ) : (
                            <div className="aspect-[16/10] bg-gradient-to-br from-[#22252c] to-[#1a1c22] p-5 flex flex-col justify-between border-b border-white/[0.08]">
                      <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#7c4dff]/20 text-[#c499ff] border border-[#7c4dff]/30 self-start">
                        {project.category}
                      </span>
                              <Layers className="w-8 h-8 text-[#7c4dff]/40 self-end" />
                            </div>
                        )}

                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div>
                            <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-[#c499ff] transition-colors">
                              {project.title}
                            </h3>
                            <p className="text-sm sm:text-base text-[#cbd5e1] mt-2.5 leading-relaxed line-clamp-3">
                              {project.description}
                            </p>
                          </div>

                          {project.metrics && (
                              <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/[0.08]">
                                {project.metrics.slice(0, 2).map((m, idx) => (
                                    <div key={idx} className="bg-[#15161a] p-2.5 rounded-lg border border-white/[0.06]">
                                      <div className="text-xs text-[#94a3b8]">{m.label}</div>
                                      <div className="text-sm font-semibold text-[#f8fafc]">{m.value}</div>
                                    </div>
                                ))}
                              </div>
                          )}

                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {project.tech.map((t, idx) => (
                                <span
                                    key={idx}
                                    className="text-xs px-2.5 py-1 rounded bg-white/[0.06] text-[#cbd5e1] border border-white/[0.08]"
                                >
                          {t}
                        </span>
                            ))}
                          </div>

                          <div className="pt-2 flex items-center justify-between text-sm text-[#c499ff] font-medium group-hover:text-white transition-colors">
                            <span>Подробнее о кейсе</span>
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                  ))}
                </div>
              </div>
          )}

          {/* TAB 3: EXPERIENCE & DOCUMENTATION */}
          {activeTab === 'experience' && (
              <div className="space-y-12 animate-fadeIn">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#7c4dff] font-semibold uppercase tracking-wider mb-2">
                    Карьера и официальная документация
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Опыт работы и свидетельства</h1>
                  <p className="text-[#cbd5e1] text-base sm:text-lg mt-1 max-w-2xl leading-relaxed">
                    Хронология профессиональной деятельности, государственная регистрация программ и баз данных, сертификаты.
                  </p>
                </div>

                {/* Career Timeline */}
                <div className="space-y-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                    <MonitorCheck className="w-6 h-6 text-[#7c4dff]" /> Опыт работы
                  </h2>

                  <div className="space-y-0">
                    {EXPERIENCE_ITEMS.map((job, idx) => (
                        <div key={idx} className="relative pl-8 pb-9 last:pb-0 border-l border-white/[0.12]">
                          <div className="absolute -left-[6px] top-1.5 w-3 h-3 rounded-full bg-[#7c4dff] border-2 border-[#15161a]" />
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                            <h3 className="text-lg sm:text-xl font-bold text-white">{job.role}</h3>
                            <span className="text-xs sm:text-sm font-mono text-[#22d3ee] bg-[#22d3ee]/10 px-2.5 py-0.5 rounded self-start">
                        {job.period}
                      </span>
                          </div>
                          <div className="text-sm sm:text-base font-semibold text-[#c499ff] mb-3">{job.company}</div>
                          <ul className="space-y-2 text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
                            {job.points.map((p, i) => (
                                <li key={i} className="flex gap-2.5">
                                  <span className="text-[#7c4dff] font-bold text-lg leading-none">•</span>
                                  <span>{p}</span>
                                </li>
                            ))}
                          </ul>
                        </div>
                    ))}
                  </div>
                </div>

                {/* Honorary Certificate Section (Rospotrebnadzor) */}
                <div className="rounded-2xl border border-white/[0.08] bg-[#1e2026] p-6 sm:p-8">
                  <div className="grid md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-7 space-y-4">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#7c4dff]/15 text-[#c499ff] text-xs sm:text-sm font-mono font-medium">
                        <Award className="w-4 h-4" /> Почётная грамота
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">Почётная грамота Роспотребнадзора</h3>
                      <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
                        За добросовестный и безупречный труд, активную работу и в связи с Днём федерального государственного
                        санитарно-эпидемиологического надзора.
                      </p>
                      <div className="text-xs sm:text-sm font-mono text-[#94a3b8] space-y-1.5">
                        <div>Руководитель: <span className="text-white font-semibold">А.Ю. Попова</span></div>
                        <div>Приказ: <span className="text-white font-semibold">№ 260 – л/о от 16 июля 2026 г.</span></div>
                        <div>Награждён: <span className="text-white font-semibold">Жутник Владислав Андреевич</span></div>
                      </div>
                      <button
                          onClick={() =>
                              openGalleryLightbox([
                                {
                                  src: '/images/docs/gramota-rospotrebnadzor.jpg',
                                  caption: 'Почётная грамота Роспотребнадзора — Жутник Владислав Андреевич',
                                  subtitle: 'Руководитель А.Ю. Попова • Приказ № 260 – л/о от 16 июля 2026 г.',
                                },
                              ])
                          }
                          className="px-4 py-2.5 rounded-xl bg-[#7c4dff]/20 hover:bg-[#7c4dff]/30 text-[#c499ff] border border-[#7c4dff]/30 text-sm font-medium flex items-center gap-2 transition-all cursor-pointer"
                      >
                        <ZoomIn className="w-4 h-4" /> Посмотреть грамоту
                      </button>
                    </div>

                    <div
                        onClick={() =>
                            openGalleryLightbox([
                              {
                                src: '/images/docs/gramota-rospotrebnadzor.jpg',
                                caption: 'Почётная грамота Роспотребнадзора — Жутник Владислав Андреевич',
                                subtitle: 'Руководитель А.Ю. Попова • Приказ № 260 – л/о от 16 июля 2026 г.',
                              },
                            ])
                        }
                        className="md:col-span-5 cursor-pointer rounded-xl overflow-hidden border border-white/[0.08] group relative aspect-[4/3] bg-[#16181d]"
                    >
                      <img
                          src={getImageUrl('/images/docs/gramota-rospotrebnadzor.jpg')}
                          alt="Почётная грамота Роспотребнадзора"
                          className="w-full h-full object-contain p-2"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm text-white bg-black/70 px-3.5 py-2 rounded-lg border border-white/20">
                      Увеличить
                    </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 1C Certificate Section */}
                <div className="rounded-2xl border border-white/[0.08] bg-[#1e2026] p-6 sm:p-8">
                  <div className="grid md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-7 space-y-4">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#7c4dff]/15 text-[#c499ff] text-xs sm:text-sm font-mono font-medium">
                        <Award className="w-4 h-4" /> Официальный сертификат
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">1C:Профессионал</h3>
                      <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
                        Официальный сертификат фирмы «1С» на знание основных механизмов и архитектурных возможностей платформы
                        «1С:Предприятие 8.3».
                      </p>
                      <div className="text-xs sm:text-sm font-mono text-[#94a3b8] space-y-1.5">
                        <div>Регистрационный номер: <span className="text-white font-semibold">ПП88099802</span></div>
                        <div>Владелец: <span className="text-white font-semibold">Жутник Владислав Андреевич</span></div>
                      </div>
                      <button
                          onClick={() =>
                              openGalleryLightbox([
                                {
                                  src: '/images/docs/sertificate1c.JPG',
                                  caption: 'Сертификат 1С:Профессионал — Жутник Владислав Андреевич',
                                  subtitle: 'Платформа 1С:Предприятие 8.3',
                                },
                              ])
                          }
                          className="px-4 py-2.5 rounded-xl bg-[#7c4dff]/20 hover:bg-[#7c4dff]/30 text-[#c499ff] border border-[#7c4dff]/30 text-sm font-medium flex items-center gap-2 transition-all cursor-pointer"
                      >
                        <ZoomIn className="w-4 h-4" /> Посмотреть сертификат
                      </button>
                    </div>

                    <div
                        onClick={() =>
                            openGalleryLightbox([
                              {
                                src: '/images/docs/sertificate1c.JPG',
                                caption: 'Сертификат 1С:Профессионал — Жутник Владислав Андреевич',
                                subtitle: 'Платформа 1С:Предприятие 8.3',
                              },
                            ])
                        }
                        className="md:col-span-5 cursor-pointer rounded-xl overflow-hidden border border-white/[0.08] group relative aspect-[4/3] bg-[#22252c]"
                    >
                      <img
                          src={getImageUrl('/images/docs/sertificate1c.JPG')}
                          alt="Сертификат 1С"
                          className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm text-white bg-black/70 px-3.5 py-2 rounded-lg border border-white/20">
                      Увеличить
                    </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Software Registration List */}
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                    <FileText className="w-6 h-6 text-[#22d3ee]" /> Регистрация программных средств
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {SOFTWARE_REGISTRATIONS.map((item, idx) => (
                        <div key={idx} className="p-5 rounded-xl bg-[#1e2026] border border-white/[0.08] flex items-start gap-3.5">
                          <span className="text-sm font-mono text-[#7c4dff] font-bold mt-0.5">0{idx + 1}</span>
                          <span className="text-sm sm:text-base text-[#f8fafc] leading-relaxed">{item}</span>
                        </div>
                    ))}
                  </div>
                </div>

                {/* Database Registration List */}
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                    <Database className="w-6 h-6 text-[#7c4dff]" /> Регистрация рабочих баз данных
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {DB_REGISTRATIONS.map((item, idx) => (
                        <div key={idx} className="p-5 rounded-xl bg-[#1e2026] border border-white/[0.08] flex items-start gap-3.5">
                          <CheckCircle2 className="w-5 h-5 text-[#22d3ee] shrink-0 mt-0.5" />
                          <span className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">{item}</span>
                        </div>
                    ))}
                  </div>
                </div>

                {/* eLibrary Certificates Gallery */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">Свидетельства и документы (eLibrary / Роспатент)</h3>
                      <p className="text-sm text-[#94a3b8]">Кликните на документ для полноэкранного листания (10 свидетельств)</p>
                    </div>
                    <button
                        onClick={() => openGalleryLightbox(ELIBRARY_DOCS, 0)}
                        className="px-4 py-2 rounded-xl bg-[#7c4dff]/20 hover:bg-[#7c4dff]/30 text-[#c499ff] text-sm font-medium flex items-center gap-1.5 transition-all self-start sm:self-auto cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" /> Открыть галерею
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
                    {ELIBRARY_DOCS.map((doc, idx) => (
                        <div
                            key={idx}
                            onClick={() => openGalleryLightbox(ELIBRARY_DOCS, idx)}
                            className="aspect-[3/4] rounded-xl overflow-hidden border border-white/[0.08] bg-[#1e2026] cursor-pointer group relative"
                        >
                          <img
                              src={getImageUrl(doc.src)}
                              alt={doc.caption}
                              className="w-full h-full object-cover object-top"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-xs text-white leading-tight font-medium">{doc.caption}</span>
                          </div>
                        </div>
                    ))}
                  </div>
                </div>
              </div>
          )}

          {/* TAB 4: SQL & DATA ANALYTICS */}
          {activeTab === 'sql' && (
              <div className="space-y-8 animate-fadeIn">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#22d3ee] font-semibold uppercase tracking-wider mb-2">
                    SQL & Аналитические запросы
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Работа с базами данных и выгрузками</h1>
                  <p className="text-[#cbd5e1] text-base sm:text-lg mt-1 max-w-2xl leading-relaxed">
                    Примеры SQL-логики, агрегаций и аналитических вычислений, применяемых при обработке больших массивов данных.
                  </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6">
                  {/* Query selector */}
                  <div className="lg:col-span-4 space-y-3">
                <span className="text-xs sm:text-sm font-semibold text-[#94a3b8] uppercase tracking-wider font-mono">
                  Сценарии запросов ({SQL_QUERIES.length})
                </span>
                    {SQL_QUERIES.map((q, idx) => (
                        <div
                            key={q.id}
                            onClick={() => setSelectedSqlIndex(idx)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all ${
                                selectedSqlIndex === idx
                                    ? 'bg-[#7c4dff]/20 border-[#7c4dff]/50 text-white'
                                    : 'bg-[#1e2026] border-white/[0.08] text-[#cbd5e1] hover:border-white/[0.18]'
                            }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono text-[#c499ff] bg-[#7c4dff]/15 px-2 py-0.5 rounded">
                        {q.category}
                      </span>
                          </div>
                          <div className="text-sm font-bold text-white mb-1">{q.title}</div>
                          <div className="text-xs sm:text-sm text-[#94a3b8] leading-relaxed line-clamp-2">{q.desc}</div>
                        </div>
                    ))}

                    <div className="p-4 rounded-xl bg-[#1e2026] border border-white/[0.08] text-sm space-y-2.5">
                      <div className="font-semibold text-white flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[#22d3ee]" /> Особенности SQL-подхода:
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[#cbd5e1]">
                        <li>• Динамическая генерация частей запроса из Python</li>
                        <li>• Оконные функции (PERCENT_RANK, DENSE_RANK, ROW_NUMBER)</li>
                        <li>• Индексирование по составным ключам (org_id, year, status)</li>
                        <li>• Исключение N+1 запросов за счёт агрегатов на стороне СУБД</li>
                      </ul>
                    </div>
                  </div>

                  {/* Code viewer */}
                  <div className="lg:col-span-8 space-y-4">
                    <div className="rounded-2xl border border-white/[0.08] bg-[#101216] overflow-hidden shadow-2xl">
                      <div className="px-5 py-4 bg-[#1e2026] border-b border-white/[0.08] flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2 font-mono text-sm text-[#22d3ee]">
                          <Terminal className="w-4 h-4" />
                          <span className="font-semibold">{SQL_QUERIES[selectedSqlIndex].title}</span>
                        </div>
                        <span className="text-xs font-mono text-[#cbd5e1] bg-white/[0.08] px-3 py-1 rounded">
                      {SQL_QUERIES[selectedSqlIndex].dialect}
                    </span>
                      </div>

                      <div className="p-4 bg-[#181a20] border-b border-white/[0.06] text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
                        {SQL_QUERIES[selectedSqlIndex].desc}
                      </div>

                      <div className="p-5 overflow-x-auto">
                    <pre className="font-mono text-xs sm:text-sm leading-relaxed text-[#f8fafc]">
                      <code>{SQL_QUERIES[selectedSqlIndex].query}</code>
                    </pre>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {SQL_QUERIES[selectedSqlIndex].tags.map((t, idx) => (
                          <span
                              key={idx}
                              className="text-xs font-mono px-3 py-1.5 rounded-md bg-[#7c4dff]/15 text-[#c499ff] border border-[#7c4dff]/30"
                          >
                      #{t}
                    </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
          )}

          {/* TAB 5: VISUAL & SVG */}
          {activeTab === 'visual' && (
              <div className="space-y-10 animate-fadeIn">
                {/* STRUCTURED OVERVIEW CARD */}
                <section className="rounded-2xl border border-white/[0.08] bg-[#1e2026] p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#7c4dff] font-semibold uppercase tracking-wider font-mono mb-1">
                        {VISUAL_PROJECT_INFO.header}
                      </div>
                      <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Графика, вектор и дизайн</h1>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#7c4dff]/20 text-[#c499ff] border border-[#7c4dff]/30 text-sm font-mono font-medium">
                      <Palette className="w-4 h-4" /> {VISUAL_PROJECT_INFO.tool}
                    </div>
                  </div>

                  {/* О проекте */}
                  <div className="space-y-2">
                    <h3 className="text-xs sm:text-sm font-bold text-[#c499ff] uppercase tracking-wider font-mono">
                      О проекте
                    </h3>
                    <p className="text-base sm:text-lg text-[#cbd5e1] leading-relaxed">
                      {VISUAL_PROJECT_INFO.about}
                    </p>
                  </div>

                  {/* Что делал */}
                  <div className="space-y-3">
                    <h3 className="text-xs sm:text-sm font-bold text-[#22d3ee] uppercase tracking-wider font-mono">
                      Что делал
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {VISUAL_PROJECT_INFO.whatDone.map((item, idx) => (
                          <div key={idx} className="p-3.5 rounded-xl bg-[#15161a] border border-white/[0.08] flex items-start gap-3 text-sm sm:text-base text-[#cbd5e1]">
                            <Check className="w-5 h-5 text-[#22d3ee] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                      ))}
                    </div>
                  </div>

                  {/* Инструмент и Особенность */}
                  <div className="grid sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-5 rounded-xl bg-[#15161a] border border-white/[0.08] space-y-2">
                      <div className="text-xs uppercase font-mono text-[#94a3b8]">Инструмент</div>
                      <div className="text-base font-semibold text-white flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff7c4d]"></span>
                        {VISUAL_PROJECT_INFO.tool}
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-[#15161a] border border-white/[0.08] space-y-2">
                      <div className="text-xs uppercase font-mono text-[#94a3b8]">Особенность</div>
                      <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">
                        {VISUAL_PROJECT_INFO.feature}
                      </p>
                    </div>
                  </div>
                </section>

                {/* GALLERY GRID WITH LIGHTBOX SLIDESHOW */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-white">Галерея визуальных работ</h2>
                      <p className="text-sm text-[#94a3b8]">Нажмите на любое изображение для полноэкранного просмотра и листания</p>
                    </div>
                    <button
                        onClick={() => openGalleryLightbox(VISUAL_WORKS, 0)}
                        className="px-4 py-2.5 rounded-xl bg-[#7c4dff]/20 hover:bg-[#7c4dff]/30 text-[#c499ff] text-sm font-medium flex items-center gap-1.5 transition-all self-start sm:self-auto cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" /> Запустить слайдшоу
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {VISUAL_WORKS.map((item, idx) => (
                        <div
                            key={item.id}
                            onClick={() => openGalleryLightbox(VISUAL_WORKS, idx)}
                            className="group relative aspect-[4/3] rounded-xl border border-white/[0.08] overflow-hidden bg-[#1e2026] cursor-pointer"
                        >
                          <img
                              src={getImageUrl(item.src)}
                              alt={item.caption}
                              className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3.5">
                            <span className="text-sm text-white font-semibold">{item.caption}</span>
                            <span className="text-xs text-[#22d3ee] font-mono mt-0.5">{item.category}</span>
                          </div>
                        </div>
                    ))}
                  </div>
                </div>
              </div>
          )}

          {/* CONTACT FOOTER SECTION */}
          <section className="mt-20 pt-10 border-t border-white/[0.08] space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#1e2026] p-8 sm:p-10 max-w-3xl mx-auto text-center space-y-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#7c4dff]/20 text-[#c499ff] mx-auto">
                <Mail className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Готов к сотрудничеству</h2>
              <p className="text-sm sm:text-base text-[#cbd5e1] max-w-xl mx-auto leading-relaxed">
                Открыт к предложениям по разработке информационных систем, автоматизации аналитики данных,
                проектированию БД и реализации веб-приложений.
              </p>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                    href="mailto:v2517v@gmail.com"
                    className="px-6 py-3 rounded-xl bg-[#7c4dff] hover:bg-[#6b3deb] text-white text-sm font-medium flex items-center gap-2 shadow-lg shadow-[#7c4dff]/25 transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4" /> v2517v@gmail.com
                </a>
                <a
                    href="https://github.com/VladJutnik"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.12] text-white border border-white/[0.1] text-sm font-medium flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Github className="w-4 h-4" /> GitHub / VladJutnik
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="border-t border-white/[0.08] bg-[#121317] py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#94a3b8]">
            <div>
              <span className="text-white font-medium">Vlad Jutnik</span> — Software Engineer & Business Analyst
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => setActiveTab('projects')} className="hover:text-white transition-colors cursor-pointer">
                Проекты
              </button>
              <button onClick={() => setActiveTab('experience')} className="hover:text-white transition-colors cursor-pointer">
                Опыт
              </button>
              <button onClick={() => setActiveTab('sql')} className="hover:text-white transition-colors cursor-pointer">
                SQL
              </button>
              <a href="https://github.com/VladJutnik" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors cursor-pointer">
                GitHub
              </a>
            </div>
            <div>© {new Date().getFullYear()}</div>
          </div>
        </footer>

        {/* PROJECT DETAILS MODAL WITH INTEGRATED CAROUSEL & RICH DATA */}
        {selectedProject && (() => {
          const projectImages = selectedProject.screenshots && selectedProject.screenshots.length > 0
              ? selectedProject.screenshots
              : selectedProject.cover
                  ? [selectedProject.cover]
                  : [];

          const currentImageSrc = projectImages[modalSlideIndex] || projectImages[0];

          return (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
                <div className="bg-[#1a1c22] border border-white/[0.12] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
                  {/* Header */}
                  <div className="p-6 border-b border-white/[0.08] flex items-center justify-between sticky top-0 bg-[#1a1c22]/98 backdrop-blur z-10">
                    <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#c499ff] bg-[#7c4dff]/20 px-2.5 py-1 rounded border border-[#7c4dff]/30">
                    {selectedProject.category}
                  </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-white mt-2">{selectedProject.title}</h2>
                      {selectedProject.projectType && (
                          <div className="text-xs sm:text-sm text-[#cbd5e1] font-mono mt-0.5">{selectedProject.projectType}</div>
                      )}
                    </div>
                    <button
                        onClick={() => setSelectedProject(null)}
                        className="w-9 h-9 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] text-[#cbd5e1] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-6 flex-1">
                    {/* INTERACTIVE CAROUSEL INSIDE MODAL OR PLACEHOLDER */}
                    {projectImages.length > 0 ? (
                        <div className="space-y-3">
                          <div className="relative rounded-xl overflow-hidden border border-white/[0.08] aspect-[16/9] bg-[#121317] group">
                            <img
                                src={getImageUrl(currentImageSrc)}
                                alt={`${selectedProject.title} — слайд ${modalSlideIndex + 1}`}
                                className="w-full h-full object-cover transition-all duration-300 cursor-pointer"
                                onClick={() => openProjectLightbox(selectedProject, modalSlideIndex)}
                            />

                            {/* Navigation arrow buttons */}
                            {projectImages.length > 1 && (
                                <>
                                  <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setModalSlideIndex((prev) => (prev - 1 + projectImages.length) % projectImages.length);
                                      }}
                                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#7c4dff] text-white flex items-center justify-center backdrop-blur-sm border border-white/20 transition-all opacity-80 group-hover:opacity-100 hover:scale-110 cursor-pointer"
                                      title="Предыдущее изображение (←)"
                                  >
                                    <ChevronLeft className="w-5 h-5" />
                                  </button>

                                  <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setModalSlideIndex((prev) => (prev + 1) % projectImages.length);
                                      }}
                                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#7c4dff] text-white flex items-center justify-center backdrop-blur-sm border border-white/20 transition-all opacity-80 group-hover:opacity-100 hover:scale-110 cursor-pointer"
                                      title="Следующее изображение (→)"
                                  >
                                    <ChevronRight className="w-5 h-5" />
                                  </button>
                                </>
                            )}

                            {/* Slide Counter & Zoom button */}
                            <div className="absolute top-3 right-3 flex items-center gap-2">
                              {projectImages.length > 1 && (
                                  <span className="text-xs font-mono px-3 py-1 rounded-md bg-black/70 text-white border border-white/20 backdrop-blur-sm">
                            {modalSlideIndex + 1} / {projectImages.length}
                          </span>
                              )}
                              <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openProjectLightbox(selectedProject, modalSlideIndex);
                                  }}
                                  className="p-2 rounded-md bg-black/70 hover:bg-[#7c4dff] text-white border border-white/20 backdrop-blur-sm transition-all cursor-pointer"
                                  title="Открыть на весь экран с листанием"
                              >
                                <Maximize2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="absolute bottom-3 left-3 pointer-events-none">
                        <span className="text-xs text-white/90 bg-black/70 px-2.5 py-1 rounded backdrop-blur-sm">
                          Нажмите для полноэкранного просмотра
                        </span>
                            </div>
                          </div>

                          {/* Thumbnail strip */}
                          {projectImages.length > 1 && (
                              <div className="flex gap-2.5 overflow-x-auto pb-1 pt-1">
                                {projectImages.map((img, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => setModalSlideIndex(idx)}
                                        className={`relative rounded-lg overflow-hidden border aspect-[16/10] w-20 shrink-0 transition-all cursor-pointer ${
                                            modalSlideIndex === idx
                                                ? 'border-[#7c4dff] ring-2 ring-[#7c4dff]/50 scale-[1.03]'
                                                : 'border-white/[0.08] opacity-60 hover:opacity-100'
                                        }`}
                                    >
                                      <img src={getImageUrl(img)} alt="" className="w-full h-full object-cover" />
                                      <span className="absolute bottom-0.5 right-0.5 text-[9px] font-mono bg-black/80 px-1 rounded text-white">
                              {idx + 1}
                            </span>
                                    </button>
                                ))}
                              </div>
                          )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-white/[0.14] bg-[#15161a] p-6 text-center space-y-2">
                          <div className="w-11 h-11 rounded-xl bg-[#7c4dff]/15 border border-[#7c4dff]/25 text-[#c499ff] flex items-center justify-center mx-auto">
                            <ImageIcon className="w-6 h-6" />
                          </div>
                          <div className="text-sm font-semibold text-white">Графические материалы и скриншоты</div>
                          <div className="text-xs sm:text-sm text-[#cbd5e1] max-w-sm mx-auto">
                            Изображения для данного проекта готовы к добавлению в массив скриншотов.
                          </div>
                        </div>
                    )}

                    {/* О проекте */}
                    <div className="space-y-2">
                      <h4 className="text-xs sm:text-sm font-bold text-[#c499ff] uppercase tracking-wider font-mono">О проекте</h4>
                      <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">{selectedProject.description}</p>
                    </div>

                    {/* Задача / Проблема */}
                    {selectedProject.detailedProblem && (
                        <div className="space-y-2">
                          <h4 className="text-xs sm:text-sm font-bold text-[#22d3ee] uppercase tracking-wider font-mono">Задача</h4>
                          <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">{selectedProject.detailedProblem}</p>
                        </div>
                    )}

                    {/* Моя роль */}
                    {selectedProject.myRole && (
                        <div className="space-y-2">
                          <h4 className="text-xs sm:text-sm font-bold text-[#fbbf24] uppercase tracking-wider font-mono">Моя роль</h4>
                          <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">{selectedProject.myRole}</p>
                        </div>
                    )}

                    {/* Что сделал */}
                    {selectedProject.whatDone && selectedProject.whatDone.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-xs sm:text-sm font-bold text-[#c499ff] uppercase tracking-wider font-mono">Что сделал</h4>
                          <ul className="space-y-2 text-sm sm:text-base text-[#cbd5e1]">
                            {selectedProject.whatDone.map((w, idx) => (
                                <li key={idx} className="flex gap-2.5">
                                  <span className="text-[#7c4dff] font-bold">•</span>
                                  <span>{w}</span>
                                </li>
                            ))}
                          </ul>
                        </div>
                    )}

                    {/* Как работает (Pipeline) */}
                    {selectedProject.pipeline && selectedProject.pipeline.length > 0 && (
                        <div className="space-y-2">
                          <h4 className="text-xs sm:text-sm font-bold text-[#cbd5e1] uppercase tracking-wider font-mono flex items-center gap-1.5">
                            <Workflow className="w-4 h-4 text-[#22d3ee]" /> Как работает (Pipeline)
                          </h4>
                          <div className="p-3.5 bg-[#15161a] rounded-xl border border-white/[0.08] flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono">
                            {selectedProject.pipeline.map((step, idx) => (
                                <React.Fragment key={idx}>
                          <span className="px-2.5 py-1 rounded bg-white/[0.06] text-[#22d3ee] border border-white/[0.1]">
                            {step}
                          </span>
                                  {idx < selectedProject.pipeline!.length - 1 && (
                                      <span className="text-[#94a3b8]">→</span>
                                  )}
                                </React.Fragment>
                            ))}
                          </div>
                        </div>
                    )}

                    {/* Technical Highlight */}
                    {selectedProject.technicalHighlight && (
                        <div className="p-4 sm:p-5 rounded-xl bg-[#7c4dff]/15 border border-[#7c4dff]/30 space-y-2">
                          <div className="text-xs sm:text-sm font-bold text-[#c499ff] flex items-center gap-1.5">
                            <Lightbulb className="w-4 h-4 text-[#22d3ee]" /> Technical Highlight
                          </div>
                          <p className="text-sm sm:text-base text-[#f8fafc] leading-relaxed">
                            {selectedProject.technicalHighlight}
                          </p>
                        </div>
                    )}

                    {/* Результат */}
                    {selectedProject.detailedResult && (
                        <div className="space-y-2">
                          <h4 className="text-xs sm:text-sm font-bold text-[#34d399] uppercase tracking-wider font-mono">Результат</h4>
                          <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed">{selectedProject.detailedResult}</p>
                        </div>
                    )}

                    {selectedProject.metrics && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                          {selectedProject.metrics.map((m, idx) => (
                              <div key={idx} className="p-3.5 rounded-xl bg-[#15161a] border border-white/[0.08]">
                                <div className="text-xs text-[#94a3b8]">{m.label}</div>
                                <div className="text-base font-bold text-white mt-1">{m.value}</div>
                              </div>
                          ))}
                        </div>
                    )}

                    <div className="space-y-2">
                      <h4 className="text-xs sm:text-sm font-bold text-[#cbd5e1] uppercase tracking-wider font-mono">Технологии</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((t, idx) => (
                            <span
                                key={idx}
                                className="text-xs sm:text-sm px-3 py-1 rounded-lg bg-[#7c4dff]/15 text-[#f8fafc] border border-[#7c4dff]/25 font-medium"
                            >
                        {t}
                      </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="p-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 bg-[#15161a]">
                    <button
                        onClick={() => setSelectedProject(null)}
                        className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-xs sm:text-sm font-medium text-[#cbd5e1] hover:text-white transition-colors cursor-pointer"
                    >
                      Закрыть
                    </button>

                    <div className="flex items-center gap-2">
                      {selectedProject.github && (
                          <a
                              href={selectedProject.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/[0.1] text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-all cursor-pointer"
                          >
                            <Github className="w-4 h-4" />
                            <span>GitHub</span>
                          </a>
                      )}

                      {selectedProject.href && (
                          <a
                              href={selectedProject.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-2 rounded-xl bg-[#7c4dff] hover:bg-[#6b3deb] text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-all shadow-lg shadow-[#7c4dff]/25 cursor-pointer"
                          >
                            <span>Открыть Demo</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
          );
        })()}

        {/* FULLSCREEN LIGHTBOX WITH PREV/NEXT PAGINATION & THUMBNAIL BAR */}
        {lightboxGallery && lightboxGallery.items.length > 0 && (() => {
          const current = lightboxGallery.items[lightboxGallery.currentIndex];
          const total = lightboxGallery.items.length;

          return (
              <div
                  onClick={() => setLightboxGallery(null)}
                  className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/95 backdrop-blur-md animate-fadeIn select-none"
              >
                <div
                    className="relative max-w-6xl w-full max-h-[96vh] flex flex-col items-center justify-between gap-3"
                    onClick={(e) => e.stopPropagation()}
                >
                  {/* Top Controls Bar */}
                  <div className="w-full flex items-center justify-between text-sm px-2">
                    <div className="flex items-center gap-3">
                  <span className="font-mono text-sm sm:text-base px-3 py-1.5 rounded-lg bg-white/[0.12] text-white font-bold border border-white/[0.15]">
                    {lightboxGallery.currentIndex + 1} / {total}
                  </span>
                      {current.caption && (
                          <span className="text-white font-semibold text-base sm:text-lg">
                      {current.caption}
                    </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                  <span className="text-xs sm:text-sm text-[#cbd5e1] hidden md:inline-block font-mono bg-white/[0.06] px-3 py-1 rounded-lg border border-white/[0.08]">
                    Листание: ← / → или клик по стрелкам
                  </span>
                      <button
                          onClick={() => setLightboxGallery(null)}
                          className="text-white/80 hover:text-white p-2 sm:p-2.5 rounded-xl bg-white/[0.1] hover:bg-white/[0.2] transition-colors cursor-pointer"
                          title="Закрыть (Esc)"
                      >
                        <X className="w-5 h-5 sm:w-6 sm:h-6" />
                      </button>
                    </div>
                  </div>

                  {/* Main Image Stage with Next/Prev Buttons */}
                  <div className="relative w-full flex items-center justify-center max-h-[72vh] my-auto">
                    {/* Previous Button */}
                    {total > 1 && (
                        <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              prevLightboxImage();
                            }}
                            className="absolute left-2 sm:left-4 z-10 w-12 h-12 rounded-full bg-black/75 hover:bg-[#7c4dff] text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all hover:scale-110 shadow-xl cursor-pointer"
                            title="Предыдущее (←)"
                        >
                          <ChevronLeft className="w-7 h-7" />
                        </button>
                    )}

                    {/* Displayed Image */}
                    <img
                        src={getImageUrl(current.src)}
                        alt={current.caption || ''}
                        className="max-w-full max-h-[70vh] object-contain rounded-xl border border-white/[0.12] shadow-2xl transition-all duration-200"
                    />

                    {/* Next Button */}
                    {total > 1 && (
                        <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              nextLightboxImage();
                            }}
                            className="absolute right-2 sm:right-4 z-10 w-12 h-12 rounded-full bg-black/75 hover:bg-[#7c4dff] text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all hover:scale-110 shadow-xl cursor-pointer"
                            title="Следующее (→)"
                        >
                          <ChevronRight className="w-7 h-7" />
                        </button>
                    )}
                  </div>

                  {/* Bottom Captions & Thumbnail Strip */}
                  <div className="w-full flex flex-col items-center gap-2.5">
                    {current.subtitle && (
                        <div className="text-sm sm:text-base text-[#cbd5e1] font-medium bg-[#1e2026]/95 px-4 py-1.5 rounded-xl border border-white/[0.12] shadow-lg text-center max-w-2xl">
                          {current.subtitle}
                        </div>
                    )}

                    {/* Thumbnail strip for quick navigation */}
                    {total > 1 && (
                        <div className="flex gap-2 max-w-full overflow-x-auto py-1 px-2 scrollbar-none">
                          {lightboxGallery.items.map((item, idx) => (
                              <button
                                  key={idx}
                                  type="button"
                                  onClick={() =>
                                      setLightboxGallery((prev) => (prev ? { ...prev, currentIndex: idx } : null))
                                  }
                                  className={`relative rounded-lg overflow-hidden border aspect-[16/10] w-14 sm:w-16 shrink-0 transition-all ${
                                      lightboxGallery.currentIndex === idx
                                          ? 'border-[#7c4dff] ring-2 ring-[#7c4dff]/50 scale-105'
                                          : 'border-white/[0.1] opacity-50 hover:opacity-90'
                                  }`}
                              >
                                <img src={getImageUrl(item.src)} alt="" className="w-full h-full object-cover" />
                                <span className="absolute bottom-0 right-0 text-[8px] font-mono bg-black/75 px-1 text-white">
                          {idx + 1}
                        </span>
                              </button>
                          ))}
                        </div>
                    )}
                  </div>
                </div>
              </div>
          );
        })()}
      </div>
  );
}