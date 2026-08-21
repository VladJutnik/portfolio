export interface SqlQueryItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  dialect: string;
  tags: string[];
  query: string;
}

export const SQL_QUERIES: SqlQueryItem[] = [
  {
    id: 'query',
    title: 'Агрегация и расчёт показателей анкетирования',
    category: 'Аналитика & Агрегаты',
    desc: 'Комплексный аналитический запрос для формирования сводной статистики по результатам анкетирования. Объединяет данные из нескольких таблиц, рассчитывает производные показатели, средние значения, ИМТ и категории, а также агрегирует результаты на уровне организации, региона и федерального округа.',
    dialect: 'MySQL 8.0+ / Dialect',
    tags: [ 'JOIN', 'GROUP BY', 'CASE WHEN', 'Conditional Aggregation', 'AVG', 'SUM', 'Расчёт показателей'],
    query: `
      SELECT
        calc.*,
        (
            calc.score_field45_8  + calc.score_field45_9  + calc.score_field45_11 + calc.score_field45_14 +
            calc.score_field45_12 + calc.score_field45_15 + calc.score_field45_16 + calc.score_field45_17 +
            calc.score_field45_18 + calc.score_field45_20 + calc.score_field45_21 + calc.score_field46_2  +
            calc.score_field46_5  + calc.score_field46_7  + calc.score_field46_11 + calc.score_field45_5  +
            calc.score_field45_6  + calc.score_field47_1  + calc.score_field48_2_v2 + calc.score_field49_2_v2 +
            calc.score_field49_3_v2 + calc.score_field49_4_v2 + calc.score_field49_5_v2
          ) AS green_sum,
        (
            calc.score_field45_23 + calc.score_field45_25 + calc.score_field45_27 + calc.score_field46_4  +
            calc.score_field46_12 + calc.score_field45_1  + calc.score_field49_8_v2 + calc.score_field49_10_v2 +
            calc.score_field48    + calc.score_field48_1
          ) AS red_sum,
        (
            calc.score_field45_8  + calc.score_field45_9  + calc.score_field45_11 + calc.score_field45_14 +
            calc.score_field45_12 + calc.score_field45_15 + calc.score_field45_16 + calc.score_field45_17 +
            calc.score_field45_18 + calc.score_field45_20 + calc.score_field45_21 + calc.score_field46_2  +
            calc.score_field46_5  + calc.score_field46_7  + calc.score_field46_11 + calc.score_field45_5  +
            calc.score_field45_6  + calc.score_field47_1  + calc.score_field48_2_v2 + calc.score_field49_2_v2 +
            calc.score_field49_3_v2 + calc.score_field49_4_v2 + calc.score_field49_5_v2 +
            calc.score_field45_23 + calc.score_field45_25 + calc.score_field45_27 + calc.score_field46_4  +
            calc.score_field46_12 + calc.score_field45_1  + calc.score_field49_8_v2 + calc.score_field49_10_v2 +
            calc.score_field48    + calc.score_field48_1
          ) AS red_green_sum,
        (
            calc.score_field45_7   + calc.score_field_45_1_1_v2 + calc.score_field45_22 + calc.score_field45_24 +
            calc.score_field46_1   + calc.score_field46_3      + calc.score_field46_6  + calc.score_field46_8  +
            calc.score_field46_9   + calc.score_field46_10     + calc.score_field47    + calc.score_field49_1_v2 +
            calc.score_field45_13  + calc.score_field49_7_v2   + calc.score_field45_10 + calc.score_field45_19 +
            calc.score_field45_26  + calc.score_field48_1_v2   + calc.score_field49_9_v2 +
            calc.score_field49_6_v2 + calc.score_field45_2     + calc.score_field45_3  + calc.score_field45_4 +
            calc.score_field46_13 + calc.score_field_45_1_2_v2
          ) AS yellow_sum
      FROM (
             SELECT
               base.*,
               ROUND(
                     (
                         COALESCE(base.field45_8_1, 0)  * 3 +
                         COALESCE(base.field45_8_2, 0)  * 2.5 +
                         COALESCE(base.field45_8_3, 0)  * 2 +
                         COALESCE(base.field45_8_4, 0)  * 1.25 +
                         COALESCE(base.field45_8_5, 0)  * 0.75 +
                         COALESCE(base.field45_8_6, 0)  * 0 +
                         COALESCE(base.field45_8_7, 0)  * 0 +
                         COALESCE(base.field45_8_8, 0)  * 0
                       ) / NULLIF(
                           COALESCE(base.field45_8_1, 0) +
                           COALESCE(base.field45_8_2, 0) +
                           COALESCE(base.field45_8_3, 0) +
                           COALESCE(base.field45_8_4, 0) +
                           COALESCE(base.field45_8_5, 0) +
                           COALESCE(base.field45_8_6, 0) +
                           COALESCE(base.field45_8_7, 0) +
                           COALESCE(base.field45_8_8, 0),
                           0
                       ),
                     2
                 ) AS score_field45_8,
               ROUND(
                     (
                         COALESCE(base.field45_9_1, 0)  * 3 +
                         COALESCE(base.field45_9_2, 0)  * 2.5 +
                         COALESCE(base.field45_9_3, 0)  * 2 +
                         COALESCE(base.field45_9_4, 0)  * 1.25 +
                         COALESCE(base.field45_9_5, 0)  * 0.75 +
                         COALESCE(base.field45_9_6, 0)  * 0 +
                         COALESCE(base.field45_9_7, 0)  * 0 +
                         COALESCE(base.field45_9_8, 0)  * 0
                       ) / NULLIF(
                           COALESCE(base.field45_9_1, 0) +
                           COALESCE(base.field45_9_2, 0) +
                           COALESCE(base.field45_9_3, 0) +
                           COALESCE(base.field45_9_4, 0) +
                           COALESCE(base.field45_9_5, 0) +
                           COALESCE(base.field45_9_6, 0) +
                           COALESCE(base.field45_9_7, 0) +
                           COALESCE(base.field45_9_8, 0),
                           0
                       ),
                     2
                 ) AS score_field45_9,
               ROUND(
                     (
                         COALESCE(base.field45_11_1, 0) * 3 +
                         COALESCE(base.field45_11_2, 0) * 2.5 +
                         COALESCE(base.field45_11_3, 0) * 2 +
                         COALESCE(base.field45_11_4, 0) * 1.25 +
                         COALESCE(base.field45_11_5, 0) * 0.75 +
                         COALESCE(base.field45_11_6, 0) * 0 +
                         COALESCE(base.field45_11_7, 0) * 0 +
                         COALESCE(base.field45_11_8, 0) * 0
                       ) / NULLIF(
                           COALESCE(base.field45_11_1, 0) +
                           COALESCE(base.field45_11_2, 0) +
                           COALESCE(base.field45_11_3, 0) +
                           COALESCE(base.field45_11_4, 0) +
                           COALESCE(base.field45_11_5, 0) +
                           COALESCE(base.field45_11_6, 0) +
                           COALESCE(base.field45_11_7, 0) +
                           COALESCE(base.field45_11_8, 0),
                           0
                       ),
                     2
                 ) AS score_field45_11
               -- Далее остальные поля (сокращено)
             FROM (
                    SELECT
                      CASE WHEN :level IN ('org', 'region', 'fo') THEN fd.name ELSE '' END AS federal_district_name,
                      CASE WHEN :level IN ('org', 'region') THEN r.name ELSE '' END AS region_name,
                      CASE WHEN :level = 'org' THEN o.title ELSE '' END AS organization_name,
                      COUNT(*) AS total,
                      SUM(CASE WHEN o.terrain = 1 THEN 1 ELSE 0 END) AS terrain_1,
                      SUM(CASE WHEN o.terrain = 0 THEN 1 ELSE 0 END) AS terrain_0,
                      SUM(CASE WHEN o.organization_type_id = 5 THEN 1 ELSE 0 END) AS organization_type_id_5,
                      SUM(CASE WHEN o.organization_type_id = 7 THEN 1 ELSE 0 END) AS organization_type_id_7,
                      SUM(CASE WHEN o.organization_type_id = 8 THEN 1 ELSE 0 END) AS organization_type_id_8,
                      SUM(CASE WHEN t.field1_5 = 1 THEN 1 ELSE 0 END) AS field1_5_1,
                      SUM(CASE WHEN t.field1_5 = 2 THEN 1 ELSE 0 END) AS field1_5_2,
                      -- field1_4
                      SUM(CASE WHEN t.field1_4 = 6  THEN 1 ELSE 0 END) AS field1_4_6,
                      SUM(CASE WHEN t.field1_4 = 7  THEN 1 ELSE 0 END) AS field1_4_7,
                      SUM(CASE WHEN t.field1_4 = 8  THEN 1 ELSE 0 END) AS field1_4_8,
                      SUM(CASE WHEN t.field1_4 = 9  THEN 1 ELSE 0 END) AS field1_4_9,
                      SUM(CASE WHEN t.field1_4 = 10 THEN 1 ELSE 0 END) AS field1_4_10,
                      SUM(CASE WHEN t.field1_4 = 11 THEN 1 ELSE 0 END) AS field1_4_11,
                      SUM(CASE WHEN t.field1_4 = 12 THEN 1 ELSE 0 END) AS field1_4_12,
                      SUM(CASE WHEN t.field1_4 = 13 THEN 1 ELSE 0 END) AS field1_4_13,
                      SUM(CASE WHEN t.field1_4 = 14 THEN 1 ELSE 0 END) AS field1_4_14,
                      SUM(CASE WHEN t.field1_4 = 15 THEN 1 ELSE 0 END) AS field1_4_15,
                      SUM(CASE WHEN t.field1_4 = 16 THEN 1 ELSE 0 END) AS field1_4_16,
                      SUM(CASE WHEN t.field1_4 = 17 THEN 1 ELSE 0 END) AS field1_4_17,
                      SUM(CASE WHEN t.field1_4 = 18 THEN 1 ELSE 0 END) AS field1_4_18,
                      SUM(CASE WHEN t.field1_4 = 19 THEN 1 ELSE 0 END) AS field1_4_19,
                      SUM(CASE WHEN t.field1_4 = 20 THEN 1 ELSE 0 END) AS field1_4_20,
                      SUM(CASE WHEN t.field1_4 = 21 THEN 1 ELSE 0 END) AS field1_4_21,
                      SUM(CASE WHEN t.field1_4 = 22 THEN 1 ELSE 0 END) AS field1_4_22,
                      SUM(CASE WHEN t.field1_4 = 23 THEN 1 ELSE 0 END) AS field1_4_23,
                      SUM(CASE WHEN t.field1_4 = 24 THEN 1 ELSE 0 END) AS field1_4_24,
                      -- field1_1
                      SUM(CASE WHEN t.field1_1 = 1  THEN 1 ELSE 0 END) AS field1_1_1,
                      SUM(CASE WHEN t.field1_1 = 2  THEN 1 ELSE 0 END) AS field1_1_2,
                      SUM(CASE WHEN t.field1_1 = 3  THEN 1 ELSE 0 END) AS field1_1_3,
                      SUM(CASE WHEN t.field1_1 = 4  THEN 1 ELSE 0 END) AS field1_1_4,
                      SUM(CASE WHEN t.field1_1 = 5  THEN 1 ELSE 0 END) AS field1_1_5,
                      SUM(CASE WHEN t.field1_1 = 6  THEN 1 ELSE 0 END) AS field1_1_6,
                      SUM(CASE WHEN t.field1_1 = 7  THEN 1 ELSE 0 END) AS field1_1_7,
                      SUM(CASE WHEN t.field1_1 = 8  THEN 1 ELSE 0 END) AS field1_1_8,
                      SUM(CASE WHEN t.field1_1 = 9  THEN 1 ELSE 0 END) AS field1_1_9,
                      SUM(CASE WHEN t.field1_1 = 10 THEN 1 ELSE 0 END) AS field1_1_10,
                      SUM(CASE WHEN t.field1_1 = 11 THEN 1 ELSE 0 END) AS field1_1_11,
                      SUM(CASE WHEN t.field1_1 = 12 THEN 1 ELSE 0 END) AS field1_1_12,
                      SUM(CASE WHEN t.field1_1 = 13 THEN 1 ELSE 0 END) AS field1_1_13,
                      SUM(CASE WHEN t.field1_1 = 14 THEN 1 ELSE 0 END) AS field1_1_14,
                      SUM(CASE WHEN t.field1_1 = 15 THEN 1 ELSE 0 END) AS field1_1_15,
                      SUM(CASE WHEN t.field1_1 = 16 THEN 1 ELSE 0 END) AS field1_1_16,
                      -- field1_9
                      SUM(CASE WHEN t.field1_9 = 1    THEN 1 ELSE 0 END) AS field1_9_1,
                      SUM(CASE WHEN t.field1_9 = 2    THEN 1 ELSE 0 END) AS field1_9_2,
                      SUM(CASE WHEN t.field1_9 = 3    THEN 1 ELSE 0 END) AS field1_9_3,
                      SUM(CASE WHEN t.field1_9 = 977  THEN 1 ELSE 0 END) AS field1_9_977,
                      SUM(CASE WHEN t.field1_9 = 988  THEN 1 ELSE 0 END) AS field1_9_988,            
                      SUM(CASE WHEN t.field1_7 = 1    THEN 1 ELSE 0 END) AS field1_7_1,
                      SUM(CASE WHEN t.field1_7 = 2    THEN 1 ELSE 0 END) AS field1_7_2,
                      SUM(CASE WHEN t.field1_7 = 3    THEN 1 ELSE 0 END) AS field1_7_3,
                      SUM(CASE WHEN t.field1_7 = 977  THEN 1 ELSE 0 END) AS field1_7_977,
                      SUM(CASE WHEN t.field1_7 = 988  THEN 1 ELSE 0 END) AS field1_7_988,
          
                      SUM(CASE WHEN t.field1_8 = 1    THEN 1 ELSE 0 END) AS field1_8_1,
                      SUM(CASE WHEN t.field1_8 = 2    THEN 1 ELSE 0 END) AS field1_8_2,
                      SUM(CASE WHEN t.field1_8 = 3    THEN 1 ELSE 0 END) AS field1_8_3,
                      SUM(CASE WHEN t.field1_8 = 977  THEN 1 ELSE 0 END) AS field1_8_977,
                      SUM(CASE WHEN t.field1_8 = 988  THEN 1 ELSE 0 END) AS field1_8_988,
          
                      SUM(CASE WHEN t.field1_6 = 1    THEN 1 ELSE 0 END) AS field1_6_1,
                      SUM(CASE WHEN t.field1_6 = 2    THEN 1 ELSE 0 END) AS field1_6_2,
                      SUM(CASE WHEN t.field1_6 = 3    THEN 1 ELSE 0 END) AS field1_6_3,
                      SUM(CASE WHEN t.field1_6 = 977  THEN 1 ELSE 0 END) AS field1_6_977,
                      SUM(CASE WHEN t.field1_6 = 988  THEN 1 ELSE 0 END) AS field1_6_988,
          
                      SUM(CASE WHEN t.field1_15 = 1   THEN 1 ELSE 0 END) AS field1_15_1,
                      SUM(CASE WHEN t.field1_15 = 2   THEN 1 ELSE 0 END) AS field1_15_2,
                      SUM(CASE WHEN t.field1_15 = 3   THEN 1 ELSE 0 END) AS field1_15_3,
                      SUM(CASE WHEN t.field1_15 = 977 THEN 1 ELSE 0 END) AS field1_15_977,
                      SUM(CASE WHEN t.field1_15 = 988 THEN 1 ELSE 0 END) AS field1_15_988,
          
                      ROUND(
                          AVG(
                              CASE
                                  WHEN t.field1_16 REGEXP '^[-+]?[0-9]*\\\\.?[0-9]+$'
                                   AND CAST(t.field1_16 AS DECIMAL(10, 2)) > 0
                                   AND CAST(t.field1_16 AS DECIMAL(10, 2)) <> 1
                                  THEN CAST(t.field1_16 AS DECIMAL(10, 2))
                                  ELSE NULL
                              END
                          ),
                          2
                      ) AS avg_weight,
          
                      ROUND(
                          AVG(
                              CASE
                                  WHEN t.field1_17 REGEXP '^[-+]?[0-9]*\\\\.?[0-9]+$'
                                   AND CAST(t.field1_17 AS DECIMAL(10, 2)) > 0
                                   AND CAST(t.field1_17 AS DECIMAL(10, 2)) <> 1
                                  THEN CAST(t.field1_17 AS DECIMAL(10, 2))
                                  ELSE NULL
                              END
                          ),
                          2
                      ) AS avg_height,
          
                      ROUND(AVG(t.bmi), 2) AS avg_bmi,
          
                      SUM(CASE WHEN t.imt_category = 1 THEN 1 ELSE 0 END) AS imt_1,
                      SUM(CASE WHEN t.imt_category = 2 THEN 1 ELSE 0 END) AS imt_2,
                      SUM(CASE WHEN t.imt_category = 3 THEN 1 ELSE 0 END) AS imt_3,
                      SUM(CASE WHEN t.imt_category = 4 THEN 1 ELSE 0 END) AS imt_4,
                      SUM(CASE WHEN t.imt_category = 5 THEN 1 ELSE 0 END) AS imt_5,
          
                      SUM(CASE WHEN t.bmi IS NULL THEN 1 ELSE 0 END) AS bmi_missing,
          
                      ROUND(
                          AVG(NULLIF(
                              CASE WHEN dop_t_1.field18 REGEXP '^[0-9]+(\\\\.[0-9]+)?$' THEN dop_t_1.field18 + 0 END,
                              0
                          )),
                          2
                      ) AS field18_1,
          
                      ROUND(
                          AVG(NULLIF(
                              CASE WHEN dop_t_1.field18_2 REGEXP '^[0-9]+(\\\\.[0-9]+)?$' THEN dop_t_1.field18_2 + 0 END,
                              0
                          )),
                          2
                      ) AS field18_2_1,
          
                      ROUND(
                          AVG(NULLIF(
                              CASE WHEN dop_t_1.field18_4 REGEXP '^[0-9]+(\\\\.[0-9]+)?$' THEN dop_t_1.field18_4 + 0 END,
                              0
                          )),
                          2
                      ) AS field18_4_1,
          
                      ROUND(
                          AVG(NULLIF(
                              CASE WHEN dop_t_1.field18_5 REGEXP '^[0-9]+(\\\\.[0-9]+)?$' THEN dop_t_1.field18_5 + 0 END,
                              0
                          )),
                          2
                      ) AS field18_5_1,
          
                      ROUND(
                          AVG(NULLIF(
                              CASE WHEN dop_t_1.field18_12 REGEXP '^[0-9]+(\\\\.[0-9]+)?$' THEN dop_t_1.field18_12 + 0 END,
                              0
                          )),
                          2
                      ) AS field18_12,
          
                      ROUND(
                          AVG(NULLIF(
                              CASE WHEN dop_t_1.field18_14 REGEXP '^[0-9]+(\\\\.[0-9]+)?$' THEN dop_t_1.field18_14 + 0 END,
                              0
                          )),
                          2
                      ) AS field18_14
             FROM your_base_table AS t
             LEFT JOIN your_dop_table AS dop_t_1 ON t.id = dop_t_1.t_id
             -- добавь остальные JOIN/условия, если нужны
        ) AS base
     ) AS calc;`,
  },
  {
    id: 'region-aggregation',
    title: 'Сводная аналитика по регионам',
    category: 'Аналитика & Агрегаты',
    desc: 'Формирование региональной сводки по результатам анкетирования: количество обследований, средний показатель, процент соответствия установленным условиям и дата последнего результата. Запрос группирует данные по регионам и позволяет выделить регионы с достаточным объёмом наблюдений для анализа.',
    dialect: 'MySQL 8.0+ / Dialect',
    tags: ['JOIN', 'GROUP BY', 'HAVING', 'AVG', 'Conditional SUM', 'Regional Analytics'],
    query: `SELECT 
    r.region_code,
    r.region_name,
    COUNT(DISTINCT a.id) AS total_surveys,
    ROUND(AVG(a.nutritional_score), 2) AS avg_score,
    ROUND(SUM(CASE WHEN a.compliance_status = 'full' THEN 1 ELSE 0 END) * 100.0 / COUNT(a.id), 1) AS compliance_pct,
    MAX(a.created_at) AS last_submission
FROM organizations org
JOIN regions r ON r.id = org.region_id
JOIN survey_submissions a ON a.org_id = org.id
WHERE a.status = 'approved' AND a.period_year = 2024
GROUP BY r.region_code, r.region_name
HAVING COUNT(a.id) >= 50
ORDER BY compliance_pct DESC;`,
  },
  {
    id: 'percentiles-calc',
    title: 'Расчёт перцентилей и категорий физического развития',
    category: 'Статистика & Оконные функции',
    desc: 'Расчёт статистических показателей физического развития с использованием CTE и оконных функций. Данные группируются по полу и возрастной группе, после чего каждому наблюдению присваивается статистическая категория на основе положения показателя в распределении.',
    dialect: 'MySQL 8.0+ / PostgreSQL',
    tags: ['CTE', 'PERCENT_RANK', 'PARTITION BY', 'Window Functions', 'CASE WHEN', 'Statistics'],
    query: `WITH CalculatedIndices AS (
    SELECT 
        child_id,
        gender,
        age_months,
        height_cm,
        weight_kg,
        ROUND(weight_kg / POWER(height_cm / 100.0, 2), 2) AS bmi,
        PERCENT_RANK() OVER (PARTITION BY gender, FLOOR(age_months/12) ORDER BY weight_kg) AS weight_percentile
    FROM anthropometry_records
    WHERE survey_year = 2023
)
SELECT 
    child_id,
    gender,
    bmi,
    CASE 
        WHEN weight_percentile < 0.03 THEN 'Дефицит массы'
        WHEN weight_percentile BETWEEN 0.03 AND 0.15 THEN 'Пониженная'
        WHEN weight_percentile BETWEEN 0.15 AND 0.85 THEN 'Норма'
        WHEN weight_percentile BETWEEN 0.85 AND 0.97 THEN 'Избыточная'
        ELSE 'Ожирение'
    END AS category
FROM CalculatedIndices;`,
  },
  {
    id: 'medical-exams-monitoring',
    title: 'Мониторинг статусов периодических медосмотров',
    category: 'Data Quality & Validation',
    desc: 'Формирование актуального реестра сотрудников с определением статуса прохождения периодического медосмотра. Запрос выбирает последний медосмотр каждого сотрудника, определяет срок действия допуска, выявляет просроченные и незавершённые обследования и возвращает количество установленных ограничений.',
    dialect: 'MySQL / MariaDB',
    tags: ['LEFT JOIN', 'Subquery', 'DATEDIFF', 'COALESCE', 'CASE WHEN', 'Role Filters'],
    query: `SELECT 
    e.employee_id,
    CONCAT(e.last_name, ' ', LEFT(e.first_name, 1), '.', LEFT(e.middle_name, 1), '.') AS employee_fio,
    dep.department_name,
    m_last.exam_date AS last_exam_date,
    m_last.conclusion_type,
    CASE 
        WHEN m_last.exam_date IS NULL THEN 'Не проходил'
        WHEN DATEDIFF(CURDATE(), m_last.exam_date) > 365 THEN 'Просрочен'
        WHEN m_last.status = 'in_progress' THEN 'В процессе'
        ELSE 'Действителен'
    END AS clearance_status,
    COALESCE(m_last.restrictions_count, 0) AS restrictions
FROM employees e
JOIN departments dep ON dep.id = e.department_id
LEFT JOIN (
    SELECT m1.*
    FROM medical_examinations m1
    INNER JOIN (
        SELECT employee_id, MAX(exam_date) AS max_date
        FROM medical_examinations
        GROUP BY employee_id
    ) m2 ON m1.employee_id = m2.employee_id AND m1.exam_date = m2.max_date
) m_last ON m_last.employee_id = e.id
WHERE e.is_active = 1 AND dep.org_id = :org_id
ORDER BY clearance_status ASC, e.last_name ASC;`,
  },
  {
    id: 'data-quality-audit',
    title: 'Аудит целостности и валидации анкетных данных',
    category: 'Data Quality & Validation',
    desc: 'Автоматическая проверка анкетных данных на логические и диапазонные несоответствия перед формированием аналитической отчётности. Запрос выявляет некорректные значения и противоречия между связанными ответами, классифицируя найденные ошибки по типу.',
    dialect: 'SQL Analytics',
    tags: ['Validation', 'Data Quality', 'Integrity Checks', 'CASE WHEN', 'Data Audit'],
    query: `SELECT 
    s.id AS submission_id,
    s.org_id,
    s.created_at,
    CASE 
        WHEN s.respondent_age < 6 OR s.respondent_age > 18 THEN 'Некорректный возраст'
        WHEN s.meals_per_day = 0 AND s.has_breakfast = 1 THEN 'Конфликт: завтрак при 0 приемов пищи'
        WHEN s.hot_meals_count > s.meals_per_day THEN 'Горячих блюд больше общего числа приемов'
        ELSE 'Прочие несоответствия'
    END AS validation_error_type
FROM raw_survey_responses s
WHERE s.is_draft = 0
  AND (
      (s.respondent_age < 6 OR s.respondent_age > 18)
      OR (s.meals_per_day = 0 AND s.has_breakfast = 1)
      OR (s.hot_meals_count > s.meals_per_day)
  );`,
  },
  {
    id: 'data-query',
    title: 'Сводный анализ плановых и фактических показателей',
    category: 'Аналитика & Отчётность',
    desc: 'Формирование сводного отчёта для сопоставления плановых и фактических показателей по организациям и регионам. Запрос объединяет данные из нескольких предметных областей и рассчитывает фактические значения, плановые показатели и дополнительные агрегаты для последующего контроля выполнения.',
    dialect: 'SQL Analytics',
    tags: ['Subqueries', 'JOIN', 'GROUP BY', 'COUNT', 'SUM', 'Plan vs Fact', 'Reporting'],
    query: `SELECT (
                     SELECT count(*)
                     from \`director\`
                            INNER JOIN \`organization\` as organization4 ON director.organization_id = organization4.id
                     where \`director\`.\`year\` = 2023
                       AND \`director\`.federal_district_id = \`organization\`.federal_district_id
                       AND \`director\`.region_id = \`organization\`.region_id
                       AND \`organization4\`.\`year\` = 2023
                       AND \`organization4\`.registration_status = 1
                   )                                    as factDirector,
                   (
                     SELECT count(*)
                     from \`organization\` as organization2
                     where \`organization2\`.federal_district_id = \`organization\`.federal_district_id
                       AND \`organization2\`.region_id = \`organization\`.region_id
                       AND \`organization2\`.organization_type_id = 5
                       AND \`organization2\`.registration_status = 1
                       AND \`organization2\`.\`year\` = 2023
                   )                                    as planDirector,
                   (
                     SELECT count(*)
                     from \`food\`
                     where \`food\`.\`year\` = 2023
                       AND \`food\`.federal_district_id = \`organization\`.federal_district_id
                       AND \`food\`.region_id = \`organization\`.region_id
                   )                                    as factFood,
                   (
                     SELECT count(*)
                     from \`deti_anket\`
                     where \`deti_anket\`.\`year\` = 2023
                       AND \`deti_anket\`.federal_district_id = \`organization\`.federal_district_id
                       AND \`deti_anket\`.region_id = \`organization\`.region_id
                   )                                    as factDetiAnket,


                   sum(sch2_again)                      AS \`plan2Kl\`,
                   sum(sch5_again)                      AS \`plan5Kl\`,
                   (
                     SELECT count(*)
                     from \`v2_deti_anket\`
                     where \`v2_deti_anket\`.federal_district_id = \`organization\`.federal_district_id
                       AND \`v2_deti_anket\`.region_id = \`organization\`.region_id
                       and \`v2_deti_anket\`.field1_1 = 3
                       and \`v2_deti_anket\`.year = 2023
                   )                                    as fackt2Kl,
                   (
                     SELECT count(*)
                     from \`v2_deti_anket\`
                     where \`v2_deti_anket\`.federal_district_id = \`organization\`.federal_district_id
                       AND \`v2_deti_anket\`.region_id = \`organization\`.region_id
                       and \`v2_deti_anket\`.field1_1 = 6
                       and \`v2_deti_anket\`.year = 2023
                   )                                    as fackt5Kl,
                   \`organization\`.federal_district_id AS \`federal_district_id\`,
                   \`organization\`.region_id           AS \`region_id\`,
                   sum(sch2)                            AS \`sch2\`,
                   sum(sch5)                            AS \`sch5\`,
                   sum(sch10)                           AS \`sch10\`
            FROM \`organization\`
            WHERE ((\`organization_type_id\` = 5) AND (\`federal_district_id\` = '5') AND
                   (\`organization\`.\`year\` = 2023))
              AND (\`organization\`.\`registration_status\` = 1)
              AND (\`organization\`.\`year\` = 2023)
              AND (\`organization\`.\`id\` NOT IN (1, 3, 4, 5, 6, 7, 10, 11))
            GROUP BY \`region_id\`
            ORDER BY \`organization\`.\`federal_district_id\`, \`organization\`.\`region_id\`;`,
  },
];
