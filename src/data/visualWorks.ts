export interface VisualWorkItem {
  id: number;
  src: string;
  caption: string;
  subtitle: string;
  category: string;
}

export const VISUAL_PROJECT_INFO = {
  header: 'ILLUSTRATOR / VISUAL DESIGN',
  about:
    'Подборка визуальных материалов, которые я самостоятельно создавал для коммерческого использования: карточек товаров и рекламных материалов для маркетплейсов, постеров и печатной продукции.',
  whatDone: [
    'создавал и компоновал графические материалы для карточек товаров;',
    'работал с векторными объектами, слоями, изображениями и композицией;',
    'самостоятельно разрабатывал макеты постеров и других печатных материалов;',
    'создавал дополнительные материалы: грамоты, дипломы и другие макеты.',
  ],
  tool: 'Adobe Illustrator',
  feature:
    'Это не отдельный коммерческий дизайн-проект, а подборка работ, показывающая мой практический опыт самостоятельной работы с графикой, композицией и векторными материалами.',
};

export const VISUAL_WORKS: VisualWorkItem[] = [
  { id: 1, src: '/images/visual/1.png', caption: 'Adobe Illustrator Vector Composition', subtitle: 'Векторная графика & Композиция', category: 'Векторный дизайн' },
  { id: 2, src: '/images/visual/2.jpg', caption: 'Инфографика & Данные для маркетплейсов', subtitle: 'Визуализация аналитических показателей', category: 'Карточки товаров' },
  { id: 3, src: '/images/visual/3.jpg', caption: 'Векторная иллюстрация & Макет', subtitle: 'Графический дизайн и слои', category: 'Иллюстрация' },
  { id: 4, src: '/images/visual/4.jpg', caption: 'Постер и печатная продукция', subtitle: 'Инфографический макет и вёрстка', category: 'Печатные материалы' },
  { id: 5, src: '/images/visual/5.jpg', caption: 'Техническая схема & Картограмма', subtitle: 'Картографическая визуализация регионов', category: 'Схемы и карты' },
  { id: 6, src: '/images/visual/6.jpg', caption: 'Графический модуль и бейджи', subtitle: 'Векторный дизайн элементов', category: 'Векторные элементы' },
  { id: 7, src: '/images/visual/7.jpg', caption: 'Дизайн схемы взаимодействия', subtitle: 'Структурная диаграмма процессов', category: 'Инфографика' },
  { id: 8, src: '/images/visual/8.jpg', caption: 'Векторный арт и рекламный баннер', subtitle: 'Adobe Illustrator композиция', category: 'Рекламные материалы' },
  { id: 9, src: '/images/visual/9.jpg', caption: 'Инфографическая визуализация', subtitle: 'Представление статистических данных', category: 'Инфографика' },
];
